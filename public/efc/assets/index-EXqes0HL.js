(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))n(e);new MutationObserver(e=>{for(let t of e)if(t.type===`childList`)for(let e of t.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&n(e)}).observe(document,{childList:!0,subtree:!0});function t(e){let t={};return e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t}function n(e){if(e.ep)return;e.ep=!0;let n=t(e);fetch(e.href,n)}})();var e=``.replace(/\/$/,``),t=1/30,n={desk:{name:`Classroom`,theme:`classroom`,cut:`scissor`,pins:!0,w:17,h:10,zoneX:5,zoneZ:2.7,walls:[{x:7.7,z:4.2,w:1.6,h:1.6,kind:`stickynotes`,tall:.7},{x:3.8,z:2.1,w:1.3,h:1.3,kind:`woodblock`,tall:1.3},{x:11.9,z:2.1,w:1.3,h:1.3,kind:`woodblock`,tall:1.3},{x:3.8,z:6.6,w:1.3,h:1.3,kind:`woodblock`,tall:1.3},{x:11.9,z:6.6,w:1.3,h:1.3,kind:`woodblock`,tall:1.3},{x:8.05,z:0,w:.9,h:1.5,kind:`eraser`,tall:.55},{x:8.05,z:8.5,w:.9,h:1.5,kind:`eraser`,tall:.55}],spawns:[{x:1.6,z:1.6,fx:1,fz:0},{x:15.4,z:8.4,fx:-1,fz:0},{x:15.4,z:1.6,fx:-1,fz:0},{x:1.6,z:8.4,fx:1,fz:0}],glue:[{x:6,z:5,r:.9},{x:11,z:5,r:.9}]},campfire:{name:`Campfire`,theme:`campfire`,cut:`ripsticker`,fire:{x:8.5,z:5,r:.95},w:17,h:10,zoneX:5,zoneZ:2.7,walls:[{x:8,z:0,w:1,h:1.5,low:!0,kind:`stream`},{x:8,z:3.2,w:1,h:.75,low:!0,kind:`stream`},{x:8,z:6.05,w:1,h:.75,low:!0,kind:`stream`},{x:8,z:8.5,w:1,h:1.5,low:!0,kind:`stream`},{x:3.6,z:3.9,w:.8,h:2.2,kind:`log`,tall:.7},{x:12.6,z:3.9,w:.8,h:2.2,kind:`log`,tall:.7},{x:5.4,z:0,w:1.1,h:1,kind:`stone`,tall:.6},{x:10.5,z:0,w:1.1,h:1,kind:`stone`,tall:.6},{x:5.4,z:9,w:1.1,h:1,kind:`stone`,tall:.6},{x:10.5,z:9,w:1.1,h:1,kind:`stone`,tall:.6}],decor:[{x:7.7,z:1.55,w:1.6,h:1.6,kind:`bridge`},{x:7.7,z:6.85,w:1.6,h:1.6,kind:`bridge`}],spawns:[{x:1.6,z:1.6,fx:1,fz:0},{x:15.4,z:8.4,fx:-1,fz:0},{x:15.4,z:1.6,fx:-1,fz:0},{x:1.6,z:8.4,fx:1,fz:0}],glue:[]},office:{name:`Office`,theme:`office`,cut:`sticker`,fan:!0,zoneStart:1080,spills:[{x:8.5,z:5,r:1},{x:2.6,z:5,r:.7},{x:14.4,z:5,r:.7}],w:17,h:10,zoneX:5,zoneZ:2.7,walls:[...[5,11.5].flatMap(e=>[{x:e,z:0,w:.5,h:1.1,kind:`partition`,tall:1},{x:e,z:1.1,w:.5,h:1.2,kind:`bench`,tall:.3,window:!0},{x:e,z:4.1,w:.5,h:1.8,kind:`bench`,tall:.3,window:!0},{x:e,z:7.7,w:.5,h:1.2,kind:`bench`,tall:.3,window:!0},{x:e,z:8.9,w:.5,h:1.1,kind:`partition`,tall:1}]),{x:7.9,z:1,w:1.2,h:1.2,kind:`stickynotes`,tall:.7},{x:7.9,z:7.8,w:1.2,h:1.2,kind:`stickynotes`,tall:.7}],spawns:[{x:1.6,z:1.6,fx:1,fz:0},{x:15.4,z:8.4,fx:-1,fz:0},{x:15.4,z:1.6,fx:-1,fz:0},{x:1.6,z:8.4,fx:1,fz:0}],glue:[]},plate:{name:`Field Guide`,theme:`plate`,cut:`sticker`,pins:!0,trip:!0,critters:[3.95,6.05],w:17,h:10,zoneX:5,zoneZ:2.7,walls:[{x:7.8,z:4.3,w:1.4,h:1.4,kind:`specimen`,tall:1.1},{x:3.6,z:1.9,w:1.8,h:1.1,kind:`books`,tall:.72},{x:11.6,z:7,w:1.8,h:1.1,kind:`books`,tall:.72},{x:4.3,z:6.4,w:1.2,h:1.2,kind:`specimen`,tall:1},{x:11.5,z:2.4,w:1.2,h:1.2,kind:`specimen`,tall:1},{x:8.1,z:.9,w:.8,h:.8,kind:`inkpot`,tall:.9},{x:8.1,z:8.3,w:.8,h:.8,kind:`inkpot`,tall:.9}],spawns:[{x:1.6,z:1.6,fx:1,fz:0},{x:15.4,z:8.4,fx:-1,fz:0},{x:15.4,z:1.6,fx:-1,fz:0},{x:1.6,z:8.4,fx:1,fz:0}],glue:[{x:5.9,z:4.4,r:.85},{x:11.1,z:5.6,r:.85}]},classic:{name:`Classic`,theme:`classroom`,cut:`scissor`,pins:!0,w:22,h:12,zoneX:7,zoneZ:3.4,walls:[{x:10,z:5,w:2,h:2,kind:`stickynotes`,tall:.7},{x:5,z:2.5,w:1.5,h:1.5,kind:`woodblock`,tall:1.5},{x:15.5,z:2.5,w:1.5,h:1.5,kind:`woodblock`,tall:1.5},{x:5,z:8,w:1.5,h:1.5,kind:`woodblock`,tall:1.5},{x:15.5,z:8,w:1.5,h:1.5,kind:`woodblock`,tall:1.5},{x:10.5,z:0,w:1,h:2,kind:`eraser`,tall:.6},{x:10.5,z:10,w:1,h:2,kind:`eraser`,tall:.6}],spawns:[{x:2,z:2,fx:1,fz:0},{x:20,z:10,fx:-1,fz:0},{x:20,z:2,fx:-1,fz:0},{x:2,z:10,fx:1,fz:0}],glue:[{x:7.4,z:6,r:1.05},{x:14.6,z:6,r:1.05}]}},r={w:0,h:0,zoneX:0,zoneZ:0,stage:``,rev:0},i=[],a=[],o=[],s={fire:null,spills:[],fan:!1,pins:!1,trip:!1,critters:null},c=[`desk`,`campfire`,`office`,`plate`];function l(e){if(n[e]&&r.stage===e)return;let t=n[e]??n.desk;Object.assign(r,{w:t.w,h:t.h,zoneX:t.zoneX,zoneZ:t.zoneZ,zoneStart:t.zoneStart??null,stage:n[e]?e:`desk`,rev:r.rev+1}),i.length=0,i.push(...t.walls.map(e=>({...e}))),a.length=0,a.push(...t.spawns.map(e=>({...e}))),o.length=0,o.push(...t.glue.map(e=>({...e}))),Object.assign(s,{fire:t.fire??null,spills:t.spills??[],fan:!!t.fan,pins:!!t.pins,trip:!!t.trip,critters:t.critters??null})}l(`desk`);var u={FIST_CHIPS:2,EMBER_R:.34,EMBER_FLY_TICKS:45,EMBER_HOT_TICKS:100,FAN_PUSH:2.6,PLAYER_R:.45,WEAPON_R:.32,SPEED:6.2,ACCEL:.34,DECEL:.26,CHARGE_SLOW:.55,DASH_SPEED:17,DASH_TICKS:5,DASH_CD_TICKS:27,SWING_WIND:2,SWING_ACT:4,SWING_REC:9,SWING_SLOW:.45,SWING_RANGE:1.45,SWING_COS:.4,DEFLECT_RANGE:1.6,DEFLECT_SPEED:18,DEFLECT_BOOST:1.25,DEFLECT_MAX:34,CLASH_PUSH_TICKS:4,MAX_CHARGE:18,THROW_MIN:13,TOSS_MIN:6.5,TOSS_OUT_MIN:3,THROW_MAX:23,OUT_MIN_TICKS:10,OUT_MAX_TICKS:18,OUT_DRAG:.985,LAND_DRAG:.88,LAND_SPEED:1.5,BOUNCE:.8,KILL_SPEED:5,CATCH_R:.9,CATCH_MIN_TICKS:6,PICKUP_R:.8,SUBSTEPS:2,HURT_INV_TICKS:20,HURT_PUSH_TICKS:4,SHOVE_PUSH_TICKS:6,SHOVE_INV_TICKS:7,SG_MAX:300,SG_START:.5,MAGNET_R:6.5,MAGNET_SPEED:12,LEAP_DIST:4.6,LEAP_R:2.3,BOOM_OUT:9,BOOM_TICKS:50,BOOM_SPEED:11,BOOM_TURN:.2,BOOM_CURVE:.05,ROLL_DRAG:.985,SG_HIT:60,STUN_TICKS:40,STUN_SLOW:.35,CRITTER_SPEED:1.5,CRITTER_R:.34,CRITTER_PUSH_TICKS:4,HEART_R:.4,TRIP_TICKS:150,TRIP_SWAY:.6,ZOOM_TICKS:90,ZOOM_MUL:1.6,GUARD_TICKS:60,GUARD_SLOW:.5,REWIND_TICKS:6,ICE_ACCEL:.014,SLICK_ACCEL:.035,TRAP_TTL:300,TRAP_R:1.76,TRAP_AHEAD:2.4,TRAP_ARM:8,SLIP_TICKS:24,DAZZLE_R:4,GUST_RANGE:5.6,SPIN_R:2.4,STOMP_R:4,FOOD_SLOW:.55,HOME_SPEED:2.4,BUFFER_TICKS:5,GLUE_SLOW:.45,SHARD_R:.45,PIN_R:.22,PIN_FLY_SPEED:13,PIN_FLY_TICKS:14,SPIT_TICKS:75,SPIT_FAR:.6,BURN_TICKS:36,IGNITE_TICKS:60,CARRY_SLOW:.9,ZONE_START_TICKS:900,ZONE_GROW_TICKS:1020,ZONE_END_TICKS:1350},d={r:.3,range:1.05,cos:.5,wind:1,act:3,rec:9,throwMul:1,dmg:0,push:6,shove:!0};function f(e){let t=Math.max(0,Math.min(1,e)),n=1-(1-Math.max(0,Math.min(1,e-1)))**2,i=r.zoneX*t+(r.w/2-r.zoneX)*n,a=r.zoneZ*t+(r.h/2-r.zoneZ)*n;return{x0:i,z0:a,x1:r.w-i,z1:r.h-a}}var p=()=>r.zoneStart??u.ZONE_START_TICKS,m=e=>{let t=e-p();return t<=u.ZONE_GROW_TICKS?t/u.ZONE_GROW_TICKS:1+(t-u.ZONE_GROW_TICKS)/u.ZONE_END_TICKS},h=e=>s.spills.map(t=>({x:t.x,z:t.z,r:t.r*(.7+.8*e)})),g={vx:0,vz:0,dg:0,sh:0,ch:0,am:1,w2:0,am2:0,qa:0,burn:0,sg:Math.round(u.SG_MAX*u.SG_START),st:0,tr:0,zt:0,gt:0,sl:0,cast:!1,pq:!1,charge:0,nc:!1,dashT:0,dashCd:0,ddx:0,ddz:0,sw:0,pa:!1,pc:!1,inv:0},_={r:u.WEAPON_R,range:u.SWING_RANGE,wind:u.SWING_WIND,act:u.SWING_ACT,rec:u.SWING_REC,throwMul:1,dmg:1},v=(e,t)=>t?e?.get(t)??_:d,y=v;function b(e,t=_){return e.sw>0?e.sw>t.rec+t.act?{phase:`wind`,t:1-(e.sw-t.rec-t.act)/t.wind}:e.sw>t.rec?{phase:`hit`,t:1-(e.sw-t.rec)/t.act}:{phase:`rec`,t:1-e.sw/t.rec}:null}function x(e,t){return{id:e,slot:t,x:0,z:0,fx:1,fz:0,alive:!1,w:0,r:u.PLAYER_R,spd:u.SPEED,dcd:u.DASH_CD_TICKS,maxHp:1,hp:1,move:null,...g}}function S(e,t){e.r=t.r,e.spd=t.spd,e.maxHp=t.hp,e.dcd=t.dcd??u.DASH_CD_TICKS}function C(e){let t=a[e.slot%a.length];Object.assign(e,{x:t.x,z:t.z,fx:t.fx,fz:t.fz,alive:!0,w:e.id,hp:e.maxHp},g)}var w=`x.z.fx.fz.alive.w.w2.am2.charge.nc.dashT.dashCd.ddx.ddz.sw.pa.pc.inv.hp.am.vx.vz.qa.sg.st.tr.zt.gt.sl.pq.ch`.split(`.`);function T(e){let t=Number(e?.mx),n=Number(e?.mz);Number.isFinite(t)||(t=0),Number.isFinite(n)||(n=0);let r=Math.hypot(t,n);return r>1&&(t/=r,n/=r),{mx:t,mz:n,a:!!e?.a,b:!!e?.b,c:!!e?.c,s:!!e?.s,seq:Number.isInteger(e?.seq)?e.seq:0,v:Number.isFinite(e?.v)?e.v:null}}function E(e,t,n,a=!1){if(e<n||t<n||e>r.w-n||t>r.h-n)return!0;for(let r of i){if(a&&(r.low||r.window))continue;let i=Math.max(r.x,Math.min(e,r.x+r.w)),o=Math.max(r.z,Math.min(t,r.z+r.h)),s=e-i,c=t-o;if(s*s+c*c<n*n)return!0}return!1}function D(e,t,n,a,o=!1){e.x+=t,e.z+=n;let s=()=>{e.x=Math.max(a,Math.min(r.w-a,e.x)),e.z=Math.max(a,Math.min(r.h-a,e.z))};for(let t=0;t<3;t++){s();for(let t of i){if(o&&t.low)continue;let n=Math.max(t.x,Math.min(e.x,t.x+t.w)),i=Math.max(t.z,Math.min(e.z,t.z+t.h)),s=e.x-n,c=e.z-i,l=s*s+c*c;if(!(l>=a*a)){if(l>1e-9){let t=Math.sqrt(l),n=a-t;e.x+=s/t*n,e.z+=c/t*n}else{let n=(e,t)=>e>=a&&e<=t-a,i=n(t.x-a,r.w)?e.x-t.x:1/0,o=n(t.x+t.w+a,r.w)?t.x+t.w-e.x:1/0,s=n(t.z-a,r.h)?e.z-t.z:1/0,c=n(t.z+t.h+a,r.h)?t.z+t.h-e.z:1/0,l=Math.min(i,o,s,c);l===i?e.x=t.x-a:l===o?e.x=t.x+t.w+a:e.z=l===s?t.z-a:t.z+t.h+a}}}}s()}function O(e,n,r,i){if(!e.alive)return null;let{mx:a,mz:o}=n;if(e.tr>0){let t=u.TRIP_SWAY*Math.sin(e.tr*.2),n=Math.cos(t),r=Math.sin(t);[a,o]=[a*n-o*r,a*r+o*n],e.tr--}let s=Math.hypot(a,o),c=e.st>0,l=!c&&n.a,d=!c&&n.b,f=!c&&n.c;if(!c&&n.s&&!e.pq&&e.move&&e.sg>=u.SG_MAX&&e.sw<=0&&e.charge===0&&(e.cast=!0),e.pq=!!n.s,s>.15&&e.dashT<=0&&e.sw<=0&&(e.fx=a/s,e.fz=o/s),f&&!e.pc&&e.dashCd<=0&&e.sw<=0&&(e.dashT=u.DASH_TICKS,e.dashCd=e.dcd,e.ddx=e.fx,e.ddz=e.fz,e.dg=u.DASH_TICKS),e.pc=f,e.dashCd>0&&e.dashCd--,e.sw>0&&e.sw--,l&&!e.pa&&e.charge>0?(e.charge=0,e.nc=!0,e.qa=0):l&&!e.pa?e.qa=u.BUFFER_TICKS:e.qa>0&&e.qa--,e.pa=l,e.qa>0&&e.sw<=0&&e.charge===0){let t=v(r,e.w);e.sw=t.wind+t.act+t.rec,e.dg=0,e.qa=0}let p=null;d||(e.nc=!1),e.w?d&&!e.nc&&e.sw<=0?e.charge=Math.min(e.charge+1,u.MAX_CHARGE):e.charge>0&&(p={power:e.charge/u.MAX_CHARGE,w:e.w},e.am>1?e.am--:e.w2?(e.w=e.w2,e.am=e.am2,e.w2=0,e.am2=0):e.w=0,e.charge=0):e.charge=0;let m=e.dashT>0;if(e.dashT>0)e.vx=e.ddx*u.DASH_SPEED,e.vz=e.ddz*u.DASH_SPEED,e.dashT--;else{let t=(t,n)=>t?.some(t=>(n||t.o!==e.id)&&(e.x-t.x)**2+(e.z-t.z)**2<t.r*t.r),n=t(i?.glue,!0),r=t(i?.slick,!1)||t(i?.spills,!0),l=e.spd*(e.sw>0?u.SWING_SLOW:e.charge>0?u.CHARGE_SLOW:1)*(n?u.GLUE_SLOW:1)*(e.zt>0?u.ZOOM_MUL:1)*(e.gt>0?u.GUARD_SLOW:1)*(c?u.STUN_SLOW:1)*(e.sl>0?u.FOOD_SLOW:1)*(e.w2?u.CARRY_SLOW:1),d=r?i?.ice&&t(i?.spills,!0)?u.ICE_ACCEL:u.SLICK_ACCEL:s>.15?u.ACCEL:u.DECEL;e.vx+=(a*l-e.vx)*d,e.vz+=(o*l-e.vz)*d,Math.abs(e.vx)<.02&&(e.vx=0),Math.abs(e.vz)<.02&&(e.vz=0)}return D(e,e.vx*t,e.vz*t,e.r,m),i?.wind&&D(e,i.wind.x*t,i.wind.z*t,e.r),p}function k(e,t,n,r,i=!1){let a=v(r,n.w),o=i?Math.max(0,Math.min(1,((a.h??0)-.12)*2.2)):0,s=u.THROW_MIN-(u.THROW_MIN-u.TOSS_MIN)*o,c=u.OUT_MIN_TICKS-(u.OUT_MIN_TICKS-u.TOSS_OUT_MIN)*o,l=i?1-(1-n.power)**2:n.power,d=(s+(u.THROW_MAX-s)*l)*a.throwMul,f=Math.round(c+(u.OUT_MAX_TICKS-c)*l),p=a.boom?Math.min(f,u.BOOM_OUT):f;return{id:e,o:t.id,w:n.w,x:t.x,z:t.z,vx:t.fx*d,vz:t.fz*d,t:0,out:p,g:!1,r:a.r,dmg:a.tdmg??a.dmg,slow:a.slow??0,shatter:!!a.shatter,home:!!a.home,n:1,ric:a.ric??0,stick:!!a.stick,boom:!!a.boom,roll:!!a.roll,push:a.push??u.HURT_PUSH_TICKS}}function A(e,t,n,r,i,a=1){return{id:e,o:0,w:t,x:n,z:r,vx:0,vz:0,t:0,out:0,g:!0,r:v(i,t).r,dmg:0,n:a,home:!1}}function j(e,t,n,r,i){let a=!!t.w2;if(!a&&!(i&&t.w))return;let o=a?t.w2:t.w,s=a?t.am2:t.am;a?(t.w2=0,t.am2=0):(t.w=0,t.am=1);let c=t.x-n,l=t.z-r,u=Math.hypot(c,l)||1,d=e.nextBid%2?1:-1;e.bs.push({...A(e.nextBid++,o,t.x,t.z,e.weapons,s),g:!1,vx:-l/u*d*4+c/u*1.5,vz:c/u*d*4+l/u*1.5})}function M(e,t,n,r,i,a,o,s=u.HURT_PUSH_TICKS,c=!1){if(!t.alive||t.inv>0||t.gone)return!1;if(t.dg>0)return t.inv=t.dg,i.push({k:`dodge`,id:t.id,x:t.x,z:t.z}),!1;if(t.gt>0){let e=a-t.x,n=o-t.z,r=Math.hypot(e,n);if(r>.001&&(e*t.fx+n*t.fz)/r>.2)return t.inv=6,i.push({k:`guard`,id:t.id,x:t.x,z:t.z}),`guard`}let l=e.players.get(r);l&&(l.sg=Math.min(u.SG_MAX,l.sg+u.SG_HIT));let d=()=>{let e=t.x-a,n=t.z-o,r=Math.hypot(e,n)||1;Object.assign(t,{inv:u.HURT_INV_TICKS,charge:0,sw:0,qa:0,dashT:s,ddx:e/r,ddz:n/r})};return t.sh?(t.sh=0,d(),i.push({k:`block`,id:t.id,by:r,x:t.x,z:t.z}),!0):(t.hp-=n,t.hp>0?(d(),j(e,t,a,o,c),i.push({k:`hurt`,id:t.id,by:r,x:t.x,z:t.z,d:n}),!0):(Object.assign(t,{alive:!1,hp:0,charge:0,dashT:0,sw:0}),i.push({k:`kill`,id:t.id,by:r,x:t.x,z:t.z,d:n}),t.w&&=(e.bs.push(A(e.nextBid++,t.w,t.x,t.z,e.weapons,t.am)),0),t.w2&&(e.bs.push(A(e.nextBid++,t.w2,t.x,t.z,e.weapons,t.am2)),t.w2=0,t.am2=0),!0))}function N(e,t,n){return e.range+n.r-u.PLAYER_R}function ee(e,t,n,r,i=u.SWING_COS){let a=t-e.x,o=n-e.z,s=Math.hypot(a,o);return s>r?!1:s<.35||(a*e.fx+o*e.fz)/s>=i}function te(e,t,n,r){let i=Math.hypot(n,r);i<.001&&(n=t.fx,r=t.fz,i=1),Object.assign(e,{vx:n/i*u.PIN_FLY_SPEED,vz:r/i*u.PIN_FLY_SPEED,fly:u.PIN_FLY_TICKS,o:t.id})}var ne=e=>(e.embers??[]).filter(e=>e.t<=0);function re(e){let t=[],n=t=>t.alive&&b(t,v(e.weapons,t.w))?.phase===`hit`,r=(t,n)=>N(v(e.weapons,t.w),t,n),i=t=>v(e.weapons,t.w).cos??u.SWING_COS,a=[],o=[];for(let t of e.players.values())t.inv>0&&t.inv--,t.dg>0&&t.dg--,t.st>0&&t.st--,t.zt>0&&t.zt--,t.gt>0&&t.gt--,t.sl>0&&t.sl--,t.alive&&t.sg<u.SG_MAX&&t.sg++;let s=(t,n)=>e.seen?.(t,n)??n;for(let t of e.players.values())if(n(t))for(let c of e.players.values()){if(c===t||!c.alive)continue;let e=s(t,c);if(!ee(t,e.x,e.z,r(t,c),i(t)))continue;let l=s(c,t);t.w&&c.w&&n(c)&&ee(c,l.x,l.z,r(c,t),i(c))?t.id<c.id&&o.push([t,c]):a.push([c,t])}for(let[e,n]of o){let r=n.x-e.x,i=n.z-e.z,a=Math.hypot(r,i)||1;Object.assign(e,{sw:0,dashT:u.CLASH_PUSH_TICKS,ddx:-r/a,ddz:-i/a}),Object.assign(n,{sw:0,dashT:u.CLASH_PUSH_TICKS,ddx:r/a,ddz:i/a}),t.push({k:`clash`,x:(e.x+n.x)/2,z:(e.z+n.z)/2})}for(let[n,r]of a){if(!r.alive||!n.alive)continue;let i=v(e.weapons,r.w);if(!i.shove){M(e,n,i.dmg,r.id,t,r.x,r.z,i.push);continue}if(n.inv>0||n.dg>0)continue;if(n.ch+1>=u.FIST_CHIPS){n.ch=0,M(e,n,1,r.id,t,r.x,r.z,void 0,!0);continue}n.ch++;let a=n.x-r.x,o=n.z-r.z,s=Math.hypot(a,o)||1;Object.assign(n,{inv:u.SHOVE_INV_TICKS,charge:0,sw:0,qa:0,dashT:u.SHOVE_PUSH_TICKS,ddx:a/s,ddz:o/s}),j(e,n,r.x,r.z,!0),t.push({k:`shove`,id:n.id,by:r.id,x:n.x,z:n.z,n:n.ch})}for(let r of e.players.values())if(n(r)&&r.w)for(let n of e.bs){if(n.g||!n.o||n.o===r.id||!ee(r,n.x,n.z,v(e.weapons,r.w).range+.15,i(r)))continue;let a=Math.min(u.DEFLECT_MAX,Math.max(Math.hypot(n.vx,n.vz)*u.DEFLECT_BOOST,u.DEFLECT_SPEED));Object.assign(n,{o:r.id,vx:r.fx*a,vz:r.fz*a,t:0,out:u.OUT_MIN_TICKS+4}),t.push({k:`deflect`,id:r.id,x:n.x,z:n.z})}return t}function ie(e){let t=[],n=t=>[...e.players.values()].filter(e=>e!==t&&e.alive),i=(e,t,n)=>Math.hypot(t.x-e.x,t.z-e.z)<n+t.r-u.PLAYER_R,a=(e,t,n)=>{let r=t.x-e.x,i=t.z-e.z,a=Math.hypot(r,i)||1;Object.assign(t,{dashT:n,ddx:r/a,ddz:i/a,sw:0,charge:0,qa:0})};if(e.traps){for(let t of e.traps)t.ttl--,t.arm>0&&t.arm--;e.traps=e.traps.filter(e=>e.ttl>0)}for(let n of e.traps??[])for(let r of e.players.values())n.arm>0||!r.alive||r.id===n.o||r.dg>0||n.hit?.includes(r.id)||(r.x-n.x)**2+(r.z-n.z)**2>n.r*n.r||((n.hit??=[]).push(r.id),Object.assign(r,{st:Math.max(r.st,u.SLIP_TICKS),sw:0,charge:0,qa:0}),t.push({k:`stun`,id:r.id}));for(let o of e.players.values())if(o.cast&&(o.cast=!1,!(!o.alive||!o.move||o.sg<u.SG_MAX))){if(o.sg=0,t.push({k:`cast`,id:o.id,move:o.move,x:o.x,z:o.z,fx:o.fx,fz:o.fz}),o.move===`trap`){let t=Math.max(1,Math.min(r.w-1,o.x+o.fx*u.TRAP_AHEAD)),n=Math.max(1,Math.min(r.h-1,o.z+o.fz*u.TRAP_AHEAD));(e.traps??=[]).push({id:e.nextBid++,x:t,z:n,r:u.TRAP_R,o:o.id,ttl:u.TRAP_TTL,arm:u.TRAP_ARM})}else if(o.move===`dazzle`)for(let e of n(o))e.dg<=0&&i(o,e,u.DAZZLE_R)&&(Object.assign(e,{st:u.STUN_TICKS,sw:0,charge:0,qa:0}),t.push({k:`stun`,id:e.id}));else if(o.move===`gust`){for(let e of n(o))ee(o,e.x,e.z,u.GUST_RANGE,.5)&&(Object.assign(e,{dashT:11,ddx:o.fx,ddz:o.fz,sw:0,charge:0,qa:0}),t.push({k:`shove`,id:e.id,by:o.id,x:e.x,z:e.z}));for(let t of e.bs)if(ee(o,t.x,t.z,u.GUST_RANGE,.5)){let e=Math.max(Math.hypot(t.vx,t.vz),15);Object.assign(t,{g:!1,o:o.id,vx:o.fx*e,vz:o.fz*e,t:0,out:u.OUT_MIN_TICKS})}for(let t of[...e.pins??[],...ne(e)])ee(o,t.x,t.z,u.GUST_RANGE,.5)&&te(t,o,o.fx,o.fz)}else if(o.move===`spin`){for(let r of n(o))i(o,r,u.SPIN_R)&&M(e,r,1,o.id,t,o.x,o.z,6);for(let t of e.bs)!t.g&&t.o!==o.id&&Math.hypot(t.x-o.x,t.z-o.z)<u.SPIN_R&&Object.assign(t,{o:o.id,vx:-t.vx,vz:-t.vz,t:0});for(let t of[...e.pins??[],...ne(e)])Math.hypot(t.x-o.x,t.z-o.z)<=u.SPIN_R&&te(t,o,t.x-o.x,t.z-o.z)}else if(o.move===`magnet`)for(let t of e.bs){let e=o.x-t.x,n=o.z-t.z,r=Math.hypot(e,n);r>u.MAGNET_R||r<.2||Object.assign(t,{g:!1,o:o.id,vx:e/r*u.MAGNET_SPEED,vz:n/r*u.MAGNET_SPEED,t:u.CATCH_MIN_TICKS,out:u.CATCH_MIN_TICKS+Math.ceil(r/u.MAGNET_SPEED*30)+3,boom:!1})}else if(o.move===`leap`){let s=o.x,c=o.z,l=s,d=c,f=u.LEAP_DIST;for(;f>0&&(l=Math.max(o.r,Math.min(r.w-o.r,s+o.fx*f)),d=Math.max(o.r,Math.min(r.h-o.r,c+o.fz*f)),E(l,d,o.r));f-=.25);f<=0&&(l=s,d=c),Object.assign(o,{x:l,z:d,vx:0,vz:0,dashT:0,dg:Math.max(o.dg,8),sw:0,charge:0});for(let e of n(o))e.dg<=0&&i(o,e,u.LEAP_R)&&(a(o,e,8),t.push({k:`shove`,id:e.id,by:o.id,x:e.x,z:e.z}));for(let t of[...e.pins??[],...ne(e)])Math.hypot(t.x-o.x,t.z-o.z)<=u.LEAP_R&&te(t,o,t.x-o.x,t.z-o.z);t.push({k:`leap`,id:o.id,x0:s,z0:c,x:l,z:d})}else if(o.move===`guard`)o.gt=u.GUARD_TICKS;else if(o.move===`snack`)o.hp<o.maxHp?o.hp++:o.sh=1;else if(o.move===`zoom`)o.zt=u.ZOOM_TICKS,o.dashCd=0;else if(o.move===`stomp`){for(let r of n(o))if(!(r.dg>0||!i(o,r,u.STOMP_R))){if(r.w){let t=r.x-o.x,n=r.z-o.z,i=Math.hypot(t,n)||1;e.bs.push({...A(e.nextBid++,r.w,r.x,r.z,e.weapons,r.am),g:!1,vx:t/i*4.5,vz:n/i*4.5}),r.w=0,r.w2&&(r.w=r.w2,r.am=r.am2,r.w2=0,r.am2=0)}a(o,r,10),r.inv=Math.max(r.inv,8),t.push({k:`shove`,id:r.id,by:o.id,x:r.x,z:r.z})}for(let t of[...e.pins??[],...ne(e)])Math.hypot(t.x-o.x,t.z-o.z)<=u.STOMP_R&&te(t,o,t.x-o.x,t.z-o.z)}o.sg=0}return t}function ae(e,t,n){t.gone=!0,(e.shards??=[]).push({id:e.nextBid++,w:t.w,x:Math.max(.5,Math.min(r.w-.5,t.x)),z:Math.max(.5,Math.min(r.h-.5,t.z))}),n.push({k:`shatter`,x:t.x,z:t.z,o:t.o})}function oe(e){let n=[],{players:i}=e,a=t=>v(e.weapons,t.w).ammo??1,o=(e,t)=>!e.w||(e.w===t.w?e.am<a(t):!e.w2||e.w2===t.w&&e.am2<a(t)),c=(e,t)=>{let n=a(t),r=t.n??1;!e.w||e.w===t.w?(e.am=e.w?Math.min(n,e.am+r):Math.min(n,r),e.w=t.w):(e.am2=e.w2?Math.min(n,e.am2+r):Math.min(n,r),e.w2=t.w),t.gone=!0};for(let r of[...e.bs]){if(r.t++,r.g)continue;let a=r.boom&&r.t>r.out&&r.t<r.out+u.BOOM_TICKS?i.get(r.o):null;if(r.t<=r.out){if(r.vx*=u.OUT_DRAG,r.vz*=u.OUT_DRAG,r.boom){let e=Math.cos(u.BOOM_CURVE),t=Math.sin(u.BOOM_CURVE);[r.vx,r.vz]=[r.vx*e-r.vz*t,r.vx*t+r.vz*e]}}else if(a?.alive){let e=a.x-r.x,t=a.z-r.z,n=Math.hypot(e,t)||1,i=Math.max(u.BOOM_SPEED,Math.hypot(r.vx,r.vz));r.vx+=(e/n*i-r.vx)*u.BOOM_TURN,r.vz+=(t/n*i-r.vz)*u.BOOM_TURN}else{let e=r.roll?u.ROLL_DRAG:u.LAND_DRAG;if(r.vx*=e,r.vz*=e,Math.hypot(r.vx,r.vz)<u.LAND_SPEED){r.g=!0,r.vx=0,r.vz=0,n.push({k:`land`,x:r.x,z:r.z});continue}}let s=i.get(r.o),l=t/u.SUBSTEPS;for(let t=0;t<u.SUBSTEPS&&!r.gone;t++){let t=r.x+r.vx*l,a=r.z+r.vz*l,d=E(t,r.z,r.r,!0),f=E(d?r.x:t,a,r.r,!0);if((d||f)&&r.shatter){ae(e,r,n);break}if((d||f)&&r.stick){Object.assign(r,{g:!0,vx:0,vz:0}),n.push({k:`stick`,x:r.x,z:r.z});break}if(d||f){r.boom=!1;let e=r.ric>0?1:r.roll?.92:u.BOUNCE;r.ric>0&&(r.ric--,r.t=0),d&&(r.vx=-r.vx*e),f&&(r.vz=-r.vz*e),n.push({k:`bounce`,x:r.x,z:r.z})}if(d||(r.x=t),f||(r.z=a),s&&s.alive&&o(s,r)&&r.t>=u.CATCH_MIN_TICKS&&!(r.boom&&r.t<=r.out)&&Math.hypot(s.x-r.x,s.z-r.z)<u.CATCH_R+s.r-u.PLAYER_R){c(s,r),n.push({k:`catch`,id:s.id});break}if(!(Math.hypot(r.vx,r.vz)<u.KILL_SPEED))for(let t of i.values()){if(!t.alive||t.id===r.o)continue;let a=e.seen?.(i.get(r.o),t)??t;if(Math.hypot(a.x-r.x,a.z-r.z)>=t.r+r.r)continue;if(t.dg>0&&o(t,r)){let e=r.o;c(t,r),n.push({k:`steal`,id:t.id,from:e,x:t.x,z:t.z});break}let s=M(e,t,r.dmg||1,r.o,n,r.x-r.vx,r.z-r.vz,r.push,(v(e.weapons,r.w).ammo??1)<=1);if(s===`guard`){let e=Math.hypot(r.vx,r.vz)*1.1;Object.assign(r,{o:t.id,vx:t.fx*e,vz:t.fz*e,t:0});break}if(s){if(r.slow&&t.alive&&(t.sl=r.slow,n.push({k:`splat`,id:t.id,x:t.x,z:t.z})),r.shatter){ae(e,r,n);break}t.alive&&(r.vx*=-.4,r.vz*=-.4,r.t=Math.max(r.t,r.out))}}}}for(let r of e.bs)if(r.g&&!r.gone){if(r.home){let e=i.get(r.o);if(e&&e.alive&&o(e,r)){let n=e.x-r.x,i=e.z-r.z,a=Math.hypot(n,i)||1,o=u.HOME_SPEED*t,s=r.x+n/a*o,c=r.z+i/a*o;E(s,r.z,r.r,!0)||(r.x=s),E(r.x,c,r.r,!0)||(r.z=c)}}for(let e of i.values())if(e.alive&&o(e,r)&&Math.hypot(e.x-r.x,e.z-r.z)<u.PICKUP_R+e.r-u.PLAYER_R){c(e,r),n.push({k:`pickup`,id:e.id});break}}if(e.bs=e.bs.filter(e=>!e.gone),e.ps?.length){for(let t of e.ps)for(let e of i.values())t.gone||!e.alive||Math.hypot(e.x-t.x,e.z-t.z)>=e.r+.45||(n.push({k:e.sh?`retape`:`tape`,id:e.id,x:t.x,z:t.z}),e.sh=1,t.gone=!0);e.ps=e.ps.filter(e=>!e.gone)}if(e.pins?.length){for(let n of e.pins)if(n.fly>0){let e=n.x+n.vx*t,i=n.z+n.vz*t;e<.4||e>r.w-.4||i<.4||i>r.h-.4||E(e,i,u.PIN_R,!0)?n.fly=0:(n.x=e,n.z=i,n.fly--)}for(let t of e.pins)for(let r of i.values()){let i=t.fly>0;if(!(i&&r.id===t.o)&&!(t.gone||!r.alive||Math.hypot(r.x-t.x,r.z-t.z)>=r.r+u.PIN_R+(i?.15:0))){if(s.trip){if(r.dg>0)continue;r.tr=u.TRIP_TICKS,t.gone=!0,n.push({k:`trip`,id:r.id,x:t.x,z:t.z})}else M(e,r,1,i?t.o:0,n,i?t.x-t.vx:t.x,i?t.z-t.vz:t.z)&&(t.gone=!0,n.push({k:`pin`,id:r.id,x:t.x,z:t.z}))}}e.pins=e.pins.filter(e=>!e.gone)}if(e.shards?.length){for(let t of e.shards)for(let r of i.values()){if(t.gone||!r.alive||!r.sh||Math.hypot(r.x-t.x,r.z-t.z)>=r.r+u.SHARD_R)continue;let i=v(e.weapons,t.w).ammo??1;if(r.w===t.w&&r.am<i)r.am++;else if(!r.w)r.w=t.w,r.am=1;else if(r.w!==t.w&&!r.w2)r.w2=t.w,r.am2=1;else if(r.w2===t.w&&r.am2<i)r.am2++;else continue;r.sh=0,t.gone=!0,n.push({k:`mend`,id:r.id,w:t.w,x:t.x,z:t.z})}e.shards=e.shards.filter(e=>!e.gone)}if(e.zone){let{x0:t,z0:a,x1:o,z1:s}=e.zone,c=r.w/2,l=r.h/2,d=(e,n)=>{let r=n+.35,i=Math.max(t+r,Math.min(o-r,e.x)),u=Math.max(a+r,Math.min(s-r,e.z));if(i!==e.x||u!==e.z){e.x=i,e.z=u;for(let t=0;t<24&&E(e.x,e.z,n);t++){let n=Math.hypot(c-e.x,l-e.z)||1;e.x+=(c-e.x)/n*.25,e.z+=(l-e.z)/n*.25+(t%2?.12:-.12)}}};for(let r of e.bs){if(!r.g){r.out=0;continue}let e=Math.max(t-r.x,r.x-o,a-r.z,r.z-s)>u.SPIT_FAR;e&&(r.out=(r.out??0)+1)<u.SPIT_TICKS||(e&&n.push({k:`spit`,x:r.x,z:r.z}),r.out=0,d(r,r.r))}for(let t of e.ps??[])d(t,.4);for(let t of e.hearts??[])d(t,.4);if(e.pins?.length){for(let r of e.pins)(r.x<t||r.x>o||r.z<a||r.z>s)&&(r.gone=!0,n.push({k:`singe`,x:r.x,z:r.z}));e.pins=e.pins.filter(e=>!e.gone)}e.shards?.length&&(e.shards=e.shards.filter(e=>e.x>=t&&e.x<=o&&e.z>=a&&e.z<=s));for(let r of i.values())r.alive&&(r.x>=t&&r.x<=o&&r.z>=a&&r.z<=s?r.burn=Math.max(0,r.burn-2):++r.burn<u.BURN_TICKS||(M(e,r,1,0,n,2*r.x-c,2*r.z-l,7)?(r.burn=0,n.push({k:`burn`,id:r.id,x:r.x,z:r.z})):r.burn=u.BURN_TICKS-1))}return n}function se(e){let n=[],i=e.zone,a=e=>i&&(e.x<i.x0||e.x>i.x1||e.z<i.z0||e.z>i.z1);for(let i of e.critters??[]){if(i.x+=i.vx*t,i.cd>0&&i.cd--,i.x<-1.2||i.x>r.w+1.2){i.gone=!0;continue}if(a(i)&&i.x>0&&i.x<r.w){i.gone=!0,n.push({k:`singe`,x:i.x,z:i.z});continue}let o=0;for(let t of e.players.values()){if(!t.alive)continue;let r=v(e.weapons,t.w);if(b(t,r)?.phase===`hit`&&ee(t,i.x,i.z,N(r,t,i),r.cos??u.SWING_COS)){o=t.id;break}i.cd<=0&&t.dg<=0&&Math.hypot(t.x-i.x,t.z-i.z)<t.r+i.r&&(Object.assign(t,{dashT:Math.max(t.dashT,u.CRITTER_PUSH_TICKS),ddx:Math.sign(i.vx),ddz:0}),i.cd=20,n.push({k:`shove`,id:t.id,by:0,x:t.x,z:t.z}))}if(!o){for(let t of e.bs)if(!t.g&&t.o&&Math.hypot(t.vx,t.vz)>=u.KILL_SPEED&&Math.hypot(t.x-i.x,t.z-i.z)<t.r+i.r){o=t.o;break}}o&&(i.gone=!0,(e.hearts??=[]).push({id:e.nextBid++,x:Math.max(.6,Math.min(r.w-.6,i.x)),z:i.z}),n.push({k:`squash`,by:o,x:i.x,z:i.z}))}e.critters&&=e.critters.filter(e=>!e.gone);for(let t of e.hearts??[])for(let r of e.players.values())if(!(!r.alive||r.hp>=r.maxHp||Math.hypot(r.x-t.x,r.z-t.z)>=r.r+u.HEART_R)){r.hp++,t.gone=!0,n.push({k:`heal`,id:r.id,x:t.x,z:t.z});break}return e.hearts&&=e.hearts.filter(e=>!e.gone),n}function ce(e){let n=[],a=e.haz?.fire;for(let t of e.bs)if(t.g)for(let e of i)!(e.low||e.window)||t.x<=e.x||t.x>=e.x+e.w||t.z<=e.z||t.z>=e.z+e.h||(t.x=t.x<e.x+e.w/2?e.x-.3:e.x+e.w+.3);if(a){for(let t of e.players.values())!t.alive||Math.hypot(t.x-a.x,t.z-a.z)>=a.r+t.r*.5||M(e,t,1,0,n,a.x,a.z,8)&&n.push({k:`burn`,id:t.id,x:t.x,z:t.z});for(let t of e.bs){if(!t.g)continue;let e=t.x-a.x,n=t.z-a.z,r=Math.hypot(e,n);if(r>=a.r+.25)continue;let i=r>.01?Math.atan2(n,e):t.id*2.4;t.x=a.x+Math.cos(i)*(a.r+.3),t.z=a.z+Math.sin(i)*(a.r+.3)}}if(e.embers?.length){for(let i of e.embers){if(i.t>0){i.t--;continue}let a=i.fly>0;if(a){let e=i.x+i.vx*t,n=i.z+i.vz*t;e<.4||e>r.w-.4||n<.4||n>r.h-.4||E(e,n,u.EMBER_R,!0)?i.fly=0:(i.x=e,i.z=n,i.fly--)}else if(--i.life<=0){i.gone=!0;continue}for(let t of e.players.values())if(!(a&&t.id===i.o)&&!(!t.alive||Math.hypot(t.x-i.x,t.z-i.z)>=t.r+u.EMBER_R)&&M(e,t,1,a?i.o:0,n,i.x,i.z)){i.gone=!0,n.push({k:`burn`,id:t.id,x:i.x,z:i.z});break}}e.embers=e.embers.filter(e=>!e.gone)}return n}var le=e=>Math.round((3+.5*e)*30),ue=(e,t,n)=>Math.max(t,Math.min(n,e));function de(e){return ue((Math.log10(Math.max(Number(e)||0,.001))+1.3)/4,0,1)}function fe(e){let t=de(e),n=Math.min(4,2+Math.floor(3*t)),r=n-2;return{m:t,r:.33+.38*t,spd:8-.8*r-t,hp:n,dcd:Math.round(14+8*r+10*t)}}var pe={pole:{short:`long sweep`,label:`Polearm`,how:`Long sweeping swings. Thrown, it flies straight and sticks in whatever it hits.`},star:{short:`3 to throw`,label:`Throwing stars`,how:`You carry three, and they bounce off one wall. Throw, then go and collect.`},hammer:{short:`slam, 2 hearts`,label:`Hammer`,how:`Slow, but it hits everything around you for two hearts and sends them flying.`},boomerang:{short:`comes back`,label:`Boomerang`,how:`Thrown, it swings out in a curve and flies back to your hand. It can hit on the way out and on the way back. If it hits a wall it drops.`},roller:{short:`keeps rolling`,label:`Roller`,how:`Thrown, it lands and keeps rolling, bouncing off walls. It can still hit for as long as it is rolling fast.`}},me={plain:{short:``,label:``,how:``},wood:{short:``,label:`Wood`,how:`Solid and dependable.`},metal:{short:`big shove`,label:`Metal`,how:`Its hits send them flying further.`},soft:{short:`bouncy`,label:`Soft`,how:`Thrown, it keeps bouncing off walls.`},food:{short:`splat slows`,label:`Food`,how:`A thrown hit splats and slows them down.`},glass:{short:`+1 heart, breaks`,label:`Glass`,how:`A thrown hit takes an extra heart, then it shatters. Walk over the pieces wearing tape to mend it.`},living:{short:`walks back`,label:`Alive`,how:`After a throw it wanders back to you by itself.`}},he={trap:{short:`they slip over`,label:`Slippery Spot`,how:`Tosses a big slick puddle down in front of you. Anyone else who steps in it slips over for a moment and skids. You can walk on it.`},dazzle:{short:`stuns everyone near`,label:`Dazzle`,how:`Stuns everyone close to you for a moment.`},gust:{short:`blows them away`,label:`Gust`,how:`Blows fighters and flying things away in front of you.`},spin:{short:`hits all round you`,label:`Spin`,how:`Whirls round and hits everyone right next to you.`},guard:{short:`blocks the front`,label:`Guard`,how:`Blocks everything from the front for a moment and bounces throws back.`},snack:{short:`+1 heart`,label:`Snack`,how:`Gives you a heart back.`},zoom:{short:`burst of speed`,label:`Zoom`,how:`A burst of speed, and your dash is ready at once.`},magnet:{short:`pulls weapons to you`,label:`Magnet`,how:`Every loose thing nearby flies to you. Whatever you have a free hand for, you catch.`},leap:{short:`jump over blocks`,label:`Leap`,how:`Jumps a long way forwards, over anything in the way, and shoves whoever is standing where you land.`},stomp:{short:`knocks back, disarms`,label:`Stomp`,how:`Shakes the ground. Everyone nearby is flung back and drops what they hold.`}};function ge(e,t=`pole`,n=`plain`){let r=de(e),i={h:r,kind:pe[t]?t:`pole`,r:.24+.2*r,range:1.3+.7*r,cos:.4,wind:Math.round(1+3*r),act:4,rec:Math.round(8+4*r),ammo:1,throwMul:1.15-.4*r,dmg:1};return Object.assign(i,{ric:0,stick:!1,push:4+Math.round(3*r)}),i.kind===`pole`?(i.range+=.35,i.rec+=1,i.throwMul+=.15,i.stick=!0):i.kind===`star`?(i.range-=.1,i.cos=.75,i.wind=1,i.rec=Math.max(5,i.rec-3),i.ammo=3,i.r*=.8,i.throwMul+=.1,i.ric=1):i.kind===`boomerang`?(i.cos=.55,i.rec=Math.max(6,i.rec-1),i.throwMul+=.05,i.boom=!0):i.kind===`roller`?(i.cos=.2,i.push+=2,i.roll=!0):(i.cos=-1,i.wind+=2,i.rec+=1,i.dmg=2,i.throwMul-=.15,i.push+=5),i.mat=me[n]?n:`plain`,i.mat===`metal`?(i.push+=4,i.rec+=1):i.mat===`soft`?(i.ric+=2,i.push=Math.max(2,i.push-2)):i.mat===`food`?i.slow=60:i.mat===`glass`?(i.tdmg=i.dmg+1,i.shatter=!0):i.mat===`living`&&(i.home=!0),i.cd=i.wind+i.act+i.rec,i}var _e=[{id:`egg`,name:`Egg`,title:`Humpty`,kind:`roller`,material:`glass`,move:`trap`,img:`egg.jpg`,mask:`egg-mask.png`,size:.06},{id:`frog`,name:`Frog`,title:`Leap of Faith`,kind:`star`,material:`living`,move:`leap`,img:`frog.jpg`,mask:`frog-mask.png`,size:.08},{id:`apple`,name:`Apple`,title:`Doctor Repellent`,kind:`roller`,material:`food`,move:`guard`,img:`apple.jpg`,mask:`apple-mask.png`,size:.08},{id:`duck`,name:`Rubber Duck`,title:`Squeaky Menace`,kind:`star`,material:`soft`,move:`dazzle`,img:`duck.jpg`,mask:`duck-mask.png`,size:.09},{id:`koosh`,name:`Fuzzy Ball`,title:`Fuzzy Wrecking Ball`,kind:`roller`,material:`soft`,move:`spin`,img:`koosh.jpg`,mask:`koosh-mask.png`,size:.09},{id:`croissant`,name:`Croissant`,title:`Butter Crescent`,kind:`boomerang`,material:`food`,move:`snack`,img:`croissant.jpg`,mask:`croissant-mask.png`,size:.15},{id:`scissors`,name:`Scissors`,title:`The Tailor's Regret`,kind:`star`,material:`metal`,move:`spin`,img:`scissors.jpg`,mask:`scissors-mask.png`,size:.15},{id:`spoon`,name:`Spoon`,title:`Soup Lance`,kind:`pole`,material:`metal`,move:`snack`,img:`spoon.jpg`,mask:`spoon-mask.png`,size:.18},{id:`banana`,name:`Banana`,title:`Slightly Bruised Banana`,kind:`boomerang`,material:`food`,move:`trap`,img:`banana.jpg`,mask:`banana-mask.png`,size:.2},{id:`teapot`,name:`Teapot`,title:`Storm in a Teapot`,kind:`hammer`,material:`glass`,move:`gust`,img:`teapot.jpg`,mask:`teapot-mask.png`,size:.22},{id:`wrench`,name:`Wrench`,title:`The Persuader`,kind:`pole`,material:`metal`,move:`magnet`,img:`wrench.jpg`,mask:`wrench-mask.png`,size:.25},{id:`shoe`,name:`Old Shoe`,title:`Grandpa's Left Boot`,kind:`hammer`,material:`soft`,move:`leap`,img:`shoe.jpg`,mask:`shoe-mask.png`,size:.25},{id:`socks`,name:`Socks`,title:`Laundry Day`,kind:`boomerang`,material:`soft`,move:`magnet`,img:`socks.jpg`,mask:`socks-mask.png`,size:.3},{id:`cat`,name:`Cat`,title:`Furious Fluff`,kind:`star`,material:`living`,move:`zoom`,img:`cat.jpg`,mask:`cat-mask.png`,size:.46,eyes:[[.176,.248],[.329,.26]]},{id:`trumpet`,name:`Trumpet`,title:`Brass Knuckles`,kind:`pole`,material:`metal`,move:`dazzle`,img:`trumpet.jpg`,mask:`trumpet-mask.png`,size:.75},{id:`chair`,name:`Chair`,title:`Seat of Power`,kind:`hammer`,material:`wood`,move:`guard`,img:`chair.jpg`,mask:`chair-mask.png`,size:.9},{id:`guitar`,name:`Guitar`,title:`Six-String Halberd`,kind:`pole`,material:`wood`,move:`gust`,img:`guitar.jpg`,mask:`guitar-mask.png`,size:.95},{id:`vincent`,name:`Vincent`,title:`Starry Knight`,kind:`hammer`,material:`living`,move:`dazzle`,img:`face.jpg`,mask:`face-mask.png`,size:1.7,eyes:[[.345,.392],[.534,.4]]},{id:`car`,name:`Small Car`,title:`Tiny Road Rage`,kind:`hammer`,material:`metal`,move:`zoom`,img:`car.jpg`,mask:`car-mask.png`,size:2.7},{id:`house`,name:`House`,title:`The Mortgage`,kind:`hammer`,material:`plain`,move:`stomp`,img:`house.jpg`,mask:`house-mask.png`,size:12},{id:`empire-state`,name:`Empire State Building`,title:`The Very Tall Pointy One`,kind:`pole`,material:`metal`,move:`stomp`,img:`empire-state.jpg`,mask:`empire-state-mask.png`,size:443}],ve=Object.fromEntries(_e.map(e=>[e.id,e]));function ye(e){for(let t of e??[])ve[t.id]=t}var be=`/`;function xe(e){be=e.endsWith(`/`)?e:e+`/`}var Se=e=>/^(\/|https?:|data:|blob:)/.test(e)?e:be+`samples/`+e,Ce=e=>Se(e.img),we=e=>Se(e.mask),P=[{name:`Easy Bot`,think:24,aimErr:.85,swingDelay:26,dodge:0,deflect:0,throwRange:4,throwChance:.06,speed:.48,lead:0},{name:`Medium Bot`,think:14,aimErr:.45,swingDelay:11,dodge:.05,deflect:0,throwRange:6,throwChance:.2,speed:.7,lead:0},{name:`Hard Bot`,think:8,aimErr:.2,swingDelay:5,dodge:.45,deflect:.25,throwRange:9,throwChance:.45,speed:.9,lead:.5},{name:`Expert Bot`,think:3,aimErr:.06,swingDelay:1,dodge:.9,deflect:.7,throwRange:12,throwChance:.8,speed:1,lead:1}],Te=.5,Ee=[[1,0],[-1,0],[0,1],[0,-1],[1,1],[1,-1],[-1,1],[-1,-1]],De=new Map;function F(){let e=De.get(r.stage);if(e)return e;let t=Math.ceil(r.w/Te),n=Math.ceil(r.h/Te),i=new Uint8Array(t*n);for(let e=0;e<n;e++)for(let n=0;n<t;n++)i[e*t+n]=+!E((n+.5)*Te,(e+.5)*Te,u.PLAYER_R*.98);return e={COLS:t,ROWS:n,walkable:i,prev:new Int32Array(t*n),queue:new Int32Array(t*n),danger:new Uint8Array(t*n)},De.set(r.stage,e),e}var Oe=(e,t,n)=>Math.max(0,Math.min(e.ROWS-1,Math.floor(n/Te)))*e.COLS+Math.max(0,Math.min(e.COLS-1,Math.floor(t/Te)));function I(e,t){if(e.walkable[t])return t;let n=t%e.COLS,r=t/e.COLS|0;for(let t=1;t<6;t++)for(let i=r-t;i<=r+t;i++)for(let r=n-t;r<=n+t;r++)if(i>=0&&r>=0&&i<e.ROWS&&r<e.COLS&&e.walkable[i*e.COLS+r])return i*e.COLS+r;return t}function ke(e,t,n,r,i=[]){let a=F(),{COLS:o,ROWS:s,walkable:c,prev:l,queue:u,danger:d}=a,f=I(a,Oe(a,e,t)),p=I(a,Oe(a,n,r));if(f===p)return{x:n,z:r};d.fill(0);for(let e of i)for(let t=0;t<s;t++)for(let n=0;n<o;n++)Math.hypot((n+.5)*Te-e.x,(t+.5)*Te-e.z)<.95&&(d[t*o+n]=1);d[f]=0,d[p]=0,l.fill(-1),l[p]=p;let m=0,h=0;for(u[h++]=p;m<h&&l[f]<0;){let e=u[m++],t=e%o,n=e/o|0;for(let[r,i]of Ee){let a=t+r,f=n+i;if(a<0||f<0||a>=o||f>=s)continue;let p=f*o+a;!c[p]||d[p]||l[p]>=0||(!r||!i||c[n*o+a]&&c[f*o+t])&&(l[p]=e,u[h++]=p)}}if(l[f]<0)return{x:n,z:r};let g=f;for(let e=0;e<2&&g!==p;e++)g=l[g];return g===p?{x:n,z:r}:{x:(g%o+.5)*Te,z:((g/o|0)+.5)*Te}}function Ae(e,t,n,r){let i=Math.hypot(n-e,r-t),a=Math.ceil(i/.25);for(let i=1;i<a;i++){let o=i/a;if(E(e+(n-e)*o,t+(r-t)*o,u.WEAPON_R,!0))return!1}return!0}function je(e,t){let n=null,r=1/0;for(let i of t){let t=Math.hypot(i.x-e.x,i.z-e.z);t<r&&(r=t,n=i)}return n?{o:n,d:r}:null}function Me(e,n,i){let a=n.ai??={t:0,hold:0,aim:null,releasing:!1,inRange:0,seen:new Map,goal:null,last:null,vel:{x:0,z:0}};a.t++;let o={mx:0,mz:0,a:!1,b:!1,c:!1,s:!1};if(!n.alive)return o;let s=[...e.pins??[],...e.embers??[],...e.haz?.fire?[e.haz.fire]:[]],c=(e,t)=>ke(n.x,n.z,e,t,s),l=(e,t,r=i.speed)=>{let a=e-n.x,s=t-n.z,c=Math.hypot(a,s);c>.05&&(o.mx=a/c*r,o.mz=s/c*r)};if(a.hold>0||a.releasing)return o.mx=a.aim.x*.3,o.mz=a.aim.z*.3,a.hold>0?(a.hold--,o.b=!0,a.releasing=a.hold===0):a.releasing=!1,o;for(let t of e.bs){if(t.g||t.o===n.id)continue;let r=Math.hypot(t.vx,t.vz);if(r<u.KILL_SPEED)continue;let s=n.x-t.x,c=n.z-t.z,l=Math.hypot(s,c)||.001;if(l>5||(t.vx*s+t.vz*c)/(r*l)<.93)continue;let d=t.id+`:`+t.o;if(!a.seen.has(d)){let e=Math.random();a.seen.set(d,n.w&&e<i.deflect?`deflect`:e<i.dodge?`dodge`:`none`)}let f=a.seen.get(d);if(f===`deflect`)return o.mx=-s/l*.3,o.mz=-c/l*.3,l<(e.weapons?.get(n.w)?.range??u.SWING_RANGE)*.95+r*.03333333333333333*2&&(o.a=!n.pa),o;if(f===`dodge`){let e=t.vx*c-t.vz*s>=0?1:-1,i=-t.vz/r*e,a=t.vx/r*e;return E(n.x+i,n.z+a,u.PLAYER_R)&&(i=-i,a=-a),o.mx=i,o.mz=a,o.c=!n.pc&&n.dashCd<=0,o}}if(e.zone){let t=e.zone,a=.6;if(n.x<t.x0+a||n.x>t.x1-a||n.z<t.z0+a||n.z>t.z1-a){let e=c(r.w/2,n.z<r.h/2?r.h/2-1.6:r.h/2+1.6);return l(e.x,e.z),o.c=i.dodge>.3&&!n.pc&&n.dashCd<=0&&n.burn>u.BURN_TICKS*.5,o}}let f=[...e.players.values()].filter(e=>e.alive&&e.id!==n.id);for(let t of f){let r=e.weapons?.get(t.w)??_;if(!t.w||n.sw>0||b(t,r)?.phase!==`wind`)continue;let s=n.x-t.x,c=n.z-t.z,l=Math.hypot(s,c)||.001;if(l>N(r,t,n)+.4)continue;let u=`sw`+t.id+`:`+(a.t+t.sw);if(a.seen.has(u)||a.seen.set(u,Math.random()<i.dodge*.8?`dodge`:`none`),a.seen.get(u)===`dodge`)return o.mx=s/l,o.mz=c/l,o.c=!n.pc&&n.dashCd<=0,o}let p=je(n,f);if(p&&(a.last?.id===p.o.id&&(a.vel={x:(p.o.x-a.last.x)/t,z:(p.o.z-a.last.z)/t}),a.last={id:p.o.id,x:p.o.x,z:p.o.z}),p&&n.move&&n.sg>=u.SG_MAX&&!n.pq&&a.t%i.think===0&&Math.random()<.2+i.dodge*.6){let e=p.d;({trap:e<4,dazzle:e<u.DAZZLE_R*.8,gust:e<u.GUST_RANGE*.8,spin:e<u.SPIN_R*.9,guard:e<2.4,snack:n.hp<n.maxHp||e<3,zoom:!n.w||e>5,stomp:e<u.STOMP_R*.85,magnet:!n.w||e>3.5,leap:e>2.4&&e<u.LEAP_DIST+1.6})[n.move]&&(o.s=!0)}if(!n.w){let t=je(n,e.bs.filter(e=>e.g));if(p&&p.d<N(d,n,p.o)*.9&&n.sw<=0&&Math.random()<i.dodge)return l(p.o.x,p.o.z,.3),o.a=!n.pa,o;if(t){let e=c(t.o.x,t.o.z);l(e.x,e.z)}else p&&p.d<5&&l(n.x-(p.o.x-n.x),n.z-(p.o.z-n.z));return o}if(!p)return o;let m=n.sh?null:je(n,e.ps??[]);if(m&&(a.taping?p.d>2.2:p.d>3.5&&m.d<7)){a.taping=!0,a.goal=null;let e=c(m.o.x,m.o.z);return l(e.x,e.z),o}a.taping=!1;let h=N(e.weapons?.get(n.w)??_,n,p.o);if(p.d<h*.92)return p.d>.7?l(p.o.x,p.o.z,.4):p.d>.05&&(o.mx=(p.o.x-n.x)/p.d*.2,o.mz=(p.o.z-n.z)/p.d*.2),++a.inRange>i.swingDelay&&(o.a=!n.pa),o;if(a.inRange=0,a.goal||=c(p.o.x,p.o.z),a.t%i.think===0&&(a.goal=c(p.o.x,p.o.z),p.d>2.2&&p.d<i.throwRange&&Ae(n.x,n.z,p.o.x,p.o.z)&&Math.random()<i.throwChance*(i.think/10))){let e=p.d/18,t=p.o.x+a.vel.x*e*i.lead,r=p.o.z+a.vel.z*e*i.lead,s=Math.atan2(r-n.z,t-n.x)+(Math.random()*2-1)*i.aimErr;return a.aim={x:Math.cos(s),z:Math.sin(s)},a.hold=Math.max(1,Math.min(u.MAX_CHARGE,Math.round(p.d/11*u.MAX_CHARGE))),o.mx=a.aim.x*.3,o.mz=a.aim.z*.3,o}return a.goal&&l(a.goal.x,a.goal.z),o}var Ne=()=>globalThis.crypto?.randomUUID?.()??Array.from({length:4},()=>Math.random().toString(36).slice(2,10)).join(``),Pe=90,Fe=15,Ie=()=>Fe*30,Le=[`something yellow`,`the oldest thing in the room`,`something soft`,`something you can eat`,`something with a face`,`the smallest thing you can find`,`something round`,`something that makes a noise`,`something from the kitchen`,`something you wear`,`something older than you`,`something red`,`something that opens`,`the silliest thing you own`,`something with wheels`,`something that smells nice`,`something made of wood`,`something shiny`,`something you love`,`something that is broken`,`something taller than you`,`something you would take on holiday`],Re=1350,ze=2250,Be=360,Ve=4,He=75,Ue=180,We=120,Ge=210,Ke=240,qe=150,Je=180,Ye=330,Xe=2,Ze=4,Qe=27,$e=8,et=4,tt={send(){}},nt=e=>Math.round(e*1e3)/1e3,rt=[`doll`,`doodle`,`stick`],it=()=>_e[Math.floor(Math.random()*_e.length)].id,at=105,ot=4,st=180,ct=90,lt=120,ut=.35,dt=2,ft=[`ready`,`countdown`,`play`,`roundEnd`,`matchEnd`],pt=class{constructor(e){this.code=e,this.players=new Map,this.world={players:this.players,bs:[],ps:[],pins:[],traps:[],zone:null,env:null,nextBid:1,weapons:new Map},this.hist=[],this.world.seen=(e,t)=>this.seenBy(e,t),this.opts={zone:!0,hazards:!0,shortToss:!0},this.playT=0,this.phase=`lobby`,this.timer=0,this.tickN=0,this.nextId=1,this.hostId=0,this.winner=0,this.roundSize=0,this.roundN=0,this.usePhotos=!1,this.waitReady=!1,this.photoAsk=!1,this.tutor=!1,this.stage=null,this.extraEv=[],this.items=new Map,this.analyze=async()=>null,this.photoUrl=(e,t)=>`/api/photo/${this.code}/${e.id}.${t}`}item(e){return this.items.get(e)??ve[e]}get humans(){return[...this.players.values()].filter(e=>e.bot===null)}get empty(){return this.humans.length===0}addPlayer(e,t,n=null){if(this.players.size>=4)return null;let r=new Set([...this.players.values()].map(e=>e.slot)),i=0;for(;r.has(i);)i++;let a=x(this.nextId++,i);return Object.assign(a,{name:t,score:0,conn:e,queue:[],credit:0,seq:0,lastQueued:0,bot:n,gone:!1,ready:!1,token:n===null?Ne():null,ai:null,body:it(),weapon:it(),own:it(),style:rt[i%rt.length],photo:{body:null,weapon:null},shots:{body:0,weapon:0},swapped:{body:!1,weapon:!1}}),this.players.set(a.id,a),!this.hostId&&n===null&&(this.hostId=a.id),this.sendLobby(),a}addBot(e,t){return e!==this.hostId||this.phase!==`lobby`||!P[t]?null:this.addPlayer(tt,P[t].name,t)}removeBot(e,t){e===this.hostId&&this.phase===`lobby`&&this.players.get(t)?.bot!=null&&this.removePlayer(t)}removePlayer(e){if(this.players.delete(e)){if(this.hostId===e&&(this.hostId=(this.humans.find(e=>!e.gone)??this.humans[0])?.id??0),this.roundSize>=2&&this.players.size<2&&ft.includes(this.phase))return this.toLobby();this.sendLobby()}}toLobby(){this.phase=`lobby`,this.world.bs=[],this.sendLobby()}endMatch(e){e===this.hostId&&ft.includes(this.phase)&&this.toLobby()}handover(e){if(this.hostId!==e||!this.players.get(e)?.gone)return;let t=this.humans.find(e=>!e.gone);t&&(this.hostId=t.id,this.sendLobby())}detach(e){let t=this.players.get(e);t&&(t.conn=tt,t.gone=!0,t.queue.length=0,this.sendLobby())}reattach(e,t){let n=this.humans.find(t=>t.token===e);return n?(n.conn=t,n.gone=!1,n.queue.length=0,n):null}pick(e,{item:t,style:n}){let r=this.players.get(e);r&&this.phase===`lobby`&&(ve[t]&&(r.body=t),rt.includes(n)&&(r.style=n),this.sendLobby())}start(e){if(e===this.hostId&&this.phase===`lobby`){this.use();for(let e of this.players.values())e.score=0,e.pready=!1,e.photo={body:null,weapon:null},e.shots={body:0,weapon:0},e.swapped={body:!1,weapon:!1};this.items.clear(),this.roundN=0,this.crown=0,this.usePhotos&&this.humans.length?(this.phase=`photos`,this.timer=ze,this.dare=Le[Math.floor(Math.random()*Le.length)],this.sendLobby()):this.beginMatch()}}submitPhoto(e,t,n,r,i=1){let a=this.players.get(e);if(!a||this.phase!==`photos`||!(t in a.photo)||a.shots[t]>=Ve)return null;a.shots[t]++,a.pready=!1;let o={id:`p${a.id}${t[0]}${a.shots[t]}${Ne().slice(0,6)}`,name:`Looking…`,title:`Looking…`,kind:`star`,material:`plain`,move:`spin`,size:.3,img:n,mask:r,by:a.name,pending:!0};return a.photo[t]&&this.items.delete(a.photo[t]),this.items.set(o.id,o),a.photo[t]=o.id,a.swapped[t]=!1,this.sendLobby(),Promise.resolve(this.analyze(n,t,i)).catch(()=>null).then(e=>{this.items.get(o.id)===o&&(e&&e.ok===!1?(this.items.delete(o.id),a.photo[t]===o.id&&(a.photo[t]=`duck`,a.swapped[t]=!0)):Object.assign(o,{name:e?.name??`Mystery thing`,title:e?.title??`Mystery thing`,kind:e?.kind??`star`,material:e?.material??`plain`,move:e?.move??`spin`,size:e?.size??.3,eyes:e?.eyes??null,pending:!1}),this.sendLobby())}),o.id}photosDone(){return{pending:[...this.items.values()].some(e=>e.pending),allIn:this.humans.every(e=>e.gone||e.photo.body&&e.photo.weapon&&(!this.photoAsk||e.pready))}}beginMatch(){this.use();for(let e of this.items.values())e.pending&&Object.assign(e,{name:`Mystery thing`,title:`Mystery thing`,pending:!1});for(let e of this.players.values())this.usePhotos&&e.bot===null&&(e.body=it(),e.own=it()),e.photo.body&&this.item(e.photo.body)&&(e.body=e.photo.body),e.own=e.photo.weapon&&this.item(e.photo.weapon)?e.photo.weapon:e.own;this.roundN=0,this.firstOut=0,this.beginRound()}beginRound(){this.use(),this.hist=[],this.world.weapons=new Map;let e=[...this.players.values()].sort((e,t)=>e.slot-t.slot),t=e.map(e=>e.own),n=Math.max(0,...e.map(e=>e.score));e.forEach((r,i)=>{this.fixedWeapons||(r.weapon=t[(i+this.roundN)%t.length]),S(r,fe(this.item(r.body).size));let a=ge(this.item(r.weapon).size,this.item(r.weapon).kind,this.item(r.weapon).material);r.move=this.item(r.body).move??null,this.world.weapons.set(r.id,a),C(r),r.am=a.ammo,r.queue.length=0,r.ai=null,r.id===this.firstOut&&e.length>1&&(r.sh=1),e.length>1&&n-r.score>=dt&&(r.maxHp+=1,r.hp=r.maxHp)}),this.firstOut=0,this.roundN++,this.world.bs=[],this.world.ps=[],this.world.critters=[],this.world.hearts=[],this.world.shards=[],this.critterIn=Je,this.world.pins=[],this.world.embers=[],this.emberIn=at,this.fanT=0,this.fanWarn=0,this.world.haz=this.opts.hazards?{fire:s.fire}:null,this.world.traps=[],this.world.zone=null,this.world.env={glue:this.opts.hazards?o:[],slick:this.world.traps,spills:this.opts.hazards?h(ut):[],ice:!1,wind:null},this.frost=ut,this.playT=0,this.zoneF=0,this.ignite=0,this.tapeIn=We,this.pinIn=Ke,this.winner=0,this.roundSize=this.players.size,this.hold=this.holdFor();for(let e of this.players.values())e.go=!1;this.phase=this.waitReady?`ready`:`countdown`,this.timer=this.waitReady?Re:Pe,this.sendLobby()}setReady(e,t){let n=this.players.get(e);n&&(n.ready=!!t)}use(){this.stage&&l(this.stage)}setToss(e,t){e===this.hostId&&this.phase===`lobby`&&(this.opts.shortToss=!!t,this.sendLobby())}chooseStage(e,t){e===this.hostId&&this.phase===`lobby`&&c.includes(t)&&(this.stage=t,this.sendLobby())}emote(e,t){let n=this.players.get(e);!n||this.phase===`lobby`||this.phase===`photos`||!Number.isInteger(t)||t<0||t>7||this.tickN-(n.emoteAt??-99)<30||(n.emoteAt=this.tickN,this.extraEv.push({k:`emote`,id:e,e:t}))}beginTutor(){this.tutor=!0,this.tutorOpts={...this.opts},this.opts={zone:!1,hazards:!1,shortToss:this.opts.shortToss}}tutorStep(e,t){let n=this.players.get(e);this.tutor&&n&&(t===`charge`?n.sg=u.SG_MAX:t===`go`&&(this.tutor=!1,this.opts=this.tutorOpts??this.opts,this.playT=0))}setGo(e){let t=this.players.get(e);t&&this.phase===`ready`&&(t.go=!0)}photoReady(e){let t=this.players.get(e);t&&this.phase===`photos`&&t.photo.body&&t.photo.weapon&&(t.pready=!0,this.sendLobby())}dice(e,t){let n=this.players.get(e);if(!n||this.phase!==`photos`||!(t in n.photo))return;let r=n.photo[t];this.items.has(r)&&this.items.delete(r);let i=it();for(let e=0;e<8&&i===r;e++)i=it();n.photo[t]=i,n.swapped[t]=!1,n.pready=!1,this.sendLobby()}onInput(e,t){let n=this.players.get(e);if(!n)return;let r=T(t);r.seq<=n.lastQueued||(n.lastQueued=r.seq,n.queue.push(r),n.queue.length>$e&&n.queue.shift())}ackInputs(){for(let e of this.players.values())e.queue.length=0,e.seq=e.lastQueued,e.credit=0}seenBy(e,t){let n=e?.viewLag;if(!(n>0))return null;let r=Math.floor(n),i=n-r,a=this.hist,o=a[a.length-1-r]?.get(t.id),s=a[a.length-2-r]?.get(t.id)??o;return o?{x:o.x+(s.x-o.x)*i,z:o.z+(s.z-o.z)*i}:null}stepSim(e){for(let t of this.players.values()){if(t.bot!==null&&t.alive){let e=this.tutor?{mx:0,mz:0,a:!1,b:!1,c:!1,s:!1}:Me(this.world,t,P[t.bot]);e.seq=++t.lastQueued,t.queue=[e]}t.credit=Math.min(t.credit+1,et);let n=t.queue.length>2?2:1;for(;t.queue.length&&t.credit>=1&&n-->0;){t.credit--;let n=t.queue.shift();t.seq=n.seq,n.v!=null&&(t.viewLag=Math.max(0,Math.min(u.REWIND_TICKS,this.tickN-n.v)));let r=t.sw,i=O(t,n,this.world.weapons,this.world.env);t.sw>r&&e.push({k:`swing`,id:t.id}),i&&(this.world.bs.push(k(this.world.nextBid++,t,i,this.world.weapons,!!this.opts.shortToss)),e.push({k:`throw`,id:t.id}))}}if(this.playT++,this.zoneF=this.opts.zone?Math.max(0,Math.min(2,m(this.playT))):0,this.ignite=this.opts.zone?Math.max(0,Math.min(1,(this.playT-(p()-u.IGNITE_TICKS))/u.IGNITE_TICKS)):0,this.world.zone=this.zoneF>0?f(this.zoneF):null,e.push(...ie(this.world)),this.hist.push(new Map([...this.players.values()].map(e=>[e.id,{x:e.x,z:e.z}]))),this.hist.length>u.REWIND_TICKS+2&&this.hist.shift(),this.world.env.slick=this.world.traps,e.push(...re(this.world)),e.push(...oe(this.world)),e.push(...se(this.world)),this.spawnTape(),this.opts.hazards&&(s.pins&&this.spawnPin(),s.critters&&this.spawnCritter(),s.fire&&this.spawnEmber(),s.fan)){let e=this.fanT%st,t=Math.floor(this.fanT/st)%2?-1:1;this.fanT++,this.fanWarn=e>=ct&&e<lt?t:0;let n=Math.min(1,(e-lt+1)/12,(st-e)/12);if(this.world.env.wind=e>=lt?{x:t*u.FAN_PUSH*n,z:0}:null,this.world.env.wind){for(let e of this.world.bs)e.g||(e.vx+=t*.14*n);this.frost=Math.max(0,Math.min(1,this.frost+t*n/40)),this.world.env.spills=h(this.frost),this.world.env.ice=this.frost>.6}}e.push(...ce(this.world))}freeSpot(e,t){let n=this.world.zone??f(0);if(n.x1-n.x0<2.6||n.z1-n.z0<2.6)return null;for(let r=0;r<30;r++){let r=n.x0+1+Math.random()*(n.x1-n.x0-2),i=n.z0+1+Math.random()*(n.z1-n.z0-2);if(!E(r,i,e)&&![...this.players.values()].some(e=>e.alive&&Math.hypot(e.x-r,e.z-i)<t)&&!this.world.env?.glue?.some(e=>Math.hypot(e.x-r,e.z-i)<e.r+.3)&&!(this.world.haz?.fire&&Math.hypot(this.world.haz.fire.x-r,this.world.haz.fire.z-i)<this.world.haz.fire.r+.8))return{x:r,z:i}}return null}spawnEmber(){if(--this.emberIn>0||(this.emberIn=at,this.world.embers.length>=ot))return;let e=[...this.players.values()].filter(e=>e.alive),t=null;if(e.length&&Math.random()<.5){let n=e[Math.floor(Math.random()*e.length)],i=Math.random()*Math.PI*2,a=.4+Math.random()*1.1,o=Math.max(.6,Math.min(r.w-.6,n.x+Math.cos(i)*a)),s=Math.max(.6,Math.min(r.h-.6,n.z+Math.sin(i)*a));E(o,s,.4)||(t={x:o,z:s})}t??=this.freeSpot(.4,0),t&&this.world.embers.push({id:this.world.nextBid++,x:t.x,z:t.z,t:u.EMBER_FLY_TICKS,life:u.EMBER_HOT_TICKS})}backToLobby(e){e===this.hostId&&this.phase===`photos`&&(this.phase=`lobby`,this.sendLobby())}holdFor(){return this.tutor?60:Ie(this.roundN)+(this.roundN===1?le(this.players.size):0)}spawnCritter(){if(--this.critterIn>0||(this.critterIn=Ye,this.world.critters.length>=Xe||this.world.zone))return;let e=s.critters,t=Math.random()<.5?1:-1;this.world.critters.push({id:this.world.nextBid++,x:t>0?-1:r.w+1,z:e[Math.floor(Math.random()*e.length)],vx:t*u.CRITTER_SPEED,r:u.CRITTER_R,cd:0})}spawnPin(){if(--this.pinIn>0||(this.pinIn=qe,this.world.pins.length>=Ze))return;let e=this.freeSpot(.6,2.5);e&&!this.world.pins.some(t=>Math.hypot(t.x-e.x,t.z-e.z)<1.5)&&this.world.pins.push({id:this.world.nextBid++,...e})}spawnTape(){if(this.world.ps.length){this.tapeIn=Ge;return}if(--this.tapeIn>0)return;let e=this.freeSpot(.7,3);e&&this.world.ps.push({id:this.world.nextBid++,...e})}tick(){if(this.phase===`lobby`)return;this.use(),this.tickN++;let e=this.extraEv.splice(0);if(this.phase===`ready`){this.ackInputs(),this.timer--;let e=this.humans.filter(e=>!e.gone),t=e.every(e=>e.ready);this.hold=t?this.hold-1:this.holdFor();let n=this.roundN!==1||this.hold<=Ie(1);(t&&n&&e.every(e=>e.go)||this.hold<=Pe||this.timer<=Pe)&&(this.phase=`countdown`,this.timer=Pe)}else if(this.phase===`photos`){this.ackInputs();let{pending:e,allIn:t}=this.photosDone();this.timer--,(t&&!e||this.timer<=0&&!e||this.timer<=-Be)&&this.beginMatch()}else if(this.phase===`countdown`)this.ackInputs(),--this.timer<=0&&(this.phase=`play`);else if(this.phase===`play`){this.stepSim(e),this.firstOut||=e.find(e=>e.k===`kill`)?.id??0;let t=[...this.players.values()].filter(e=>e.alive&&!(e.gone&&this.roundSize>=3));if(t.length<=+(this.roundSize>=2)){let e=this.roundSize>=2?t[0]:null;this.winner=e?.id??0,this.crown=this.winner,e&&e.score++;let n=e&&e.score>=5;this.phase=n?`matchEnd`:`roundEnd`,this.timer=n?Ue:He}}else if(this.phase===`roundEnd`)!(this.winner&&this.timer>He-Qe)||this.timer%3==0?this.stepSim(e):this.ackInputs(),--this.timer<=0&&this.beginRound();else if(this.phase===`matchEnd`&&(this.ackInputs(),--this.timer<=0)){this.toLobby();return}for(let t of[...e]){let n=t.k===`kill`?this.players.get(t.by):null;n&&n.bot!==null&&Math.random()<.4&&e.push({k:`emote`,id:n.id,e:Math.random()<.5?0:3})}this.broadcast(this.snapshot(e))}snapshot(e){return{t:`s`,n:this.tickN,ph:this.phase,tm:this.timer,win:this.winner,cw:this.crown||0,rn:this.roundN,rl:this.phase===`ready`?Math.max(0,Math.min(this.hold,this.timer)):0,ps:[...this.players.values()].map(e=>({id:e.id,x:nt(e.x),z:nt(e.z),fx:nt(e.fx),fz:nt(e.fz),alive:e.alive,w:e.w,w2:e.w2,am2:e.am2,charge:e.charge,nc:e.nc,dashT:e.dashT,dashCd:e.dashCd,ddx:nt(e.ddx),ddz:nt(e.ddz),vx:nt(e.vx),vz:nt(e.vz),sw:e.sw,pa:e.pa,pc:e.pc,inv:e.inv,hp:e.hp,am:e.am,sh:e.sh,ch:e.ch,qa:e.qa,rd:e.ready||e.bot!==null,go:!!e.go||e.bot!==null,sg:e.sg,st:e.st,tr:e.tr,zt:e.zt,gt:e.gt,sl:e.sl,pq:e.pq,seq:e.seq,sc:e.score,mh:e.maxHp,gone:e.gone||void 0})),bs:this.world.bs.map(e=>({id:e.id,o:e.o,w:e.w,x:nt(e.x),z:nt(e.z),vx:nt(e.vx),vz:nt(e.vz),g:e.g})),tp:this.world.ps.map(e=>({id:e.id,x:nt(e.x),z:nt(e.z)})),tr:this.world.traps.map(e=>({id:e.id,x:nt(e.x),z:nt(e.z),r:e.r,o:e.o})),pn:this.world.pins.map(e=>({id:e.id,x:nt(e.x),z:nt(e.z),f:+(e.fly>0)})),cr:(this.world.critters??[]).map(e=>({id:e.id,x:nt(e.x),z:nt(e.z),d:Math.sign(e.vx)})),ht:(this.world.hearts??[]).map(e=>({id:e.id,x:nt(e.x),z:nt(e.z)})),gl:(this.world.shards??[]).map(e=>({id:e.id,w:e.w,x:nt(e.x),z:nt(e.z)})),em:(this.world.embers??[]).map(e=>({id:e.id,x:nt(e.x),z:nt(e.z),t:e.t,f:+(e.fly>0)})),wd:this.world.env?.wind?nt(this.world.env.wind.x/u.FAN_PUSH):0,ww:this.fanWarn||0,zn:nt(this.zoneF),ig:nt(this.ignite??0),fr:nt(this.frost??0),ev:e}}sendLobby(){this.broadcast({t:`lobby`,code:this.code,host:this.hostId,phase:this.phase,max:4,winScore:5,hazards:this.opts.hazards,toss:!!this.opts.shortToss,ask:this.photoAsk,stage:this.stage??r.stage,dare:this.phase===`photos`?this.dare??null:null,players:[...this.players.values()].map(e=>({id:e.id,name:e.name,slot:e.slot,score:e.score,bot:e.bot,gone:e.gone,body:e.body,weapon:e.weapon,own:e.own,style:e.style,photo:e.photo,swapped:e.swapped,shots:e.shots,pready:!!e.pready})),items:[...this.items.values()].map(e=>({id:e.id,name:e.name,title:e.title,kind:e.kind,material:e.material,move:e.move,size:e.size,eyes:e.eyes??null,by:e.by,pending:e.pending,img:this.photoUrl(e,`jpg`),mask:this.photoUrl(e,`png`)}))})}broadcast(e){let t=JSON.stringify(e);for(let e of this.players.values())e.conn.send(t)}},mt=[`Unidentified Object`,`Some Kind of Thing`,`The Mystery Item`,`Whatever This Is`,`A Bold Choice`,`Found It Like This`],ht=async(e,t,n=1)=>({ok:!0,name:`Mystery thing`,title:mt[Math.floor(Math.random()*mt.length)],size:.12+Math.random()*1.6,kind:n>2.2?`pole`:n<1.3?`hammer`:`star`}),gt=0,_t=class{constructor(){this.handlers={},this.room=null,this.player=null,this.timer=0,this.local=!0}on(e,t){this.handlers[e]=t}async connect(){}isOpen(){return!0}drop(){}reply(e){let t=JSON.parse(JSON.stringify(e));setTimeout(()=>this.handlers[t.t]?.(t),0)}open(e,t,n){this.stop();let r=new pt(`SOLO`);r.analyze=ht,r.waitReady=!0,r.stage=`desk`,r.photoAsk=!0,r.usePhotos=!Number.isInteger(t),n&&Number.isInteger(t)&&r.beginTutor(),r.photoUrl=(e,t)=>t===`jpg`?e.img:e.mask;let i=0,a={send:e=>{if(this.room===r){let t=JSON.parse(e),n=performance.now();i=Math.max(i,n+0+Math.random()*gt*.2),setTimeout(()=>this.handlers[t.t]?.(t),i-n)}}};this.room=r,this.player=r.addPlayer(a,String(e||`Player`).slice(0,12)),this.reply({t:`joined`,id:this.player.id,code:r.code,token:this.player.token,seq:0}),r.sendLobby(),Number.isInteger(t)&&r.addBot(this.player.id,t)&&r.start(this.player.id);let o=1e3/30,s=performance.now()+o;this.timer=setInterval(()=>{let e=performance.now(),t=0;for(;e>=s&&t++<3;)r.tick(),s+=o;e-s>o*5&&(s=e+o)},8)}stop(){clearInterval(this.timer),this.room=null,this.player=null}send(e){let{room:t,player:n}=this;if(e.t===`create`)return this.open(e.name,e.bot,e.tutor);if(e.t===`join`)return this.reply({t:`err`,msg:`Joining a room needs the online version.`});if(e.t===`rejoin`)return this.reply({t:`err`,msg:``,rejoin:!0});t&&(e.t===`in`?t.onInput(n.id,e):e.t===`ready`?t.setReady(n.id,e.ok!==!1):e.t===`go`?t.setGo(n.id):e.t===`tutor`?t.tutorStep(n.id,String(e.step??``)):e.t===`pready`?t.photoReady(n.id):e.t===`stage`?t.chooseStage(n.id,String(e.stage??``)):e.t===`toss`?t.setToss(n.id,!!e.on):e.t===`emote`?t.emote(n.id,e.e):e.t===`dice`?t.dice(n.id,String(e.slot??``)):e.t===`start`?t.start(n.id):e.t===`back`?t.backToLobby(n.id):e.t===`end`?t.endMatch(n.id):e.t===`addbot`?t.addBot(n.id,e.level):e.t===`rmbot`?t.removeBot(n.id,e.id):e.t===`pick`?t.pick(n.id,{item:String(e.item??``),style:String(e.style??``)}):e.t===`leave`&&this.stop())}async submitPhoto(e,t){if(!this.room?.submitPhoto(this.player.id,e,t.img,t.mask,t.elong))throw Error(`No more photos for that slot.`)}},vt=50,yt=class{constructor(){this.stick={id:null,ox:0,oy:0,x:0,y:0},this.keys=new Set,this.keyUser=!1,this.btn={a:{down:!1,latch:!1},b:{down:!1,latch:!1},c:{down:!1,latch:!1},s:{down:!1,latch:!1}};let e=document.getElementById(`stickzone`),t=document.getElementById(`stick`),n=document.getElementById(`knob`),r=(e,t)=>{if(e.pointerType!==`mouse`)return!1;let n=e.button===0?this.btn.a:e.button===2?this.btn.b:null;return n&&(n.down=t,t&&(n.latch=!0),e.preventDefault()),!0},i=document.getElementById(`c`);for(let t of[e,i])t.addEventListener(`pointerdown`,e=>r(e,!0)),t.addEventListener(`pointerup`,e=>r(e,!1)),t.addEventListener(`contextmenu`,e=>e.preventDefault());e.addEventListener(`pointerdown`,r=>{if(r.pointerType===`mouse`)return;this.keyUser=!1;try{e.setPointerCapture(r.pointerId)}catch{}e.classList.add(`held`);let i=Math.max(64,r.clientX),a=Math.max(64,Math.min(innerHeight-64,r.clientY));Object.assign(this.stick,{id:r.pointerId,ox:i,oy:a,x:0,y:0}),t.style.left=i+`px`,t.style.top=a+`px`,n.style.transform=``,t.classList.remove(`hidden`)}),e.addEventListener(`pointermove`,e=>{if(e.pointerId!==this.stick.id)return;let t=e.clientX-this.stick.ox,r=e.clientY-this.stick.oy,i=Math.hypot(t,r);i>vt&&(t*=vt/i,r*=vt/i),this.stick.x=t/vt,this.stick.y=r/vt,n.style.transform=`translate(${t}px, ${r}px)`});let a=n=>{n.pointerId===this.stick.id&&(Object.assign(this.stick,{id:null,x:0,y:0}),t.classList.add(`hidden`),e.classList.remove(`held`))};e.addEventListener(`pointerup`,a),e.addEventListener(`pointercancel`,a),e.addEventListener(`lostpointercapture`,a);let o=()=>{this.stick.id!==null&&a({pointerId:this.stick.id})};addEventListener(`blur`,o),document.addEventListener(`visibilitychange`,o);for(let[e,t]of[[`a`,`btnA`],[`b`,`btnB`],[`c`,`btnC`],[`s`,`btnS`]]){let n=document.getElementById(t),r=this.btn[e];n.addEventListener(`pointerdown`,e=>{e.preventDefault(),n.setPointerCapture(e.pointerId),r.down=!0,r.latch=!0,n.classList.add(`down`)});let i=()=>{r.down=!1,r.off=!1,n.classList.remove(`down`,`off`)};e===`b`&&n.addEventListener(`pointermove`,e=>{if(!r.down||r.off)return;let t=n.getBoundingClientRect();Math.hypot(e.clientX-(t.left+t.width/2),e.clientY-(t.top+t.height/2))>t.width/2+30&&(r.off=!0,n.classList.add(`off`))}),n.addEventListener(`pointerup`,i),n.addEventListener(`pointercancel`,i),n.addEventListener(`contextmenu`,e=>e.preventDefault())}let s={Space:`a`,KeyJ:`a`,KeyK:`b`,KeyE:`b`,ShiftLeft:`c`,ShiftRight:`c`,KeyL:`c`,KeyQ:`s`,KeyF:`s`,KeyI:`s`};addEventListener(`keydown`,e=>{if(e.target instanceof HTMLInputElement||e.repeat)return;this.keys.add(e.code),/^(Key[WASD]|Arrow)/.test(e.code)&&(this.keyUser=!0);let t=s[e.code];t&&(this.btn[t].down=!0,this.btn[t].latch=!0,e.preventDefault())}),addEventListener(`keyup`,e=>{this.keys.delete(e.code);let t=s[e.code];t&&(this.btn[t].down=!1)}),addEventListener(`blur`,()=>{this.keys.clear();for(let e of Object.values(this.btn))e.down=!1})}sample(){let e=this.keys,t=this.stick.x+(e.has(`KeyD`)||e.has(`ArrowRight`)?1:0)-(e.has(`KeyA`)||e.has(`ArrowLeft`)?1:0),n=this.stick.y+(e.has(`KeyS`)||e.has(`ArrowDown`)?1:0)-(e.has(`KeyW`)||e.has(`ArrowUp`)?1:0),r=Math.hypot(t,n);r>1&&(t/=r,n/=r),r<.12&&(t=0,n=0);let{a:i,b:a,c:o,s}=this.btn,c={mx:Math.round(t*100)/100,mz:Math.round(n*100)/100,a:i.down||i.latch,b:a.down||a.latch,c:o.down||o.latch,s:s.down||s.latch};return i.latch=a.latch=o.latch=s.latch=!1,c}},bt=1e3,xt=1001,St=1002,Ct=1003,wt=1004,Tt=1005,Et=1006,Dt=1007,Ot=1008,kt=1009,At=1010,jt=1011,Mt=1012,Nt=1013,Pt=1014,Ft=1015,It=1016,Lt=1017,Rt=1018,zt=1020,Bt=35902,Vt=35899,Ht=1021,Ut=1022,Wt=1023,Gt=1026,Kt=1027,qt=1028,Jt=1029,Yt=1030,Xt=1031,Zt=1033,Qt=33776,$t=33777,en=33778,tn=33779,nn=35840,rn=35841,an=35842,on=35843,sn=36196,cn=37492,ln=37496,un=37488,dn=37489,fn=37490,pn=37491,mn=37808,hn=37809,gn=37810,_n=37811,vn=37812,yn=37813,bn=37814,xn=37815,Sn=37816,Cn=37817,wn=37818,Tn=37819,En=37820,Dn=37821,On=36492,kn=36494,An=36495,jn=36283,Mn=36284,Nn=36285,Pn=36286,Fn=2300,In=2301,Ln=2302,Rn=2303,zn=2400,Bn=2401,Vn=2402,Hn=3200,Un=`srgb`,Wn=`srgb-linear`,Gn=`linear`,Kn=`srgb`,qn=7680,Jn=35044,Yn=2e3;function Xn(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}function Zn(e){return ArrayBuffer.isView(e)&&!(e instanceof DataView)}function Qn(e){return document.createElementNS(`http://www.w3.org/1999/xhtml`,e)}function $n(){let e=Qn(`canvas`);return e.style.display=`block`,e}var er={};function tr(...e){let t=`THREE.`+e.shift();console.log(t,...e)}function nr(e){let t=e[0];if(typeof t==`string`&&t.startsWith(`TSL:`)){let t=e[1];t&&t.isStackTrace?e[0]+=` `+t.getLocation():e[1]=`Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.`}return e}function L(...e){e=nr(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.warn(n.getError(t)):console.warn(t,...e)}}function R(...e){e=nr(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.error(n.getError(t)):console.error(t,...e)}}function rr(...e){let t=e.join(` `);t in er||(er[t]=!0,L(...e))}function ir(e,t,n){return new Promise(function(r,i){function a(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:i();break;case e.TIMEOUT_EXPIRED:setTimeout(a,n);break;default:r()}}setTimeout(a,n)})}var ar={0:0,2:6,4:4,3:5,1:1,6:2,7:7,5:3},or=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n!==void 0&&n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let e=r.indexOf(t);e!==-1&&r.splice(e,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let t=n.slice(0);for(let n=0,r=t.length;n<r;n++)t[n].call(this,e);e.target=null}}},sr=`00.01.02.03.04.05.06.07.08.09.0a.0b.0c.0d.0e.0f.10.11.12.13.14.15.16.17.18.19.1a.1b.1c.1d.1e.1f.20.21.22.23.24.25.26.27.28.29.2a.2b.2c.2d.2e.2f.30.31.32.33.34.35.36.37.38.39.3a.3b.3c.3d.3e.3f.40.41.42.43.44.45.46.47.48.49.4a.4b.4c.4d.4e.4f.50.51.52.53.54.55.56.57.58.59.5a.5b.5c.5d.5e.5f.60.61.62.63.64.65.66.67.68.69.6a.6b.6c.6d.6e.6f.70.71.72.73.74.75.76.77.78.79.7a.7b.7c.7d.7e.7f.80.81.82.83.84.85.86.87.88.89.8a.8b.8c.8d.8e.8f.90.91.92.93.94.95.96.97.98.99.9a.9b.9c.9d.9e.9f.a0.a1.a2.a3.a4.a5.a6.a7.a8.a9.aa.ab.ac.ad.ae.af.b0.b1.b2.b3.b4.b5.b6.b7.b8.b9.ba.bb.bc.bd.be.bf.c0.c1.c2.c3.c4.c5.c6.c7.c8.c9.ca.cb.cc.cd.ce.cf.d0.d1.d2.d3.d4.d5.d6.d7.d8.d9.da.db.dc.dd.de.df.e0.e1.e2.e3.e4.e5.e6.e7.e8.e9.ea.eb.ec.ed.ee.ef.f0.f1.f2.f3.f4.f5.f6.f7.f8.f9.fa.fb.fc.fd.fe.ff`.split(`.`),cr=Math.PI/180,lr=180/Math.PI;function ur(){let e=Math.random()*0xffffffff|0,t=Math.random()*0xffffffff|0,n=Math.random()*0xffffffff|0,r=Math.random()*0xffffffff|0;return(sr[e&255]+sr[e>>8&255]+sr[e>>16&255]+sr[e>>24&255]+`-`+sr[t&255]+sr[t>>8&255]+`-`+sr[t>>16&15|64]+sr[t>>24&255]+`-`+sr[n&63|128]+sr[n>>8&255]+`-`+sr[n>>16&255]+sr[n>>24&255]+sr[r&255]+sr[r>>8&255]+sr[r>>16&255]+sr[r>>24&255]).toLowerCase()}function dr(e,t,n){return Math.max(t,Math.min(n,e))}function fr(e,t){return(e%t+t)%t}function pr(e,t,n){return(1-n)*e+n*t}function mr(e){return 2**Math.floor(Math.log(e)/Math.LN2)}function hr(e){switch(e.constructor){case Uint32Array:return 0xffffffff;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 0x7fffffff;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function gr(e,t){if(t.constructor===Float32Array)return e;let n=hr(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.max(e/n,-1)}function _r(e,t){if(t.constructor===Float32Array)return e;let n=hr(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.round(e*n)}var z=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw Error(`THREE.Vector2: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw Error(`THREE.Vector2: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=dr(this.x,e.x,t.x),this.y=dr(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=dr(this.x,e,t),this.y=dr(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(dr(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(dr(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),i=this.x-e.x,a=this.y-e.y;return this.x=i*n-a*r+e.x,this.y=i*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},vr=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,i,a,o){let s=n[r+0],c=n[r+1],l=n[r+2],u=n[r+3],d=i[a+0],f=i[a+1],p=i[a+2],m=i[a+3];if(u!==m||s!==d||c!==f||l!==p){let e=s*d+c*f+l*p+u*m;e<0&&(d=-d,f=-f,p=-p,m=-m,e=-e);let t=1-o;if(e<.9995){let n=Math.acos(e),r=Math.sin(n);t=Math.sin(t*n)/r,o=Math.sin(o*n)/r,s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o}else{s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o;let e=1/Math.sqrt(s*s+c*c+l*l+u*u);s*=e,c*=e,l*=e,u*=e}}e[t]=s,e[t+1]=c,e[t+2]=l,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,r,i,a){let o=n[r],s=n[r+1],c=n[r+2],l=n[r+3],u=i[a],d=i[a+1],f=i[a+2],p=i[a+3];return e[t]=o*p+l*u+s*f-c*d,e[t+1]=s*p+l*d+c*u-o*f,e[t+2]=c*p+l*f+o*d-s*u,e[t+3]=l*p-o*u-s*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,i=e._z,a=e._order,o=Math.cos,s=Math.sin,c=o(n/2),l=o(r/2),u=o(i/2),d=s(n/2),f=s(r/2),p=s(i/2);switch(a){case`XYZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`YXZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`ZXY`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`ZYX`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`YZX`:this._x=d*l*u+c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u-d*f*p;break;case`XZY`:this._x=d*l*u-c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u+d*f*p;break;default:L(`Quaternion: .setFromEuler() encountered an unknown order: `+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],i=t[8],a=t[1],o=t[5],s=t[9],c=t[2],l=t[6],u=t[10],d=n+o+u;if(d>0){let e=.5/Math.sqrt(d+1);this._w=.25/e,this._x=(l-s)*e,this._y=(i-c)*e,this._z=(a-r)*e}else if(n>o&&n>u){let e=2*Math.sqrt(1+n-o-u);this._w=(l-s)/e,this._x=.25*e,this._y=(r+a)/e,this._z=(i+c)/e}else if(o>u){let e=2*Math.sqrt(1+o-n-u);this._w=(i-c)/e,this._x=(r+a)/e,this._y=.25*e,this._z=(s+l)/e}else{let e=2*Math.sqrt(1+u-n-o);this._w=(a-r)/e,this._x=(i+c)/e,this._y=(s+l)/e,this._z=.25*e}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(dr(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x*=e,this._y*=e,this._z*=e,this._w*=e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=t._x,s=t._y,c=t._z,l=t._w;return this._x=n*l+a*o+r*c-i*s,this._y=r*l+a*s+i*o-n*c,this._z=i*l+a*c+n*s-r*o,this._w=a*l-n*o-r*s-i*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,r=-r,i=-i,a=-a,o=-o);let s=1-t;if(o<.9995){let e=Math.acos(o),c=Math.sin(e);s=Math.sin(s*e)/c,t=Math.sin(t*e)/c,this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this._onChangeCallback()}else this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),i=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),i*Math.sin(t),i*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},B=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw Error(`THREE.Vector3: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error(`THREE.Vector3: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(br.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(br.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6]*r,this.y=i[1]*t+i[4]*n+i[7]*r,this.z=i[2]*t+i[5]*n+i[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=e.elements,a=1/(i[3]*t+i[7]*n+i[11]*r+i[15]);return this.x=(i[0]*t+i[4]*n+i[8]*r+i[12])*a,this.y=(i[1]*t+i[5]*n+i[9]*r+i[13])*a,this.z=(i[2]*t+i[6]*n+i[10]*r+i[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,i=e.x,a=e.y,o=e.z,s=e.w,c=2*(a*r-o*n),l=2*(o*t-i*r),u=2*(i*n-a*t);return this.x=t+s*c+a*u-o*l,this.y=n+s*l+o*c-i*u,this.z=r+s*u+i*l-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[4]*n+i[8]*r,this.y=i[1]*t+i[5]*n+i[9]*r,this.z=i[2]*t+i[6]*n+i[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=dr(this.x,e.x,t.x),this.y=dr(this.y,e.y,t.y),this.z=dr(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=dr(this.x,e,t),this.y=dr(this.y,e,t),this.z=dr(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(dr(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,i=e.z,a=t.x,o=t.y,s=t.z;return this.x=r*s-i*o,this.y=i*a-n*s,this.z=n*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return yr.copy(this).projectOnVector(e),this.sub(yr)}reflect(e){return this.sub(yr.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(dr(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},yr=new B,br=new vr,V=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,r,i,a,o,s,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c)}set(e,t,n,r,i,a,o,s,c){let l=this.elements;return l[0]=e,l[1]=r,l[2]=o,l[3]=t,l[4]=i,l[5]=s,l[6]=n,l[7]=a,l[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[3],s=n[6],c=n[1],l=n[4],u=n[7],d=n[2],f=n[5],p=n[8],m=r[0],h=r[3],g=r[6],_=r[1],v=r[4],y=r[7],b=r[2],x=r[5],S=r[8];return i[0]=a*m+o*_+s*b,i[3]=a*h+o*v+s*x,i[6]=a*g+o*y+s*S,i[1]=c*m+l*_+u*b,i[4]=c*h+l*v+u*x,i[7]=c*g+l*y+u*S,i[2]=d*m+f*_+p*b,i[5]=d*h+f*v+p*x,i[8]=d*g+f*y+p*S,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8];return t*a*l-t*o*c-n*i*l+n*o*s+r*i*c-r*a*s}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=l*a-o*c,d=o*s-l*i,f=c*i-a*s,p=t*u+n*d+r*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/p;return e[0]=u*m,e[1]=(r*c-l*n)*m,e[2]=(o*n-r*a)*m,e[3]=d*m,e[4]=(l*t-r*s)*m,e[5]=(r*i-o*t)*m,e[6]=f*m,e[7]=(n*s-c*t)*m,e[8]=(a*t-n*i)*m,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,i,a,o){let s=Math.cos(i),c=Math.sin(i);return this.set(n*s,n*c,-n*(s*a+c*o)+a+e,-r*c,r*s,-r*(-c*a+s*o)+o+t,0,0,1),this}scale(e,t){return rr(`Matrix3: .scale() is deprecated. Use .makeScale() instead.`),this.premultiply(xr.makeScale(e,t)),this}rotate(e){return rr(`Matrix3: .rotate() is deprecated. Use .makeRotation() instead.`),this.premultiply(xr.makeRotation(-e)),this}translate(e,t){return rr(`Matrix3: .translate() is deprecated. Use .makeTranslation() instead.`),this.premultiply(xr.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<9;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},xr=new V,Sr=new V().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Cr=new V().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function wr(){let e={enabled:!0,workingColorSpace:Wn,spaces:{},convert:function(e,t,n){return this.enabled===!1||t===n||!t||!n||(this.spaces[t].transfer===`srgb`&&(e.r=Er(e.r),e.g=Er(e.g),e.b=Er(e.b)),this.spaces[t].primaries!==this.spaces[n].primaries&&(e.applyMatrix3(this.spaces[t].toXYZ),e.applyMatrix3(this.spaces[n].fromXYZ)),this.spaces[n].transfer===`srgb`&&(e.r=Dr(e.r),e.g=Dr(e.g),e.b=Dr(e.b))),e},workingToColorSpace:function(e,t){return this.convert(e,this.workingColorSpace,t)},colorSpaceToWorking:function(e,t){return this.convert(e,t,this.workingColorSpace)},getPrimaries:function(e){return this.spaces[e].primaries},getTransfer:function(e){return e===``?Gn:this.spaces[e].transfer},getToneMappingMode:function(e){return this.spaces[e].outputColorSpaceConfig.toneMappingMode||`standard`},getLuminanceCoefficients:function(e,t=this.workingColorSpace){return e.fromArray(this.spaces[t].luminanceCoefficients)},define:function(e){Object.assign(this.spaces,e)},_getMatrix:function(e,t,n){return e.copy(this.spaces[n].fromXYZ).multiply(this.spaces[t].toXYZ)},_getDrawingBufferColorSpace:function(e){return this.spaces[e].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(e=this.workingColorSpace){return this.spaces[e].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],r=[.3127,.329];return e.define({[Wn]:{primaries:t,whitePoint:r,transfer:Gn,toXYZ:Sr,fromXYZ:Cr,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:Un},outputColorSpaceConfig:{drawingBufferColorSpace:Un}},[Un]:{primaries:t,whitePoint:r,transfer:Kn,toXYZ:Sr,fromXYZ:Cr,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:Un}}}),e}var Tr=wr();function Er(e){return e<.04045?e*.0773993808:(e*.9478672986+.0521327014)**2.4}function Dr(e){return e<.0031308?e*12.92:1.055*e**.41666-.055}var Or,kr=class{static getDataURL(e,t=`image/png`){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>`u`)return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Or===void 0&&(Or=Qn(`canvas`)),Or.width=e.width,Or.height=e.height;let t=Or.getContext(`2d`);e instanceof ImageData?t.putImageData(e,0,0):t.drawImage(e,0,0,e.width,e.height),n=Or}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap){let t=Qn(`canvas`);t.width=e.width,t.height=e.height;let n=t.getContext(`2d`);n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),i=r.data;for(let e=0;e<i.length;e++)i[e]=Er(i[e]/255)*255;return n.putImageData(r,0,0),t}if(e.data){let t=e.data.slice(0);for(let e=0;e<t.length;e++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[e]=Math.floor(Er(t[e]/255)*255):t[e]=Er(t[e]);return{data:t,width:e.width,height:e.height}}return L(`ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied.`),e}},Ar=0,jr=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Ar++}),this.uuid=ur(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<`u`&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<`u`&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t===null?e.set(0,0,0):e.set(t.width||0,t.height||0,t.depth||0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:``},r=this.data;if(r!==null){let e;if(Array.isArray(r)){e=[];for(let t=0,n=r.length;t<n;t++)r[t].isDataTexture?e.push(Mr(r[t].image)):e.push(Mr(r[t]))}else e=Mr(r);n.url=e}return t||(e.images[this.uuid]=n),n}};function Mr(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap?kr.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(L(`Texture: Unable to serialize Texture.`),{})}var Nr=0,Pr=new B,Fr=class e extends or{constructor(t=e.DEFAULT_IMAGE,n=e.DEFAULT_MAPPING,r=xt,i=xt,a=Et,o=Ot,s=Wt,c=kt,l=e.DEFAULT_ANISOTROPY,u=``){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Nr++}),this.uuid=ur(),this.name=``,this.source=new jr(t),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=r,this.wrapT=i,this.magFilter=a,this.minFilter=o,this.anisotropy=l,this.format=s,this.internalFormat=null,this.type=c,this.offset=new z(0,0),this.repeat=new z(1,1),this.center=new z(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new V,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Pr).x}get height(){return this.source.getSize(Pr).y}get depth(){return this.source.getSize(Pr).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){L(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?L(`Texture.setValues(): property '${t}' does not exist.`):r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:`Texture`,generator:`Texture.toJSON`},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:`dispose`})}transformUv(e){if(this.mapping!==300)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case bt:e.x-=Math.floor(e.x);break;case xt:e.x=e.x<0?0:1;break;case St:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x-=Math.floor(e.x)}if(e.y<0||e.y>1)switch(this.wrapT){case bt:e.y-=Math.floor(e.y);break;case xt:e.y=e.y<0?0:1;break;case St:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y-=Math.floor(e.y)}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Fr.DEFAULT_IMAGE=null,Fr.DEFAULT_MAPPING=300,Fr.DEFAULT_ANISOTROPY=1;var Ir=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,r=1){this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw Error(`THREE.Vector4: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error(`THREE.Vector4: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w===void 0?1:e.w,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*i,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*i,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*i,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*i,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,r,i,a=.01,o=.1,s=e.elements,c=s[0],l=s[4],u=s[8],d=s[1],f=s[5],p=s[9],m=s[2],h=s[6],g=s[10];if(Math.abs(l-d)<a&&Math.abs(u-m)<a&&Math.abs(p-h)<a){if(Math.abs(l+d)<o&&Math.abs(u+m)<o&&Math.abs(p+h)<o&&Math.abs(c+f+g-3)<o)return this.set(1,0,0,0),this;t=Math.PI;let e=(c+1)/2,s=(f+1)/2,_=(g+1)/2,v=(l+d)/4,y=(u+m)/4,b=(p+h)/4;return e>s&&e>_?e<a?(n=0,r=.707106781,i=.707106781):(n=Math.sqrt(e),r=v/n,i=y/n):s>_?s<a?(n=.707106781,r=0,i=.707106781):(r=Math.sqrt(s),n=v/r,i=b/r):_<a?(n=.707106781,r=.707106781,i=0):(i=Math.sqrt(_),n=y/i,r=b/i),this.set(n,r,i,t),this}let _=Math.sqrt((h-p)*(h-p)+(u-m)*(u-m)+(d-l)*(d-l));return Math.abs(_)<.001&&(_=1),this.x=(h-p)/_,this.y=(u-m)/_,this.z=(d-l)/_,this.w=Math.acos((c+f+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=dr(this.x,e.x,t.x),this.y=dr(this.y,e.y,t.y),this.z=dr(this.z,e.z,t.z),this.w=dr(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=dr(this.x,e,t),this.y=dr(this.y,e,t),this.z=dr(this.z,e,t),this.w=dr(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(dr(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Lr=class extends or{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Et,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Ir(0,0,e,t),this.scissorTest=!1,this.viewport=new Ir(0,0,e,t),this.textures=[];let r=n.count;for(let i=0;i<r;i++)this.textures[i]=new Fr({width:e,height:t,depth:n.depth}),this.textures[i].isRenderTargetTexture=!0,this.textures[i].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:Et,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let e=0;e<this.textures.length;e++)this.textures[e].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,i=this.textures.length;r<i;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=n,this.textures[r].isData3DTexture!==!0&&(this.textures[r].isArrayTexture=this.textures[r].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let n=Object.assign({},e.textures[t].image);this.textures[t].source=new jr(n)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null){if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture}else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:`dispose`})}},Rr=class extends Lr{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},zr=class extends Fr{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=Ct,this.minFilter=Ct,this.wrapR=xt,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},Br=class extends Fr{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=Ct,this.minFilter=Ct,this.wrapR=xt,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}},Vr=class e{static{this.prototype.isMatrix4=!0}constructor(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h)}set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=r,g[1]=i,g[5]=a,g[9]=o,g[13]=s,g[2]=c,g[6]=l,g[10]=u,g[14]=d,g[3]=f,g[7]=p,g[11]=m,g[15]=h,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new e().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,r=1/Hr.setFromMatrixColumn(e,0).length(),i=1/Hr.setFromMatrixColumn(e,1).length(),a=1/Hr.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*i,t[5]=n[5]*i,t[6]=n[6]*i,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,i=e.z,a=Math.cos(n),o=Math.sin(n),s=Math.cos(r),c=Math.sin(r),l=Math.cos(i),u=Math.sin(i);if(e.order===`XYZ`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=-s*u,t[8]=c,t[1]=n+r*c,t[5]=e-i*c,t[9]=-o*s,t[2]=i-e*c,t[6]=r+n*c,t[10]=a*s}else if(e.order===`YXZ`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e+i*o,t[4]=r*o-n,t[8]=a*c,t[1]=a*u,t[5]=a*l,t[9]=-o,t[2]=n*o-r,t[6]=i+e*o,t[10]=a*s}else if(e.order===`ZXY`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e-i*o,t[4]=-a*u,t[8]=r+n*o,t[1]=n+r*o,t[5]=a*l,t[9]=i-e*o,t[2]=-a*c,t[6]=o,t[10]=a*s}else if(e.order===`ZYX`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=r*c-n,t[8]=e*c+i,t[1]=s*u,t[5]=i*c+e,t[9]=n*c-r,t[2]=-c,t[6]=o*s,t[10]=a*s}else if(e.order===`YZX`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=i-e*u,t[8]=r*u+n,t[1]=u,t[5]=a*l,t[9]=-o*l,t[2]=-c*l,t[6]=n*u+r,t[10]=e-i*u}else if(e.order===`XZY`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=-u,t[8]=c*l,t[1]=e*u+i,t[5]=a*l,t[9]=n*u-r,t[2]=r*u-n,t[6]=o*l,t[10]=i*u+e}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Wr,e,Gr)}lookAt(e,t,n){let r=this.elements;return Jr.subVectors(e,t),Jr.lengthSq()===0&&(Jr.z=1),Jr.normalize(),Kr.crossVectors(n,Jr),Kr.lengthSq()===0&&(Math.abs(n.z)===1?Jr.x+=1e-4:Jr.z+=1e-4,Jr.normalize(),Kr.crossVectors(n,Jr)),Kr.normalize(),qr.crossVectors(Jr,Kr),r[0]=Kr.x,r[4]=qr.x,r[8]=Jr.x,r[1]=Kr.y,r[5]=qr.y,r[9]=Jr.y,r[2]=Kr.z,r[6]=qr.z,r[10]=Jr.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[4],s=n[8],c=n[12],l=n[1],u=n[5],d=n[9],f=n[13],p=n[2],m=n[6],h=n[10],g=n[14],_=n[3],v=n[7],y=n[11],b=n[15],x=r[0],S=r[4],C=r[8],w=r[12],T=r[1],E=r[5],D=r[9],O=r[13],k=r[2],A=r[6],j=r[10],M=r[14],N=r[3],ee=r[7],te=r[11],ne=r[15];return i[0]=a*x+o*T+s*k+c*N,i[4]=a*S+o*E+s*A+c*ee,i[8]=a*C+o*D+s*j+c*te,i[12]=a*w+o*O+s*M+c*ne,i[1]=l*x+u*T+d*k+f*N,i[5]=l*S+u*E+d*A+f*ee,i[9]=l*C+u*D+d*j+f*te,i[13]=l*w+u*O+d*M+f*ne,i[2]=p*x+m*T+h*k+g*N,i[6]=p*S+m*E+h*A+g*ee,i[10]=p*C+m*D+h*j+g*te,i[14]=p*w+m*O+h*M+g*ne,i[3]=_*x+v*T+y*k+b*N,i[7]=_*S+v*E+y*A+b*ee,i[11]=_*C+v*D+y*j+b*te,i[15]=_*w+v*O+y*M+b*ne,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[12],a=e[1],o=e[5],s=e[9],c=e[13],l=e[2],u=e[6],d=e[10],f=e[14],p=e[3],m=e[7],h=e[11],g=e[15],_=s*f-c*d,v=o*f-c*u,y=o*d-s*u,b=a*f-c*l,x=a*d-s*l,S=a*u-o*l;return t*(m*_-h*v+g*y)-n*(p*_-h*b+g*x)+r*(p*v-m*b+g*S)-i*(p*y-m*x+h*S)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[1],a=e[5],o=e[9],s=e[2],c=e[6],l=e[10];return t*(a*l-o*c)-n*(i*l-o*s)+r*(i*c-a*s)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=e[9],d=e[10],f=e[11],p=e[12],m=e[13],h=e[14],g=e[15],_=t*o-n*a,v=t*s-r*a,y=t*c-i*a,b=n*s-r*o,x=n*c-i*o,S=r*c-i*s,C=l*m-u*p,w=l*h-d*p,T=l*g-f*p,E=u*h-d*m,D=u*g-f*m,O=d*g-f*h,k=_*O-v*D+y*E+b*T-x*w+S*C;if(k===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/k;return e[0]=(o*O-s*D+c*E)*A,e[1]=(r*D-n*O-i*E)*A,e[2]=(m*S-h*x+g*b)*A,e[3]=(d*x-u*S-f*b)*A,e[4]=(s*T-a*O-c*w)*A,e[5]=(t*O-r*T+i*w)*A,e[6]=(h*y-p*S-g*v)*A,e[7]=(l*S-d*y+f*v)*A,e[8]=(a*D-o*T+c*C)*A,e[9]=(n*T-t*D-i*C)*A,e[10]=(p*x-m*y+g*_)*A,e[11]=(u*y-l*x-f*_)*A,e[12]=(o*w-a*E-s*C)*A,e[13]=(t*E-n*w+r*C)*A,e[14]=(m*v-p*b-h*_)*A,e[15]=(l*b-u*v+d*_)*A,this}scale(e){let t=this.elements,n=e.x,r=e.y,i=e.z;return t[0]*=n,t[4]*=r,t[8]*=i,t[1]*=n,t[5]*=r,t[9]*=i,t[2]*=n,t[6]*=r,t[10]*=i,t[3]*=n,t[7]*=r,t[11]*=i,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),i=1-n,a=e.x,o=e.y,s=e.z,c=i*a,l=i*o;return this.set(c*a+n,c*o-r*s,c*s+r*o,0,c*o+r*s,l*o+n,l*s-r*a,0,c*s-r*o,l*s+r*a,i*s*s+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,i,a){return this.set(1,n,i,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,i=t._x,a=t._y,o=t._z,s=t._w,c=i+i,l=a+a,u=o+o,d=i*c,f=i*l,p=i*u,m=a*l,h=a*u,g=o*u,_=s*c,v=s*l,y=s*u,b=n.x,x=n.y,S=n.z;return r[0]=(1-(m+g))*b,r[1]=(f+y)*b,r[2]=(p-v)*b,r[3]=0,r[4]=(f-y)*x,r[5]=(1-(d+g))*x,r[6]=(h+_)*x,r[7]=0,r[8]=(p+v)*S,r[9]=(h-_)*S,r[10]=(1-(d+m))*S,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let i=this.determinantAffine();if(i===0)return n.set(1,1,1),t.identity(),this;let a=Hr.set(r[0],r[1],r[2]).length(),o=Hr.set(r[4],r[5],r[6]).length(),s=Hr.set(r[8],r[9],r[10]).length();i<0&&(a=-a),Ur.copy(this);let c=1/a,l=1/o,u=1/s;return Ur.elements[0]*=c,Ur.elements[1]*=c,Ur.elements[2]*=c,Ur.elements[4]*=l,Ur.elements[5]*=l,Ur.elements[6]*=l,Ur.elements[8]*=u,Ur.elements[9]*=u,Ur.elements[10]*=u,t.setFromRotationMatrix(Ur),n.x=a,n.y=o,n.z=s,this}makePerspective(e,t,n,r,i,a,o=Yn,s=!1){let c=this.elements,l=2*i/(t-e),u=2*i/(n-r),d=(t+e)/(t-e),f=(n+r)/(n-r),p,m;if(s)p=i/(a-i),m=a*i/(a-i);else if(o===2e3)p=-(a+i)/(a-i),m=-2*a*i/(a-i);else if(o===2001)p=-a/(a-i),m=-a*i/(a-i);else throw Error(`THREE.Matrix4.makePerspective(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,i,a,o=Yn,s=!1){let c=this.elements,l=2/(t-e),u=2/(n-r),d=-(t+e)/(t-e),f=-(n+r)/(n-r),p,m;if(s)p=1/(a-i),m=a/(a-i);else if(o===2e3)p=-2/(a-i),m=-(a+i)/(a-i);else if(o===2001)p=-1/(a-i),m=-i/(a-i);else throw Error(`THREE.Matrix4.makeOrthographic(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<16;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Hr=new B,Ur=new Vr,Wr=new B(0,0,0),Gr=new B(1,1,1),Kr=new B,qr=new B,Jr=new B,Yr=new Vr,Xr=new vr,Zr=class e{constructor(t=0,n=0,r=0,i=e.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=n,this._z=r,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,i=r[0],a=r[4],o=r[8],s=r[1],c=r[5],l=r[9],u=r[2],d=r[6],f=r[10];switch(t){case`XYZ`:this._y=Math.asin(dr(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-l,f),this._z=Math.atan2(-a,i)):(this._x=Math.atan2(d,c),this._z=0);break;case`YXZ`:this._x=Math.asin(-dr(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(s,c)):(this._y=Math.atan2(-u,i),this._z=0);break;case`ZXY`:this._x=Math.asin(dr(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(s,i));break;case`ZYX`:this._y=Math.asin(-dr(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(s,i)):(this._x=0,this._z=Math.atan2(-a,c));break;case`YZX`:this._z=Math.asin(dr(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(-l,c),this._y=Math.atan2(-u,i)):(this._x=0,this._y=Math.atan2(o,f));break;case`XZY`:this._z=Math.asin(-dr(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,i)):(this._x=Math.atan2(-l,f),this._y=0);break;default:L(`Euler: .setFromRotationMatrix() encountered an unknown order: `+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Yr.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Yr,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Xr.setFromEuler(this),this.setFromQuaternion(Xr,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Zr.DEFAULT_ORDER=`XYZ`;var Qr=class{constructor(){this.mask=1}set(e){this.mask=1<<e>>>0}enable(e){this.mask|=1<<e}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e}disable(e){this.mask&=~(1<<e)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return!!(this.mask&1<<e)}},$r=0,ei=new B,ti=new vr,ni=new Vr,ri=new B,ii=new B,ai=new B,oi=new vr,si=new B(1,0,0),ci=new B(0,1,0),li=new B(0,0,1),ui={type:`added`},di={type:`removed`},fi={type:`childadded`,child:null},pi={type:`childremoved`,child:null},mi=class e extends or{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:$r++}),this.uuid=ur(),this.name=``,this.type=`Object3D`,this.parent=null,this.children=[],this.up=e.DEFAULT_UP.clone();let t=new B,n=new Zr,r=new vr,i=new B(1,1,1);function a(){r.setFromEuler(n,!1)}function o(){n.setFromQuaternion(r,void 0,!1)}n._onChange(a),r._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new Vr},normalMatrix:{value:new V}}),this.matrix=new Vr,this.matrixWorld=new Vr,this.matrixAutoUpdate=e.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=e.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Qr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return ti.setFromAxisAngle(e,t),this.quaternion.multiply(ti),this}rotateOnWorldAxis(e,t){return ti.setFromAxisAngle(e,t),this.quaternion.premultiply(ti),this}rotateX(e){return this.rotateOnAxis(si,e)}rotateY(e){return this.rotateOnAxis(ci,e)}rotateZ(e){return this.rotateOnAxis(li,e)}translateOnAxis(e,t){return ei.copy(e).applyQuaternion(this.quaternion),this.position.add(ei.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(si,e)}translateY(e){return this.translateOnAxis(ci,e)}translateZ(e){return this.translateOnAxis(li,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(ni.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?ri.copy(e):ri.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),ii.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ni.lookAt(ii,ri,this.up):ni.lookAt(ri,ii,this.up),this.quaternion.setFromRotationMatrix(ni),r&&(ni.extractRotation(r.matrixWorld),ti.setFromRotationMatrix(ni),this.quaternion.premultiply(ti.invert()))}add(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return e===this?(R(`Object3D.add: object can't be added as a child of itself.`,e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(ui),fi.child=e,this.dispatchEvent(fi),fi.child=null):R(`Object3D.add: object not an instance of THREE.Object3D.`,e),this)}remove(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.remove(arguments[e]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(di),pi.child=e,this.dispatchEvent(pi),pi.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),ni.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),ni.multiply(e.parent.matrixWorld)),e.applyMatrix4(ni),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(ui),fi.child=e,this.dispatchEvent(fi),fi.child=null,this}getObjectById(e){return this.getObjectByProperty(`id`,e)}getObjectByName(e){return this.getObjectByProperty(`name`,e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let i=0,a=r.length;i<a;i++)r[i].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ii,e,ai),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ii,oi,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,r=e.z,i=this.matrix.elements;i[12]+=t-i[0]*t-i[4]*n-i[8]*r,i[13]+=n-i[1]*t-i[5]*n-i[9]*r,i[14]+=r-i[2]*t-i[6]*n-i[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let e=this.children;for(let t=0,r=e.length;t<r;t++)e[t].updateWorldMatrix(!1,!0,n)}}toJSON(e){let t=e===void 0||typeof e==`string`,n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:`Object`,generator:`Object3D.toJSON`});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(r.type=`InstancedMesh`,r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type=`BatchedMesh`,r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(e=>({...e,boundingBox:e.boundingBox?e.boundingBox.toJSON():void 0,boundingSphere:e.boundingSphere?e.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(e=>({...e})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function i(t,n){return t[n.uuid]===void 0&&(t[n.uuid]=n.toJSON(e)),n.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=i(e.geometries,this.geometry);let t=this.geometry.parameters;if(t!==void 0&&t.shapes!==void 0){let n=t.shapes;if(Array.isArray(n))for(let t=0,r=n.length;t<r;t++){let r=n[t];i(e.shapes,r)}else i(e.shapes,n)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(i(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0){if(Array.isArray(this.material)){let t=[];for(let n=0,r=this.material.length;n<r;n++)t.push(i(e.materials,this.material[n]));r.material=t}else r.material=i(e.materials,this.material)}if(this.children.length>0){r.children=[];for(let t=0;t<this.children.length;t++)r.children.push(this.children[t].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let t=0;t<this.animations.length;t++){let n=this.animations[t];r.animations.push(i(e.animations,n))}}if(t){let t=a(e.geometries),r=a(e.materials),i=a(e.textures),o=a(e.images),s=a(e.shapes),c=a(e.skeletons),l=a(e.animations),u=a(e.nodes);t.length>0&&(n.geometries=t),r.length>0&&(n.materials=r),i.length>0&&(n.textures=i),o.length>0&&(n.images=o),s.length>0&&(n.shapes=s),c.length>0&&(n.skeletons=c),l.length>0&&(n.animations=l),u.length>0&&(n.nodes=u)}return n.object=r,n;function a(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot===null?null:e.pivot.clone(),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let t=0;t<e.children.length;t++){let n=e.children[t];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:`dispose`})}};mi.DEFAULT_UP=new B(0,1,0),mi.DEFAULT_MATRIX_AUTO_UPDATE=!0,mi.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var hi=class extends mi{constructor(){super(),this.isGroup=!0,this.type=`Group`}},gi={type:`move`},_i=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new hi,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new hi,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new B,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new B),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new hi,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new B,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new B,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:`connected`,data:e}),this}disconnect(e){return this.dispatchEvent({type:`disconnected`,data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,i=null,a=null,o=this._targetRay,s=this._grip,c=this._hand;if(e&&t.session.visibilityState!==`visible-blurred`){if(c&&e.hand){a=!0;for(let r of e.hand.values()){let e=t.getJointPose(r,n),i=this._getHandJoint(c,r);e!==null&&(i.matrix.fromArray(e.transform.matrix),i.matrix.decompose(i.position,i.quaternion,i.scale),i.matrixWorldNeedsUpdate=!0,i.jointRadius=e.radius),i.visible=e!==null}let r=c.joints[`index-finger-tip`],i=c.joints[`thumb-tip`],o=r.position.distanceTo(i.position);c.inputState.pinching&&o>.025?(c.inputState.pinching=!1,this.dispatchEvent({type:`pinchend`,handedness:e.handedness,target:this})):!c.inputState.pinching&&o<=.015&&(c.inputState.pinching=!0,this.dispatchEvent({type:`pinchstart`,handedness:e.handedness,target:this}))}else s!==null&&e.gripSpace&&(i=t.getPose(e.gripSpace,n),i!==null&&(s.matrix.fromArray(i.transform.matrix),s.matrix.decompose(s.position,s.quaternion,s.scale),s.matrixWorldNeedsUpdate=!0,i.linearVelocity?(s.hasLinearVelocity=!0,s.linearVelocity.copy(i.linearVelocity)):s.hasLinearVelocity=!1,i.angularVelocity?(s.hasAngularVelocity=!0,s.angularVelocity.copy(i.angularVelocity)):s.hasAngularVelocity=!1,s.eventsEnabled&&s.dispatchEvent({type:`gripUpdated`,data:e,target:this})));o!==null&&(r=t.getPose(e.targetRaySpace,n),r===null&&i!==null&&(r=i),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(gi)))}return o!==null&&(o.visible=r!==null),s!==null&&(s.visible=i!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new hi;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},vi={aliceblue:0xf0f8ff,antiquewhite:0xfaebd7,aqua:65535,aquamarine:8388564,azure:0xf0ffff,beige:0xf5f5dc,bisque:0xffe4c4,black:0,blanchedalmond:0xffebcd,blue:255,blueviolet:9055202,brown:0xa52a2a,burlywood:0xdeb887,cadetblue:6266528,chartreuse:8388352,chocolate:0xd2691e,coral:0xff7f50,cornflowerblue:6591981,cornsilk:0xfff8dc,crimson:0xdc143c,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:0xb8860b,darkgray:0xa9a9a9,darkgreen:25600,darkgrey:0xa9a9a9,darkkhaki:0xbdb76b,darkmagenta:9109643,darkolivegreen:5597999,darkorange:0xff8c00,darkorchid:0x9932cc,darkred:9109504,darksalmon:0xe9967a,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:0xff1493,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:0xb22222,floralwhite:0xfffaf0,forestgreen:2263842,fuchsia:0xff00ff,gainsboro:0xdcdcdc,ghostwhite:0xf8f8ff,gold:0xffd700,goldenrod:0xdaa520,gray:8421504,green:32768,greenyellow:0xadff2f,grey:8421504,honeydew:0xf0fff0,hotpink:0xff69b4,indianred:0xcd5c5c,indigo:4915330,ivory:0xfffff0,khaki:0xf0e68c,lavender:0xe6e6fa,lavenderblush:0xfff0f5,lawngreen:8190976,lemonchiffon:0xfffacd,lightblue:0xadd8e6,lightcoral:0xf08080,lightcyan:0xe0ffff,lightgoldenrodyellow:0xfafad2,lightgray:0xd3d3d3,lightgreen:9498256,lightgrey:0xd3d3d3,lightpink:0xffb6c1,lightsalmon:0xffa07a,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:0xb0c4de,lightyellow:0xffffe0,lime:65280,limegreen:3329330,linen:0xfaf0e6,magenta:0xff00ff,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:0xba55d3,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:0xc71585,midnightblue:1644912,mintcream:0xf5fffa,mistyrose:0xffe4e1,moccasin:0xffe4b5,navajowhite:0xffdead,navy:128,oldlace:0xfdf5e6,olive:8421376,olivedrab:7048739,orange:0xffa500,orangered:0xff4500,orchid:0xda70d6,palegoldenrod:0xeee8aa,palegreen:0x98fb98,paleturquoise:0xafeeee,palevioletred:0xdb7093,papayawhip:0xffefd5,peachpuff:0xffdab9,peru:0xcd853f,pink:0xffc0cb,plum:0xdda0dd,powderblue:0xb0e0e6,purple:8388736,rebeccapurple:6697881,red:0xff0000,rosybrown:0xbc8f8f,royalblue:4286945,saddlebrown:9127187,salmon:0xfa8072,sandybrown:0xf4a460,seagreen:3050327,seashell:0xfff5ee,sienna:0xa0522d,silver:0xc0c0c0,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:0xfffafa,springgreen:65407,steelblue:4620980,tan:0xd2b48c,teal:32896,thistle:0xd8bfd8,tomato:0xff6347,turquoise:4251856,violet:0xee82ee,wheat:0xf5deb3,white:0xffffff,whitesmoke:0xf5f5f5,yellow:0xffff00,yellowgreen:0x9acd32},yi={h:0,s:0,l:0},bi={h:0,s:0,l:0};function xi(e,t,n){return n<0&&(n+=1),n>1&&--n,n<1/6?e+(t-e)*6*n:n<.5?t:n<2/3?e+(t-e)*6*(2/3-n):e}var Si=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let t=e;t&&t.isColor?this.copy(t):typeof t==`number`?this.setHex(t):typeof t==`string`&&this.setStyle(t)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Un){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Tr.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=Tr.workingColorSpace){return this.r=e,this.g=t,this.b=n,Tr.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=Tr.workingColorSpace){if(e=fr(e,1),t=dr(t,0,1),n=dr(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,i=2*n-r;this.r=xi(i,r,e+1/3),this.g=xi(i,r,e),this.b=xi(i,r,e-1/3)}return Tr.colorSpaceToWorking(this,r),this}setStyle(e,t=Un){function n(t){t!==void 0&&parseFloat(t)<1&&L(`Color: Alpha component of `+e+` will be ignored.`)}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let i,a=r[1],o=r[2];switch(a){case`rgb`:case`rgba`:if(i=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(255,parseInt(i[1],10))/255,Math.min(255,parseInt(i[2],10))/255,Math.min(255,parseInt(i[3],10))/255,t);if(i=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(100,parseFloat(i[1]))/100,Math.min(100,parseFloat(i[2]))/100,Math.min(100,parseFloat(i[3]))/100,t);break;case`hsl`:case`hsla`:if(i=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setHSL(parseFloat(i[1])/360,parseFloat(i[2])/100,parseFloat(i[3])/100,t);break;default:L(`Color: Unknown color model `+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let n=r[1],i=n.length;if(i===3)return this.setRGB(parseInt(n.charAt(0),16)/15,parseInt(n.charAt(1),16)/15,parseInt(n.charAt(2),16)/15,t);if(i===6)return this.setHex(parseInt(n,16),t);L(`Color: Invalid hex color `+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Un){let n=vi[e.toLowerCase()];return n===void 0?L(`Color: Unknown color `+e):this.setHex(n,t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Er(e.r),this.g=Er(e.g),this.b=Er(e.b),this}copyLinearToSRGB(e){return this.r=Dr(e.r),this.g=Dr(e.g),this.b=Dr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Un){return Tr.workingToColorSpace(Ci.copy(this),e),Math.round(dr(Ci.r*255,0,255))*65536+Math.round(dr(Ci.g*255,0,255))*256+Math.round(dr(Ci.b*255,0,255))}getHexString(e=Un){return(`000000`+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Tr.workingColorSpace){Tr.workingToColorSpace(Ci.copy(this),t);let n=Ci.r,r=Ci.g,i=Ci.b,a=Math.max(n,r,i),o=Math.min(n,r,i),s,c,l=(o+a)/2;if(o===a)s=0,c=0;else{let e=a-o;switch(c=l<=.5?e/(a+o):e/(2-a-o),a){case n:s=(r-i)/e+(r<i?6:0);break;case r:s=(i-n)/e+2;break;case i:s=(n-r)/e+4}s/=6}return e.h=s,e.s=c,e.l=l,e}getRGB(e,t=Tr.workingColorSpace){return Tr.workingToColorSpace(Ci.copy(this),t),e.r=Ci.r,e.g=Ci.g,e.b=Ci.b,e}getStyle(e=Un){Tr.workingToColorSpace(Ci.copy(this),e);let t=Ci.r,n=Ci.g,r=Ci.b;return e===`srgb`?`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`:`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`}offsetHSL(e,t,n){return this.getHSL(yi),this.setHSL(yi.h+e,yi.s+t,yi.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(yi),e.getHSL(bi);let n=pr(yi.h,bi.h,t),r=pr(yi.s,bi.s,t),i=pr(yi.l,bi.l,t);return this.setHSL(n,r,i),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,i=e.elements;return this.r=i[0]*t+i[3]*n+i[6]*r,this.g=i[1]*t+i[4]*n+i[7]*r,this.b=i[2]*t+i[5]*n+i[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Ci=new Si;Si.NAMES=vi;var wi=class extends mi{constructor(){super(),this.isScene=!0,this.type=`Scene`,this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Zr,this.environmentIntensity=1,this.environmentRotation=new Zr,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background===null?null:e.background.clone(),this.environment=e.environment===null?null:e.environment.clone(),this.fog=e.fog===null?null:e.fog.clone(),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial===null?null:e.overrideMaterial.clone(),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},Ti=new B,Ei=new B,Di=new B,Oi=new B,ki=new B,Ai=new B,ji=new B,Mi=new B,Ni=new B,Pi=new B,Fi=new Ir,Ii=new Ir,Li=new Ir,Ri=class e{constructor(e=new B,t=new B,n=new B){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),Ti.subVectors(e,t),r.cross(Ti);let i=r.lengthSq();return i>0?r.multiplyScalar(1/Math.sqrt(i)):r.set(0,0,0)}static getBarycoord(e,t,n,r,i){Ti.subVectors(r,t),Ei.subVectors(n,t),Di.subVectors(e,t);let a=Ti.dot(Ti),o=Ti.dot(Ei),s=Ti.dot(Di),c=Ei.dot(Ei),l=Ei.dot(Di),u=a*c-o*o;if(u===0)return i.set(0,0,0),null;let d=1/u,f=(c*s-o*l)*d,p=(a*l-o*s)*d;return i.set(1-f-p,p,f)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,Oi)!==null&&Oi.x>=0&&Oi.y>=0&&Oi.x+Oi.y<=1}static getInterpolation(e,t,n,r,i,a,o,s){return this.getBarycoord(e,t,n,r,Oi)===null?(s.x=0,s.y=0,`z`in s&&(s.z=0),`w`in s&&(s.w=0),null):(s.setScalar(0),s.addScaledVector(i,Oi.x),s.addScaledVector(a,Oi.y),s.addScaledVector(o,Oi.z),s)}static getInterpolatedAttribute(e,t,n,r,i,a){return Fi.setScalar(0),Ii.setScalar(0),Li.setScalar(0),Fi.fromBufferAttribute(e,t),Ii.fromBufferAttribute(e,n),Li.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(Fi,i.x),a.addScaledVector(Ii,i.y),a.addScaledVector(Li,i.z),a}static isFrontFacing(e,t,n,r){return Ti.subVectors(n,t),Ei.subVectors(e,t),Ti.cross(Ei).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Ti.subVectors(this.c,this.b),Ei.subVectors(this.a,this.b),Ti.cross(Ei).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return e.getNormal(this.a,this.b,this.c,t)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,n){return e.getBarycoord(t,this.a,this.b,this.c,n)}getInterpolation(t,n,r,i,a){return e.getInterpolation(t,this.a,this.b,this.c,n,r,i,a)}containsPoint(t){return e.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return e.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,i=this.c,a,o;ki.subVectors(r,n),Ai.subVectors(i,n),Mi.subVectors(e,n);let s=ki.dot(Mi),c=Ai.dot(Mi);if(s<=0&&c<=0)return t.copy(n);Ni.subVectors(e,r);let l=ki.dot(Ni),u=Ai.dot(Ni);if(l>=0&&u<=l)return t.copy(r);let d=s*u-l*c;if(d<=0&&s>=0&&l<=0&&s-l>0)return a=s/(s-l),t.copy(n).addScaledVector(ki,a);Pi.subVectors(e,i);let f=ki.dot(Pi),p=Ai.dot(Pi);if(p>=0&&f<=p)return t.copy(i);let m=f*c-s*p;if(m<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(n).addScaledVector(Ai,o);let h=l*p-f*u;if(h<=0&&u-l>=0&&f-p>=0)return ji.subVectors(i,r),o=(u-l)/(u-l+(f-p)),t.copy(r).addScaledVector(ji,o);let g=1/(h+m+d);return a=m*g,o=d*g,t.copy(n).addScaledVector(ki,a).addScaledVector(Ai,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},zi=class{constructor(e=new B(1/0,1/0,1/0),t=new B(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Vi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Vi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Vi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute(`position`);if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let t=0,n=r.count;t<n;t++)e.isMesh===!0?e.getVertexPosition(t,Vi):Vi.fromBufferAttribute(r,t),Vi.applyMatrix4(e.matrixWorld),this.expandByPoint(Vi);else e.boundingBox===void 0?(n.boundingBox===null&&n.computeBoundingBox(),Hi.copy(n.boundingBox)):(e.boundingBox===null&&e.computeBoundingBox(),Hi.copy(e.boundingBox)),Hi.applyMatrix4(e.matrixWorld),this.union(Hi)}let r=e.children;for(let e=0,n=r.length;e<n;e++)this.expandByObject(r[e],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Vi),Vi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Yi),Xi.subVectors(this.max,Yi),Ui.subVectors(e.a,Yi),Wi.subVectors(e.b,Yi),Gi.subVectors(e.c,Yi),Ki.subVectors(Wi,Ui),qi.subVectors(Gi,Wi),Ji.subVectors(Ui,Gi);let t=[0,-Ki.z,Ki.y,0,-qi.z,qi.y,0,-Ji.z,Ji.y,Ki.z,0,-Ki.x,qi.z,0,-qi.x,Ji.z,0,-Ji.x,-Ki.y,Ki.x,0,-qi.y,qi.x,0,-Ji.y,Ji.x,0];return!$i(t,Ui,Wi,Gi,Xi)||(t=[1,0,0,0,1,0,0,0,1],!$i(t,Ui,Wi,Gi,Xi))?!1:(Zi.crossVectors(Ki,qi),t=[Zi.x,Zi.y,Zi.z],$i(t,Ui,Wi,Gi,Xi))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Vi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Vi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(Bi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Bi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Bi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Bi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Bi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Bi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Bi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Bi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Bi)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Bi=[new B,new B,new B,new B,new B,new B,new B,new B],Vi=new B,Hi=new zi,Ui=new B,Wi=new B,Gi=new B,Ki=new B,qi=new B,Ji=new B,Yi=new B,Xi=new B,Zi=new B,Qi=new B;function $i(e,t,n,r,i){for(let a=0,o=e.length-3;a<=o;a+=3){Qi.fromArray(e,a);let o=i.x*Math.abs(Qi.x)+i.y*Math.abs(Qi.y)+i.z*Math.abs(Qi.z),s=t.dot(Qi),c=n.dot(Qi),l=r.dot(Qi);if(Math.max(-Math.max(s,c,l),Math.min(s,c,l))>o)return!1}return!0}var ea=new B,ta=new z,na=0,ra=class extends or{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw TypeError(`THREE.BufferAttribute: array should be a Typed Array.`);this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:na++}),this.name=``,this.array=e,this.itemSize=t,this.count=e===void 0?0:e.length/t,this.normalized=n,this.usage=Jn,this.updateRanges=[],this.gpuType=Ft,this.version=0,this._normalizationScale=e===void 0?void 0:hr(e)}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,i=this.itemSize;r<i;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)ta.fromBufferAttribute(this,t),ta.applyMatrix3(e),this.setXY(t,ta.x,ta.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)ea.fromBufferAttribute(this,t),ea.applyMatrix3(e),this.setXYZ(t,ea.x,ea.y,ea.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)ea.fromBufferAttribute(this,t),ea.applyMatrix4(e),this.setXYZ(t,ea.x,ea.y,ea.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)ea.fromBufferAttribute(this,t),ea.applyNormalMatrix(e),this.setXYZ(t,ea.x,ea.y,ea.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)ea.fromBufferAttribute(this,t),ea.transformDirection(e),this.setXYZ(t,ea.x,ea.y,ea.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=i,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:`dispose`})}_denormalize(e){let t=this._normalizationScale;return t===void 0?gr(e,this.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?_r(e,this.array):Math.round(e*t)}},ia=class extends ra{constructor(e,t,n){super(new Uint16Array(e),t,n)}},aa=class extends ra{constructor(e,t,n){super(new Uint32Array(e),t,n)}},oa=class extends ra{constructor(e,t,n){super(new Float32Array(e),t,n)}},sa=new zi,ca=new B,la=new B,ua=class{constructor(e=new B,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t===void 0?sa.setFromPoints(e).getCenter(n):n.copy(t);let r=0;for(let t=0,i=e.length;t<i;t++)r=Math.max(r,n.distanceToSquared(e[t]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius*=e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;ca.subVectors(e,this.center);let t=ca.lengthSq();if(t>this.radius*this.radius){let e=Math.sqrt(t),n=(e-this.radius)*.5;this.center.addScaledVector(ca,n/e),this.radius+=n}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(la.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(ca.copy(e.center).add(la)),this.expandByPoint(ca.copy(e.center).sub(la))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},da=0,fa=new Vr,pa=new mi,ma=new B,ha=new zi,ga=new zi,_a=new B,va=class e extends or{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:da++}),this.uuid=ur(),this.name=``,this.type=`BufferGeometry`,this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return this.index=Array.isArray(e)?new(Xn(e)?aa:ia)(e,1):e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let t=new V().getNormalMatrix(e);n.applyNormalMatrix(t),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return fa.makeRotationFromQuaternion(e),this.applyMatrix4(fa),this}rotateX(e){return fa.makeRotationX(e),this.applyMatrix4(fa),this}rotateY(e){return fa.makeRotationY(e),this.applyMatrix4(fa),this}rotateZ(e){return fa.makeRotationZ(e),this.applyMatrix4(fa),this}translate(e,t,n){return fa.makeTranslation(e,t,n),this.applyMatrix4(fa),this}scale(e,t,n){return fa.makeScale(e,t,n),this.applyMatrix4(fa),this}lookAt(e){return pa.lookAt(e),pa.updateMatrix(),this.applyMatrix4(pa.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ma).negate(),this.translate(ma.x,ma.y,ma.z),this}setFromPoints(e){let t=this.getAttribute(`position`);if(t===void 0){let t=[];for(let n=0,r=e.length;n<r;n++){let r=e[n];t.push(r.x,r.y,r.z||0)}this.setAttribute(`position`,new oa(t,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let n=e[r];t.setXYZ(r,n.x,n.y,n.z||0)}e.length>t.count&&L(`BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.`),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new zi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)R(`BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.`,this),this.boundingBox.set(new B(-1/0,-1/0,-1/0),new B(1/0,1/0,1/0));else{if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];ha.setFromBufferAttribute(n),this.morphTargetsRelative?(_a.addVectors(this.boundingBox.min,ha.min),this.boundingBox.expandByPoint(_a),_a.addVectors(this.boundingBox.max,ha.max),this.boundingBox.expandByPoint(_a)):(this.boundingBox.expandByPoint(ha.min),this.boundingBox.expandByPoint(ha.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&R(`BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.`,this)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ua);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)R(`BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.`,this),this.boundingSphere.set(new B,1/0);else if(e){let n=this.boundingSphere.center;if(ha.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];ga.setFromBufferAttribute(n),this.morphTargetsRelative?(_a.addVectors(ha.min,ga.min),ha.expandByPoint(_a),_a.addVectors(ha.max,ga.max),ha.expandByPoint(_a)):(ha.expandByPoint(ga.min),ha.expandByPoint(ga.max))}ha.getCenter(n);let r=0;for(let t=0,i=e.count;t<i;t++)_a.fromBufferAttribute(e,t),r=Math.max(r,n.distanceToSquared(_a));if(t)for(let i=0,a=t.length;i<a;i++){let a=t[i],o=this.morphTargetsRelative;for(let t=0,i=a.count;t<i;t++)_a.fromBufferAttribute(a,t),o&&(ma.fromBufferAttribute(e,t),_a.add(ma)),r=Math.max(r,n.distanceToSquared(_a))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&R(`BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.`,this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){R(`BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)`);return}let n=t.position,r=t.normal,i=t.uv,a=this.getAttribute(`tangent`);(a===void 0||a.count!==n.count)&&(a=new ra(new Float32Array(4*n.count),4),this.setAttribute(`tangent`,a));let o=[],s=[],c=new Uint8Array(n.count);for(let e=0;e<n.count;e++)o[e]=new B,s[e]=new B;let l=new B,u=new B,d=new B,f=new z,p=new z,m=new z,h=new B,g=new B;function _(e,t,r){c[e]=c[t]=c[r]=1,l.fromBufferAttribute(n,e),u.fromBufferAttribute(n,t),d.fromBufferAttribute(n,r),f.fromBufferAttribute(i,e),p.fromBufferAttribute(i,t),m.fromBufferAttribute(i,r),u.sub(l),d.sub(l),p.sub(f),m.sub(f);let a=1/(p.x*m.y-m.x*p.y);isFinite(a)&&(h.copy(u).multiplyScalar(m.y).addScaledVector(d,-p.y).multiplyScalar(a),g.copy(d).multiplyScalar(p.x).addScaledVector(u,-m.x).multiplyScalar(a),o[e].add(h),o[t].add(h),o[r].add(h),s[e].add(g),s[t].add(g),s[r].add(g))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let t=0,n=v.length;t<n;++t){let n=v[t],r=n.start,i=n.count;for(let t=r,n=r+i;t<n;t+=3)_(e.getX(t+0),e.getX(t+1),e.getX(t+2))}let y=new B,b=new B,x=new B,S=new B;function C(e){x.fromBufferAttribute(r,e),S.copy(x);let t=o[e];y.copy(t),y.sub(x.multiplyScalar(x.dot(t))).normalize(),b.crossVectors(S,t);let n=b.dot(s[e])<0?-1:1;a.setXYZW(e,y.x,y.y,y.z,n)}for(let e=0,t=n.count;e<t;++e)c[e]&&C(e);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute(`position`);if(t!==void 0){let n=this.getAttribute(`normal`);if(n===void 0||n.count!==t.count)n=new ra(new Float32Array(t.count*3),3),this.setAttribute(`normal`,n);else for(let e=0,t=n.count;e<t;e++)n.setXYZ(e,0,0,0);let r=new B,i=new B,a=new B,o=new B,s=new B,c=new B,l=new B,u=new B;if(e)for(let d=0,f=e.count;d<f;d+=3){let f=e.getX(d+0),p=e.getX(d+1),m=e.getX(d+2);r.fromBufferAttribute(t,f),i.fromBufferAttribute(t,p),a.fromBufferAttribute(t,m),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),o.fromBufferAttribute(n,f),s.fromBufferAttribute(n,p),c.fromBufferAttribute(n,m),o.add(l),s.add(l),c.add(l),n.setXYZ(f,o.x,o.y,o.z),n.setXYZ(p,s.x,s.y,s.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let e=0,o=t.count;e<o;e+=3)r.fromBufferAttribute(t,e+0),i.fromBufferAttribute(t,e+1),a.fromBufferAttribute(t,e+2),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),n.setXYZ(e+0,l.x,l.y,l.z),n.setXYZ(e+1,l.x,l.y,l.z),n.setXYZ(e+2,l.x,l.y,l.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)_a.fromBufferAttribute(e,t),_a.normalize(),e.setXYZ(t,_a.x,_a.y,_a.z)}toNonIndexed(){function t(e,t){let n=e.array,r=e.itemSize,i=e.normalized,a=new n.constructor(t.length*r),o=0,s=0;for(let i=0,c=t.length;i<c;i++){o=e.isInterleavedBufferAttribute?t[i]*e.data.stride+e.offset:t[i]*r;for(let e=0;e<r;e++)a[s++]=n[o++]}return new ra(a,r,i)}if(this.index===null)return L(`BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed.`),this;let n=new e,r=this.index.array,i=this.attributes;for(let e in i){let a=t(i[e],r);n.setAttribute(e,a)}let a=this.morphAttributes;for(let e in a){let i=[],o=a[e];for(let e=0,n=o.length;e<n;e++){let n=t(o[e],r);i.push(n)}n.morphAttributes[e]=i}n.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let e=0,t=o.length;e<t;e++){let t=o[e];n.addGroup(t.start,t.count,t.materialIndex)}return n}toJSON(){let e={metadata:{version:4.7,type:`BufferGeometry`,generator:`BufferGeometry.toJSON`}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?`BufferGeometry`:this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let t=this.parameters;for(let n in t)t[n]!==void 0&&(e[n]=t[n]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let t in n){let r=n[t];e.data.attributes[t]=r.toJSON(e.data)}let r={},i=!1;for(let t in this.morphAttributes){let n=this.morphAttributes[t],a=[];for(let t=0,r=n.length;t<r;t++){let r=n[t];a.push(r.toJSON(e.data))}a.length>0&&(r[t]=a,i=!0)}i&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let e in r){let n=r[e];this.setAttribute(e,n.clone(t))}let i=e.morphAttributes;for(let e in i){let n=[],r=i[e];for(let e=0,i=r.length;e<i;e++)n.push(r[e].clone(t));this.morphAttributes[e]=n}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let e=0,t=a.length;e<t;e++){let t=a[e];this.addGroup(t.start,t.count,t.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let s=e.boundingSphere;return s!==null&&(this.boundingSphere=s.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:`dispose`})}},ya=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e===void 0?0:e.length/t,this.usage=Jn,this.updateRanges=[],this.version=0,this.uuid=ur()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let r=0,i=this.stride;r<i;r++)this.array[e+r]=t.array[n+r];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=ba(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),r=new this.constructor(n,this.stride);return r.setUsage(this.usage),r}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=ba(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function ba(e){return e.buffer._uuid===void 0&&(e.buffer._uuid=ur()),e.byteOffset===0&&e.byteLength===e.buffer.byteLength?e.buffer._uuid:e.buffer._uuid+`:`+e.byteOffset+`:`+e.byteLength}var xa=new B,Sa=class e{constructor(e,t,n,r=!1){this.isInterleavedBufferAttribute=!0,this.name=``,this.data=e,this.itemSize=t,this.offset=n,this.normalized=r,this._normalizationScale=e===void 0?void 0:hr(e.array)}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)xa.fromBufferAttribute(this,t),xa.applyMatrix4(e),this.setXYZ(t,xa.x,xa.y,xa.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)xa.fromBufferAttribute(this,t),xa.applyNormalMatrix(e),this.setXYZ(t,xa.x,xa.y,xa.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)xa.fromBufferAttribute(this,t),xa.transformDirection(e),this.setXYZ(t,xa.x,xa.y,xa.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this.data.array[e+3]=i,this}clone(t){if(t===void 0){tr(`InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.`);let e=[];for(let t=0;t<this.count;t++){let n=t*this.data.stride+this.offset;for(let t=0;t<this.itemSize;t++)e.push(this.data.array[n+t])}return new ra(new this.array.constructor(e),this.itemSize,this.normalized)}return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new e(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){tr(`InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.`);let e=[];for(let t=0;t<this.count;t++){let n=t*this.data.stride+this.offset;for(let t=0;t<this.itemSize;t++)e.push(this.data.array[n+t])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t===void 0?gr(e,this.data.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?_r(e,this.data.array):Math.round(e*t)}},Ca=new B,wa=new B,Ta=new V,Ea=class{constructor(e=new B(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=Ca.subVectors(n,t).cross(wa.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let r=e.delta(Ca),i=this.normal.dot(r);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/i;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(r,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Ta.getNormalMatrix(e),r=this.coplanarPoint(Ca).applyMatrix4(e),i=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(i),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},Da=0,Oa=class extends or{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Da++}),this.uuid=ur(),this.name=``,this.type=`Material`,this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Si(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=qn,this.stencilZFail=qn,this.stencilZPass=qn,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){L(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?L(`Material: '${t}' is not a property of THREE.${this.type}.`):r&&r.isColor?r.set(n):r&&r.isVector2&&n&&n.isVector2||r&&r.isEuler&&n&&n.isEuler||r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:`Material`,generator:`Material.toJSON`}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(e=>e.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}if(t){let t=r(e.textures),i=r(e.images);t.length>0&&(n.textures=t),i.length>0&&(n.images=i)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Si().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(e=>new Ea().fromJSON(e))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(this.vertexColors=typeof e.vertexColors==`number`?e.vertexColors>0:e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let t=e.normalScale;Array.isArray(t)===!1&&(t=[t,t]),this.normalScale=new z().fromArray(t)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new z().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let e=t.length;n=Array(e);for(let r=0;r!==e;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:`dispose`})}set needsUpdate(e){e===!0&&this.version++}},ka=class extends Oa{constructor(e){super(),this.isSpriteMaterial=!0,this.type=`SpriteMaterial`,this.color=new Si(0xffffff),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Aa,ja=new B,Ma=new B,Na=new B,Pa=new z,Fa=new z,Ia=new Vr,La=new B,Ra=new B,za=new B,Ba=new z,Va=new z,Ha=new z,Ua=class extends mi{constructor(e=new ka){if(super(),this.isSprite=!0,this.type=`Sprite`,Aa===void 0){Aa=new va;let e=new ya(new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),5);Aa.setIndex([0,1,2,0,2,3]),Aa.setAttribute(`position`,new Sa(e,3,0,!1)),Aa.setAttribute(`uv`,new Sa(e,2,3,!1))}this.geometry=Aa,this.material=e,this.center=new z(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&R(`Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.`),Ma.setFromMatrixScale(this.matrixWorld),Ia.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Na.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Ma.multiplyScalar(-Na.z);let n=this.material.rotation,r,i;n!==0&&(i=Math.cos(n),r=Math.sin(n));let a=this.center;Wa(La.set(-.5,-.5,0),Na,a,Ma,r,i),Wa(Ra.set(.5,-.5,0),Na,a,Ma,r,i),Wa(za.set(.5,.5,0),Na,a,Ma,r,i),Ba.set(0,0),Va.set(1,0),Ha.set(1,1);let o=e.ray.intersectTriangle(La,Ra,za,!1,ja);if(o===null&&(Wa(Ra.set(-.5,.5,0),Na,a,Ma,r,i),Va.set(0,1),o=e.ray.intersectTriangle(La,za,Ra,!1,ja),o===null))return;let s=e.ray.origin.distanceTo(ja);s<e.near||s>e.far||t.push({distance:s,point:ja.clone(),uv:Ri.getInterpolation(ja,La,Ra,za,Ba,Va,Ha,new z),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}toJSON(e){let t=super.toJSON(e);return t.object.center=this.center.toArray(),t}};function Wa(e,t,n,r,i,a){Pa.subVectors(e,n).addScalar(.5).multiply(r),i===void 0?Fa.copy(Pa):(Fa.x=a*Pa.x-i*Pa.y,Fa.y=i*Pa.x+a*Pa.y),e.copy(t),e.x+=Fa.x,e.y+=Fa.y,e.applyMatrix4(Ia)}var Ga=new B,Ka=new B,qa=new B,Ja=new B,Ya=class{constructor(e=new B,t=new B(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Ga)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Ga.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Ga.copy(this.origin).addScaledVector(this.direction,t),Ga.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){Ka.copy(e).add(t).multiplyScalar(.5),qa.copy(t).sub(e).normalize(),Ja.copy(this.origin).sub(Ka);let i=e.distanceTo(t)*.5,a=-this.direction.dot(qa),o=Ja.dot(this.direction),s=-Ja.dot(qa),c=Ja.lengthSq(),l=Math.abs(1-a*a),u,d,f,p;if(l>0){if(u=a*s-o,d=a*o-s,p=i*l,u>=0){if(d>=-p){if(d<=p){let e=1/l;u*=e,d*=e,f=u*(u+a*d+2*o)+d*(a*u+d+2*s)+c}else d=i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d=-i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d<=-p?(u=Math.max(0,-(-a*i+o)),d=u>0?-i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c):d<=p?(u=0,d=Math.min(Math.max(-i,-s),i),f=d*(d+2*s)+c):(u=Math.max(0,-(a*i+o)),d=u>0?i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c)}else d=a>0?-i:i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(Ka).addScaledVector(qa,d),f}intersectSphere(e,t){if(e.radius<0)return null;Ga.subVectors(e.center,this.origin);let n=Ga.dot(this.direction),r=Ga.dot(Ga)-n*n,i=e.radius*e.radius;if(r>i)return null;let a=Math.sqrt(i-r),o=n-a,s=n+a;return s<0?null:o<0?this.at(s,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,i,a,o,s,c=1/this.direction.x,l=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),l>=0?(i=(e.min.y-d.y)*l,a=(e.max.y-d.y)*l):(i=(e.max.y-d.y)*l,a=(e.min.y-d.y)*l),n>a||i>r||((i>n||isNaN(n))&&(n=i),(a<r||isNaN(r))&&(r=a),u>=0?(o=(e.min.z-d.z)*u,s=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,s=(e.min.z-d.z)*u),n>s||o>r)||((o>n||n!==n)&&(n=o),(s<r||r!==r)&&(r=s),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,Ga)!==null}intersectTriangle(e,t,n,r,i){let a=this.origin,o=this.direction,s=o.x,c=o.y,l=o.z,u=e.x-a.x,d=e.y-a.y,f=e.z-a.z,p=t.x-a.x,m=t.y-a.y,h=t.z-a.z,g=n.x-a.x,_=n.y-a.y,v=n.z-a.z,y=Math.abs(s),b=Math.abs(c),x=Math.abs(l),S,C,w,T,E,D,O,k,A,j,M,N;if(y>=b&&y>=x?(w=s,D=u,A=p,N=g,s>=0?(S=c,C=l,T=d,E=f,O=m,k=h,j=_,M=v):(S=l,C=c,T=f,E=d,O=h,k=m,j=v,M=_)):b>=x?(w=c,D=d,A=m,N=_,c>=0?(S=l,C=s,T=f,E=u,O=h,k=p,j=v,M=g):(S=s,C=l,T=u,E=f,O=p,k=h,j=g,M=v)):(w=l,D=f,A=h,N=v,l>=0?(S=s,C=c,T=u,E=d,O=p,k=m,j=g,M=_):(S=c,C=s,T=d,E=u,O=m,k=p,j=_,M=g)),w===0)return null;let ee=S/w,te=C/w,ne=1/w,re=T-ee*D,ie=E-te*D,ae=O-ee*A,oe=k-te*A,se=j-ee*N,ce=M-te*N,le=se*oe-ce*ae,ue=re*ce-ie*se,de=ae*ie-oe*re;if(r){if(le<0||ue<0||de<0)return null}else if((le<0||ue<0||de<0)&&(le>0||ue>0||de>0))return null;let fe=le+ue+de;if(fe===0)return null;let pe=ne*(le*D+ue*A+de*N);return(fe>0?pe<0:pe>0)?null:this.at(pe/fe,i)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Xa=class extends Oa{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type=`MeshBasicMaterial`,this.color=new Si(0xffffff),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Zr,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Za=new Vr,Qa=new Ya,$a=new ua,eo=new B,to=new B,no=new B,ro=new B,io=new B,ao=new B,oo=new B,so=new B,co=class extends mi{constructor(e=new va,t=new Xa){super(),this.isMesh=!0,this.type=`Mesh`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}getVertexPosition(e,t){let n=this.geometry,r=n.attributes.position,i=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(r,e);let o=this.morphTargetInfluences;if(i&&o){ao.set(0,0,0);for(let n=0,r=i.length;n<r;n++){let r=o[n],s=i[n];r!==0&&(io.fromBufferAttribute(s,e),a?ao.addScaledVector(io,r):ao.addScaledVector(io.sub(t),r))}t.add(ao)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.material,i=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),$a.copy(n.boundingSphere),$a.applyMatrix4(i),Qa.copy(e.ray).recast(e.near),$a.containsPoint(Qa.origin)===!1&&(Qa.intersectSphere($a,eo)===null||Qa.origin.distanceToSquared(eo)>(e.far-e.near)**2)||(Za.copy(i).invert(),Qa.copy(e.ray).applyMatrix4(Za),(n.boundingBox===null||Qa.intersectsBox(n.boundingBox)!==!1)&&this._computeIntersections(e,t,Qa)))}_computeIntersections(e,t,n){let r,i=this.geometry,a=this.material,o=i.index,s=i.attributes.position,c=i.attributes.uv,l=i.attributes.uv1,u=i.attributes.normal,d=i.groups,f=i.drawRange;if(o!==null){if(Array.isArray(a))for(let i=0,s=d.length;i<s;i++){let s=d[i],p=a[s.materialIndex],m=Math.max(s.start,f.start),h=Math.min(o.count,Math.min(s.start+s.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=o.getX(i),d=o.getX(i+1),f=o.getX(i+2);r=uo(this,p,e,n,c,l,u,a,d,f),r&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=s.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),s=Math.min(o.count,f.start+f.count);for(let d=i,f=s;d<f;d+=3){let i=o.getX(d),s=o.getX(d+1),f=o.getX(d+2);r=uo(this,a,e,n,c,l,u,i,s,f),r&&(r.faceIndex=Math.floor(d/3),t.push(r))}}}else if(s!==void 0){if(Array.isArray(a))for(let i=0,o=d.length;i<o;i++){let o=d[i],p=a[o.materialIndex],m=Math.max(o.start,f.start),h=Math.min(s.count,Math.min(o.start+o.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=i,s=i+1,d=i+2;r=uo(this,p,e,n,c,l,u,a,s,d),r&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=o.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),o=Math.min(s.count,f.start+f.count);for(let s=i,d=o;s<d;s+=3){let i=s,o=s+1,d=s+2;r=uo(this,a,e,n,c,l,u,i,o,d),r&&(r.faceIndex=Math.floor(s/3),t.push(r))}}}}};function lo(e,t,n,r,i,a,o,s){let c;if(c=t.side===1?r.intersectTriangle(o,a,i,!0,s):r.intersectTriangle(i,a,o,t.side===0,s),c===null)return null;so.copy(s),so.applyMatrix4(e.matrixWorld);let l=n.ray.origin.distanceTo(so);return l<n.near||l>n.far?null:{distance:l,point:so.clone(),object:e}}function uo(e,t,n,r,i,a,o,s,c,l){e.getVertexPosition(s,to),e.getVertexPosition(c,no),e.getVertexPosition(l,ro);let u=lo(e,t,n,r,to,no,ro,oo);if(u){let e=new B;Ri.getBarycoord(oo,to,no,ro,e),i&&(u.uv=Ri.getInterpolatedAttribute(i,s,c,l,e,new z)),a&&(u.uv1=Ri.getInterpolatedAttribute(a,s,c,l,e,new z)),o&&(u.normal=Ri.getInterpolatedAttribute(o,s,c,l,e,new B),u.normal.dot(r.direction)>0&&u.normal.multiplyScalar(-1));let t={a:s,b:c,c:l,normal:new B,materialIndex:0};Ri.getNormal(to,no,ro,t.normal),u.face=t,u.barycoord=e}return u}var fo=class extends Fr{constructor(e=null,t=1,n=1,r,i,a,o,s,c=Ct,l=Ct,u,d){super(null,a,o,s,c,l,r,i,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},po=new ua,mo=new z(.5,.5),ho=new B,go=class{constructor(e=new Ea,t=new Ea,n=new Ea,r=new Ea,i=new Ea,a=new Ea){this.planes=[e,t,n,r,i,a]}set(e,t,n,r,i,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(i),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Yn,n=!1){let r=this.planes,i=e.elements,a=i[0],o=i[1],s=i[2],c=i[3],l=i[4],u=i[5],d=i[6],f=i[7],p=i[8],m=i[9],h=i[10],g=i[11],_=i[12],v=i[13],y=i[14],b=i[15];if(r[0].setComponents(c-a,f-l,g-p,b-_).normalize(),r[1].setComponents(c+a,f+l,g+p,b+_).normalize(),r[2].setComponents(c+o,f+u,g+m,b+v).normalize(),r[3].setComponents(c-o,f-u,g-m,b-v).normalize(),n)r[4].setComponents(s,d,h,y).normalize(),r[5].setComponents(c-s,f-d,g-h,b-y).normalize();else if(r[4].setComponents(c-s,f-d,g-h,b-y).normalize(),t===2e3)r[5].setComponents(c+s,f+d,g+h,b+y).normalize();else if(t===2001)r[5].setComponents(s,d,h,y).normalize();else throw Error(`THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: `+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),po.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),po.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(po)}intersectsSprite(e){return po.center.set(0,0,0),po.radius=.7071067811865476+mo.distanceTo(e.center),po.applyMatrix4(e.matrixWorld),this.intersectsSphere(po)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let e=0;e<6;e++)if(t[e].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(ho.x=r.normal.x>0?e.max.x:e.min.x,ho.y=r.normal.y>0?e.max.y:e.min.y,ho.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(ho)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},_o=new Vr,vo=class e{constructor(){this.coordinateSystem=Yn,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let e=0;e<t.length;e++){let r=t[e];_o.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[e]===void 0&&(n[e]=new go),n[e].setFromProjectionMatrix(_o,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new go),t[r].copy(n[r]);return this._count=e._count,this}clone(){return new e().copy(this)}},yo=class extends Fr{constructor(e=[],t=301,n,r,i,a,o,s,c,l){super(e,t,n,r,i,a,o,s,c,l),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},bo=class extends Fr{constructor(e,t,n,r,i,a,o,s,c){super(e,t,n,r,i,a,o,s,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},xo=class extends Fr{constructor(e,t,n=Pt,r,i,a,o=Ct,s=Ct,c,l=Gt,u=1){if(l!==1026&&l!==1027)throw Error(`THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat`);super({width:e,height:t,depth:u},r,i,a,o,s,l,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new jr(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},So=class extends xo{constructor(e,t=Pt,n=301,r,i,a=Ct,o=Ct,s,c=Gt){let l={width:e,height:e,depth:1},u=[l,l,l,l,l,l];super(e,e,t,n,r,i,a,o,s,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Co=class extends Fr{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},wo=class e extends va{constructor(e=1,t=1,n=1,r=1,i=1,a=1){super(),this.type=`BoxGeometry`,this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:i,depthSegments:a};let o=this;r=Math.floor(r),i=Math.floor(i),a=Math.floor(a);let s=[],c=[],l=[],u=[],d=0,f=0;p(`z`,`y`,`x`,-1,-1,n,t,e,a,i,0),p(`z`,`y`,`x`,1,-1,n,t,-e,a,i,1),p(`x`,`z`,`y`,1,1,e,n,t,r,a,2),p(`x`,`z`,`y`,1,-1,e,n,-t,r,a,3),p(`x`,`y`,`z`,1,-1,e,t,n,r,i,4),p(`x`,`y`,`z`,-1,-1,e,t,-n,r,i,5),this.setIndex(s),this.setAttribute(`position`,new oa(c,3)),this.setAttribute(`normal`,new oa(l,3)),this.setAttribute(`uv`,new oa(u,2));function p(e,t,n,r,i,a,p,m,h,g,_){let v=a/h,y=p/g,b=a/2,x=p/2,S=m/2,C=h+1,w=g+1,T=0,E=0,D=new B;for(let a=0;a<w;a++){let o=a*y-x;for(let s=0;s<C;s++)D[e]=(s*v-b)*r,D[t]=o*i,D[n]=S,c.push(D.x,D.y,D.z),D[e]=0,D[t]=0,D[n]=m>0?1:-1,l.push(D.x,D.y,D.z),u.push(s/h),u.push(1-a/g),T+=1}for(let e=0;e<g;e++)for(let t=0;t<h;t++){let n=d+t+C*e,r=d+t+C*(e+1),i=d+(t+1)+C*(e+1),a=d+(t+1)+C*e;s.push(n,r,a),s.push(r,i,a),E+=6}o.addGroup(f,E,_),f+=E,d+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},To=class{constructor(){this.type=`Curve`,this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){L(`Curve: .getPoint() not implemented.`)}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,r=this.getPoint(0),i=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),i+=n.distanceTo(r),t.push(i),r=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),r=0,i=n.length,a;a=t||e*n[i-1];let o=0,s=i-1,c;for(;o<=s;)if(r=Math.floor(o+(s-o)/2),c=n[r]-a,c<0)o=r+1;else if(c>0)s=r-1;else{s=r;break}if(r=s,n[r]===a)return r/(i-1);let l=n[r],u=n[r+1]-l,d=(a-l)/u;return(r+d)/(i-1)}getTangent(e,t){let n=1e-4,r=e-n,i=e+n;r<0&&(r=0),i>1&&(i=1);let a=this.getPoint(r),o=this.getPoint(i),s=t||(a.isVector2?new z:new B);return s.copy(o).sub(a).normalize(),s}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new B,r=[],i=[],a=[],o=new B,s=new Vr;for(let t=0;t<=e;t++){let n=t/e;r[t]=this.getTangentAt(n,new B)}i[0]=new B,a[0]=new B;let c=Number.MAX_VALUE,l=Math.abs(r[0].x),u=Math.abs(r[0].y),d=Math.abs(r[0].z);l<=c&&(c=l,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),o.crossVectors(r[0],n).normalize(),i[0].crossVectors(r[0],o),a[0].crossVectors(r[0],i[0]);for(let t=1;t<=e;t++){if(i[t]=i[t-1].clone(),a[t]=a[t-1].clone(),o.crossVectors(r[t-1],r[t]),o.length()>2**-52){o.normalize();let e=Math.acos(dr(r[t-1].dot(r[t]),-1,1));i[t].applyMatrix4(s.makeRotationAxis(o,e))}a[t].crossVectors(r[t],i[t])}if(t===!0){let t=Math.acos(dr(i[0].dot(i[e]),-1,1));t/=e,r[0].dot(o.crossVectors(i[0],i[e]))>0&&(t=-t);for(let n=1;n<=e;n++)i[n].applyMatrix4(s.makeRotationAxis(r[n],t*n)),a[n].crossVectors(r[n],i[n])}return{tangents:r,normals:i,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:`Curve`,generator:`Curve.toJSON`}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},Eo=class extends To{constructor(e=0,t=0,n=1,r=1,i=0,a=Math.PI*2,o=!1,s=0){super(),this.isEllipseCurve=!0,this.type=`EllipseCurve`,this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=r,this.aStartAngle=i,this.aEndAngle=a,this.aClockwise=o,this.aRotation=s}getPoint(e,t=new z){let n=t,r=Math.PI*2,i=this.aEndAngle-this.aStartAngle,a=Math.abs(i)<2**-52;for(;i<0;)i+=r;for(;i>r;)i-=r;i<2**-52&&(i=a?0:r),this.aClockwise===!0&&!a&&(i===r?i=-r:i-=r);let o=this.aStartAngle+e*i,s=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let e=Math.cos(this.aRotation),t=Math.sin(this.aRotation),n=s-this.aX,r=c-this.aY;s=n*e-r*t+this.aX,c=n*t+r*e+this.aY}return n.set(s,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Do=class extends Eo{constructor(e,t,n,r,i,a){super(e,t,n,n,r,i,a),this.isArcCurve=!0,this.type=`ArcCurve`}};function Oo(){let e=0,t=0,n=0,r=0;function i(i,a,o,s){e=i,t=o,n=-3*i+3*a-2*o-s,r=2*i-2*a+o+s}return{initCatmullRom:function(e,t,n,r,a){i(t,n,a*(n-e),a*(r-t))},initNonuniformCatmullRom:function(e,t,n,r,a,o,s){let c=(t-e)/a-(n-e)/(a+o)+(n-t)/o,l=(n-t)/o-(r-t)/(o+s)+(r-n)/s;c*=o,l*=o,i(t,n,c,l)},calc:function(i){let a=i*i,o=a*i;return e+t*i+n*a+r*o}}}var ko=new B,Ao=new B,jo=new Oo,Mo=new Oo,No=new Oo,Po=class extends To{constructor(e=[],t=!1,n=`centripetal`,r=.5){super(),this.isCatmullRomCurve3=!0,this.type=`CatmullRomCurve3`,this.points=e,this.closed=t,this.curveType=n,this.tension=r}getPoint(e,t=new B){let n=t,r=this.points,i=r.length,a=(i-+!this.closed)*e,o=Math.floor(a),s=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/i)+1)*i:s===0&&o===i-1&&(o=i-2,s=1);let c,l;this.closed||o>0?c=r[(o-1)%i]:(Ao.subVectors(r[0],r[1]).add(r[0]),c=Ao);let u=r[o%i],d=r[(o+1)%i];if(this.closed||o+2<i?l=r[(o+2)%i]:(ko.subVectors(r[i-1],r[i-2]).add(r[i-1]),l=ko),this.curveType===`centripetal`||this.curveType===`chordal`){let e=this.curveType===`chordal`?.5:.25,t=c.distanceToSquared(u)**+e,n=u.distanceToSquared(d)**+e,r=d.distanceToSquared(l)**+e;n<1e-4&&(n=1),t<1e-4&&(t=n),r<1e-4&&(r=n),jo.initNonuniformCatmullRom(c.x,u.x,d.x,l.x,t,n,r),Mo.initNonuniformCatmullRom(c.y,u.y,d.y,l.y,t,n,r),No.initNonuniformCatmullRom(c.z,u.z,d.z,l.z,t,n,r)}else this.curveType===`catmullrom`&&(jo.initCatmullRom(c.x,u.x,d.x,l.x,this.tension),Mo.initCatmullRom(c.y,u.y,d.y,l.y,this.tension),No.initCatmullRom(c.z,u.z,d.z,l.z,this.tension));return n.set(jo.calc(s),Mo.calc(s),No.calc(s)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(n.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let n=this.points[t];e.points.push(n.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(new B().fromArray(n))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Fo(e,t,n,r,i){let a=(r-t)*.5,o=(i-n)*.5,s=e*e,c=e*s;return(2*n-2*r+a+o)*c+(-3*n+3*r-2*a-o)*s+a*e+n}function Io(e,t){let n=1-e;return n*n*t}function Lo(e,t){return 2*(1-e)*e*t}function Ro(e,t){return e*e*t}function zo(e,t,n,r){return Io(e,t)+Lo(e,n)+Ro(e,r)}function Bo(e,t){let n=1-e;return n*n*n*t}function Vo(e,t){let n=1-e;return 3*n*n*e*t}function Ho(e,t){return 3*(1-e)*e*e*t}function Uo(e,t){return e*e*e*t}function Wo(e,t,n,r,i){return Bo(e,t)+Vo(e,n)+Ho(e,r)+Uo(e,i)}var Go=class extends To{constructor(e=new z,t=new z,n=new z,r=new z){super(),this.isCubicBezierCurve=!0,this.type=`CubicBezierCurve`,this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new z){let n=t,r=this.v0,i=this.v1,a=this.v2,o=this.v3;return n.set(Wo(e,r.x,i.x,a.x,o.x),Wo(e,r.y,i.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Ko=class extends To{constructor(e=new B,t=new B,n=new B,r=new B){super(),this.isCubicBezierCurve3=!0,this.type=`CubicBezierCurve3`,this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new B){let n=t,r=this.v0,i=this.v1,a=this.v2,o=this.v3;return n.set(Wo(e,r.x,i.x,a.x,o.x),Wo(e,r.y,i.y,a.y,o.y),Wo(e,r.z,i.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},qo=class extends To{constructor(e=new z,t=new z){super(),this.isLineCurve=!0,this.type=`LineCurve`,this.v1=e,this.v2=t}getPoint(e,t=new z){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new z){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Jo=class extends To{constructor(e=new B,t=new B){super(),this.isLineCurve3=!0,this.type=`LineCurve3`,this.v1=e,this.v2=t}getPoint(e,t=new B){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new B){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Yo=class extends To{constructor(e=new z,t=new z,n=new z){super(),this.isQuadraticBezierCurve=!0,this.type=`QuadraticBezierCurve`,this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new z){let n=t,r=this.v0,i=this.v1,a=this.v2;return n.set(zo(e,r.x,i.x,a.x),zo(e,r.y,i.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Xo=class extends To{constructor(e=new B,t=new B,n=new B){super(),this.isQuadraticBezierCurve3=!0,this.type=`QuadraticBezierCurve3`,this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new B){let n=t,r=this.v0,i=this.v1,a=this.v2;return n.set(zo(e,r.x,i.x,a.x),zo(e,r.y,i.y,a.y),zo(e,r.z,i.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Zo=class extends To{constructor(e=[]){super(),this.isSplineCurve=!0,this.type=`SplineCurve`,this.points=e}getPoint(e,t=new z){let n=t,r=this.points,i=(r.length-1)*e,a=Math.floor(i),o=i-a,s=r[a===0?a:a-1],c=r[a],l=r[a>r.length-2?r.length-1:a+1],u=r[a>r.length-3?r.length-1:a+2];return n.set(Fo(o,s.x,c.x,l.x,u.x),Fo(o,s.y,c.y,l.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(n.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let n=this.points[t];e.points.push(n.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(new z().fromArray(n))}return this}},Qo=Object.freeze({__proto__:null,ArcCurve:Do,CatmullRomCurve3:Po,CubicBezierCurve:Go,CubicBezierCurve3:Ko,EllipseCurve:Eo,LineCurve:qo,LineCurve3:Jo,QuadraticBezierCurve:Yo,QuadraticBezierCurve3:Xo,SplineCurve:Zo}),$o=class extends To{constructor(){super(),this.type=`CurvePath`,this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?`LineCurve`:`LineCurve3`;this.curves.push(new Qo[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),r=this.getCurveLengths(),i=0;for(;i<r.length;){if(r[i]>=n){let e=r[i]-n,a=this.curves[i],o=a.getLength(),s=o===0?0:1-e/o;return a.getPointAt(s,t)}i++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,r=this.curves.length;n<r;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let r=0,i=this.curves;r<i.length;r++){let a=i[r],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,s=a.getPoints(o);for(let e=0;e<s.length;e++){let r=s[e];n&&n.equals(r)||(t.push(r),n=r)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let n=e.curves[t];this.curves.push(n.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let n=this.curves[t];e.curves.push(n.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let n=e.curves[t];this.curves.push(new Qo[n.type]().fromJSON(n))}return this.cacheLengths=null,this}},es=class extends $o{constructor(e){super(),this.type=`Path`,this.currentPoint=new z,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new qo(this.currentPoint.clone(),new z(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,r){let i=new Yo(this.currentPoint.clone(),new z(e,t),new z(n,r));return this.curves.push(i),this.currentPoint.set(n,r),this}bezierCurveTo(e,t,n,r,i,a){let o=new Go(this.currentPoint.clone(),new z(e,t),new z(n,r),new z(i,a));return this.curves.push(o),this.currentPoint.set(i,a),this}splineThru(e){let t=new Zo([this.currentPoint.clone()].concat(e));return this.curves.push(t),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,r,i,a){let o=this.currentPoint.x,s=this.currentPoint.y;return this.absarc(e+o,t+s,n,r,i,a),this}absarc(e,t,n,r,i,a){return this.absellipse(e,t,n,n,r,i,a),this}ellipse(e,t,n,r,i,a,o,s){let c=this.currentPoint.x,l=this.currentPoint.y;return this.absellipse(e+c,t+l,n,r,i,a,o,s),this}absellipse(e,t,n,r,i,a,o,s){let c=new Eo(e,t,n,r,i,a,o,s);if(this.curves.length>0){let e=c.getPoint(0);e.equals(this.currentPoint)||this.lineTo(e.x,e.y)}this.curves.push(c);let l=c.getPoint(1);return this.currentPoint.copy(l),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},ts=class extends es{constructor(e){super(e),this.uuid=ur(),this.type=`Shape`,this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,r=this.holes.length;n<r;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let n=e.holes[t];this.holes.push(n.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let n=this.holes[t];e.holes.push(n.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let n=e.holes[t];this.holes.push(new es().fromJSON(n))}return this}};function ns(e,t,n=2){let r=t&&t.length,i=r?t[0]*n:e.length,a=rs(e,0,i,n,!0),o=[];if(!a||a.next===a.prev)return o;let s,c,l;if(r&&(a=us(e,t,a,n)),e.length>80*n){s=e[0],c=e[1];let t=s,r=c;for(let a=n;a<i;a+=n){let n=e[a],i=e[a+1];n<s&&(s=n),i<c&&(c=i),n>t&&(t=n),i>r&&(r=i)}l=Math.max(t-s,r-c),l=l===0?0:32767/l}return as(a,o,n,s,c,l,0),o}function rs(e,t,n,r,i){let a;if(i===Ps(e,t,n,r)>0)for(let i=t;i<n;i+=r)a=js(i/r|0,e[i],e[i+1],a);else for(let i=n-r;i>=t;i-=r)a=js(i/r|0,e[i],e[i+1],a);return a&&Cs(a,a.next)&&(Ms(a),a=a.next),a}function is(e,t){if(!e)return e;t||=e;let n=e,r;do if(r=!1,!n.steiner&&(Cs(n,n.next)||Ss(n.prev,n,n.next)===0)){if(Ms(n),n=t=n.prev,n===n.next)break;r=!0}else n=n.next;while(r||n!==t);return t}function as(e,t,n,r,i,a,o){if(!e)return;!o&&a&&hs(e,r,i,a);let s=e;for(;e.prev!==e.next;){let c=e.prev,l=e.next;if(a?ss(e,r,i,a):os(e))t.push(c.i,e.i,l.i),Ms(e),e=l.next,s=l.next;else if(e=l,e===s){o?o===1?(e=cs(is(e),t),as(e,t,n,r,i,a,2)):o===2&&ls(e,t,n,r,i,a):as(is(e),t,n,r,i,a,1);break}}}function os(e){let t=e.prev,n=e,r=e.next;if(Ss(t,n,r)>=0)return!1;let i=t.x,a=n.x,o=r.x,s=t.y,c=n.y,l=r.y,u=Math.min(i,a,o),d=Math.min(s,c,l),f=Math.max(i,a,o),p=Math.max(s,c,l),m=r.next;for(;m!==t;){if(m.x>=u&&m.x<=f&&m.y>=d&&m.y<=p&&bs(i,s,a,c,o,l,m.x,m.y)&&Ss(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function ss(e,t,n,r){let i=e.prev,a=e,o=e.next;if(Ss(i,a,o)>=0)return!1;let s=i.x,c=a.x,l=o.x,u=i.y,d=a.y,f=o.y,p=Math.min(s,c,l),m=Math.min(u,d,f),h=Math.max(s,c,l),g=Math.max(u,d,f),_=_s(p,m,t,n,r),v=_s(h,g,t,n,r),y=e.prevZ,b=e.nextZ;for(;y&&y.z>=_&&b&&b.z<=v;){if(y.x>=p&&y.x<=h&&y.y>=m&&y.y<=g&&y!==i&&y!==o&&bs(s,u,c,d,l,f,y.x,y.y)&&Ss(y.prev,y,y.next)>=0||(y=y.prevZ,b.x>=p&&b.x<=h&&b.y>=m&&b.y<=g&&b!==i&&b!==o&&bs(s,u,c,d,l,f,b.x,b.y)&&Ss(b.prev,b,b.next)>=0))return!1;b=b.nextZ}for(;y&&y.z>=_;){if(y.x>=p&&y.x<=h&&y.y>=m&&y.y<=g&&y!==i&&y!==o&&bs(s,u,c,d,l,f,y.x,y.y)&&Ss(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;b&&b.z<=v;){if(b.x>=p&&b.x<=h&&b.y>=m&&b.y<=g&&b!==i&&b!==o&&bs(s,u,c,d,l,f,b.x,b.y)&&Ss(b.prev,b,b.next)>=0)return!1;b=b.nextZ}return!0}function cs(e,t){let n=e;do{let r=n.prev,i=n.next.next;!Cs(r,i)&&ws(r,n,n.next,i)&&Os(r,i)&&Os(i,r)&&(t.push(r.i,n.i,i.i),Ms(n),Ms(n.next),n=e=i),n=n.next}while(n!==e);return is(n)}function ls(e,t,n,r,i,a){let o=e;do{let e=o.next.next;for(;e!==o.prev;){if(o.i!==e.i&&xs(o,e)){let s=As(o,e);o=is(o,o.next),s=is(s,s.next),as(o,t,n,r,i,a,0),as(s,t,n,r,i,a,0);return}e=e.next}o=o.next}while(o!==e)}function us(e,t,n,r){let i=[];for(let n=0,a=t.length;n<a;n++){let o=rs(e,t[n]*r,n<a-1?t[n+1]*r:e.length,r,!1);o===o.next&&(o.steiner=!0),i.push(vs(o))}i.sort(ds);for(let e=0;e<i.length;e++)n=fs(i[e],n);return n}function ds(e,t){let n=e.x-t.x;return n===0&&(n=e.y-t.y,n===0&&(n=(e.next.y-e.y)/(e.next.x-e.x)-(t.next.y-t.y)/(t.next.x-t.x))),n}function fs(e,t){let n=ps(e,t);if(!n)return t;let r=As(n,e);return is(r,r.next),is(n,n.next)}function ps(e,t){let n=t,r=e.x,i=e.y,a=-1/0,o;if(Cs(e,n))return n;do{if(Cs(e,n.next))return n.next;if(i<=n.y&&i>=n.next.y&&n.next.y!==n.y){let e=n.x+(i-n.y)*(n.next.x-n.x)/(n.next.y-n.y);if(e<=r&&e>a&&(a=e,o=n.x<n.next.x?n:n.next,e===r))return o}n=n.next}while(n!==t);if(!o)return null;let s=o,c=o.x,l=o.y,u=1/0;n=o;do{if(r>=n.x&&n.x>=c&&r!==n.x&&ys(i<l?r:a,i,c,l,i<l?a:r,i,n.x,n.y)){let t=Math.abs(i-n.y)/(r-n.x);Os(n,e)&&(t<u||t===u&&(n.x>o.x||n.x===o.x&&ms(o,n)))&&(o=n,u=t)}n=n.next}while(n!==s);return o}function ms(e,t){return Ss(e.prev,e,t.prev)<0&&Ss(t.next,e,e.next)<0}function hs(e,t,n,r){let i=e;do i.z===0&&(i.z=_s(i.x,i.y,t,n,r)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==e);i.prevZ.nextZ=null,i.prevZ=null,gs(i)}function gs(e){let t,n=1;do{let r=e,i;e=null;let a=null;for(t=0;r;){t++;let o=r,s=0;for(let e=0;e<n&&(s++,o=o.nextZ,o);e++);let c=n;for(;s>0||c>0&&o;)s!==0&&(c===0||!o||r.z<=o.z)?(i=r,r=r.nextZ,s--):(i=o,o=o.nextZ,c--),a?a.nextZ=i:e=i,i.prevZ=a,a=i;r=o}a.nextZ=null,n*=2}while(t>1);return e}function _s(e,t,n,r,i){return e=(e-n)*i|0,t=(t-r)*i|0,e=(e|e<<8)&0xff00ff,e=(e|e<<4)&0xf0f0f0f,e=(e|e<<2)&858993459,e=(e|e<<1)&0x55555555,t=(t|t<<8)&0xff00ff,t=(t|t<<4)&0xf0f0f0f,t=(t|t<<2)&858993459,t=(t|t<<1)&0x55555555,e|t<<1}function vs(e){let t=e,n=e;do(t.x<n.x||t.x===n.x&&t.y<n.y)&&(n=t),t=t.next;while(t!==e);return n}function ys(e,t,n,r,i,a,o,s){return(i-o)*(t-s)>=(e-o)*(a-s)&&(e-o)*(r-s)>=(n-o)*(t-s)&&(n-o)*(a-s)>=(i-o)*(r-s)}function bs(e,t,n,r,i,a,o,s){return(e!==o||t!==s)&&ys(e,t,n,r,i,a,o,s)}function xs(e,t){return e.next.i!==t.i&&e.prev.i!==t.i&&!Ds(e,t)&&(Os(e,t)&&Os(t,e)&&ks(e,t)&&(Ss(e.prev,e,t.prev)||Ss(e,t.prev,t))||Cs(e,t)&&Ss(e.prev,e,e.next)>0&&Ss(t.prev,t,t.next)>0)}function Ss(e,t,n){return(t.y-e.y)*(n.x-t.x)-(t.x-e.x)*(n.y-t.y)}function Cs(e,t){return e.x===t.x&&e.y===t.y}function ws(e,t,n,r){let i=Es(Ss(e,t,n)),a=Es(Ss(e,t,r)),o=Es(Ss(n,r,e)),s=Es(Ss(n,r,t));return!!(i!==a&&o!==s||i===0&&Ts(e,n,t)||a===0&&Ts(e,r,t)||o===0&&Ts(n,e,r)||s===0&&Ts(n,t,r))}function Ts(e,t,n){return t.x<=Math.max(e.x,n.x)&&t.x>=Math.min(e.x,n.x)&&t.y<=Math.max(e.y,n.y)&&t.y>=Math.min(e.y,n.y)}function Es(e){return e>0?1:e<0?-1:0}function Ds(e,t){let n=e;do{if(n.i!==e.i&&n.next.i!==e.i&&n.i!==t.i&&n.next.i!==t.i&&ws(n,n.next,e,t))return!0;n=n.next}while(n!==e);return!1}function Os(e,t){return Ss(e.prev,e,e.next)<0?Ss(e,t,e.next)>=0&&Ss(e,e.prev,t)>=0:Ss(e,t,e.prev)<0||Ss(e,e.next,t)<0}function ks(e,t){let n=e,r=!1,i=(e.x+t.x)/2,a=(e.y+t.y)/2;do n.y>a!=n.next.y>a&&n.next.y!==n.y&&i<(n.next.x-n.x)*(a-n.y)/(n.next.y-n.y)+n.x&&(r=!r),n=n.next;while(n!==e);return r}function As(e,t){let n=Ns(e.i,e.x,e.y),r=Ns(t.i,t.x,t.y),i=e.next,a=t.prev;return e.next=t,t.prev=e,n.next=i,i.prev=n,r.next=n,n.prev=r,a.next=r,r.prev=a,r}function js(e,t,n,r){let i=Ns(e,t,n);return r?(i.next=r.next,i.prev=r,r.next.prev=i,r.next=i):(i.prev=i,i.next=i),i}function Ms(e){e.next.prev=e.prev,e.prev.next=e.next,e.prevZ&&(e.prevZ.nextZ=e.nextZ),e.nextZ&&(e.nextZ.prevZ=e.prevZ)}function Ns(e,t,n){return{i:e,x:t,y:n,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Ps(e,t,n,r){let i=0;for(let a=t,o=n-r;a<n;a+=r)i+=(e[o]-e[a])*(e[a+1]+e[o+1]),o=a;return i}var Fs=class{static triangulate(e,t,n=2){return ns(e,t,n)}},Is=class e{static area(e){let t=e.length,n=0;for(let r=t-1,i=0;i<t;r=i++)n+=e[r].x*e[i].y-e[i].x*e[r].y;return n*.5}static isClockWise(t){return e.area(t)<0}static triangulateShape(e,t){let n=[],r=[],i=[];Ls(e),Rs(n,e);let a=e.length;t.forEach(Ls);for(let e=0;e<t.length;e++)r.push(a),a+=t[e].length,Rs(n,t[e]);let o=Fs.triangulate(n,r);for(let e=0;e<o.length;e+=3)i.push(o.slice(e,e+3));return i}};function Ls(e){let t=e.length;t>2&&e[t-1].equals(e[0])&&e.pop()}function Rs(e,t){for(let n=0;n<t.length;n++)e.push(t[n].x),e.push(t[n].y)}var zs=class e extends va{constructor(e=1,t=1,n=1,r=1){super(),this.type=`PlaneGeometry`,this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let i=e/2,a=t/2,o=Math.floor(n),s=Math.floor(r),c=o+1,l=s+1,u=e/o,d=t/s,f=[],p=[],m=[],h=[];for(let e=0;e<l;e++){let t=e*d-a;for(let n=0;n<c;n++){let r=n*u-i;p.push(r,-t,0),m.push(0,0,1),h.push(n/o),h.push(1-e/s)}}for(let e=0;e<s;e++)for(let t=0;t<o;t++){let n=t+c*e,r=t+c*(e+1),i=t+1+c*(e+1),a=t+1+c*e;f.push(n,r,a),f.push(r,i,a)}this.setIndex(f),this.setAttribute(`position`,new oa(p,3)),this.setAttribute(`normal`,new oa(m,3)),this.setAttribute(`uv`,new oa(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.widthSegments,t.heightSegments)}},Bs=class e extends va{constructor(e=.5,t=1,n=32,r=1,i=0,a=Math.PI*2){super(),this.type=`RingGeometry`,this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:r,thetaStart:i,thetaLength:a},n=Math.max(3,n),r=Math.max(1,r);let o=[],s=[],c=[],l=[],u=e,d=(t-e)/r,f=new B,p=new z;for(let e=0;e<=r;e++){for(let e=0;e<=n;e++){let r=i+e/n*a;f.x=u*Math.cos(r),f.y=u*Math.sin(r),s.push(f.x,f.y,f.z),c.push(0,0,1),p.x=(f.x/t+1)/2,p.y=(f.y/t+1)/2,l.push(p.x,p.y)}u+=d}for(let e=0;e<r;e++){let t=e*(n+1);for(let e=0;e<n;e++){let r=e+t,i=r,a=r+n+1,s=r+n+2,c=r+1;o.push(i,a,c),o.push(a,s,c)}}this.setIndex(o),this.setAttribute(`position`,new oa(s,3)),this.setAttribute(`normal`,new oa(c,3)),this.setAttribute(`uv`,new oa(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}},Vs=class e extends va{constructor(e=new ts([new z(0,.5),new z(-.5,-.5),new z(.5,-.5)]),t=12){super(),this.type=`ShapeGeometry`,this.parameters={shapes:e,curveSegments:t};let n=[],r=[],i=[],a=[],o=0,s=0;if(Array.isArray(e)===!1)c(e);else for(let t=0;t<e.length;t++)c(e[t]),this.addGroup(o,s,t),o+=s,s=0;this.setIndex(n),this.setAttribute(`position`,new oa(r,3)),this.setAttribute(`normal`,new oa(i,3)),this.setAttribute(`uv`,new oa(a,2));function c(e){let o=r.length/3,c=e.extractPoints(t),l=c.shape,u=c.holes;Is.isClockWise(l)===!1&&(l=l.reverse());for(let e=0,t=u.length;e<t;e++){let t=u[e];Is.isClockWise(t)===!0&&(u[e]=t.reverse())}let d=Is.triangulateShape(l,u);for(let e=0,t=u.length;e<t;e++){let t=u[e];l=l.concat(t)}for(let e=0,t=l.length;e<t;e++){let t=l[e];r.push(t.x,t.y,0),i.push(0,0,1),a.push(t.x,t.y)}for(let e=0,t=d.length;e<t;e++){let t=d[e],r=t[0]+o,i=t[1]+o,a=t[2]+o;n.push(r,i,a),s+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return Hs(this.parameters.shapes,e)}static fromJSON(t,n){let r=[];for(let e=0,i=t.shapes.length;e<i;e++){let i=n[t.shapes[e]];r.push(i)}return new e(r,t.curveSegments)}};function Hs(e,t){if(t.shapes=[],Array.isArray(e))for(let n=0,r=e.length;n<r;n++){let r=e[n];t.shapes.push(r.uuid)}else t.shapes.push(e.uuid);return t}function Us(e){let t={};for(let n in e){t[n]={};for(let r in e[n]){let i=e[n][r];if(Gs(i))i.isRenderTargetTexture?(L(`UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms().`),t[n][r]=null):t[n][r]=i.clone();else if(Array.isArray(i)){if(Gs(i[0])){let e=[];for(let t=0,n=i.length;t<n;t++)e[t]=i[t].clone();t[n][r]=e}else t[n][r]=i.slice()}else t[n][r]=i}}return t}function Ws(e){let t={};for(let n=0;n<e.length;n++){let r=Us(e[n]);for(let e in r)t[e]=r[e]}return t}function Gs(e){return e&&(e.isColor||e.isMatrix3||e.isMatrix4||e.isVector2||e.isVector3||e.isVector4||e.isTexture||e.isQuaternion)}function Ks(e){let t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}function qs(e){let t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Tr.workingColorSpace}var Js={clone:Us,merge:Ws},Ys=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Xs=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Zs=class extends Oa{constructor(e){super(),this.isShaderMaterial=!0,this.type=`ShaderMaterial`,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Ys,this.fragmentShader=Xs,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Us(e.uniforms),this.uniformsGroups=Ks(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let n in this.uniforms){let r=this.uniforms[n].value;r&&r.isTexture?t.uniforms[n]={type:`t`,value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[n]={type:`c`,value:r.getHex()}:r&&r.isVector2?t.uniforms[n]={type:`v2`,value:r.toArray()}:r&&r.isVector3?t.uniforms[n]={type:`v3`,value:r.toArray()}:r&&r.isVector4?t.uniforms[n]={type:`v4`,value:r.toArray()}:r&&r.isMatrix3?t.uniforms[n]={type:`m3`,value:r.toArray()}:r&&r.isMatrix4?t.uniforms[n]={type:`m4`,value:r.toArray()}:t.uniforms[n]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let e in this.extensions)this.extensions[e]===!0&&(n[e]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let r=e.uniforms[n];switch(this.uniforms[n]={},r.type){case`t`:this.uniforms[n].value=t[r.value]||null;break;case`c`:this.uniforms[n].value=new Si().setHex(r.value);break;case`v2`:this.uniforms[n].value=new z().fromArray(r.value);break;case`v3`:this.uniforms[n].value=new B().fromArray(r.value);break;case`v4`:this.uniforms[n].value=new Ir().fromArray(r.value);break;case`m3`:this.uniforms[n].value=new V().fromArray(r.value);break;case`m4`:this.uniforms[n].value=new Vr().fromArray(r.value);break;default:this.uniforms[n].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let t in e.extensions)this.extensions[t]=e.extensions[t];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Qs=class extends Zs{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type=`RawShaderMaterial`}},$s=class extends Oa{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type=`MeshLambertMaterial`,this.color=new Si(0xffffff),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Si(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new z(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Zr,this.combine=0,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},ec=class extends Oa{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type=`MeshDepthMaterial`,this.depthPacking=Hn,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},tc=class extends Oa{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type=`MeshDistanceMaterial`,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function nc(e,t){return!e||e.constructor===t?e:typeof t.BYTES_PER_ELEMENT==`number`?new t(e):Array.prototype.slice.call(e)}function rc(e){return e!==void 0&&e.inTangents!==void 0&&e.outTangents!==void 0}var ic=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r===void 0?new t.constructor(n):r,this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],i=t[n-1];e:{t:{let a;n:{r:if(!(e<r)){for(let a=n+2;;){if(r===void 0){if(e<i)break r;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(i=r,r=t[++n],e<r)break t}a=t.length;break n}if(!(e>=i)){let o=t[1];e<o&&(n=2,i=o);for(let a=n-2;;){if(i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===a)break;if(r=i,i=t[--n-1],e>=i)break t}a=n,n=0;break n}break e}for(;n<a;){let r=n+a>>>1;e<t[r]?a=r:n=r+1}if(r=t[n],i=t[n-1],i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,i,r)}return this.interpolate_(n,i,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,i=e*r;for(let e=0;e!==r;++e)t[e]=n[i+e];return t}interpolate_(){throw Error(`THREE.Interpolant: Call to abstract method.`)}intervalChanged_(){}},ac=class extends ic{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:zn,endingEnd:zn}}intervalChanged_(e,t,n){let r=this.parameterPositions,i=e-2,a=e+1,o=r[i],s=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case Bn:i=e,o=2*t-n;break;case Vn:i=r.length-2,o=t+r[i]-r[i+1];break;default:i=e,o=n}if(s===void 0)switch(this.getSettings_().endingEnd){case Bn:a=e,s=2*n-t;break;case Vn:a=1,s=n+r[1]-r[0];break;default:a=e-1,s=t}let c=(n-t)*.5,l=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(s-n),this._offsetPrev=i*l,this._offsetNext=a*l}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-t)/(r-t),m=p*p,h=m*p,g=-d*h+2*d*m-d*p,_=(1+d)*h+(-1.5-2*d)*m+(-.5+d)*p+1,v=(-1-f)*h+(1.5+f)*m+.5*p,y=f*h-f*m;for(let e=0;e!==o;++e)i[e]=g*a[l+e]+_*a[c+e]+v*a[s+e]+y*a[u+e];return i}},oc=class extends ic{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=(n-t)/(r-t),u=1-l;for(let e=0;e!==o;++e)i[e]=a[c+e]*u+a[s+e]*l;return i}},sc=class extends ic{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},cc=class extends ic{interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this.inTangents,u=this.outTangents;if(!l||!u){let e=(n-t)/(r-t),l=1-e;for(let t=0;t!==o;++t)i[t]=a[c+t]*l+a[s+t]*e;return i}let d=o*2,f=e-1;for(let p=0;p!==o;++p){let o=a[c+p],m=a[s+p],h=f*d+p*2,g=u[h],_=u[h+1],v=e*d+p*2,y=l[v],b=l[v+1],x=dc(n,t,g,y,r);i[p]=lc(x,o,_,b,m)}return i}};function lc(e,t,n,r,i){let a=1-e;return a*a*a*t+3*a*a*e*n+3*a*e*e*r+e*e*e*i}function uc(e,t,n,r,i){let a=1-e;return 3*a*a*(n-t)+6*a*e*(r-n)+3*e*e*(i-r)}function dc(e,t,n,r,i){let a=(e-t)/(i-t);for(let o=0;o<8;o++){let o=lc(a,t,n,r,i)-e;if(Math.abs(o)<1e-10)break;let s=uc(a,t,n,r,i);if(Math.abs(s)<1e-10)break;a=Math.max(0,Math.min(1,a-o/s))}return a}var fc=class{constructor(e,t,n,r){if(e===void 0)throw Error(`THREE.KeyframeTrack: track name is undefined`);if(t===void 0||t.length===0)throw Error(`THREE.KeyframeTrack: no keyframes in track named `+e);this.name=e,this.times=nc(t,this.TimeBufferType),this.values=nc(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:nc(e.times,Array),values:nc(e.values,Array)};let t=e.getInterpolation();t!==e.DefaultInterpolation&&(n.interpolation=t),rc(e.settings)&&(n.settings={inTangents:nc(e.settings.inTangents,Array),outTangents:nc(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new sc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new oc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new ac(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new cc(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Fn:t=this.InterpolantFactoryMethodDiscrete;break;case In:t=this.InterpolantFactoryMethodLinear;break;case Ln:t=this.InterpolantFactoryMethodSmooth;break;case Rn:t=this.InterpolantFactoryMethodBezier}if(t===void 0){let t=`unsupported interpolation for `+this.ValueTypeName+` keyframe track named `+this.name;if(this.createInterpolant===void 0){if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(t)}return L(`KeyframeTrack:`,t),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Fn;case this.InterpolantFactoryMethodLinear:return In;case this.InterpolantFactoryMethodSmooth:return Ln;case this.InterpolantFactoryMethodBezier:return Rn}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e;rc(this.settings)&&(pc(this.settings.inTangents,e),pc(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e;rc(this.settings)&&(mc(this.settings.inTangents,e),mc(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,r=n.length,i=0,a=r-1;for(;i!==r&&n[i]<e;)++i;for(;a!==-1&&n[a]>t;)--a;if(++a,i!==0||a!==r){i>=a&&(a=Math.max(a,1),i=a-1);let e=this.getValueSize();this.times=n.slice(i,a),this.values=this.values.slice(i*e,a*e)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(R(`KeyframeTrack: Invalid value size in track.`,this),e=!1);let n=this.times,r=this.values,i=n.length;i===0&&(R(`KeyframeTrack: Track is empty.`,this),e=!1);let a=null;for(let t=0;t!==i;t++){let r=n[t];if(typeof r==`number`&&isNaN(r)){R(`KeyframeTrack: Time is not a valid number.`,this,t,r),e=!1;break}if(a!==null&&a>r){R(`KeyframeTrack: Out of order keys.`,this,t,r,a),e=!1;break}a=r}if(r!==void 0&&Zn(r))for(let t=0,n=r.length;t!==n;++t){let n=r[t];if(isNaN(n)){R(`KeyframeTrack: Value is not a valid number.`,this,t,n),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===Ln,i=e.length-1,a=1;for(let o=1;o<i;++o){let i=!1,s=e[o];if(s!==e[o+1]&&(o!==1||s!==e[0])){if(r)i=!0;else{let e=o*n,r=e-n,a=e+n;for(let o=0;o!==n;++o){let n=t[e+o];if(n!==t[r+o]||n!==t[a+o]){i=!0;break}}}}if(i){if(o!==a){e[a]=e[o];let r=o*n,i=a*n;for(let e=0;e!==n;++e)t[i+e]=t[r+e]}++a}}if(i>0){e[a]=e[i];for(let e=i*n,r=a*n,o=0;o!==n;++o)t[r+o]=t[e+o];++a}return a===e.length?(this.times=e,this.values=t):(this.times=e.slice(0,a),this.values=t.slice(0,a*n)),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=new this.constructor(this.name,e,t);return n.createInterpolant=this.createInterpolant,rc(this.settings)&&(n.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),n}};function pc(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]+=t}function mc(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]*=t}fc.prototype.ValueTypeName=``,fc.prototype.TimeBufferType=Float32Array,fc.prototype.ValueBufferType=Float32Array,fc.prototype.DefaultInterpolation=In;var hc=class extends fc{constructor(e,t,n){super(e,t,n)}};hc.prototype.ValueTypeName=`bool`,hc.prototype.ValueBufferType=Array,hc.prototype.DefaultInterpolation=Fn,hc.prototype.InterpolantFactoryMethodLinear=void 0,hc.prototype.InterpolantFactoryMethodSmooth=void 0;var gc=class extends fc{constructor(e,t,n,r){super(e,t,n,r)}};gc.prototype.ValueTypeName=`color`;var _c=class extends fc{constructor(e,t,n,r){super(e,t,n,r)}};_c.prototype.ValueTypeName=`number`;var vc=class extends ic{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=(n-t)/(r-t),c=e*o;for(let e=c+o;c!==e;c+=4)vr.slerpFlat(i,0,a,c-o,a,c,s);return i}},yc=class extends fc{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new vc(this.times,this.values,this.getValueSize(),e)}};yc.prototype.ValueTypeName=`quaternion`,yc.prototype.InterpolantFactoryMethodSmooth=void 0;var bc=class extends fc{constructor(e,t,n){super(e,t,n)}};bc.prototype.ValueTypeName=`string`,bc.prototype.ValueBufferType=Array,bc.prototype.DefaultInterpolation=Fn,bc.prototype.InterpolantFactoryMethodLinear=void 0,bc.prototype.InterpolantFactoryMethodSmooth=void 0;var xc=class extends fc{constructor(e,t,n,r){super(e,t,n,r)}};xc.prototype.ValueTypeName=`vector`;var Sc=class extends mi{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type=`Light`,this.color=new Si(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},Cc=class extends Sc{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type=`HemisphereLight`,this.position.copy(mi.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Si(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},wc=new Vr,Tc=new B,Ec=new B,Dc=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new z(512,512),this.mapType=kt,this.map=null,this.mapPass=null,this.matrix=new Vr,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new go,this._frameExtents=new z(1,1),this._viewportCount=1,this._viewports=[new Ir(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;Tc.setFromMatrixPosition(e.matrixWorld),t.position.copy(Tc),Ec.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Ec),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,r){wc.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(wc,e.coordinateSystem,e.reversedDepth);let i=this._frameExtents,a=r?r.z/i.x:1,o=r?r.w/i.y:1,s=r?r.x/i.x:0,c=r?r.y/i.y:0;e.coordinateSystem===2001||e.reversedDepth?t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(wc)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Oc=new B,kc=new vr,Ac=new B,jc=class extends mi{constructor(){super(),this.isCamera=!0,this.type=`Camera`,this.matrixWorldInverse=new Vr,this.projectionMatrix=new Vr,this.projectionMatrixInverse=new Vr,this.coordinateSystem=Yn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Oc,kc,Ac),Ac.x===1&&Ac.y===1&&Ac.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Oc,kc,Ac.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(Oc,kc,Ac),Ac.x===1&&Ac.y===1&&Ac.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Oc,kc,Ac.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Mc=new B,Nc=new z,Pc=new z,Fc=class extends jc{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type=`PerspectiveCamera`,this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=lr*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(cr*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return lr*2*Math.atan(Math.tan(cr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Mc.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Mc.x,Mc.y).multiplyScalar(-e/Mc.z),Mc.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Mc.x,Mc.y).multiplyScalar(-e/Mc.z)}getViewSize(e,t){return this.getViewBounds(e,Nc,Pc),t.subVectors(Pc,Nc)}setViewOffset(e,t,n,r,i,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(cr*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,i=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let e=a.fullWidth,o=a.fullHeight;i+=a.offsetX*r/e,t-=a.offsetY*n/o,r*=a.width/e,n*=a.height/o}let o=this.filmOffset;o!==0&&(i+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(i,i+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Ic=class extends jc{constructor(e=-1,t=1,n=1,r=-1,i=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type=`OrthographicCamera`,this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=i,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,i,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,i=n-e,a=n+e,o=r+t,s=r-t;if(this.view!==null&&this.view.enabled){let e=(this.right-this.left)/this.view.fullWidth/this.zoom,t=(this.top-this.bottom)/this.view.fullHeight/this.zoom;i+=e*this.view.offsetX,a=i+e*this.view.width,o-=t*this.view.offsetY,s=o-t*this.view.height}this.projectionMatrix.makeOrthographic(i,a,o,s,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Lc=class extends Dc{constructor(){super(new Ic(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Rc=class extends Sc{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type=`DirectionalLight`,this.position.copy(mi.DEFAULT_UP),this.updateMatrix(),this.target=new mi,this.shadow=new Lc}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}},zc=-90,Bc=1,Vc=class extends mi{constructor(e,t,n){super(),this.type=`CubeCamera`,this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new Fc(zc,Bc,e,t);r.layers=this.layers,this.add(r);let i=new Fc(zc,Bc,e,t);i.layers=this.layers,this.add(i);let a=new Fc(zc,Bc,e,t);a.layers=this.layers,this.add(a);let o=new Fc(zc,Bc,e,t);o.layers=this.layers,this.add(o);let s=new Fc(zc,Bc,e,t);s.layers=this.layers,this.add(s);let c=new Fc(zc,Bc,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,i,a,o,s]=t;for(let e of t)this.remove(e);if(e===2e3)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),i.up.set(0,0,-1),i.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),s.up.set(0,1,0),s.lookAt(0,0,-1);else if(e===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),i.up.set(0,0,1),i.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),s.up.set(0,-1,0),s.lookAt(0,0,-1);else throw Error(`THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: `+e);for(let e of t)this.add(e),e.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[i,a,o,s,c,l]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let m=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let h=!1;h=e.isWebGLRenderer===!0?e.state.buffers.depth.getReversed():e.reversedDepthBuffer,e.setRenderTarget(n,0,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,i),e.setRenderTarget(n,1,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(n,4,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=m,e.setRenderTarget(n,5,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(u,d,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},Hc=class extends Fc{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},Uc=`\\[\\]\\.:\\/`,Wc=RegExp(`[\\[\\]\\.:\\/]`,`g`),Gc=`[^\\[\\]\\.:\\/]`,Kc=`[^`+Uc.replace(`\\.`,``)+`]`,qc=`((?:WC+[\\/:])*)`.replace(`WC`,Gc),Jc=`(WCOD+)?`.replace(`WCOD`,Kc),Yc=`(?:\\.(WC+)(?:\\[(.+)\\])?)?`.replace(`WC`,Gc),Xc=`\\.(WC+)(?:\\[(.+)\\])?`.replace(`WC`,Gc),Zc=RegExp(`^`+qc+Jc+Yc+Xc+`$`),Qc=[`material`,`materials`,`bones`,`map`],$c=class{constructor(e,t,n){let r=n||el.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,i=n.length;r!==i;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},el=class e{constructor(t,n,r){this.path=n,this.parsedPath=r||e.parseTrackName(n),this.node=e.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,n,r){return t&&t.isAnimationObjectGroup?new e.Composite(t,n,r):new e(t,n,r)}static sanitizeNodeName(e){return e.replace(/\s/g,`_`).replace(Wc,``)}static parseTrackName(e){let t=Zc.exec(e);if(t===null)throw Error(`THREE.PropertyBinding: Cannot parse trackName: `+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(`.`);if(r!==void 0&&r!==-1){let e=n.nodeName.substring(r+1);Qc.indexOf(e)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=e)}if(n.propertyName===null||n.propertyName.length===0)throw Error(`THREE.PropertyBinding: can not parse propertyName from trackName: `+e);return n}static findNode(e,t){if(t===void 0||t===``||t===`.`||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(e){for(let r=0;r<e.length;r++){let i=e[r];if(i.name===t||i.uuid===t)return i;let a=n(i.children);if(a)return a}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let t=this.node,n=this.parsedPath,r=n.objectName,i=n.propertyName,a=n.propertyIndex;if(t||(t=e.findNode(this.rootNode,n.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){L(`PropertyBinding: No target node found for track: `+this.path+`.`);return}if(r){let e=n.objectIndex;switch(r){case`materials`:if(!t.material){R(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.materials){R(`PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.`,this);return}t=t.material.materials;break;case`bones`:if(!t.skeleton){R(`PropertyBinding: Can not bind to bones as node does not have a skeleton.`,this);return}t=t.skeleton.bones;for(let n=0;n<t.length;n++)if(t[n].name===e){e=n;break}break;case`map`:if(`map`in t){t=t.map;break}if(!t.material){R(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.map){R(`PropertyBinding: Can not bind to material.map as node.material does not have a map.`,this);return}t=t.material.map;break;default:if(t[r]===void 0){R(`PropertyBinding: Can not bind to objectName of node undefined.`,this);return}t=t[r]}if(e!==void 0){if(t[e]===void 0){R(`PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.`,this,t);return}t=t[e]}}let o=t[i];if(o===void 0){R(`PropertyBinding: Trying to update property for track: `+n.nodeName+`.`+i+` but it wasn't found.`,t);return}let s=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?s=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(s=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(a!==void 0){if(i===`morphTargetInfluences`){if(!t.geometry){R(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.`,this);return}if(!t.geometry.morphAttributes){R(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.`,this);return}t.morphTargetDictionary[a]!==void 0&&(a=t.morphTargetDictionary[a])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=a}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][s]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};el.Composite=$c,el.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},el.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},el.prototype.GetterByBindingType=[el.prototype._getValue_direct,el.prototype._getValue_array,el.prototype._getValue_arrayElement,el.prototype._getValue_toArray],el.prototype.SetterByBindingTypeAndVersioning=[[el.prototype._setValue_direct,el.prototype._setValue_direct_setNeedsUpdate,el.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[el.prototype._setValue_array,el.prototype._setValue_array_setNeedsUpdate,el.prototype._setValue_array_setMatrixWorldNeedsUpdate],[el.prototype._setValue_arrayElement,el.prototype._setValue_arrayElement_setNeedsUpdate,el.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[el.prototype._setValue_fromArray,el.prototype._setValue_fromArray_setNeedsUpdate,el.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]],class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,r){let i=this.elements;return i[0]=e,i[2]=t,i[1]=n,i[3]=r,this}};function tl(e,t,n,r){let i=nl(r);switch(n){case Ht:return e*t;case qt:case Jt:return e*t/i.components*i.byteLength;case Yt:case Xt:return e*t*2/i.components*i.byteLength;case Ut:return e*t*3/i.components*i.byteLength;case Wt:case Zt:return e*t*4/i.components*i.byteLength;case Qt:case $t:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case en:case tn:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case rn:case on:return Math.max(e,16)*Math.max(t,8)/4;case nn:case an:return Math.max(e,8)*Math.max(t,8)/2;case sn:case cn:case un:case dn:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case ln:case fn:case pn:case mn:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case hn:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case gn:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case _n:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case vn:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case yn:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case bn:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case xn:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case Sn:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case Cn:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case wn:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case Tn:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case En:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case Dn:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case On:case kn:case An:return Math.ceil(e/4)*Math.ceil(t/4)*16;case jn:case Mn:return Math.ceil(e/4)*Math.ceil(t/4)*8;case Nn:case Pn:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw Error(`Unable to determine texture byte length for ${n} format.`)}function nl(e){switch(e){case kt:case At:return{byteLength:1,components:1};case Mt:case jt:case It:return{byteLength:2,components:1};case Lt:case Rt:return{byteLength:2,components:4};case Pt:case Nt:case Ft:return{byteLength:4,components:1};case Bt:case Vt:return{byteLength:4,components:3}}throw Error(`THREE.TextureUtils: Unknown texture type ${e}.`)}typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`register`,{detail:{revision:`187`}})),typeof window<`u`&&(window.__THREE__?L(`WARNING: Multiple instances of Three.js being imported.`):window.__THREE__=`187`);function rl(){let e=null,t=!1,n=null,r=null;function i(t,a){r=e.requestAnimationFrame(i),n(t,a)}return{start:function(){t!==!0&&n!==null&&e!==null&&(r=e.requestAnimationFrame(i),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(e){n=e},setContext:function(t){e=t}}}function il(e){let t=new WeakMap;function n(t,n){let r=t.array,i=t.usage,a=r.byteLength,o=e.createBuffer();e.bindBuffer(n,o),e.bufferData(n,r,i),t.onUploadCallback();let s;if(r instanceof Float32Array)s=e.FLOAT;else if(typeof Float16Array<`u`&&r instanceof Float16Array)s=e.HALF_FLOAT;else if(r instanceof Uint16Array)s=t.isFloat16BufferAttribute?e.HALF_FLOAT:e.UNSIGNED_SHORT;else if(r instanceof Int16Array)s=e.SHORT;else if(r instanceof Uint32Array)s=e.UNSIGNED_INT;else if(r instanceof Int32Array)s=e.INT;else if(r instanceof Int8Array)s=e.BYTE;else if(r instanceof Uint8Array)s=e.UNSIGNED_BYTE;else if(r instanceof Uint8ClampedArray)s=e.UNSIGNED_BYTE;else throw Error(`THREE.WebGLAttributes: Unsupported buffer data format: `+r);return{buffer:o,type:s,bytesPerElement:r.BYTES_PER_ELEMENT,version:t.version,size:a}}function r(t,n,r){let i=n.array,a=n.updateRanges;if(e.bindBuffer(r,t),a.length===0)e.bufferSubData(r,0,i);else{a.sort((e,t)=>e.start-t.start);let t=0;for(let e=1;e<a.length;e++){let n=a[t],r=a[e];r.start<=n.start+n.count+1?n.count=Math.max(n.count,r.start+r.count-n.start):(++t,a[t]=r)}a.length=t+1;for(let t=0,n=a.length;t<n;t++){let n=a[t];e.bufferSubData(r,n.start*i.BYTES_PER_ELEMENT,i,n.start,n.count)}n.clearUpdateRanges()}n.onUploadCallback()}function i(e){return e.isInterleavedBufferAttribute&&(e=e.data),t.get(e)}function a(n){n.isInterleavedBufferAttribute&&(n=n.data);let r=t.get(n);r&&(e.deleteBuffer(r.buffer),t.delete(n))}function o(e,i){if(e.isInterleavedBufferAttribute&&(e=e.data),e.isGLBufferAttribute){let n=t.get(e);(!n||n.version<e.version)&&t.set(e,{buffer:e.buffer,type:e.type,bytesPerElement:e.elementSize,version:e.version});return}let a=t.get(e);if(a===void 0)t.set(e,n(e,i));else if(a.version<e.version){if(a.size!==e.array.byteLength)throw Error(`THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.`);r(a.buffer,e,i),a.version=e.version}}return{get:i,remove:a,update:o}}var al={alphahash_fragment:`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,alphahash_pars_fragment:`#ifdef USE_ALPHAHASH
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
#endif`,alphamap_fragment:`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,alphamap_pars_fragment:`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,alphatest_fragment:`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,alphatest_pars_fragment:`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,aomap_fragment:`#ifdef USE_AOMAP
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
#endif`,aomap_pars_fragment:`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,batching_pars_vertex:`#ifdef USE_BATCHING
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
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,batching_vertex:`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,begin_vertex:`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,beginnormal_vertex:`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,bsdfs:`float G_BlinnPhong_Implicit( ) {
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
} // validated`,iridescence_fragment:`#ifdef USE_IRIDESCENCE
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
#endif`,bumpmap_pars_fragment:`#ifdef USE_BUMPMAP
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
#endif`,clipping_planes_fragment:`#if NUM_CLIPPING_PLANES > 0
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
#endif`,clipping_planes_pars_fragment:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,clipping_planes_pars_vertex:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,clipping_planes_vertex:`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,color_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,color_pars_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,color_pars_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,color_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,common:`#define PI 3.141592653589793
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
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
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
} // validated`,defaultnormal_vertex:`vec3 transformedNormal = objectNormal;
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
#endif`,displacementmap_pars_vertex:`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,displacementmap_vertex:`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,emissivemap_fragment:`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,emissivemap_pars_fragment:`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,colorspace_fragment:`gl_FragColor = linearToOutputTexel( gl_FragColor );`,colorspace_pars_fragment:`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,envmap_fragment:`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,envmap_common_pars_fragment:`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,envmap_pars_fragment:`#ifdef USE_ENVMAP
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
#endif`,envmap_pars_vertex:`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,envmap_physical_pars_fragment:`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					vec3 bentNormal = cross( bitangent, viewDir );
					bentNormal = normalize( cross( bentNormal, bitangent ) );
					bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
					return getIBLRetroRadiance( viewDir, bentNormal, roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,envmap_vertex:`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,fog_vertex:`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,fog_pars_vertex:`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,fog_fragment:`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,fog_pars_fragment:`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,gradientmap_pars_fragment:`#ifdef USE_GRADIENTMAP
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
}`,lightmap_pars_fragment:`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,lights_lambert_fragment:`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,lights_lambert_pars_fragment:`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,lights_pars_begin:`uniform bool receiveShadow;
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
	vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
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
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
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
#endif
#include <lightprobes_pars_fragment>`,lights_toon_fragment:`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,lights_toon_pars_fragment:`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,lights_phong_fragment:`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,lights_phong_pars_fragment:`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,lights_physical_fragment:`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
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
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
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
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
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
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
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
#endif`,lights_physical_pars_fragment:`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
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
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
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
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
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
		return 0.5 / max( gv + gl, EPSILON );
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
		float roughness = max( material.clearcoatRoughness, 0.045 );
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
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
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
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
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
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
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
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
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
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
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
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
 	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuse = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness ) * ( 1.0 - totalScatteringDielectric );
	#else
		vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	#endif
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,lights_fragment_begin:`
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
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = texture2D( dfgLUT, vec2( material.roughness, dotNVms ) ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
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
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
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
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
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
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,lights_fragment_maps:`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,lights_fragment_end:`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,lightprobes_pars_fragment:`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5;
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = texture( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ) );
	vec4 s1 = texture( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ) );
	vec4 s2 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s3 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s4 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s5 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s6 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ) );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,logdepthbuf_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,logdepthbuf_pars_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_pars_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,map_fragment:`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,map_pars_fragment:`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,map_particle_fragment:`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,map_particle_pars_fragment:`#if defined( USE_POINTS_UV )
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
#endif`,metalnessmap_fragment:`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,metalnessmap_pars_fragment:`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,morphinstance_vertex:`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,morphcolor_vertex:`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,morphnormal_vertex:`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,morphtarget_pars_vertex:`#ifdef USE_MORPHTARGETS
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
#endif`,morphtarget_vertex:`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,normal_fragment_begin:`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
	#ifdef DOUBLE_SIDED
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
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,normal_fragment_maps:`#ifdef USE_NORMALMAP_OBJECTSPACE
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
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,normal_pars_fragment:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_pars_vertex:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_vertex:`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,normalmap_pars_fragment:`#ifdef USE_NORMALMAP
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
#endif`,clearcoat_normal_fragment_begin:`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,clearcoat_normal_fragment_maps:`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,clearcoat_pars_fragment:`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,iridescence_pars_fragment:`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,opaque_fragment:`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,packing:`vec3 packNormalToRGB( const in vec3 normal ) {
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
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,premultiplied_alpha_fragment:`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,project_vertex:`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,dithering_fragment:`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,dithering_pars_fragment:`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,roughnessmap_fragment:`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,roughnessmap_pars_fragment:`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,shadowmap_pars_fragment:`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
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
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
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
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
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
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,shadowmap_pars_vertex:`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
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
#endif`,shadowmap_vertex:`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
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
#endif`,shadowmask_pars_fragment:`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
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
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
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
}`,skinbase_vertex:`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,skinning_pars_vertex:`#ifdef USE_SKINNING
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
#endif`,skinning_vertex:`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,skinnormal_vertex:`#ifdef USE_SKINNING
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
#endif`,specularmap_fragment:`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,specularmap_pars_fragment:`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,tonemapping_fragment:`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,tonemapping_pars_fragment:`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,transmission_fragment:`#ifdef USE_TRANSMISSION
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
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,transmission_pars_fragment:`#ifdef USE_TRANSMISSION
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
#endif`,uv_pars_fragment:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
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
#endif`,uv_pars_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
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
#endif`,uv_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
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
#endif`,worldpos_vertex:`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,background_vert:`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,background_frag:`uniform sampler2D t2D;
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
}`,backgroundCube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,backgroundCube_frag:`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,cube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cube_frag:`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,depth_vert:`#include <common>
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
}`,depth_frag:`#if DEPTH_PACKING == 3200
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
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,distance_vert:`#define DISTANCE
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
}`,distance_frag:`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,equirect_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,equirect_frag:`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,linedashed_vert:`uniform float scale;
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
}`,linedashed_frag:`uniform vec3 diffuse;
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
}`,meshbasic_vert:`#include <common>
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
}`,meshbasic_frag:`uniform vec3 diffuse;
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
}`,meshlambert_vert:`#define LAMBERT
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
}`,meshlambert_frag:`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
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
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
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
}`,meshmatcap_vert:`#define MATCAP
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
}`,meshmatcap_frag:`#define MATCAP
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
}`,meshnormal_vert:`#define NORMAL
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
}`,meshnormal_frag:`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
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
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,meshphong_vert:`#define PHONG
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
}`,meshphong_frag:`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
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
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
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
}`,meshphysical_vert:`#define STANDARD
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
}`,meshphysical_frag:`#define STANDARD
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
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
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
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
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
}`,meshtoon_vert:`#define TOON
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
}`,meshtoon_frag:`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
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
}`,points_vert:`uniform float size;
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
}`,points_frag:`uniform vec3 diffuse;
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
}`,shadow_vert:`#include <common>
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
}`,shadow_frag:`uniform vec3 color;
uniform float opacity;
#include <common>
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
	#include <premultiplied_alpha_fragment>
}`,sprite_vert:`uniform float rotation;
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
}`,sprite_frag:`uniform vec3 diffuse;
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
}`},H={common:{diffuse:{value:new Si(0xffffff)},opacity:{value:1},map:{value:null},mapTransform:{value:new V},alphaMap:{value:null},alphaMapTransform:{value:new V},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new V}},envmap:{envMap:{value:null},envMapRotation:{value:new V},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new V}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new V}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new V},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new V},normalScale:{value:new z(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new V},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new V}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new V}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new V}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Si(0xffffff)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Si(0xffffff)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new V},alphaTest:{value:0},uvTransform:{value:new V}},sprite:{diffuse:{value:new Si(0xffffff)},opacity:{value:1},center:{value:new z(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new V},alphaMap:{value:null},alphaMapTransform:{value:new V},alphaTest:{value:0}}},ol={basic:{uniforms:Ws([H.common,H.specularmap,H.envmap,H.aomap,H.lightmap,H.fog]),vertexShader:al.meshbasic_vert,fragmentShader:al.meshbasic_frag},lambert:{uniforms:Ws([H.common,H.specularmap,H.envmap,H.aomap,H.lightmap,H.emissivemap,H.bumpmap,H.normalmap,H.displacementmap,H.fog,H.lights,{emissive:{value:new Si(0)},envMapIntensity:{value:1}}]),vertexShader:al.meshlambert_vert,fragmentShader:al.meshlambert_frag},phong:{uniforms:Ws([H.common,H.specularmap,H.envmap,H.aomap,H.lightmap,H.emissivemap,H.bumpmap,H.normalmap,H.displacementmap,H.fog,H.lights,{emissive:{value:new Si(0)},specular:{value:new Si(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:al.meshphong_vert,fragmentShader:al.meshphong_frag},standard:{uniforms:Ws([H.common,H.envmap,H.aomap,H.lightmap,H.emissivemap,H.bumpmap,H.normalmap,H.displacementmap,H.roughnessmap,H.metalnessmap,H.fog,H.lights,{emissive:{value:new Si(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:al.meshphysical_vert,fragmentShader:al.meshphysical_frag},toon:{uniforms:Ws([H.common,H.aomap,H.lightmap,H.emissivemap,H.bumpmap,H.normalmap,H.displacementmap,H.gradientmap,H.fog,H.lights,{emissive:{value:new Si(0)}}]),vertexShader:al.meshtoon_vert,fragmentShader:al.meshtoon_frag},matcap:{uniforms:Ws([H.common,H.bumpmap,H.normalmap,H.displacementmap,H.fog,{matcap:{value:null}}]),vertexShader:al.meshmatcap_vert,fragmentShader:al.meshmatcap_frag},points:{uniforms:Ws([H.points,H.fog]),vertexShader:al.points_vert,fragmentShader:al.points_frag},dashed:{uniforms:Ws([H.common,H.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:al.linedashed_vert,fragmentShader:al.linedashed_frag},depth:{uniforms:Ws([H.common,H.displacementmap]),vertexShader:al.depth_vert,fragmentShader:al.depth_frag},normal:{uniforms:Ws([H.common,H.bumpmap,H.normalmap,H.displacementmap,{opacity:{value:1}}]),vertexShader:al.meshnormal_vert,fragmentShader:al.meshnormal_frag},sprite:{uniforms:Ws([H.sprite,H.fog]),vertexShader:al.sprite_vert,fragmentShader:al.sprite_frag},background:{uniforms:{uvTransform:{value:new V},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:al.background_vert,fragmentShader:al.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new V}},vertexShader:al.backgroundCube_vert,fragmentShader:al.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:al.cube_vert,fragmentShader:al.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:al.equirect_vert,fragmentShader:al.equirect_frag},distance:{uniforms:Ws([H.common,H.displacementmap,{referencePosition:{value:new B},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:al.distance_vert,fragmentShader:al.distance_frag},shadow:{uniforms:Ws([H.lights,H.fog,{color:{value:new Si(0)},opacity:{value:1}}]),vertexShader:al.shadow_vert,fragmentShader:al.shadow_frag}};ol.physical={uniforms:Ws([ol.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new V},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new V},clearcoatNormalScale:{value:new z(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new V},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new V},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new V},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new V},sheen:{value:0},sheenColor:{value:new Si(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new V},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new V},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new V},transmissionSamplerSize:{value:new z},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new V},attenuationDistance:{value:0},attenuationColor:{value:new Si(0)},specularColor:{value:new Si(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new V},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new V},anisotropyVector:{value:new z},anisotropyMap:{value:null},anisotropyMapTransform:{value:new V}}]),vertexShader:al.meshphysical_vert,fragmentShader:al.meshphysical_frag};var sl={r:0,b:0,g:0},cl=new Vr,ll=new V;ll.set(-1,0,0,0,1,0,0,0,1);function ul(e,t,n,r,i,a){let o=new Si(0),s=i===!0?0:1,c,l,u=null,d=0,f=null;function p(e){let n=e.isScene===!0?e.background:null;if(n&&n.isTexture){let r=e.backgroundBlurriness>0;n=t.get(n,r)}return n}function m(t){let r=!1,i=p(t);i===null?g(o,s):i&&i.isColor&&(g(i,1),r=!0);let c=e.xr.getEnvironmentBlendMode();c===`additive`?n.buffers.color.setClear(0,0,0,1,a):c===`alpha-blend`&&n.buffers.color.setClear(0,0,0,0,a),(e.autoClear||r)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))}function h(t,n){let i=p(n);i&&i.isCubeTexture?(l===void 0&&(l=new co(new wo(1,1,1),new Zs({name:`BackgroundCubeMaterial`,uniforms:Us(ol.backgroundCube.uniforms),vertexShader:ol.backgroundCube.vertexShader,fragmentShader:ol.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute(`normal`),l.geometry.deleteAttribute(`uv`),l.onBeforeRender=function(e,t,n){this.matrixWorld.copyPosition(n.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(l)),l.material.uniforms.envMap.value=i,l.material.uniforms.backgroundBlurriness.value=n.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(cl.makeRotationFromEuler(n.backgroundRotation)).transpose(),i.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(ll),l.material.toneMapped=Tr.getTransfer(i.colorSpace)!==Kn,(u!==i||d!==i.version||f!==e.toneMapping)&&(l.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),l.layers.enableAll(),t.unshift(l,l.geometry,l.material,0,0,null)):i&&i.isTexture&&(c===void 0&&(c=new co(new zs(2,2),new Zs({name:`BackgroundMaterial`,uniforms:Us(ol.background.uniforms),vertexShader:ol.background.vertexShader,fragmentShader:ol.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute(`normal`),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=i,c.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,c.material.toneMapped=Tr.getTransfer(i.colorSpace)!==Kn,i.matrixAutoUpdate===!0&&i.updateMatrix(),c.material.uniforms.uvTransform.value.copy(i.matrix),(u!==i||d!==i.version||f!==e.toneMapping)&&(c.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),c.layers.enableAll(),t.unshift(c,c.geometry,c.material,0,0,null))}function g(t,r){t.getRGB(sl,qs(e)),n.buffers.color.setClear(sl.r,sl.g,sl.b,r,a)}function _(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return o},setClearColor:function(e,t=1){o.set(e),s=t,g(o,s)},getClearAlpha:function(){return s},setClearAlpha:function(e){s=e,g(o,s)},render:m,addToRenderList:h,dispose:_}}function dl(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},i=f(null),a=i,o=!1;function s(n,r,i,s,c){let u=!1,f=d(n,s,i,r);a!==f&&(a=f,l(a.object)),u=p(n,s,i,c),u&&m(n,s,i,c),c!==null&&t.update(c,e.ELEMENT_ARRAY_BUFFER),(u||o)&&(o=!1,b(n,r,i,s),c!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(c).buffer))}function c(){return e.createVertexArray()}function l(t){return e.bindVertexArray(t)}function u(t){return e.deleteVertexArray(t)}function d(e,t,n,i){let a=i.wireframe===!0,o=r[t.id];o===void 0&&(o={},r[t.id]=o);let s=e.isInstancedMesh===!0?e.id:0,l=o[s];l===void 0&&(l={},o[s]=l);let u=l[n.id];u===void 0&&(u={},l[n.id]=u);let d=u[a];return d===void 0&&(d=f(c()),u[a]=d),d}function f(e){let t=[],r=[],i=[];for(let e=0;e<n;e++)t[e]=0,r[e]=0,i[e]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:t,enabledAttributes:r,attributeDivisors:i,object:e,attributes:{},index:null}}function p(e,t,n,r){let i=a.attributes,o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=i[t],r=o[t];if(r===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(r=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(r=e.instanceColor)),n===void 0||n.attribute!==r||r&&n.data!==r.data)return!0;s++}return a.attributesNum!==s||a.index!==r}function m(e,t,n,r){let i={},o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=o[t];n===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(n=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(n=e.instanceColor));let r={};r.attribute=n,n&&n.data&&(r.data=n.data),i[t]=r,s++}a.attributes=i,a.attributesNum=s,a.index=r}function h(){let e=a.newAttributes;for(let t=0,n=e.length;t<n;t++)e[t]=0}function g(e){_(e,0)}function _(t,n){let r=a.newAttributes,i=a.enabledAttributes,o=a.attributeDivisors;r[t]=1,i[t]===0&&(e.enableVertexAttribArray(t),i[t]=1),o[t]!==n&&(e.vertexAttribDivisor(t,n),o[t]=n)}function v(){let t=a.newAttributes,n=a.enabledAttributes;for(let r=0,i=n.length;r<i;r++)n[r]!==t[r]&&(e.disableVertexAttribArray(r),n[r]=0)}function y(t,n,r,i,a,o,s){s===!0?e.vertexAttribIPointer(t,n,r,a,o):e.vertexAttribPointer(t,n,r,i,a,o)}function b(n,r,i,a){h();let o=a.attributes,s=i.getAttributes(),c=r.defaultAttributeValues;for(let r in s){let i=s[r];if(i.location>=0){let s=o[r];if(s===void 0&&(r===`instanceMatrix`&&n.instanceMatrix&&(s=n.instanceMatrix),r===`instanceColor`&&n.instanceColor&&(s=n.instanceColor)),s!==void 0){let r=s.normalized,o=s.itemSize,c=t.get(s);if(c===void 0)continue;let l=c.buffer,u=c.type,d=c.bytesPerElement,f=u===e.INT||u===e.UNSIGNED_INT||s.gpuType===1013;if(s.isInterleavedBufferAttribute){let t=s.data,c=t.isInterleavedBuffer===!0?t.stride:t.itemSize,p=s.offset;if(t.isInstancedInterleavedBuffer||t.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)_(i.location+e,t.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=t.meshPerAttribute*t.count)}else for(let e=0;e<i.locationSize;e++)g(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)y(i.location+e,o/i.locationSize,u,r,c*d,(p+o/i.locationSize*e)*d,f)}else{if(s.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)_(i.location+e,s.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=s.meshPerAttribute*s.count)}else for(let e=0;e<i.locationSize;e++)g(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)y(i.location+e,o/i.locationSize,u,r,o*d,o/i.locationSize*e*d,f)}}else if(c!==void 0){let t=c[r];if(t!==void 0)switch(t.length){case 2:e.vertexAttrib2fv(i.location,t);break;case 3:e.vertexAttrib3fv(i.location,t);break;case 4:e.vertexAttrib4fv(i.location,t);break;default:e.vertexAttrib1fv(i.location,t)}}}}v()}function x(){T();for(let e in r){let t=r[e];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)u(t[e].object),delete t[e];delete n[e]}}delete r[e]}}function S(e){if(r[e.id]===void 0)return;let t=r[e.id];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)u(t[e].object),delete t[e];delete n[e]}}delete r[e.id]}function C(e){for(let t in r){let n=r[t];for(let t in n){let r=n[t];if(r[e.id]===void 0)continue;let i=r[e.id];for(let e in i)u(i[e].object),delete i[e];delete r[e.id]}}}function w(e){for(let t in r){let n=r[t],i=e.isInstancedMesh===!0?e.id:0,a=n[i];if(a!==void 0){for(let e in a){let t=a[e];for(let e in t)u(t[e].object),delete t[e];delete a[e]}delete n[i],Object.keys(n).length===0&&delete r[t]}}}function T(){E(),o=!0,a!==i&&(a=i,l(a.object))}function E(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:s,reset:T,resetDefaultState:E,dispose:x,releaseStatesOfGeometry:S,releaseStatesOfObject:w,releaseStatesOfProgram:C,initAttributes:h,enableAttribute:g,disableUnusedAttributes:v}}function fl(e,t,n){let r;this.setMode=function(e){r=e},this.render=function(t,i){e.drawArrays(r,t,i),n.update(i,r,1)},this.renderInstances=function(t,i,a){a!==0&&(e.drawArraysInstanced(r,t,i,a),n.update(i,r,a))},this.renderMultiDraw=function(e,i,a){if(a===0)return;t.get(`WEBGL_multi_draw`).multiDrawArraysWEBGL(r,e,0,i,0,a);let o=0;for(let e=0;e<a;e++)o+=i[e];n.update(o,r,1)}}function pl(e,t,n,r){let i;function a(){if(i!==void 0)return i;if(t.has(`EXT_texture_filter_anisotropic`)===!0){let n=t.get(`EXT_texture_filter_anisotropic`);i=e.getParameter(n.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(t){return t===1023||r.convert(t)===e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT)}function s(n){let i=n===1016&&(t.has(`EXT_color_buffer_half_float`)||t.has(`EXT_color_buffer_float`));return!(n!==1009&&n!==1015&&!i&&r.convert(n)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))}function c(t){if(t===`highp`){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return`highp`;t=`mediump`}return t===`mediump`&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?`mediump`:`lowp`}let l=n.precision===void 0?`highp`:n.precision,u=c(l);u!==l&&(L(`WebGLRenderer:`,l,`not supported, using`,u,`instead.`),l=u);let d=n.reversedDepthBuffer===!0&&t.has(`EXT_clip_control`),f=n.logarithmicDepthBuffer===!0&&d===!1;n.reversedDepthBuffer===!0&&d===!1&&L(`WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.`),n.logarithmicDepthBuffer===!0&&d===!0&&L(`WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.`);let p=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),m=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),h=e.getParameter(e.MAX_TEXTURE_SIZE),g=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),_=e.getParameter(e.MAX_VERTEX_ATTRIBS),v=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),y=e.getParameter(e.MAX_VARYING_VECTORS),b=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),x=e.getParameter(e.MAX_SAMPLES),S=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:a,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:s,precision:l,logarithmicDepthBuffer:f,reversedDepthBuffer:d,maxTextures:p,maxVertexTextures:m,maxTextureSize:h,maxCubemapSize:g,maxAttributes:_,maxVertexUniforms:v,maxVaryings:y,maxFragmentUniforms:b,maxSamples:x,samples:S}}function ml(e){let t=this,n=null,r=0,i=!1,a=!1,o=new Ea,s=new V,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(e,t){let n=e.length!==0||t||r!==0||i;return i=t,r=e.length,n},this.beginShadows=function(){a=!0,u(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(e,t){n=u(e,t,0)},this.setState=function(t,o,s){let d=t.clippingPlanes,f=t.clipIntersection,p=t.clipShadows,m=e.get(t);if(!i||d===null||d.length===0||a&&!p)a?u(null):l();else{let e=a?0:r,t=e*4,i=m.clippingState||null;c.value=i,i=u(d,o,t,s);for(let e=0;e!==t;++e)i[e]=n[e];m.clippingState=i,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=e}};function l(){c.value!==n&&(c.value=n,c.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0}function u(e,n,r,i){let a=e===null?0:e.length,l=null;if(a!==0){if(l=c.value,i!==!0||l===null){let t=r+a*4,i=n.matrixWorldInverse;s.getNormalMatrix(i),(l===null||l.length<t)&&(l=new Float32Array(t));for(let t=0,n=r;t!==a;++t,n+=4)o.copy(e[t]).applyMatrix4(i,s),o.normal.toArray(l,n),l[n+3]=o.constant}c.value=l,c.needsUpdate=!0}return t.numPlanes=a,t.numIntersection=0,l}}var hl=class extends Rr{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new yo(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new wo(5,5,5),i=new Zs({name:`CubemapFromEquirect`,uniforms:Us(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});i.uniforms.tEquirect.value=t;let a=new co(r,i),o=t.minFilter;return t.minFilter===1008&&(t.minFilter=Et),new Vc(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let i=e.getRenderTarget();for(let i=0;i<6;i++)e.setRenderTarget(this,i),e.clear(t,n,r);e.setRenderTarget(i)}},gl=256,_l=3,vl=20,yl=256,bl=16,xl=3,Sl=new B,Cl=new Si,wl=class e{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Vc(1,10,null),this._boxMesh=new co(new wo(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,r=100,i={}){let{size:a=256,position:o=Sl}=i,s=this._renderer;this._setSize(a);let c=this._allocateTarget(),l=this._getSourceTarget(!0);t>0&&(l.texture.mipmapsAutoUpdate=!1);let u=s.autoClear,d=s.autoClearColor,f=s.autoClearDepth,p=s.autoClearStencil,m=e.background;s.autoClear=!0,s.autoClearColor=!0,s.autoClearDepth=!0,s.autoClearStencil=!0,m===null&&(e.background=s.getClearColor(Cl));let h=new Vc(n,r,l);return h.position.copy(o),h.update(s,e),s.autoClear=u,s.autoClearColor=d,s.autoClearDepth=f,s.autoClearStencil=p,e.background=m,t>0&&(l.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=jl(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Al(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(gl,mr(e))}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?gl:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=Tl(e,!1,!1),n=Math.log2(e)-_l;for(let r=0;r<=n;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name=`PMREM`,t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Tl(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,n){let r=this._boxMesh,i=this._cubeCamera;r.material=n,i.renderTarget=e,i.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),i.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===301||e.mapping===302?(this._cubemapMaterial===null&&(this._cubemapMaterial=jl()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Al()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=Dl(),this._integrationMaterial=Ol());let n=this._cubeSize,r=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(n/bl);for(let o=0;o<=r;o++){let s=e.lodToRoughness(o,r);if(o>r-xl)a.roughness.value=s,this._renderCube(t,o,this._integrationMaterial);else{let e=s>0?Math.log2(n)+.5*Math.log2(6/(yl*s**4))+.5:0;i.roughness.value=s,i.lodBias.value=e,this._renderCube(t,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=kl());let n=this._blurMaterial,r=n.uniforms,i=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=i.texture,this._renderCube(e,0,n),r.envMap.value=e.texture,this._renderCube(i,0,n)}};function Tl(e,t,n){return new hl(e,{minFilter:Ot,generateMipmaps:t,type:It,colorSpace:Wn,depthBuffer:n})}function El(e,t,n){return new Zs({name:e,uniforms:t,vertexShader:al.cube_vert,fragmentShader:n,side:1,blending:0,depthTest:!1,depthWrite:!1})}function Dl(){return El(`PMREMGGXConvolution`,{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${yl}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function Ol(){return El(`PMREMGGXIntegration`,{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:bl}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function kl(){return El(`PMREMSphericalGaussianBlur`,{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${vl}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function Al(){return El(`PMREMEquirectangularToCubemap`,{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function jl(){return El(`PMREMCubemapToCubemap`,{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function Ml(e){let t=new WeakMap,n=new WeakMap,r=null;function i(e,t=!1){return e==null?null:t?o(e):a(e)}function a(n){if(n&&n.isTexture){let r=n.mapping;if(r===303||r===304){if(t.has(n))return s(t.get(n).texture,n.mapping);{let r=n.image;if(r&&r.height>0){let i=new hl(r.height);return i.fromEquirectangularTexture(e,n),t.set(n,i),n.addEventListener(`dispose`,l),s(i.texture,n.mapping)}return null}}}return n}function o(t){if(t&&t.isTexture&&t.isPMREMTexture!==!0){let i=t.mapping,a=i===303||i===304,o=i===301||i===302;if(a||o){let i=n.get(t),s=i===void 0?0:i.texture.pmremVersion;if(t.isRenderTargetTexture&&t.pmremVersion!==s)return r===null&&(r=new wl(e)),i=a?r.fromEquirectangular(t,i):r.fromCubemap(t,i),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),i.texture;if(i!==void 0)return i.texture;{let s=t.image;return a&&s&&s.height>0||o&&s&&c(s)?(r===null&&(r=new wl(e)),i=a?r.fromEquirectangular(t):r.fromCubemap(t),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),t.addEventListener(`dispose`,u),i.texture):null}}}return t}function s(e,t){return t===303?e.mapping=301:t===304&&(e.mapping=302),e}function c(e){let t=0;for(let n=0;n<6;n++)e[n]!==void 0&&t++;return t===6}function l(e){let n=e.target;n.removeEventListener(`dispose`,l);let r=t.get(n);r!==void 0&&(t.delete(n),r.dispose())}function u(e){let t=e.target;t.removeEventListener(`dispose`,u);let r=n.get(t);r!==void 0&&(n.delete(t),r.dispose())}function d(){t=new WeakMap,n=new WeakMap,r!==null&&(r.dispose(),r=null)}return{get:i,dispose:d}}function Nl(e){let t={};function n(n){if(t[n]!==void 0)return t[n];let r=e.getExtension(n);return t[n]=r,r}return{has:function(e){return n(e)!==null},init:function(){n(`EXT_color_buffer_float`),n(`WEBGL_clip_cull_distance`),n(`OES_texture_float_linear`),n(`EXT_color_buffer_half_float`),n(`WEBGL_multisampled_render_to_texture`),n(`WEBGL_render_shared_exponent`)},get:function(e){let t=n(e);return t===null&&rr(`WebGLRenderer: `+e+` extension not supported.`),t}}}function Pl(e,t,n,r){let i={},a=new WeakMap,o=new FinalizationRegistry(e=>delete i[e]);function s(e){c(e.target)}function c(e){e.index!==null&&t.remove(e.index);for(let n in e.attributes)t.remove(e.attributes[n]);e.removeEventListener(`dispose`,s),delete i[e.id],o.unregister(e);let c=a.get(e);c&&(t.remove(c),a.delete(e)),r.releaseStatesOfGeometry(e),e.isInstancedBufferGeometry===!0&&delete e._maxInstanceCount,n.memory.geometries--}function l(e,t){return i[t.id]===void 0&&(t.addEventListener(`dispose`,s),i[t.id]=new WeakRef(t),o.register(t,t.id,t),n.memory.geometries++),t}function u(n){let r=n.attributes;for(let n in r)t.update(r[n],e.ARRAY_BUFFER)}function d(e){let n=e.index,r=e.attributes.position,i=0;if(r===void 0)return;let o=n===null?r.array.length/3-1:n.array.length,s=new(r.count>=65535?aa:ia)(Math.ceil(o/3)*6,1),c=s.array;if(n!==null){let e=n.array;i=n.version;for(let t=0,n=0;t<o;t+=3){let r=e[t+0],i=e[t+1],a=e[t+2];c[n++]=r,c[n++]=i,c[n++]=i,c[n++]=a,c[n++]=a,c[n++]=r}}else{i=r.version;for(let e=0,t=0;e<o;e+=3){let n=e+0,r=e+1,i=e+2;c[t++]=n,c[t++]=r,c[t++]=r,c[t++]=i,c[t++]=i,c[t++]=n}}s.version=i;let l=a.get(e);l&&t.remove(l),a.set(e,s)}function f(e){let t=a.get(e);if(t){let n=e.index;n!==null&&t.version<n.version&&d(e)}else d(e);return a.get(e)}function p(){for(let e in i){let t=i[e].deref();t!==void 0&&c(t)}}return{get:l,update:u,getWireframeAttribute:f,dispose:p}}function Fl(e,t,n){let r,i,a;this.setMode=function(e){r=e},this.setIndex=function(e){i=e.type,a=e.bytesPerElement},this.render=function(t,o){e.drawElements(r,o,i,t*a),n.update(o,r,1)},this.renderInstances=function(t,o,s){s!==0&&(e.drawElementsInstanced(r,o,i,t*a,s),n.update(o,r,s))},this.renderMultiDraw=function(e,a,o){if(o===0)return;t.get(`WEBGL_multi_draw`).multiDrawElementsWEBGL(r,a,0,i,e,0,o);let s=0;for(let e=0;e<o;e++)s+=a[e];n.update(s,r,1)}}function Il(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};function r(t,r,i){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=t/3*i;break;case e.LINES:n.lines+=t/2*i;break;case e.LINE_STRIP:n.lines+=i*(t-1);break;case e.LINE_LOOP:n.lines+=i*t;break;case e.POINTS:n.points+=i*t;break;default:R(`WebGLInfo: Unknown draw mode:`,r)}}function i(){n.calls=0,n.triangles=0,n.points=0,n.lines=0}return{memory:t,render:n,programs:null,autoReset:!0,reset:i,update:r}}function Ll(e,t,n){let r=new WeakMap,i=new Ir;function a(a,o,s){let c=a.morphTargetInfluences,l=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=l===void 0?0:l.length,d=r.get(o);if(d===void 0||d.count!==u){d!==void 0&&d.texture.dispose();let e=o.morphAttributes.position!==void 0,n=o.morphAttributes.normal!==void 0,a=o.morphAttributes.color!==void 0,s=o.morphAttributes.position||[],c=o.morphAttributes.normal||[],l=o.morphAttributes.color||[],f=0;e===!0&&(f=1),n===!0&&(f=2),a===!0&&(f=3);let p=o.attributes.position.count*f,m=1;p>t.maxTextureSize&&(m=Math.ceil(p/t.maxTextureSize),p=t.maxTextureSize);let h=new Float32Array(p*m*4*u),g=new zr(h,p,m,u);g.type=Ft,g.needsUpdate=!0;let _=f*4;for(let t=0;t<u;t++){let r=s[t],o=c[t],u=l[t],d=p*m*4*t;for(let t=0;t<r.count;t++){let s=t*_;e===!0&&(i.fromBufferAttribute(r,t),h[d+s+0]=i.x,h[d+s+1]=i.y,h[d+s+2]=i.z,h[d+s+3]=0),n===!0&&(i.fromBufferAttribute(o,t),h[d+s+4]=i.x,h[d+s+5]=i.y,h[d+s+6]=i.z,h[d+s+7]=0),a===!0&&(i.fromBufferAttribute(u,t),h[d+s+8]=i.x,h[d+s+9]=i.y,h[d+s+10]=i.z,h[d+s+11]=u.itemSize===4?i.w:1)}}d={count:u,texture:g,size:new z(p,m)},r.set(o,d);function v(){g.dispose(),r.delete(o),o.removeEventListener(`dispose`,v)}o.addEventListener(`dispose`,v)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)s.getUniforms().setValue(e,`morphTexture`,a.morphTexture,n);else{let t=0;for(let e=0;e<c.length;e++)t+=c[e];let n=o.morphTargetsRelative?1:1-t;s.getUniforms().setValue(e,`morphTargetBaseInfluence`,n),s.getUniforms().setValue(e,`morphTargetInfluences`,c)}s.getUniforms().setValue(e,`morphTargetsTexture`,d.texture,n),s.getUniforms().setValue(e,`morphTargetsTextureSize`,d.size)}return{update:a}}function Rl(e,t,n,r,i){let a=new WeakMap;function o(r){let o=i.render.frame,s=r.geometry,l=t.get(r,s);if(a.get(l)!==o&&(t.update(l),a.set(l,o)),r.isInstancedMesh&&(r.hasEventListener(`dispose`,c)===!1&&r.addEventListener(`dispose`,c),a.get(r)!==o&&(n.update(r.instanceMatrix,e.ARRAY_BUFFER),r.instanceColor!==null&&n.update(r.instanceColor,e.ARRAY_BUFFER),a.set(r,o))),r.isSkinnedMesh){let e=r.skeleton;a.get(e)!==o&&(e.update(),a.set(e,o))}return l}function s(){a=new WeakMap}function c(e){let t=e.target;t.removeEventListener(`dispose`,c),r.releaseStatesOfObject(t),n.remove(t.instanceMatrix),t.instanceColor!==null&&n.remove(t.instanceColor)}return{update:o,dispose:s}}var zl={1:`LINEAR_TONE_MAPPING`,2:`REINHARD_TONE_MAPPING`,3:`CINEON_TONE_MAPPING`,4:`ACES_FILMIC_TONE_MAPPING`,6:`AGX_TONE_MAPPING`,7:`NEUTRAL_TONE_MAPPING`,5:`CUSTOM_TONE_MAPPING`};function Bl(e,t,n,r,i,a){let o=new Rr(t,n,{type:e,depthBuffer:i,stencilBuffer:a,samples:r?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),s=null,c=null,l=null,u=new va;u.setAttribute(`position`,new oa([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute(`uv`,new oa([0,2,0,0,2,0],2));let d=new Qs({uniforms:{tDiffuse:{value:null}},vertexShader:`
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

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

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
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),f=new co(u,d),p=new Ic(-1,1,1,-1,0,1),m=null,h=null,g=!1,_,v=null,y=[],b=!1;this.setSize=function(e,t){o.setSize(e,t),s!==null&&s.setSize(e,t),c!==null&&c.setSize(e,t);for(let n=0;n<y.length;n++){let r=y[n];r.setSize&&r.setSize(e,t)}},this.setEffects=function(e){y=e,b=y.length>0&&y[0].isRenderPass===!0;let t=o.width,n=o.height;y.length>0&&s===null&&(s=new Rr(t,n,{type:It,depthBuffer:!1,stencilBuffer:!1}),c=new Rr(t,n,{type:It,depthBuffer:!1,stencilBuffer:!1}));let r=i===!0&&y.some(e=>e.needsDepthTexture===!0);r!==(o.depthTexture!==null)&&(r===!0&&l===null&&(l=new xo(t,n),a===!0&&(l.format=Kt,l.type=zt)),o.dispose(),o.depthTexture=r?l:null,o.resolveDepthBuffer=r,o.storeMultisampledDepthBuffer=r);for(let e=0;e<y.length;e++){let i=y[e];i.setSize&&i.setSize(t,n),r&&i.needsDepthTexture===!0&&i.setDepthTexture&&i.setDepthTexture(l)}},this.begin=function(e,t){if(g||e.toneMapping===0&&y.length===0)return!1;if(v=t,t!==null){let e=t.width,n=t.height;(o.width!==e||o.height!==n)&&this.setSize(e,n)}return b===!1&&e.setRenderTarget(o),_=e.toneMapping,e.toneMapping=0,!0},this.hasRenderPass=function(){return b},this.end=function(e,t){e.toneMapping=_,g=!0;let n=o,r=s;for(let i=0;i<y.length;i++){let a=y[i];a.enabled!==!1&&(a.render(e,r,n,t),a.needsSwap!==!1&&(n=r,r=r===s?c:s))}if(m!==e.outputColorSpace||h!==e.toneMapping){m=e.outputColorSpace,h=e.toneMapping,d.defines={},Tr.getTransfer(m)===`srgb`&&(d.defines.SRGB_TRANSFER=``);let t=zl[h];t&&(d.defines[t]=``),d.needsUpdate=!0}d.uniforms.tDiffuse.value=n.texture,e.setRenderTarget(v),e.render(f,p),v=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){o.dispose(),s!==null&&s.dispose(),c!==null&&c.dispose(),u.dispose(),d.dispose()}}var Vl=new Fr,Hl=new xo(1,1),Ul=new So(1),Wl=new zr,Gl=new Br,Kl=new yo,ql=[],Jl=[],Yl=new Float32Array(16),Xl=new Float32Array(9),Zl=new Float32Array(4);function Ql(e,t,n){let r=e[0];if(r<=0||r>0)return e;let i=t*n,a=ql[i];if(a===void 0&&(a=new Float32Array(i),ql[i]=a),t!==0){r.toArray(a,0);for(let r=1,i=0;r!==t;++r)i+=n,e[r].toArray(a,i)}return a}function $l(e,t){if(e.length!==t.length)return!1;for(let n=0,r=e.length;n<r;n++)if(e[n]!==t[n])return!1;return!0}function eu(e,t){for(let n=0,r=t.length;n<r;n++)e[n]=t[n]}function tu(e,t){let n=Jl[t];n===void 0&&(n=new Int32Array(t),Jl[t]=n);for(let r=0;r!==t;++r)n[r]=e.allocateTextureUnit();return n}function nu(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function ru(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if($l(n,t))return;e.uniform2fv(this.addr,t),eu(n,t)}}function iu(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if($l(n,t))return;e.uniform3fv(this.addr,t),eu(n,t)}}function au(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if($l(n,t))return;e.uniform4fv(this.addr,t),eu(n,t)}}function ou(e,t){let n=this.cache,r=t.elements;if(r===void 0){if($l(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),eu(n,t)}else{if($l(n,r))return;Zl.set(r),e.uniformMatrix2fv(this.addr,!1,Zl),eu(n,r)}}function su(e,t){let n=this.cache,r=t.elements;if(r===void 0){if($l(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),eu(n,t)}else{if($l(n,r))return;Xl.set(r),e.uniformMatrix3fv(this.addr,!1,Xl),eu(n,r)}}function cu(e,t){let n=this.cache,r=t.elements;if(r===void 0){if($l(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),eu(n,t)}else{if($l(n,r))return;Yl.set(r),e.uniformMatrix4fv(this.addr,!1,Yl),eu(n,r)}}function lu(e,t){let n=this.cache;n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function uu(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if($l(n,t))return;e.uniform2iv(this.addr,t),eu(n,t)}}function du(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if($l(n,t))return;e.uniform3iv(this.addr,t),eu(n,t)}}function fu(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if($l(n,t))return;e.uniform4iv(this.addr,t),eu(n,t)}}function pu(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function mu(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if($l(n,t))return;e.uniform2uiv(this.addr,t),eu(n,t)}}function hu(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if($l(n,t))return;e.uniform3uiv(this.addr,t),eu(n,t)}}function gu(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if($l(n,t))return;e.uniform4uiv(this.addr,t),eu(n,t)}}function _u(e){return e.version===0&&(e.compareFunction=519,e.needsUpdate=!0),e}function vu(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i);let a;a=this.type===e.SAMPLER_2D_SHADOW?_u(Hl):Vl,n.setTexture2D(t||a,i)}function yu(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture3D(t||Gl,i)}function bu(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i);let a;a=this.type===e.SAMPLER_CUBE_SHADOW?_u(Ul):Kl,n.setTextureCube(t||a,i)}function xu(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture2DArray(t||Wl,i)}function Su(e){switch(e){case 5126:return nu;case 35664:return ru;case 35665:return iu;case 35666:return au;case 35674:return ou;case 35675:return su;case 35676:return cu;case 5124:case 35670:return lu;case 35667:case 35671:return uu;case 35668:case 35672:return du;case 35669:case 35673:return fu;case 5125:return pu;case 36294:return mu;case 36295:return hu;case 36296:return gu;case 35678:case 36198:case 36298:case 36306:case 35682:return vu;case 35679:case 36299:case 36307:return yu;case 35680:case 36300:case 36308:case 36293:return bu;case 36289:case 36303:case 36311:case 36292:return xu}}function Cu(e,t){e.uniform1fv(this.addr,t)}function wu(e,t){let n=Ql(t,this.size,2);e.uniform2fv(this.addr,n)}function Tu(e,t){let n=Ql(t,this.size,3);e.uniform3fv(this.addr,n)}function Eu(e,t){let n=Ql(t,this.size,4);e.uniform4fv(this.addr,n)}function Du(e,t){let n=Ql(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function Ou(e,t){let n=Ql(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function ku(e,t){let n=Ql(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function Au(e,t){e.uniform1iv(this.addr,t)}function ju(e,t){e.uniform2iv(this.addr,t)}function Mu(e,t){e.uniform3iv(this.addr,t)}function Nu(e,t){e.uniform4iv(this.addr,t)}function Pu(e,t){e.uniform1uiv(this.addr,t)}function Fu(e,t){e.uniform2uiv(this.addr,t)}function Iu(e,t){e.uniform3uiv(this.addr,t)}function Lu(e,t){e.uniform4uiv(this.addr,t)}function Ru(e,t,n){let r=this.cache,i=t.length,a=tu(n,i);$l(r,a)||(e.uniform1iv(this.addr,a),eu(r,a));let o;o=this.type===e.SAMPLER_2D_SHADOW?_u(Hl):Vl;for(let e=0;e!==i;++e)n.setTexture2D(t[e]||o,a[e])}function zu(e,t,n){let r=this.cache,i=t.length,a=tu(n,i);$l(r,a)||(e.uniform1iv(this.addr,a),eu(r,a));for(let e=0;e!==i;++e)n.setTexture3D(t[e]||Gl,a[e])}function Bu(e,t,n){let r=this.cache,i=t.length,a=tu(n,i);$l(r,a)||(e.uniform1iv(this.addr,a),eu(r,a));let o;o=this.type===e.SAMPLER_CUBE_SHADOW?_u(Ul):Kl;for(let e=0;e!==i;++e)n.setTextureCube(t[e]||o,a[e])}function Vu(e,t,n){let r=this.cache,i=t.length,a=tu(n,i);$l(r,a)||(e.uniform1iv(this.addr,a),eu(r,a));for(let e=0;e!==i;++e)n.setTexture2DArray(t[e]||Wl,a[e])}function Hu(e){switch(e){case 5126:return Cu;case 35664:return wu;case 35665:return Tu;case 35666:return Eu;case 35674:return Du;case 35675:return Ou;case 35676:return ku;case 5124:case 35670:return Au;case 35667:case 35671:return ju;case 35668:case 35672:return Mu;case 35669:case 35673:return Nu;case 5125:return Pu;case 36294:return Fu;case 36295:return Iu;case 36296:return Lu;case 35678:case 36198:case 36298:case 36306:case 35682:return Ru;case 35679:case 36299:case 36307:return zu;case 35680:case 36300:case 36308:case 36293:return Bu;case 36289:case 36303:case 36311:case 36292:return Vu}}var Uu=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Su(t.type)}},Wu=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Hu(t.type)}},Gu=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let i=0,a=r.length;i!==a;++i){let a=r[i];a.setValue(e,t[a.id],n)}}},Ku=/(\w+)(\])?(\[|\.)?/g;function qu(e,t){e.seq.push(t),e.map[t.id]=t}function Ju(e,t,n){let r=e.name,i=r.length;for(Ku.lastIndex=0;;){let a=Ku.exec(r),o=Ku.lastIndex,s=a[1],c=a[2]===`]`,l=a[3];if(c&&(s|=0),l===void 0||l===`[`&&o+2===i){qu(n,l===void 0?new Uu(s,e,t):new Wu(s,e,t));break}{let e=n.map[s];e===void 0&&(e=new Gu(s),qu(n,e)),n=e}}}var Yu=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let n=e.getActiveUniform(t,r);Ju(n,e.getUniformLocation(t,n.name),this)}let r=[],i=[];for(let t of this.seq)t.type===e.SAMPLER_2D_SHADOW||t.type===e.SAMPLER_CUBE_SHADOW||t.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(t):i.push(t);r.length>0&&(this.seq=r.concat(i))}setValue(e,t,n,r){let i=this.map[t];i!==void 0&&i.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let i=0,a=t.length;i!==a;++i){let a=t[i],o=n[a.id];o.needsUpdate!==!1&&a.setValue(e,o.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,i=e.length;r!==i;++r){let i=e[r];i.id in t&&n.push(i)}return n}};function Xu(e,t,n){let r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),r}var Zu=37297,Qu=0;function $u(e,t){let n=e.split(`
`),r=[],i=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let e=i;e<a;e++){let i=e+1;r.push(`${i===t?`>`:` `} ${i}: ${n[e]}`)}return r.join(`
`)}var ed=new V;function td(e){Tr._getMatrix(ed,Tr.workingColorSpace,e);let t=`mat3( ${ed.elements.map(e=>e.toFixed(4))} )`;switch(Tr.getTransfer(e)){case Gn:return[t,`LinearTransferOETF`];case Kn:return[t,`sRGBTransferOETF`];default:return L(`WebGLProgram: Unsupported color space: `,e),[t,`LinearTransferOETF`]}}function nd(e,t,n){let r=e.getShaderParameter(t,e.COMPILE_STATUS),i=(e.getShaderInfoLog(t)||``).trim();if(r&&i===``)return``;let a=/ERROR: 0:(\d+)/.exec(i);if(a){let r=parseInt(a[1]);return n.toUpperCase()+`

`+i+`

`+$u(e.getShaderSource(t),r)}return i}function rd(e,t){let n=td(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,`}`].join(`
`)}var id={1:`Linear`,2:`Reinhard`,3:`Cineon`,4:`ACESFilmic`,6:`AgX`,7:`Neutral`,5:`Custom`};function ad(e,t){let n=id[t];return n===void 0?(L(`WebGLProgram: Unsupported toneMapping:`,t),`vec3 `+e+`( vec3 color ) { return LinearToneMapping( color ); }`):`vec3 `+e+`( vec3 color ) { return `+n+`ToneMapping( color ); }`}var od=new B;function sd(){return Tr.getLuminanceCoefficients(od),[`float luminance( const in vec3 rgb ) {`,`	const vec3 weights = vec3( ${od.x.toFixed(4)}, ${od.y.toFixed(4)}, ${od.z.toFixed(4)} );`,`	return dot( weights, rgb );`,`}`].join(`
`)}function cd(e){return[e.extensionClipCullDistance?`#extension GL_ANGLE_clip_cull_distance : require`:``,e.extensionMultiDraw?`#extension GL_ANGLE_multi_draw : require`:``].filter(dd).join(`
`)}function ld(e){let t=[];for(let n in e){let r=e[n];r!==!1&&t.push(`#define `+n+` `+r)}return t.join(`
`)}function ud(e,t){let n={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let i=0;i<r;i++){let r=e.getActiveAttrib(t,i),a=r.name,o=1;r.type===e.FLOAT_MAT2&&(o=2),r.type===e.FLOAT_MAT3&&(o=3),r.type===e.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}function dd(e){return e!==``}function fd(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function pd(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var md=/^[ \t]*#include +<([\w\d./]+)>/gm;function hd(e){return e.replace(md,gd)}function gd(e,t){let n=al[t];if(n===void 0)throw Error(`THREE.WebGLProgram: Can not resolve #include <`+t+`>`);return hd(n)}var _d=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function vd(e){return e.replace(_d,yd)}function yd(e,t,n,r){let i=``;for(let e=parseInt(t);e<parseInt(n);e++)i+=r.replace(/\[\s*i\s*\]/g,`[ `+e+` ]`).replace(/UNROLLED_LOOP_INDEX/g,e);return i}function bd(e){let t=`precision ${e.precision} float;
	precision ${e.precision} int;
	precision ${e.precision} sampler2D;
	precision ${e.precision} samplerCube;
	precision ${e.precision} sampler3D;
	precision ${e.precision} sampler2DArray;
	precision ${e.precision} sampler2DShadow;
	precision ${e.precision} samplerCubeShadow;
	precision ${e.precision} sampler2DArrayShadow;
	precision ${e.precision} isampler2D;
	precision ${e.precision} isampler3D;
	precision ${e.precision} isamplerCube;
	precision ${e.precision} isampler2DArray;
	precision ${e.precision} usampler2D;
	precision ${e.precision} usampler3D;
	precision ${e.precision} usamplerCube;
	precision ${e.precision} usampler2DArray;
	`;return e.precision===`highp`?t+=`
#define HIGH_PRECISION`:e.precision===`mediump`?t+=`
#define MEDIUM_PRECISION`:e.precision===`lowp`&&(t+=`
#define LOW_PRECISION`),t}var xd={1:`SHADOWMAP_TYPE_PCF`,3:`SHADOWMAP_TYPE_VSM`};function Sd(e){return xd[e.shadowMapType]||`SHADOWMAP_TYPE_BASIC`}var Cd={302:`ENVMAP_MODE_REFRACTION`};function wd(e){return e.envMap===!1?`ENVMAP_MODE_REFLECTION`:Cd[e.envMapMode]||`ENVMAP_MODE_REFLECTION`}var Td={0:`ENVMAP_BLENDING_MULTIPLY`,1:`ENVMAP_BLENDING_MIX`,2:`ENVMAP_BLENDING_ADD`};function Ed(e){return e.envMap===!1?`ENVMAP_BLENDING_NONE`:Td[e.combine]||`ENVMAP_BLENDING_NONE`}function Dd(e,t,n,r){let i=e.getContext(),a=n.defines,o=n.vertexShader,s=n.fragmentShader,c=Sd(n),l=n.envMapPMREM===!0?`ENVMAP_TYPE_PMREM`:`ENVMAP_TYPE_CUBE`,u=wd(n),d=Ed(n),f=cd(n),p=ld(a),m=i.createProgram(),h,g,_=n.glslVersion?`#version `+n.glslVersion+`
`:``;n.isRawShaderMaterial?(h=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(dd).join(`
`),h.length>0&&(h+=`
`),g=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(dd).join(`
`),g.length>0&&(g+=`
`)):(h=[bd(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.extensionClipCullDistance?`#define USE_CLIP_DISTANCE`:``,n.batching?`#define USE_BATCHING`:``,n.batchingColor?`#define USE_BATCHING_COLOR`:``,n.instancing?`#define USE_INSTANCING`:``,n.instancingColor?`#define USE_INSTANCING_COLOR`:``,n.instancingMorph?`#define USE_INSTANCING_MORPH`:``,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.map?`#define USE_MAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+u:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.displacementMap?`#define USE_DISPLACEMENTMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.mapUv?`#define MAP_UV `+n.mapUv:``,n.alphaMapUv?`#define ALPHAMAP_UV `+n.alphaMapUv:``,n.lightMapUv?`#define LIGHTMAP_UV `+n.lightMapUv:``,n.aoMapUv?`#define AOMAP_UV `+n.aoMapUv:``,n.emissiveMapUv?`#define EMISSIVEMAP_UV `+n.emissiveMapUv:``,n.bumpMapUv?`#define BUMPMAP_UV `+n.bumpMapUv:``,n.normalMapUv?`#define NORMALMAP_UV `+n.normalMapUv:``,n.displacementMapUv?`#define DISPLACEMENTMAP_UV `+n.displacementMapUv:``,n.metalnessMapUv?`#define METALNESSMAP_UV `+n.metalnessMapUv:``,n.roughnessMapUv?`#define ROUGHNESSMAP_UV `+n.roughnessMapUv:``,n.anisotropyMapUv?`#define ANISOTROPYMAP_UV `+n.anisotropyMapUv:``,n.clearcoatMapUv?`#define CLEARCOATMAP_UV `+n.clearcoatMapUv:``,n.clearcoatNormalMapUv?`#define CLEARCOAT_NORMALMAP_UV `+n.clearcoatNormalMapUv:``,n.clearcoatRoughnessMapUv?`#define CLEARCOAT_ROUGHNESSMAP_UV `+n.clearcoatRoughnessMapUv:``,n.diffuseRoughnessMapUv?`#define DIFFUSE_ROUGHNESSMAP_UV `+n.diffuseRoughnessMapUv:``,n.iridescenceMapUv?`#define IRIDESCENCEMAP_UV `+n.iridescenceMapUv:``,n.iridescenceThicknessMapUv?`#define IRIDESCENCE_THICKNESSMAP_UV `+n.iridescenceThicknessMapUv:``,n.sheenColorMapUv?`#define SHEEN_COLORMAP_UV `+n.sheenColorMapUv:``,n.sheenRoughnessMapUv?`#define SHEEN_ROUGHNESSMAP_UV `+n.sheenRoughnessMapUv:``,n.specularMapUv?`#define SPECULARMAP_UV `+n.specularMapUv:``,n.specularColorMapUv?`#define SPECULAR_COLORMAP_UV `+n.specularColorMapUv:``,n.specularIntensityMapUv?`#define SPECULAR_INTENSITYMAP_UV `+n.specularIntensityMapUv:``,n.transmissionMapUv?`#define TRANSMISSIONMAP_UV `+n.transmissionMapUv:``,n.thicknessMapUv?`#define THICKNESSMAP_UV `+n.thicknessMapUv:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexNormals?`#define HAS_NORMAL`:``,n.vertexColors?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.flatShading?`#define FLAT_SHADED`:``,n.skinning?`#define USE_SKINNING`:``,n.morphTargets?`#define USE_MORPHTARGETS`:``,n.morphNormals&&n.flatShading===!1?`#define USE_MORPHNORMALS`:``,n.morphColors?`#define USE_MORPHCOLORS`:``,n.morphTargetsCount>0?`#define MORPHTARGETS_TEXTURE_STRIDE `+n.morphTextureStride:``,n.morphTargetsCount>0?`#define MORPHTARGETS_COUNT `+n.morphTargetsCount:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.sizeAttenuation?`#define USE_SIZEATTENUATION`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 modelMatrix;`,`uniform mat4 modelViewMatrix;`,`uniform mat4 projectionMatrix;`,`uniform mat4 viewMatrix;`,`uniform mat3 normalMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,`#ifdef USE_INSTANCING`,`	attribute mat4 instanceMatrix;`,`#endif`,`#ifdef USE_INSTANCING_COLOR`,`	attribute vec3 instanceColor;`,`#endif`,`#ifdef USE_INSTANCING_MORPH`,`	uniform sampler2D morphTexture;`,`#endif`,`attribute vec3 position;`,`attribute vec3 normal;`,`attribute vec2 uv;`,`#ifdef USE_UV1`,`	attribute vec2 uv1;`,`#endif`,`#ifdef USE_UV2`,`	attribute vec2 uv2;`,`#endif`,`#ifdef USE_UV3`,`	attribute vec2 uv3;`,`#endif`,`#ifdef USE_TANGENT`,`	attribute vec4 tangent;`,`#endif`,`#if defined( USE_COLOR_ALPHA )`,`	attribute vec4 color;`,`#elif defined( USE_COLOR )`,`	attribute vec3 color;`,`#endif`,`#ifdef USE_SKINNING`,`	attribute vec4 skinIndex;`,`	attribute vec4 skinWeight;`,`#endif`,`
`].filter(dd).join(`
`),g=[bd(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.alphaToCoverage?`#define ALPHA_TO_COVERAGE`:``,n.map?`#define USE_MAP`:``,n.matcap?`#define USE_MATCAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+l:``,n.envMap?`#define `+u:``,n.envMap?`#define `+d:``,n.envMapPMREM?`#define ENVMAP_MAX_LOD `+n.envMapMaxLod+`.0`:``,n.envMapPMREM?`#define ENVMAP_SIZE `+n.envMapSize+`.0`:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.packedNormalMap?`#define USE_PACKED_NORMALMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoat?`#define USE_CLEARCOAT`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughness?`#define USE_DIFFUSE_ROUGHNESS`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.dispersion?`#define USE_DISPERSION`:``,n.retroreflection?`#define USE_RETROREFLECTION`:``,n.iridescence?`#define USE_IRIDESCENCE`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaTest?`#define USE_ALPHATEST`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.sheen?`#define USE_SHEEN`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors||n.instancingColor?`#define USE_COLOR`:``,n.vertexAlphas||n.batchingColor?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.gradientMap?`#define USE_GRADIENTMAP`:``,n.flatShading?`#define FLAT_SHADED`:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.premultipliedAlpha?`#define PREMULTIPLIED_ALPHA`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.decodeVideoTexture?`#define DECODE_VIDEO_TEXTURE`:``,n.decodeVideoTextureEmissive?`#define DECODE_VIDEO_TEXTURE_EMISSIVE`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 viewMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,n.toneMapping===0?``:`#define TONE_MAPPING`,n.toneMapping===0?``:al.tonemapping_pars_fragment,n.toneMapping===0?``:ad(`toneMapping`,n.toneMapping),n.dithering?`#define DITHERING`:``,n.opaque?`#define OPAQUE`:``,al.colorspace_pars_fragment,rd(`linearToOutputTexel`,n.outputColorSpace),sd(),n.useDepthPacking?`#define DEPTH_PACKING `+n.depthPacking:``,`
`].filter(dd).join(`
`)),o=hd(o),o=fd(o,n),o=pd(o,n),s=hd(s),s=fd(s,n),s=pd(s,n),o=vd(o),s=vd(s),n.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,h=[f,`#define attribute in`,`#define varying out`,`#define texture2D texture`].join(`
`)+`
`+h,g=[`#define varying in`,n.glslVersion===`300 es`?``:`layout(location = 0) out highp vec4 pc_fragColor;`,n.glslVersion===`300 es`?``:`#define gl_FragColor pc_fragColor`,`#define gl_FragDepthEXT gl_FragDepth`,`#define texture2D texture`,`#define textureCube texture`,`#define texture2DProj textureProj`,`#define texture2DLodEXT textureLod`,`#define texture2DProjLodEXT textureProjLod`,`#define textureCubeLodEXT textureLod`,`#define texture2DGradEXT textureGrad`,`#define texture2DProjGradEXT textureProjGrad`,`#define textureCubeGradEXT textureGrad`].join(`
`)+`
`+g);let v=_+h+o,y=_+g+s,b=Xu(i,i.VERTEX_SHADER,v),x=Xu(i,i.FRAGMENT_SHADER,y);i.attachShader(m,b),i.attachShader(m,x),n.index0AttributeName===void 0?n.hasPositionAttribute===!0&&i.bindAttribLocation(m,0,`position`):i.bindAttribLocation(m,0,n.index0AttributeName),i.linkProgram(m);function S(t){if(e.debug.checkShaderErrors){let n=i.getProgramInfoLog(m)||``,r=i.getShaderInfoLog(b)||``,a=i.getShaderInfoLog(x)||``,o=n.trim(),s=r.trim(),c=a.trim(),l=!0,u=!0;if(i.getProgramParameter(m,i.LINK_STATUS)===!1){if(l=!1,typeof e.debug.onShaderError==`function`)e.debug.onShaderError(i,m,b,x);else{let e=nd(i,b,`vertex`),n=nd(i,x,`fragment`);R(`WebGLProgram: Shader Error `+i.getError()+` - VALIDATE_STATUS `+i.getProgramParameter(m,i.VALIDATE_STATUS)+`

Material Name: `+t.name+`
Material Type: `+t.type+`

Program Info Log: `+o+`
`+e+`
`+n)}}else o===``?(s===``||c===``)&&(u=!1):L(`WebGLProgram: Program Info Log:`,o);u&&(t.diagnostics={runnable:l,programLog:o,vertexShader:{log:s,prefix:h},fragmentShader:{log:c,prefix:g}})}i.deleteShader(b),i.deleteShader(x),C=new Yu(i,m),w=ud(i,m)}let C;this.getUniforms=function(){return C===void 0&&S(this),C};let w;this.getAttributes=function(){return w===void 0&&S(this),w};let T=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=i.getProgramParameter(m,Zu)),T},this.destroy=function(){r.releaseStatesOfProgram(this),i.deleteProgram(m),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=Qu++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=b,this.fragmentShader=x,this}var Od=0,kd=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let e of t)e.usedTimes--,e.usedTimes===0&&this.shaderCache.delete(e.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Ad(e),t.set(e,n)),n}},Ad=class{constructor(e){this.id=Od++,this.code=e,this.usedTimes=0}};function jd(e){return e===1030||e===37490||e===36285}function Md(e,t,n,r,i,a){let o=new Qr,s=new kd,c=new Set,l=[],u=new Map,d=r.logarithmicDepthBuffer,f={MeshDepthMaterial:`depth`,MeshDistanceMaterial:`distance`,MeshNormalMaterial:`normal`,MeshBasicMaterial:`basic`,MeshLambertMaterial:`lambert`,MeshPhongMaterial:`phong`,MeshToonMaterial:`toon`,MeshStandardMaterial:`physical`,MeshPhysicalMaterial:`physical`,MeshMatcapMaterial:`matcap`,LineBasicMaterial:`basic`,LineDashedMaterial:`dashed`,PointsMaterial:`points`,ShadowMaterial:`shadow`,SpriteMaterial:`sprite`};function p(e){return c.add(e),e===0?`uv`:`uv${e}`}function m(i,o,l,u,m,h){let g=u.fog,_=m.geometry,v=i.isMeshStandardMaterial||i.isMeshLambertMaterial||i.isMeshPhongMaterial?u.environment:null,y=i.isMeshStandardMaterial||i.isMeshLambertMaterial&&!i.envMap||i.isMeshPhongMaterial&&!i.envMap,b=t.get(i.envMap||v,y),x=f[i.type],S=r.precision;i.precision!==null&&(S=r.getMaxPrecision(i.precision),S!==i.precision&&L(`WebGLProgram.getParameters:`,i.precision,`not supported, using`,S,`instead.`));let C=_.morphAttributes.position||_.morphAttributes.normal||_.morphAttributes.color,w=C===void 0?0:C.length,T=0;_.morphAttributes.position!==void 0&&(T=1),_.morphAttributes.normal!==void 0&&(T=2),_.morphAttributes.color!==void 0&&(T=3);let E,D,O,k;if(x){let e=ol[x];E=e.vertexShader,D=e.fragmentShader}else{E=i.vertexShader,D=i.fragmentShader;let e=s.getVertexShaderStage(i),t=s.getFragmentShaderStage(i);s.update(i,e,t),O=e.id,k=t.id}let A=e.getRenderTarget(),j=e.state.buffers.depth.getReversed(),M=m.isInstancedMesh===!0,N=m.isBatchedMesh===!0,ee=!!i.map,te=!!i.matcap,ne=!!b,re=ne&&b.isPMREMTexture===!0,ie=!!i.aoMap,ae=!!i.lightMap,oe=!!i.bumpMap&&i.wireframe===!1,se=!!i.normalMap,ce=!!i.displacementMap,le=!!i.emissiveMap,ue=!!i.metalnessMap,de=!!i.roughnessMap,fe=i.anisotropy>0,pe=i.clearcoat>0,me=i.diffuseRoughness>0,he=i.dispersion>0,ge=i.retroreflectivity>0,_e=i.iridescence>0,ve=i.sheen>0,ye=i.transmission>0,be=fe&&!!i.anisotropyMap,xe=pe&&!!i.clearcoatMap,Se=pe&&!!i.clearcoatNormalMap,Ce=pe&&!!i.clearcoatRoughnessMap,we=me&&!!i.diffuseRoughnessMap,P=_e&&!!i.iridescenceMap,Te=_e&&!!i.iridescenceThicknessMap,Ee=ve&&!!i.sheenColorMap,De=ve&&!!i.sheenRoughnessMap,F=!!i.specularMap,Oe=!!i.specularColorMap,I=!!i.specularIntensityMap,ke=ye&&!!i.transmissionMap,Ae=ye&&!!i.thicknessMap,je=!!i.gradientMap,Me=!!i.alphaMap,Ne=i.alphaTest>0,Pe=!!i.alphaHash,Fe=!!i.extensions,Ie=0;i.toneMapped&&(A===null||A.isXRRenderTarget===!0)&&(Ie=e.toneMapping);let Le=re?b.isCompressedCubeTexture?b.image[0].mipmaps:b.mipmaps:null,Re={shaderID:x,shaderType:i.type,shaderName:i.name,vertexShader:E,fragmentShader:D,defines:i.defines,customVertexShaderID:O,customFragmentShaderID:k,isRawShaderMaterial:i.isRawShaderMaterial===!0,glslVersion:i.glslVersion,precision:S,batching:N,batchingColor:N&&m._colorsTexture!==null,instancing:M,instancingColor:M&&m.instanceColor!==null,instancingMorph:M&&m.morphTexture!==null,outputColorSpace:A===null?e.outputColorSpace:A.isXRRenderTarget===!0?A.texture.colorSpace:Tr.workingColorSpace,alphaToCoverage:!!i.alphaToCoverage,map:ee,matcap:te,envMap:ne,envMapMode:ne&&b.mapping,envMapPMREM:re,envMapMaxLod:re?Le.length-1:null,envMapSize:re?Le[0].width:null,aoMap:ie,lightMap:ae,bumpMap:oe,normalMap:se,displacementMap:ce,emissiveMap:le,normalMapObjectSpace:se&&i.normalMapType===1,normalMapTangentSpace:se&&i.normalMapType===0,packedNormalMap:se&&i.normalMapType===0&&jd(i.normalMap.format),metalnessMap:ue,roughnessMap:de,anisotropy:fe,anisotropyMap:be,clearcoat:pe,clearcoatMap:xe,clearcoatNormalMap:Se,clearcoatRoughnessMap:Ce,diffuseRoughness:me,diffuseRoughnessMap:we,dispersion:he,retroreflection:ge,iridescence:_e,iridescenceMap:P,iridescenceThicknessMap:Te,sheen:ve,sheenColorMap:Ee,sheenRoughnessMap:De,specularMap:F,specularColorMap:Oe,specularIntensityMap:I,transmission:ye,transmissionMap:ke,thicknessMap:Ae,gradientMap:je,opaque:i.transparent===!1&&i.blending===1&&i.alphaToCoverage===!1,alphaMap:Me,alphaTest:Ne,alphaHash:Pe,combine:i.combine,mapUv:ee&&p(i.map.channel),aoMapUv:ie&&p(i.aoMap.channel),lightMapUv:ae&&p(i.lightMap.channel),bumpMapUv:oe&&p(i.bumpMap.channel),normalMapUv:se&&p(i.normalMap.channel),displacementMapUv:ce&&p(i.displacementMap.channel),emissiveMapUv:le&&p(i.emissiveMap.channel),metalnessMapUv:ue&&p(i.metalnessMap.channel),roughnessMapUv:de&&p(i.roughnessMap.channel),anisotropyMapUv:be&&p(i.anisotropyMap.channel),clearcoatMapUv:xe&&p(i.clearcoatMap.channel),clearcoatNormalMapUv:Se&&p(i.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Ce&&p(i.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:we&&p(i.diffuseRoughnessMap.channel),iridescenceMapUv:P&&p(i.iridescenceMap.channel),iridescenceThicknessMapUv:Te&&p(i.iridescenceThicknessMap.channel),sheenColorMapUv:Ee&&p(i.sheenColorMap.channel),sheenRoughnessMapUv:De&&p(i.sheenRoughnessMap.channel),specularMapUv:F&&p(i.specularMap.channel),specularColorMapUv:Oe&&p(i.specularColorMap.channel),specularIntensityMapUv:I&&p(i.specularIntensityMap.channel),transmissionMapUv:ke&&p(i.transmissionMap.channel),thicknessMapUv:Ae&&p(i.thicknessMap.channel),alphaMapUv:Me&&p(i.alphaMap.channel),vertexTangents:!!_.attributes.tangent&&(se||fe),vertexNormals:!!_.attributes.normal,vertexColors:i.vertexColors,vertexAlphas:i.vertexColors===!0&&!!_.attributes.color&&_.attributes.color.itemSize===4,pointsUvs:m.isPoints===!0&&!!_.attributes.uv&&(ee||Me),fog:!!g,useFog:i.fog===!0,fogExp2:!!g&&g.isFogExp2,flatShading:i.wireframe===!1&&(i.flatShading===!0||_.attributes.normal===void 0&&se===!1&&(i.isMeshLambertMaterial||i.isMeshPhongMaterial||i.isMeshStandardMaterial||i.isMeshPhysicalMaterial)),sizeAttenuation:i.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:j,skinning:m.isSkinnedMesh===!0,hasPositionAttribute:_.attributes.position!==void 0,morphTargets:_.morphAttributes.position!==void 0,morphNormals:_.morphAttributes.normal!==void 0,morphColors:_.morphAttributes.color!==void 0,morphTargetsCount:w,morphTextureStride:T,numSunLights:o.sun.length,numDirLights:o.directional.length,numPointLights:o.point.length,numSpotLights:o.spot.length,numSpotLightMaps:o.spotLightMap.length,numRectAreaLights:o.rectArea.length,numHemiLights:o.hemi.length,numSunLightShadows:o.sunShadowMap.length,numDirLightShadows:o.directionalShadowMap.length,numPointLightShadows:o.pointShadowMap.length,numSpotLightShadows:o.spotShadowMap.length,numSpotLightShadowsWithMaps:o.numSpotLightShadowsWithMaps,numLightProbes:o.numLightProbes,numLightProbeGrids:h.filter(e=>e.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:i.dithering,shadowMapEnabled:e.shadowMap.enabled&&l.length>0,shadowMapType:e.shadowMap.type,toneMapping:Ie,decodeVideoTexture:ee&&i.map.isVideoTexture===!0&&Tr.getTransfer(i.map.colorSpace)===`srgb`,decodeVideoTextureEmissive:le&&i.emissiveMap.isVideoTexture===!0&&Tr.getTransfer(i.emissiveMap.colorSpace)===`srgb`,premultipliedAlpha:i.premultipliedAlpha,doubleSided:i.side===2,flipSided:i.side===1,useDepthPacking:i.depthPacking>=0,depthPacking:i.depthPacking||0,index0AttributeName:i.index0AttributeName,extensionClipCullDistance:Fe&&i.extensions.clipCullDistance===!0&&n.has(`WEBGL_clip_cull_distance`),extensionMultiDraw:(Fe&&i.extensions.multiDraw===!0||N)&&n.has(`WEBGL_multi_draw`),rendererExtensionParallelShaderCompile:n.has(`KHR_parallel_shader_compile`),customProgramCacheKey:i.customProgramCacheKey()};return Re.vertexUv1s=c.has(1),Re.vertexUv2s=c.has(2),Re.vertexUv3s=c.has(3),c.clear(),Re}function h(t){let n=[];if(t.shaderID?n.push(t.shaderID):(n.push(t.customVertexShaderID),n.push(t.customFragmentShaderID)),t.defines!==void 0)for(let e in t.defines)n.push(e),n.push(t.defines[e]);return t.isRawShaderMaterial===!1&&(g(n,t),_(n,t),n.push(e.outputColorSpace)),n.push(t.customProgramCacheKey),n.join()}function g(e,t){e.push(t.precision),e.push(t.outputColorSpace),e.push(t.envMapMode),e.push(t.envMapPMREM),e.push(t.envMapMaxLod),e.push(t.envMapSize),e.push(t.mapUv),e.push(t.alphaMapUv),e.push(t.lightMapUv),e.push(t.aoMapUv),e.push(t.bumpMapUv),e.push(t.normalMapUv),e.push(t.displacementMapUv),e.push(t.emissiveMapUv),e.push(t.metalnessMapUv),e.push(t.roughnessMapUv),e.push(t.anisotropyMapUv),e.push(t.clearcoatMapUv),e.push(t.clearcoatNormalMapUv),e.push(t.clearcoatRoughnessMapUv),e.push(t.diffuseRoughnessMapUv),e.push(t.iridescenceMapUv),e.push(t.iridescenceThicknessMapUv),e.push(t.sheenColorMapUv),e.push(t.sheenRoughnessMapUv),e.push(t.specularMapUv),e.push(t.specularColorMapUv),e.push(t.specularIntensityMapUv),e.push(t.transmissionMapUv),e.push(t.thicknessMapUv),e.push(t.combine),e.push(t.fogExp2),e.push(t.sizeAttenuation),e.push(t.morphTargetsCount),e.push(t.numSunLights),e.push(t.numDirLights),e.push(t.numPointLights),e.push(t.numSpotLights),e.push(t.numSpotLightMaps),e.push(t.numHemiLights),e.push(t.numRectAreaLights),e.push(t.numSunLightShadows),e.push(t.numDirLightShadows),e.push(t.numPointLightShadows),e.push(t.numSpotLightShadows),e.push(t.numSpotLightShadowsWithMaps),e.push(t.numLightProbes),e.push(t.numLightProbeGrids),e.push(t.shadowMapType),e.push(t.toneMapping),e.push(t.numClippingPlanes),e.push(t.numClipIntersection),e.push(t.depthPacking)}function _(e,t){o.disableAll(),t.instancing&&o.enable(0),t.instancingColor&&o.enable(1),t.instancingMorph&&o.enable(2),t.matcap&&o.enable(3),t.envMap&&o.enable(4),t.normalMapObjectSpace&&o.enable(5),t.normalMapTangentSpace&&o.enable(6),t.clearcoat&&o.enable(7),t.iridescence&&o.enable(8),t.alphaTest&&o.enable(9),t.vertexColors&&o.enable(10),t.vertexAlphas&&o.enable(11),t.vertexUv1s&&o.enable(12),t.vertexUv2s&&o.enable(13),t.vertexUv3s&&o.enable(14),t.vertexTangents&&o.enable(15),t.anisotropy&&o.enable(16),t.alphaHash&&o.enable(17),t.batching&&o.enable(18),t.dispersion&&o.enable(19),t.retroreflection&&o.enable(24),t.diffuseRoughness&&o.enable(25),t.batchingColor&&o.enable(20),t.gradientMap&&o.enable(21),t.packedNormalMap&&o.enable(22),t.vertexNormals&&o.enable(23),e.push(o.mask),o.disableAll(),t.fog&&o.enable(0),t.useFog&&o.enable(1),t.flatShading&&o.enable(2),t.logarithmicDepthBuffer&&o.enable(3),t.reversedDepthBuffer&&o.enable(4),t.skinning&&o.enable(5),t.morphTargets&&o.enable(6),t.morphNormals&&o.enable(7),t.morphColors&&o.enable(8),t.premultipliedAlpha&&o.enable(9),t.shadowMapEnabled&&o.enable(10),t.doubleSided&&o.enable(11),t.flipSided&&o.enable(12),t.useDepthPacking&&o.enable(13),t.dithering&&o.enable(14),t.transmission&&o.enable(15),t.sheen&&o.enable(16),t.opaque&&o.enable(17),t.pointsUvs&&o.enable(18),t.decodeVideoTexture&&o.enable(19),t.decodeVideoTextureEmissive&&o.enable(20),t.alphaToCoverage&&o.enable(21),t.numLightProbeGrids>0&&o.enable(22),t.hasPositionAttribute&&o.enable(23),e.push(o.mask)}function v(e){let t=f[e.type],n;if(t){let e=ol[t];n=Js.clone(e.uniforms)}else n=e.uniforms;return n}function y(t,n){let r=u.get(n);return r===void 0?(r=new Dd(e,n,t,i),l.push(r),u.set(n,r)):++r.usedTimes,r}function b(e){if(--e.usedTimes===0){let t=l.indexOf(e);l[t]=l[l.length-1],l.pop(),u.delete(e.cacheKey),e.destroy()}}function x(e){s.remove(e)}function S(){s.dispose()}return{getParameters:m,getProgramCacheKey:h,getUniforms:v,acquireProgram:y,releaseProgram:b,releaseShaderCache:x,programs:l,dispose:S}}function Nd(){let e=new WeakMap;function t(t){return e.has(t)}function n(t){let n=e.get(t);return n===void 0&&(n={},e.set(t,n)),n}function r(t){e.delete(t)}function i(t,n,r){e.get(t)[n]=r}function a(){e=new WeakMap}return{has:t,get:n,remove:r,update:i,dispose:a}}function Pd(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.material.id===t.material.id?e.materialVariant===t.materialVariant?e.z===t.z?e.id-t.id:e.z-t.z:e.materialVariant-t.materialVariant:e.material.id-t.material.id:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function Fd(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.z===t.z?e.id-t.id:t.z-e.z:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function Id(){let e=[],t=0,n=[],r=[],i=[];function a(){t=0,n.length=0,r.length=0,i.length=0}function o(e){let t=0;return e.isInstancedMesh&&(t+=2),e.isSkinnedMesh&&(t+=1),t}function s(n,r,i,a,s,c){let l=e[t];return l===void 0?(l={id:n.id,object:n,geometry:r,material:i,materialVariant:o(n),groupOrder:a,renderOrder:n.renderOrder,z:s,group:c},e[t]=l):(l.id=n.id,l.object=n,l.geometry=r,l.material=i,l.materialVariant=o(n),l.groupOrder=a,l.renderOrder=n.renderOrder,l.z=s,l.group=c),t++,l}function c(e,t,a,o,c,l,u){u.reversedDepth===!0&&(c=-c);let d=s(e,t,a,o,c,l);a.transmission>0?r.push(d):a.transparent===!0?i.push(d):n.push(d)}function l(e,t,a,o,c,l){let u=s(e,t,a,o,c,l);a.transmission>0?r.unshift(u):a.transparent===!0?i.unshift(u):n.unshift(u)}function u(e,t){n.length>1&&n.sort(e||Pd),r.length>1&&r.sort(t||Fd),i.length>1&&i.sort(t||Fd)}function d(){for(let n=t,r=e.length;n<r;n++){let t=e[n];if(t.id===null)break;t.id=null,t.object=null,t.geometry=null,t.material=null,t.group=null}}return{opaque:n,transmissive:r,transparent:i,init:a,push:c,unshift:l,finish:d,sort:u}}function Ld(){let e=new WeakMap;function t(t,n){let r=e.get(t),i;return r===void 0?(i=new Id,e.set(t,[i])):n>=r.length?(i=new Id,r.push(i)):i=r[n],i}function n(){e=new WeakMap}return{get:t,dispose:n}}function Rd(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:n={direction:new B,color:new Si};break;case`SpotLight`:n={position:new B,direction:new B,color:new Si,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case`PointLight`:n={position:new B,color:new Si,distance:0,decay:0};break;case`HemisphereLight`:n={direction:new B,skyColor:new Si,groundColor:new Si};break;case`RectAreaLight`:n={color:new Si,position:new B,halfWidth:new B,halfHeight:new B}}return e[t.id]=n,n}}}function zd(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:case`SpotLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new z};break;case`PointLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new z,shadowCameraNear:1,shadowCameraFar:1e3}}return e[t.id]=n,n}}}var Bd=0;function Vd(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+ +!!t.map-!!e.map}function Hd(e){let t=new Rd,n=zd(),r={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let e=0;e<9;e++)r.probe.push(new B);let i=new B,a=new Vr,o=new Vr;function s(i){let a=0,o=0,s=0;for(let e=0;e<9;e++)r.probe[e].set(0,0,0);let c=0,l=0,u=0,d=0,f=0,p=0,m=0,h=0,g=0,_=0,v=0,y=0,b=0,x=0;i.sort(Vd);for(let e=0,S=i.length;e<S;e++){let S=i[e],C=S.color,w=S.intensity,T=S.distance,E=null;if(S.shadow&&S.shadow.map&&(E=S.shadow.map.texture.format===1030?S.shadow.map.texture:S.shadow.map.depthTexture||S.shadow.map.texture),S.isAmbientLight)a+=C.r*w,o+=C.g*w,s+=C.b*w;else if(S.isLightProbe){for(let e=0;e<9;e++)r.probe[e].addScaledVector(S.sh.coefficients[e],w);x++}else if(S.isSunLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize.copy(e.mapSize).multiply(e.getFrameExtents()),r.sunShadow[l]=t,r.sunShadowMap[l]=E;let i=e.getViewportCount();for(let t=0;t<i;t++)r.sunShadowMatrix[u+t]=e.getMatrix(t),r.sunShadowCascade[u+t]=e._cascadeData[t];u+=i,l++}r.sun[c]=e,c++}else if(S.isDirectionalLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,r.directionalShadow[d]=t,r.directionalShadowMap[d]=E,r.directionalShadowMatrix[d]=S.shadow.matrix,g++}r.directional[d]=e,d++}else if(S.isSpotLight){let e=t.get(S);e.position.setFromMatrixPosition(S.matrixWorld),e.color.copy(C).multiplyScalar(w),e.distance=T,e.coneCos=Math.cos(S.angle),e.penumbraCos=Math.cos(S.angle*(1-S.penumbra)),e.decay=S.decay,r.spot[p]=e;let i=S.shadow;if(S.map&&(r.spotLightMap[y]=S.map,y++,i.updateMatrices(S),S.castShadow&&b++),r.spotLightMatrix[p]=i.matrix,S.castShadow){let e=n.get(S);e.shadowIntensity=i.intensity,e.shadowBias=i.bias,e.shadowNormalBias=i.normalBias,e.shadowRadius=i.radius,e.shadowMapSize=i.mapSize,r.spotShadow[p]=e,r.spotShadowMap[p]=E,v++}p++}else if(S.isRectAreaLight){let e=t.get(S);e.color.copy(C).multiplyScalar(w),e.halfWidth.set(S.width*.5,0,0),e.halfHeight.set(0,S.height*.5,0),r.rectArea[m]=e,m++}else if(S.isPointLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),e.distance=S.distance,e.decay=S.decay,S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,t.shadowCameraNear=e.camera.near,t.shadowCameraFar=e.camera.far,r.pointShadow[f]=t,r.pointShadowMap[f]=E,r.pointShadowMatrix[f]=S.shadow.matrix,_++}r.point[f]=e,f++}else if(S.isHemisphereLight){let e=t.get(S);e.skyColor.copy(S.color).multiplyScalar(w),e.groundColor.copy(S.groundColor).multiplyScalar(w),r.hemi[h]=e,h++}}m>0&&(e.has(`OES_texture_float_linear`)===!0?(r.rectAreaLTC1=H.LTC_FLOAT_1,r.rectAreaLTC2=H.LTC_FLOAT_2):(r.rectAreaLTC1=H.LTC_HALF_1,r.rectAreaLTC2=H.LTC_HALF_2)),r.ambient[0]=a,r.ambient[1]=o,r.ambient[2]=s;let S=r.hash;(S.sunLength!==c||S.directionalLength!==d||S.pointLength!==f||S.spotLength!==p||S.rectAreaLength!==m||S.hemiLength!==h||S.numSunShadows!==l||S.numDirectionalShadows!==g||S.numPointShadows!==_||S.numSpotShadows!==v||S.numSpotMaps!==y||S.numLightProbes!==x)&&(r.sun.length=c,r.directional.length=d,r.spot.length=p,r.rectArea.length=m,r.point.length=f,r.hemi.length=h,r.sunShadow.length=l,r.sunShadowMap.length=l,r.sunShadowMatrix.length=u,r.sunShadowCascade.length=u,r.directionalShadow.length=g,r.directionalShadowMap.length=g,r.directionalShadowMatrix.length=g,r.pointShadow.length=_,r.pointShadowMap.length=_,r.pointShadowMatrix.length=_,r.spotShadow.length=v,r.spotShadowMap.length=v,r.spotLightMatrix.length=v+y-b,r.spotLightMap.length=y,r.numSpotLightShadowsWithMaps=b,r.numLightProbes=x,S.sunLength=c,S.directionalLength=d,S.pointLength=f,S.spotLength=p,S.rectAreaLength=m,S.hemiLength=h,S.numSunShadows=l,S.numDirectionalShadows=g,S.numPointShadows=_,S.numSpotShadows=v,S.numSpotMaps=y,S.numLightProbes=x,r.version=Bd++)}function c(e,t){let n=0,s=0,c=0,l=0,u=0,d=0,f=t.matrixWorldInverse;for(let t=0,p=e.length;t<p;t++){let p=e[t];if(p.isSunLight){let e=r.sun[n];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),n++}else if(p.isDirectionalLight){let e=r.directional[s];e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),s++}else if(p.isSpotLight){let e=r.spot[l];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),l++}else if(p.isRectAreaLight){let e=r.rectArea[u];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),o.identity(),a.copy(p.matrixWorld),a.premultiply(f),o.extractRotation(a),e.halfWidth.set(p.width*.5,0,0),e.halfHeight.set(0,p.height*.5,0),e.halfWidth.applyMatrix4(o),e.halfHeight.applyMatrix4(o),u++}else if(p.isPointLight){let e=r.point[c];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),c++}else if(p.isHemisphereLight){let e=r.hemi[d];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),d++}}}return{setup:s,setupView:c,state:r}}function Ud(e){let t=new Hd(e),n=[],r=[],i=[];function a(e){u.camera=e,n.length=0,r.length=0,i.length=0}function o(e){e.isLightProbeGrid?i.push(e):n.push(e)}function s(e){r.push(e)}function c(){t.setup(n),i.sort((e,t)=>e.priority-t.priority||e.id-t.id)}function l(e){t.setupView(n,e)}let u={lightsArray:n,shadowsArray:r,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:a,state:u,setupLights:c,setupLightsView:l,pushLight:o,pushShadow:s}}function Wd(e){let t=new WeakMap;function n(n,r=0){let i=t.get(n),a;return i===void 0?(a=new Ud(e),t.set(n,[a])):r>=i.length?(a=new Ud(e),i.push(a)):a=i[r],a}function r(){t=new WeakMap}return{get:n,dispose:r}}var Gd=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Kd=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,qd=[new B(1,0,0),new B(-1,0,0),new B(0,1,0),new B(0,-1,0),new B(0,0,1),new B(0,0,-1)],Jd=[new B(0,-1,0),new B(0,-1,0),new B(0,0,1),new B(0,0,-1),new B(0,-1,0),new B(0,-1,0)],Yd=new Vr,Xd=new B,Zd=new B;function Qd(e,t,n){let r=new go,i=new z,a=new z,o=new Ir,s=new ec,c=new tc,l={},u=n.maxTextureSize,d={0:1,1:0,2:2},f=new Zs({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new z},radius:{value:4}},vertexShader:Gd,fragmentShader:Kd}),p=f.clone();p.defines.HORIZONTAL_PASS=1;let m=new va;m.setAttribute(`position`,new ra(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let h=new co(m,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let _=this.type;this.render=function(t,n,s){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||t.length===0)return;this.type===2&&(L(`WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead.`),this.type=1);let c=e.getRenderTarget(),l=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),f=e.state;f.setBlending(0),f.buffers.depth.getReversed()===!0?f.buffers.color.setClear(0,0,0,0):f.buffers.color.setClear(1,1,1,1),f.buffers.depth.setTest(!0),f.setScissorTest(!1);let p=_!==this.type;p&&n.traverse(function(e){e.material&&(Array.isArray(e.material)?e.material.forEach(e=>e.needsUpdate=!0):e.material.needsUpdate=!0)});for(let c=0,l=t.length;c<l;c++){let l=t[c],d=l.shadow;if(d===void 0){L(`WebGLShadowMap:`,l,`has no shadow.`);continue}if(d.autoUpdate===!1&&d.needsUpdate===!1)continue;i.copy(d.mapSize);let m=d.getFrameExtents();i.multiply(m),a.copy(d.mapSize),(i.x>u||i.y>u)&&(i.x>u&&(a.x=Math.floor(u/m.x),i.x=a.x*m.x,d.mapSize.x=a.x),i.y>u&&(a.y=Math.floor(u/m.y),i.y=a.y*m.y,d.mapSize.y=a.y));let h=e.state.buffers.depth.getReversed();if(d.camera._reversedDepth=h,d.map===null||p===!0){if(d.map!==null&&(d.map.depthTexture!==null&&(d.map.depthTexture.dispose(),d.map.depthTexture=null),d.map.dispose()),this.type===3){if(l.isPointLight){L(`WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.`);continue}d.map=new Rr(i.x,i.y,{format:Yt,type:It,minFilter:Et,magFilter:Et,generateMipmaps:!1}),d.map.texture.name=l.name+`.shadowMap`,d.map.depthTexture=new xo(i.x,i.y,Ft),d.map.depthTexture.name=l.name+`.shadowMapDepth`,d.map.depthTexture.format=Gt,d.map.depthTexture.compareFunction=null,d.map.depthTexture.minFilter=Ct,d.map.depthTexture.magFilter=Ct}else l.isPointLight?(d.map=new hl(i.x),d.map.depthTexture=new So(i.x,Pt)):(d.map=new Rr(i.x,i.y),d.map.depthTexture=new xo(i.x,i.y,Pt)),d.map.depthTexture.name=l.name+`.shadowMap`,d.map.depthTexture.format=Gt,this.type===1?(d.map.depthTexture.compareFunction=h?518:515,d.map.depthTexture.minFilter=Et,d.map.depthTexture.magFilter=Et):(d.map.depthTexture.compareFunction=null,d.map.depthTexture.minFilter=Ct,d.map.depthTexture.magFilter=Ct);d.camera.updateProjectionMatrix()}d.map.isWebGLCubeRenderTarget!==!0&&(d.map.width!==i.x||d.map.height!==i.y)&&d.map.setSize(i.x,i.y);let g=d.map.isWebGLCubeRenderTarget?6:d.getViewportCount();l.isPointLight!==!0&&d.updateMatrices(l,s);let _=d.camera.layers.mask&0xfffffffe?d.camera.layers:s.layers;for(let t=0;t<g;t++){let i=d.getCamera(t);if(l.isPointLight){let e=d.camera,n=d.matrix,r=l.distance||e.far;r!==e.far&&(e.far=r,e.updateProjectionMatrix()),Xd.setFromMatrixPosition(l.matrixWorld),e.position.copy(Xd),Zd.copy(e.position),Zd.add(qd[t]),e.up.copy(Jd[t]),e.lookAt(Zd),e.updateMatrixWorld(),n.makeTranslation(-Xd.x,-Xd.y,-Xd.z),Yd.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),d._frustum.setFromProjectionMatrix(Yd,e.coordinateSystem,e.reversedDepth)}if(d.map.isWebGLCubeRenderTarget)e.setRenderTarget(d.map,t),e.clear();else{t===0&&(e.setRenderTarget(d.map),e.clear());let n=d.getViewport(t);o.set(a.x*n.x,a.y*n.y,a.x*n.z,a.y*n.w),f.viewport(o)}r=d.getFrustum(t),b(n,s,i,l,_,this.type)}d.isPointLightShadow!==!0&&this.type===3&&v(d,s),d.needsUpdate=!1}_=this.type,g.needsUpdate=!1,e.setRenderTarget(c,l,d)};function v(n,r){let a=t.update(h);f.defines.VSM_SAMPLES!==n.blurSamples&&(f.defines.VSM_SAMPLES=n.blurSamples,p.defines.VSM_SAMPLES=n.blurSamples,f.needsUpdate=!0,p.needsUpdate=!0),n.mapPass===null?n.mapPass=new Rr(i.x,i.y,{format:Yt,type:It}):(n.mapPass.width!==n.map.width||n.mapPass.height!==n.map.height)&&n.mapPass.setSize(n.map.width,n.map.height),f.uniforms.shadow_pass.value=n.map.depthTexture,f.uniforms.resolution.value.set(n.map.width,n.map.height),f.uniforms.radius.value=n.radius,e.setRenderTarget(n.mapPass),e.clear(),e.renderBufferDirect(r,null,a,f,h,null),p.uniforms.shadow_pass.value=n.mapPass.texture,p.uniforms.resolution.value.set(n.map.width,n.map.height),p.uniforms.radius.value=n.radius,e.setRenderTarget(n.map),e.clear(),e.renderBufferDirect(r,null,a,p,h,null)}function y(t,n,r,i){let a=null,o=r.isPointLight===!0?t.customDistanceMaterial:t.customDepthMaterial;if(o!==void 0)a=o;else if(a=r.isPointLight===!0?c:s,e.localClippingEnabled&&n.clipShadows===!0&&Array.isArray(n.clippingPlanes)&&n.clippingPlanes.length!==0||n.displacementMap&&n.displacementScale!==0||n.alphaMap&&n.alphaTest>0||n.map&&n.alphaTest>0||n.alphaToCoverage===!0){let e=a.uuid,t=n.uuid,r=l[e];r===void 0&&(r={},l[e]=r);let i=r[t];i===void 0&&(i=a.clone(),r[t]=i,n.addEventListener(`dispose`,x)),a=i}if(a.visible=n.visible,a.wireframe=n.wireframe,i===3?a.side=n.shadowSide===null?n.side:n.shadowSide:a.side=n.shadowSide===null?d[n.side]:n.shadowSide,a.alphaMap=n.alphaMap,a.alphaTest=n.alphaToCoverage===!0?.5:n.alphaTest,a.map=n.map,a.clipShadows=n.clipShadows,a.clippingPlanes=n.clippingPlanes,a.clipIntersection=n.clipIntersection,a.displacementMap=n.displacementMap,a.displacementScale=n.displacementScale,a.displacementBias=n.displacementBias,a.wireframeLinewidth=n.wireframeLinewidth,a.linewidth=n.linewidth,r.isPointLight===!0&&a.isMeshDistanceMaterial===!0){let t=e.properties.get(a);t.light=r}return a}function b(n,i,a,o,s,c){if(n.visible===!1)return;if(n.layers.test(s)&&(n.isMesh||n.isLine||n.isPoints)&&(n.castShadow||n.receiveShadow&&c===3)&&(!n.frustumCulled||n.intersectsFrustum(r))){n.modelViewMatrix.multiplyMatrices(a.matrixWorldInverse,n.matrixWorld);let r=t.update(n),s=n.material;if(Array.isArray(s)){let t=r.groups;for(let l=0,u=t.length;l<u;l++){let u=t[l],d=s[u.materialIndex];if(d&&d.visible){let t=y(n,d,o,c);n.onBeforeShadow(e,n,i,a,r,t,u),e.renderBufferDirect(a,null,r,t,n,u),n.onAfterShadow(e,n,i,a,r,t,u)}}}else if(s.visible){let t=y(n,s,o,c);n.onBeforeShadow(e,n,i,a,r,t,null),e.renderBufferDirect(a,null,r,t,n,null),n.onAfterShadow(e,n,i,a,r,t,null)}}let l=n.children;for(let e=0,t=l.length;e<t;e++)b(l[e],i,a,o,s,c)}function x(e){e.target.removeEventListener(`dispose`,x);for(let t in l){let n=l[t],r=e.target.uuid;r in n&&(n[r].dispose(),delete n[r])}}}function $d(e,t){function n(){let t=!1,n=new Ir,r=null,i=new Ir(0,0,0,0);return{setMask:function(n){r!==n&&!t&&(e.colorMask(n,n,n,n),r=n)},setLocked:function(e){t=e},setClear:function(t,r,a,o,s){s===!0&&(t*=o,r*=o,a*=o),n.set(t,r,a,o),i.equals(n)===!1&&(e.clearColor(t,r,a,o),i.copy(n))},reset:function(){t=!1,r=null,i.set(-1,0,0,0)}}}function r(){let n=!1,r=!1,i=null,a=null,o=null;return{setReversed:function(e){if(r!==e){let n=t.get(`EXT_clip_control`);e?n.clipControlEXT(n.LOWER_LEFT_EXT,n.ZERO_TO_ONE_EXT):n.clipControlEXT(n.LOWER_LEFT_EXT,n.NEGATIVE_ONE_TO_ONE_EXT),r=e;let i=o;o=null,this.setClear(i)}},getReversed:function(){return r},setTest:function(t){t?ue(e.DEPTH_TEST):de(e.DEPTH_TEST)},setMask:function(t){i!==t&&!n&&(e.depthMask(t),i=t)},setFunc:function(t){if(r&&(t=ar[t]),a!==t){switch(t){case 0:e.depthFunc(e.NEVER);break;case 1:e.depthFunc(e.ALWAYS);break;case 2:e.depthFunc(e.LESS);break;case 3:e.depthFunc(e.LEQUAL);break;case 4:e.depthFunc(e.EQUAL);break;case 5:e.depthFunc(e.GEQUAL);break;case 6:e.depthFunc(e.GREATER);break;case 7:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}a=t}},setLocked:function(e){n=e},setClear:function(t){o!==t&&(o=t,r&&(t=1-t),e.clearDepth(t))},reset:function(){n=!1,i=null,a=null,o=null,r=!1}}}function i(){let t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null;return{setTest:function(n){t||(n?ue(e.STENCIL_TEST):de(e.STENCIL_TEST))},setMask:function(r){n!==r&&!t&&(e.stencilMask(r),n=r)},setFunc:function(t,n,o){(r!==t||i!==n||a!==o)&&(e.stencilFunc(t,n,o),r=t,i=n,a=o)},setOp:function(t,n,r){(o!==t||s!==n||c!==r)&&(e.stencilOp(t,n,r),o=t,s=n,c=r)},setLocked:function(e){t=e},setClear:function(t){l!==t&&(e.clearStencil(t),l=t)},reset:function(){t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null}}}let a=new n,o=new r,s=new i,c={},l=new WeakMap,u={},d={},f={},p=new WeakMap,m=[],h=null,g=!1,_=null,v=null,y=null,b=null,x=null,S=null,C=null,w=new Si(0,0,0),T=0,E=!1,D=null,O=null,k=null,A=null,j=null,M=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),N=!1,ee=0,te=e.getParameter(e.VERSION);te.indexOf(`WebGL`)===-1?te.indexOf(`OpenGL ES`)!==-1&&(ee=parseFloat(/^OpenGL ES (\d)/.exec(te)[1]),N=ee>=2):(ee=parseFloat(/^WebGL (\d)/.exec(te)[1]),N=ee>=1);let ne=null,re={},ie=e.getParameter(e.SCISSOR_BOX),ae=e.getParameter(e.VIEWPORT),oe=new Ir().fromArray(ie),se=new Ir().fromArray(ae);function ce(t,n,r,i){let a=new Uint8Array(4),o=e.createTexture();e.bindTexture(t,o),e.texParameteri(t,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(t,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let o=0;o<r;o++)t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY?e.texImage3D(n,0,e.RGBA,1,1,i,0,e.RGBA,e.UNSIGNED_BYTE,a):e.texImage2D(n+o,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,a);return o}let le={};le[e.TEXTURE_2D]=ce(e.TEXTURE_2D,e.TEXTURE_2D,1),le[e.TEXTURE_CUBE_MAP]=ce(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),le[e.TEXTURE_2D_ARRAY]=ce(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),le[e.TEXTURE_3D]=ce(e.TEXTURE_3D,e.TEXTURE_3D,1,1),a.setClear(0,0,0,1),o.setClear(1),s.setClear(0),ue(e.DEPTH_TEST),o.setFunc(3),ye(!1),be(1),ue(e.CULL_FACE),_e(0);function ue(t){u[t]!==!0&&(e.enable(t),u[t]=!0)}function de(t){u[t]!==!1&&(e.disable(t),u[t]=!1)}function fe(t,n){return f[t]!==n&&(e.bindFramebuffer(t,n),f[t]=n,t===e.DRAW_FRAMEBUFFER&&(f[e.FRAMEBUFFER]=n),t===e.FRAMEBUFFER&&(f[e.DRAW_FRAMEBUFFER]=n),!0)}function pe(t,n){let r=m,i=!1;if(t){r=p.get(n),r===void 0&&(r=[],p.set(n,r));let a=t.textures;if(r.length!==a.length||r[0]!==e.COLOR_ATTACHMENT0){for(let t=0,n=a.length;t<n;t++)r[t]=e.COLOR_ATTACHMENT0+t;r.length=a.length,i=!0}}else r[0]!==e.BACK&&(r[0]=e.BACK,i=!0);i&&e.drawBuffers(r)}function me(t){return h!==t&&(e.useProgram(t),h=t,!0)}let he={100:e.FUNC_ADD,101:e.FUNC_SUBTRACT,102:e.FUNC_REVERSE_SUBTRACT};he[103]=e.MIN,he[104]=e.MAX;let ge={200:e.ZERO,201:e.ONE,202:e.SRC_COLOR,204:e.SRC_ALPHA,210:e.SRC_ALPHA_SATURATE,208:e.DST_COLOR,206:e.DST_ALPHA,203:e.ONE_MINUS_SRC_COLOR,205:e.ONE_MINUS_SRC_ALPHA,209:e.ONE_MINUS_DST_COLOR,207:e.ONE_MINUS_DST_ALPHA,211:e.CONSTANT_COLOR,212:e.ONE_MINUS_CONSTANT_COLOR,213:e.CONSTANT_ALPHA,214:e.ONE_MINUS_CONSTANT_ALPHA};function _e(t,n,r,i,a,o,s,c,l,u){if(t===0)g===!0&&(de(e.BLEND),g=!1);else if(g===!1&&(ue(e.BLEND),g=!0),t!==5){if(t!==_||u!==E){if((v!==100||x!==100)&&(e.blendEquation(e.FUNC_ADD),v=100,x=100),u)switch(t){case 1:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.ONE,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:R(`WebGLState: Invalid blending: `,t)}else switch(t){case 1:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case 3:R(`WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true`);break;case 4:R(`WebGLState: MultiplyBlending requires material.premultipliedAlpha = true`);break;default:R(`WebGLState: Invalid blending: `,t)}y=null,b=null,S=null,C=null,w.set(0,0,0),T=0,_=t,E=u}}else a||=n,o||=r,s||=i,(n!==v||a!==x)&&(e.blendEquationSeparate(he[n],he[a]),v=n,x=a),(r!==y||i!==b||o!==S||s!==C)&&(e.blendFuncSeparate(ge[r],ge[i],ge[o],ge[s]),y=r,b=i,S=o,C=s),(c.equals(w)===!1||l!==T)&&(e.blendColor(c.r,c.g,c.b,l),w.copy(c),T=l),_=t,E=!1}function ve(t,n){t.side===2?de(e.CULL_FACE):ue(e.CULL_FACE);let r=t.side===1;n&&(r=!r),ye(r),t.blending===1&&t.transparent===!1?_e(0):_e(t.blending,t.blendEquation,t.blendSrc,t.blendDst,t.blendEquationAlpha,t.blendSrcAlpha,t.blendDstAlpha,t.blendColor,t.blendAlpha,t.premultipliedAlpha),o.setFunc(t.depthFunc),o.setTest(t.depthTest),o.setMask(t.depthWrite),a.setMask(t.colorWrite);let i=t.stencilWrite;s.setTest(i),i&&(s.setMask(t.stencilWriteMask),s.setFunc(t.stencilFunc,t.stencilRef,t.stencilFuncMask),s.setOp(t.stencilFail,t.stencilZFail,t.stencilZPass)),Se(t.polygonOffset,t.polygonOffsetFactor,t.polygonOffsetUnits),t.alphaToCoverage===!0?ue(e.SAMPLE_ALPHA_TO_COVERAGE):de(e.SAMPLE_ALPHA_TO_COVERAGE)}function ye(t){D!==t&&(t?e.frontFace(e.CW):e.frontFace(e.CCW),D=t)}function be(t){t===0?de(e.CULL_FACE):(ue(e.CULL_FACE),t!==O&&(t===1?e.cullFace(e.BACK):t===2?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))),O=t}function xe(t){t!==k&&(N&&e.lineWidth(t),k=t)}function Se(t,n,r){t?(ue(e.POLYGON_OFFSET_FILL),(A!==n||j!==r)&&(A=n,j=r,o.getReversed()&&(n=-n,r=-r),e.polygonOffset(n,r))):de(e.POLYGON_OFFSET_FILL)}function Ce(t){t?ue(e.SCISSOR_TEST):de(e.SCISSOR_TEST)}function we(t){t===void 0&&(t=e.TEXTURE0+M-1),ne!==t&&(e.activeTexture(t),ne=t)}function P(t,n,r){r===void 0&&(r=ne===null?e.TEXTURE0+M-1:ne);let i=re[r];i===void 0&&(i={type:void 0,texture:void 0},re[r]=i),(i.type!==t||i.texture!==n)&&(ne!==r&&(e.activeTexture(r),ne=r),e.bindTexture(t,n||le[t]),i.type=t,i.texture=n)}function Te(){let t=re[ne];t!==void 0&&t.type!==void 0&&(e.bindTexture(t.type,null),t.type=void 0,t.texture=void 0)}function Ee(){try{e.compressedTexImage2D(...arguments)}catch(e){R(`WebGLState:`,e)}}function De(){try{e.compressedTexImage3D(...arguments)}catch(e){R(`WebGLState:`,e)}}function F(){try{e.texSubImage2D(...arguments)}catch(e){R(`WebGLState:`,e)}}function Oe(){try{e.texSubImage3D(...arguments)}catch(e){R(`WebGLState:`,e)}}function I(){try{e.compressedTexSubImage2D(...arguments)}catch(e){R(`WebGLState:`,e)}}function ke(){try{e.compressedTexSubImage3D(...arguments)}catch(e){R(`WebGLState:`,e)}}function Ae(){try{e.texStorage2D(...arguments)}catch(e){R(`WebGLState:`,e)}}function je(){try{e.texStorage3D(...arguments)}catch(e){R(`WebGLState:`,e)}}function Me(){try{e.texImage2D(...arguments)}catch(e){R(`WebGLState:`,e)}}function Ne(){try{e.texImage3D(...arguments)}catch(e){R(`WebGLState:`,e)}}function Pe(t){return d[t]===void 0?e.getParameter(t):d[t]}function Fe(t,n){d[t]!==n&&(e.pixelStorei(t,n),d[t]=n)}function Ie(t){oe.equals(t)===!1&&(e.scissor(t.x,t.y,t.z,t.w),oe.copy(t))}function Le(t){se.equals(t)===!1&&(e.viewport(t.x,t.y,t.z,t.w),se.copy(t))}function Re(t,n){let r=l.get(n);r===void 0&&(r=new WeakMap,l.set(n,r));let i=r.get(t);i===void 0&&(i=e.getUniformBlockIndex(n,t.name),e.uniformBlockBinding(n,i,i),r.set(t,i))}function ze(t,n,r){let i=l.get(n).get(t);c[i]!==r&&(e.bindBufferBase(e.UNIFORM_BUFFER,i,r),c[i]=r)}function Be(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),o.setReversed(!1),e.clearDepth(1),e.stencilMask(0xffffffff),e.stencilFunc(e.ALWAYS,0,0xffffffff),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),u={},d={},ne=null,re={},f={},c={},p=new WeakMap,m=[],h=null,g=!1,_=null,v=null,y=null,b=null,x=null,S=null,C=null,w=new Si(0,0,0),T=0,E=!1,D=null,O=null,k=null,A=null,j=null,oe.set(0,0,e.canvas.width,e.canvas.height),se.set(0,0,e.canvas.width,e.canvas.height),a.reset(),o.reset(),s.reset()}return{buffers:{color:a,depth:o,stencil:s},enable:ue,disable:de,bindFramebuffer:fe,drawBuffers:pe,useProgram:me,setBlending:_e,setMaterial:ve,setFlipSided:ye,setCullFace:be,setLineWidth:xe,setPolygonOffset:Se,setScissorTest:Ce,activeTexture:we,bindTexture:P,unbindTexture:Te,compressedTexImage2D:Ee,compressedTexImage3D:De,texImage2D:Me,texImage3D:Ne,pixelStorei:Fe,getParameter:Pe,updateUBOMapping:Re,uniformBlockBinding:ze,texStorage2D:Ae,texStorage3D:je,texSubImage2D:F,texSubImage3D:Oe,compressedTexSubImage2D:I,compressedTexSubImage3D:ke,scissor:Ie,viewport:Le,reset:Be}}function ef(e,t,n,r,i,a,o){let s=t.has(`WEBGL_multisampled_render_to_texture`)?t.get(`WEBGL_multisampled_render_to_texture`):null,c=typeof navigator>`u`?!1:/OculusBrowser/g.test(navigator.userAgent),l=new z,u=new WeakMap,d=new Set,f,p=new WeakMap,m=new Set,h=new FinalizationRegistry(e=>m.delete(e)),g=!1;try{g=typeof OffscreenCanvas<`u`&&new OffscreenCanvas(1,1).getContext(`2d`)!==null}catch{}function _(e,t){return g?new OffscreenCanvas(e,t):Qn(`canvas`)}function v(e,t,n){let r=1,i=Se(e);if((i.width>n||i.height>n)&&(r=n/Math.max(i.width,i.height)),r<1){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap||typeof VideoFrame<`u`&&e instanceof VideoFrame){let n=Math.floor(r*i.width),a=Math.floor(r*i.height);f===void 0&&(f=_(n,a));let o=t?_(n,a):f;return o.width=n,o.height=a,o.getContext(`2d`).drawImage(e,0,0,n,a),L(`WebGLRenderer: Texture has been resized from (`+i.width+`x`+i.height+`) to (`+n+`x`+a+`).`),o}return`data`in e&&L(`WebGLRenderer: Image in DataTexture is too big (`+i.width+`x`+i.height+`).`),e}return e}function y(e){return e.generateMipmaps}function b(t){e.generateMipmap(t)}function x(t){return t.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:t.isWebGL3DRenderTarget?e.TEXTURE_3D:t.isWebGLArrayRenderTarget||t.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function S(n,r,i,a,o,s=!1){if(n!==null){if(e[n]!==void 0)return e[n];L(`WebGLRenderer: Attempt to use non-existing WebGL internal format '`+n+`'`)}let c;a&&(c=t.get(`EXT_texture_norm16`),c||L(`WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension`));let l=r;if(r===e.RED&&(i===e.FLOAT&&(l=e.R32F),i===e.HALF_FLOAT&&(l=e.R16F),i===e.UNSIGNED_BYTE&&(l=e.R8),i===e.UNSIGNED_SHORT&&c&&(l=c.R16_EXT),i===e.SHORT&&c&&(l=c.R16_SNORM_EXT)),r===e.RED_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.R8UI),i===e.UNSIGNED_SHORT&&(l=e.R16UI),i===e.UNSIGNED_INT&&(l=e.R32UI),i===e.BYTE&&(l=e.R8I),i===e.SHORT&&(l=e.R16I),i===e.INT&&(l=e.R32I)),r===e.RG&&(i===e.FLOAT&&(l=e.RG32F),i===e.HALF_FLOAT&&(l=e.RG16F),i===e.UNSIGNED_BYTE&&(l=e.RG8),i===e.UNSIGNED_SHORT&&c&&(l=c.RG16_EXT),i===e.SHORT&&c&&(l=c.RG16_SNORM_EXT)),r===e.RG_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RG8UI),i===e.UNSIGNED_SHORT&&(l=e.RG16UI),i===e.UNSIGNED_INT&&(l=e.RG32UI),i===e.BYTE&&(l=e.RG8I),i===e.SHORT&&(l=e.RG16I),i===e.INT&&(l=e.RG32I)),r===e.RGB_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGB8UI),i===e.UNSIGNED_SHORT&&(l=e.RGB16UI),i===e.UNSIGNED_INT&&(l=e.RGB32UI),i===e.BYTE&&(l=e.RGB8I),i===e.SHORT&&(l=e.RGB16I),i===e.INT&&(l=e.RGB32I)),r===e.RGBA_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGBA8UI),i===e.UNSIGNED_SHORT&&(l=e.RGBA16UI),i===e.UNSIGNED_INT&&(l=e.RGBA32UI),i===e.BYTE&&(l=e.RGBA8I),i===e.SHORT&&(l=e.RGBA16I),i===e.INT&&(l=e.RGBA32I)),r===e.RGB&&(i===e.UNSIGNED_SHORT&&c&&(l=c.RGB16_EXT),i===e.SHORT&&c&&(l=c.RGB16_SNORM_EXT),i===e.UNSIGNED_INT_5_9_9_9_REV&&(l=e.RGB9_E5),i===e.UNSIGNED_INT_10F_11F_11F_REV&&(l=e.R11F_G11F_B10F)),r===e.RGBA){let t=s?Gn:Tr.getTransfer(o);i===e.FLOAT&&(l=e.RGBA32F),i===e.HALF_FLOAT&&(l=e.RGBA16F),i===e.UNSIGNED_BYTE&&(l=t===`srgb`?e.SRGB8_ALPHA8:e.RGBA8),i===e.UNSIGNED_SHORT&&c&&(l=c.RGBA16_EXT),i===e.SHORT&&c&&(l=c.RGBA16_SNORM_EXT),i===e.UNSIGNED_SHORT_4_4_4_4&&(l=e.RGBA4),i===e.UNSIGNED_SHORT_5_5_5_1&&(l=e.RGB5_A1)}return(l===e.R16F||l===e.R32F||l===e.RG16F||l===e.RG32F||l===e.RGBA16F||l===e.RGBA32F)&&t.get(`EXT_color_buffer_float`),l}function C(t,n){let r;return t?n===null||n===1014||n===1020?r=e.DEPTH24_STENCIL8:n===1015?r=e.DEPTH32F_STENCIL8:n===1012&&(r=e.DEPTH24_STENCIL8,L(`DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.`)):n===null||n===1014||n===1020?r=e.DEPTH_COMPONENT24:n===1015?r=e.DEPTH_COMPONENT32F:n===1012&&(r=e.DEPTH_COMPONENT16),r}function w(e,t){return y(e)===!0||e.isFramebufferTexture&&e.minFilter!==1003&&e.minFilter!==1006?Math.log2(Math.max(t.width,t.height))+1:e.mipmaps.length>0?e.mipmaps.length:e.isCompressedTexture&&Array.isArray(e.image)?t.mipmaps.length:1}function T(e){let t=new WeakRef(e);r.get(e).__ref=t,m.add(t),h.register(e,t,t)}function E(e){let t=r.get(e).__ref;t!==void 0&&(m.delete(t),h.unregister(t))}function D(e){k(e.target)}function O(e){A(e.target)}function k(e){e.removeEventListener(`dispose`,D),E(e),j(e),e.isVideoTexture&&u.delete(e),e.isHTMLTexture&&d.delete(e)}function A(e){e.removeEventListener(`dispose`,O),E(e),N(e)}function j(e){let t=r.get(e);if(t.__webglInit===void 0)return;let n=e.source,i=p.get(n);if(i){let r=i[t.__cacheKey];r.usedTimes--,r.usedTimes===0&&M(e),Object.keys(i).length===0&&p.delete(n)}r.remove(e)}function M(t){let n=r.get(t);e.deleteTexture(n.__webglTexture);let i=t.source,a=p.get(i);delete a[n.__cacheKey],o.memory.textures--}function N(t){let n=r.get(t);n.__depthDisposeCallback&&n.__depthDisposeCallback();let i=t.depthTexture;if(i&&i.renderTarget===t&&k(i),t.isWebGLCubeRenderTarget)for(let t=0;t<6;t++){if(Array.isArray(n.__webglFramebuffer[t]))for(let r=0;r<n.__webglFramebuffer[t].length;r++)e.deleteFramebuffer(n.__webglFramebuffer[t][r]);else e.deleteFramebuffer(n.__webglFramebuffer[t]);n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer[t])}else{if(Array.isArray(n.__webglFramebuffer))for(let t=0;t<n.__webglFramebuffer.length;t++)e.deleteFramebuffer(n.__webglFramebuffer[t]);else e.deleteFramebuffer(n.__webglFramebuffer);if(n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer),n.__webglMultisampledFramebuffer&&e.deleteFramebuffer(n.__webglMultisampledFramebuffer),n.__webglColorRenderbuffer)for(let t=0;t<n.__webglColorRenderbuffer.length;t++)n.__webglColorRenderbuffer[t]&&e.deleteRenderbuffer(n.__webglColorRenderbuffer[t]);n.__webglDepthRenderbuffer&&e.deleteRenderbuffer(n.__webglDepthRenderbuffer)}let a=t.textures;for(let t=0,n=a.length;t<n;t++){let n=r.get(a[t]);n.__webglTexture&&(e.deleteTexture(n.__webglTexture),o.memory.textures--),r.remove(a[t])}r.remove(t)}let ee=0;function te(e){let t=[];return t.push(e.wrapS),t.push(e.wrapT),t.push(e.wrapR||0),t.push(e.magFilter),t.push(e.minFilter),t.push(e.anisotropy),t.push(e.internalFormat),t.push(e.format),t.push(e.type),t.push(e.generateMipmaps),t.push(e.mipmapsAutoUpdate),t.push(e.premultiplyAlpha),t.push(e.flipY),t.push(e.unpackAlignment),t.push(e.colorSpace),t.join()}function ne(t,i){let a=r.get(t);if(t.isVideoTexture&&be(t),t.isRenderTargetTexture===!1&&t.isExternalTexture!==!0&&t.version>0&&a.__version!==t.version){let e=t.image;if(e===null)L(`WebGLRenderer: Texture marked for update but no image data found.`);else if(e.complete===!1)L(`WebGLRenderer: Texture marked for update but image is incomplete`);else{de(a,t,i);return}}else t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null);n.bindTexture(e.TEXTURE_2D,a.__webglTexture,e.TEXTURE0+i)}function re(t,i){let a=r.get(t);t.version>0&&a.__version!==t.version?fe(a,t,i):n.bindTexture(e.TEXTURE_CUBE_MAP,a.__webglTexture,e.TEXTURE0+i)}let ie={[bt]:e.REPEAT,[xt]:e.CLAMP_TO_EDGE,[St]:e.MIRRORED_REPEAT},ae={[Ct]:e.NEAREST,[wt]:e.NEAREST_MIPMAP_NEAREST,[Tt]:e.NEAREST_MIPMAP_LINEAR,[Et]:e.LINEAR,[Dt]:e.LINEAR_MIPMAP_NEAREST,[Ot]:e.LINEAR_MIPMAP_LINEAR},oe={512:e.NEVER,519:e.ALWAYS,513:e.LESS,515:e.LEQUAL,514:e.EQUAL,518:e.GEQUAL,516:e.GREATER,517:e.NOTEQUAL};function se(n,a){if(a.type===1015&&t.has(`OES_texture_float_linear`)===!1&&(a.magFilter===1006||a.magFilter===1007||a.magFilter===1005||a.magFilter===1008||a.minFilter===1006||a.minFilter===1007||a.minFilter===1005||a.minFilter===1008)&&L(`WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device.`),e.texParameteri(n,e.TEXTURE_WRAP_S,ie[a.wrapS]),e.texParameteri(n,e.TEXTURE_WRAP_T,ie[a.wrapT]),(n===e.TEXTURE_3D||n===e.TEXTURE_2D_ARRAY)&&e.texParameteri(n,e.TEXTURE_WRAP_R,ie[a.wrapR]),e.texParameteri(n,e.TEXTURE_MAG_FILTER,ae[a.magFilter]),e.texParameteri(n,e.TEXTURE_MIN_FILTER,ae[a.minFilter]),a.compareFunction&&(e.texParameteri(n,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(n,e.TEXTURE_COMPARE_FUNC,oe[a.compareFunction])),t.has(`EXT_texture_filter_anisotropic`)===!0){if(a.magFilter===1003||a.minFilter!==1005&&a.minFilter!==1008||a.type===1015&&t.has(`OES_texture_float_linear`)===!1)return;if(a.anisotropy>1||r.get(a).__currentAnisotropy){let o=t.get(`EXT_texture_filter_anisotropic`);e.texParameterf(n,o.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(a.anisotropy,i.getMaxAnisotropy())),r.get(a).__currentAnisotropy=a.anisotropy}}}function ce(t,n){let r=!1;t.__webglInit===void 0&&(t.__webglInit=!0,n.addEventListener(`dispose`,D),T(n));let i=n.source,a=p.get(i);a===void 0&&(a={},p.set(i,a));let s=te(n);if(s!==t.__cacheKey){a[s]===void 0&&(a[s]={texture:e.createTexture(),usedTimes:0},o.memory.textures++,r=!0),a[s].usedTimes++;let i=a[t.__cacheKey];i!==void 0&&(a[t.__cacheKey].usedTimes--,i.usedTimes===0&&M(n)),t.__cacheKey=s,t.__webglTexture=a[s].texture}return r}function le(e,t,n){return Math.floor(Math.floor(e/n)/t)}function ue(t,r,i,a){let o=t.updateRanges;if(o.length===0)n.texSubImage2D(e.TEXTURE_2D,0,0,0,r.width,r.height,i,a,r.data);else{o.sort((e,t)=>e.start-t.start);let s=0;for(let e=1;e<o.length;e++){let t=o[s],n=o[e],i=t.start+t.count,a=le(n.start,r.width,4),c=le(t.start,r.width,4);n.start<=i+1&&a===c&&le(n.start+n.count-1,r.width,4)===a?t.count=Math.max(t.count,n.start+n.count-t.start):(++s,o[s]=n)}o.length=s+1;let c=n.getParameter(e.UNPACK_ROW_LENGTH),l=n.getParameter(e.UNPACK_SKIP_PIXELS),u=n.getParameter(e.UNPACK_SKIP_ROWS);n.pixelStorei(e.UNPACK_ROW_LENGTH,r.width);for(let t=0,s=o.length;t<s;t++){let s=o[t],c=Math.floor(s.start/4),l=Math.ceil(s.count/4),u=c%r.width,d=Math.floor(c/r.width),f=l;n.pixelStorei(e.UNPACK_SKIP_PIXELS,u),n.pixelStorei(e.UNPACK_SKIP_ROWS,d),n.texSubImage2D(e.TEXTURE_2D,0,u,d,f,1,i,a,r.data)}t.clearUpdateRanges(),n.pixelStorei(e.UNPACK_ROW_LENGTH,c),n.pixelStorei(e.UNPACK_SKIP_PIXELS,l),n.pixelStorei(e.UNPACK_SKIP_ROWS,u)}}function de(t,o,s){let c=e.TEXTURE_2D;(o.isDataArrayTexture||o.isCompressedArrayTexture)&&(c=e.TEXTURE_2D_ARRAY),o.isData3DTexture&&(c=e.TEXTURE_3D);let l=ce(t,o),u=o.source;n.bindTexture(c,t.__webglTexture,e.TEXTURE0+s);let f=r.get(u);if(u.version!==f.__version||l===!0){if(n.activeTexture(e.TEXTURE0+s),!(typeof ImageBitmap<`u`&&o.image instanceof ImageBitmap)){let t=Tr.getPrimaries(Tr.workingColorSpace),r=o.colorSpace===``?null:Tr.getPrimaries(o.colorSpace),i=o.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,i)}n.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment);let t=v(o.image,!1,i.maxTextureSize);t=xe(o,t);let r=a.convert(o.format,o.colorSpace),p=a.convert(o.type),m=S(o.internalFormat,r,p,o.normalized,o.colorSpace,o.isVideoTexture);se(c,o);let h,g=o.mipmaps,_=o.isVideoTexture!==!0,x=f.__version===void 0||l===!0,T=u.dataReady,E=w(o,t);if(o.isDepthTexture)m=C(o.format===Kt,o.type),x&&(_?n.texStorage2D(e.TEXTURE_2D,1,m,t.width,t.height):n.texImage2D(e.TEXTURE_2D,0,m,t.width,t.height,0,r,p,null));else if(o.isDataTexture){if(g.length>0){_&&x&&n.texStorage2D(e.TEXTURE_2D,E,m,g[0].width,g[0].height);for(let t=0,i=g.length;t<i;t++)h=g[t],_?T&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,r,p,h.data):n.texImage2D(e.TEXTURE_2D,t,m,h.width,h.height,0,r,p,h.data);o.generateMipmaps=!1}else _?(x&&n.texStorage2D(e.TEXTURE_2D,E,m,t.width,t.height),T&&ue(o,t,r,p)):n.texImage2D(e.TEXTURE_2D,0,m,t.width,t.height,0,r,p,t.data)}else if(o.isCompressedTexture){if(o.isCompressedArrayTexture){_&&x&&n.texStorage3D(e.TEXTURE_2D_ARRAY,E,m,g[0].width,g[0].height,t.depth);for(let i=0,a=g.length;i<a;i++)if(h=g[i],o.format!==1023){if(r!==null){if(_){if(T){if(o.layerUpdates.size>0){let t=tl(h.width,h.height,o.format,o.type);for(let a of o.layerUpdates){let o=h.data.subarray(a*t/h.data.BYTES_PER_ELEMENT,(a+1)*t/h.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,i,0,0,a,h.width,h.height,1,r,o)}}else n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,i,0,0,0,h.width,h.height,t.depth,r,h.data)}}else n.compressedTexImage3D(e.TEXTURE_2D_ARRAY,i,m,h.width,h.height,t.depth,0,h.data,0,0)}else L(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`)}else _?T&&n.texSubImage3D(e.TEXTURE_2D_ARRAY,i,0,0,0,h.width,h.height,t.depth,r,p,h.data):n.texImage3D(e.TEXTURE_2D_ARRAY,i,m,h.width,h.height,t.depth,0,r,p,h.data);o.layerUpdates.size>0&&o.clearLayerUpdates()}else{_&&x&&n.texStorage2D(e.TEXTURE_2D,E,m,g[0].width,g[0].height);for(let t=0,i=g.length;t<i;t++)h=g[t],o.format===1023?_?T&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,r,p,h.data):n.texImage2D(e.TEXTURE_2D,t,m,h.width,h.height,0,r,p,h.data):r===null?L(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`):_?T&&n.compressedTexSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,r,h.data):n.compressedTexImage2D(e.TEXTURE_2D,t,m,h.width,h.height,0,h.data)}}else if(o.isDataArrayTexture){if(_){if(x&&n.texStorage3D(e.TEXTURE_2D_ARRAY,E,m,t.width,t.height,t.depth),T){if(o.layerUpdates.size>0){let i=tl(t.width,t.height,o.format,o.type);for(let a of o.layerUpdates){let o=t.data.subarray(a*i/t.data.BYTES_PER_ELEMENT,(a+1)*i/t.data.BYTES_PER_ELEMENT);n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,a,t.width,t.height,1,r,p,o)}o.clearLayerUpdates()}else n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,t.width,t.height,t.depth,r,p,t.data)}}else n.texImage3D(e.TEXTURE_2D_ARRAY,0,m,t.width,t.height,t.depth,0,r,p,t.data)}else if(o.isData3DTexture)_?(x&&n.texStorage3D(e.TEXTURE_3D,E,m,t.width,t.height,t.depth),T&&n.texSubImage3D(e.TEXTURE_3D,0,0,0,0,t.width,t.height,t.depth,r,p,t.data)):n.texImage3D(e.TEXTURE_3D,0,m,t.width,t.height,t.depth,0,r,p,t.data);else if(o.isFramebufferTexture){if(x){if(_)n.texStorage2D(e.TEXTURE_2D,E,m,t.width,t.height);else{let i=t.width,a=t.height;for(let t=0;t<E;t++)n.texImage2D(e.TEXTURE_2D,t,m,i,a,0,r,p,null),i>>=1,a>>=1}}}else if(o.isHTMLTexture){if(`texElementImage2D`in e){let n=e.canvas;if(n.hasAttribute(`layoutsubtree`)||n.setAttribute(`layoutsubtree`,`true`),t.parentNode!==n){n.appendChild(t),d.add(o),n.onpaint=e=>{let t=e.changedElements;for(let e of d)t.includes(e.image)&&(e.needsUpdate=!0)},n.requestPaint();return}if(e.texElementImage2D.length===3)e.texElementImage2D(e.TEXTURE_2D,e.RGBA8,t);else{let n=e.RGBA,r=e.RGBA,i=e.UNSIGNED_BYTE;e.texElementImage2D(e.TEXTURE_2D,0,n,r,i,t)}e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(g.length>0){if(_&&x){let t=Se(g[0]);n.texStorage2D(e.TEXTURE_2D,E,m,t.width,t.height)}for(let t=0,i=g.length;t<i;t++)h=g[t],_?T&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,r,p,h):n.texImage2D(e.TEXTURE_2D,t,m,r,p,h);o.generateMipmaps=!1}else if(_){if(x){let r=Se(t);n.texStorage2D(e.TEXTURE_2D,E,m,r.width,r.height)}T&&n.texSubImage2D(e.TEXTURE_2D,0,0,0,r,p,t)}else n.texImage2D(e.TEXTURE_2D,0,m,r,p,t);y(o)&&o.mipmapsAutoUpdate===!0&&b(c),f.__version=u.version,o.onUpdate&&o.onUpdate(o)}t.__version=o.version}function fe(t,o,s){if(o.image.length!==6)return;let c=ce(t,o),l=o.source;n.bindTexture(e.TEXTURE_CUBE_MAP,t.__webglTexture,e.TEXTURE0+s);let u=r.get(l);if(l.version!==u.__version||c===!0){n.activeTexture(e.TEXTURE0+s);let t=Tr.getPrimaries(Tr.workingColorSpace),r=o.colorSpace===``?null:Tr.getPrimaries(o.colorSpace),d=o.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),n.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,d);let f=o.isCompressedTexture||o.image[0].isCompressedTexture,p=o.image[0]&&o.image[0].isDataTexture,m=[];for(let e=0;e<6;e++)!f&&!p?m[e]=v(o.image[e],!0,i.maxCubemapSize):m[e]=p?o.image[e].image:o.image[e],m[e]=xe(o,m[e]);let h=m[0],g=a.convert(o.format,o.colorSpace),_=a.convert(o.type),x=S(o.internalFormat,g,_,o.normalized,o.colorSpace),T=o.isVideoTexture!==!0,E=u.__version===void 0||c===!0,D=l.dataReady,O=w(o,h);se(e.TEXTURE_CUBE_MAP,o);let k;if(o.isDepthTexture){if(x=C(o.format===Kt,o.type),E){if(T)n.texStorage2D(e.TEXTURE_CUBE_MAP,1,x,h.width,h.height);else for(let t=0;t<6;t++)n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,x,h.width,h.height,0,g,_,null)}}else if(f){T&&E&&n.texStorage2D(e.TEXTURE_CUBE_MAP,O,x,h.width,h.height);for(let t=0;t<6;t++){k=m[t].mipmaps;for(let r=0;r<k.length;r++){let i=k[r];o.format===1023?T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,x,i.width,i.height,0,g,_,i.data):g===null?L(`WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()`):T?D&&n.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,i.data):n.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,x,i.width,i.height,0,i.data)}}}else{if(k=o.mipmaps,T&&E){k.length>0&&O++;let t=Se(m[0]);n.texStorage2D(e.TEXTURE_CUBE_MAP,O,x,t.width,t.height)}for(let t=0;t<6;t++)if(p){T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,m[t].width,m[t].height,g,_,m[t].data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,x,m[t].width,m[t].height,0,g,_,m[t].data);for(let r=0;r<k.length;r++){let i=k[r].image[t].image;T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,x,i.width,i.height,0,g,_,i.data)}}else{T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,g,_,m[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,x,g,_,m[t]);for(let r=0;r<k.length;r++){let i=k[r];T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,g,_,i.image[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,x,g,_,i.image[t])}}}y(o)&&o.mipmapsAutoUpdate===!0&&b(e.TEXTURE_CUBE_MAP),u.__version=l.version,o.onUpdate&&o.onUpdate(o)}t.__version=o.version}function pe(t,i,o,c,l,u){let d=a.convert(o.format,o.colorSpace),f=a.convert(o.type),p=S(o.internalFormat,d,f,o.normalized,o.colorSpace),m=r.get(i),h=r.get(o);if(h.__renderTarget=i,!m.__hasExternalTextures){let t=Math.max(1,i.width>>u),r=Math.max(1,i.height>>u);l===e.TEXTURE_3D||l===e.TEXTURE_2D_ARRAY?n.texImage3D(l,u,p,t,r,i.depth,0,d,f,null):n.texImage2D(l,u,p,t,r,0,d,f,null)}n.bindFramebuffer(e.FRAMEBUFFER,t),ye(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,c,l,h.__webglTexture,0,ve(i)):(l===e.TEXTURE_2D||l>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&l<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,c,l,h.__webglTexture,u),n.bindFramebuffer(e.FRAMEBUFFER,null)}function me(t,n,r){if(e.bindRenderbuffer(e.RENDERBUFFER,t),n.depthBuffer){let i=n.depthTexture,a=i&&i.isDepthTexture?i.type:null,o=C(n.stencilBuffer,a),c=n.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;ye(n)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,ve(n),o,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,ve(n),o,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,o,n.width,n.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,c,e.RENDERBUFFER,t)}else{let t=n.textures;for(let i=0;i<t.length;i++){let o=t[i],c=a.convert(o.format,o.colorSpace),l=a.convert(o.type),u=S(o.internalFormat,c,l,o.normalized,o.colorSpace);ye(n)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,ve(n),u,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,ve(n),u,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,u,n.width,n.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function he(t,i,a){let o=i.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(e.FRAMEBUFFER,t),!(i.depthTexture&&i.depthTexture.isDepthTexture))throw Error(`THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.`);let c=r.get(i.depthTexture);c.__renderTarget=i;let l=o?i.depthTexture.image[0]:i.depthTexture.image;c.__webglTexture&&l.width===i.width&&l.height===i.height||(l.width=i.width,l.height=i.height,i.depthTexture.needsUpdate=!0),o?re(i.depthTexture,0):ne(i.depthTexture,0);let u=c.__webglTexture,d=ve(i),f=o?e.TEXTURE_CUBE_MAP_POSITIVE_X+a:e.TEXTURE_2D,p=i.depthTexture.format===1027?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(i.depthTexture.format===1026)ye(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else if(i.depthTexture.format===1027)ye(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else throw Error(`THREE.WebGLTextures: Unknown depthTexture format.`)}function ge(t){let i=r.get(t),a=t.isWebGLCubeRenderTarget===!0;if(i.__boundDepthTexture!==t.depthTexture){let e=t.depthTexture;if(i.__depthDisposeCallback&&i.__depthDisposeCallback(),e){let t=()=>{delete i.__boundDepthTexture,delete i.__depthDisposeCallback,e.removeEventListener(`dispose`,t)};e.addEventListener(`dispose`,t),i.__depthDisposeCallback=t}i.__boundDepthTexture=e}if(t.depthTexture&&!i.__autoAllocateDepthBuffer){if(a)for(let e=0;e<6;e++)he(i.__webglFramebuffer[e],t,e);else t.texture.mipmaps.length>0?he(i.__webglFramebuffer[0],t,0):he(i.__webglFramebuffer,t,0)}else if(a){i.__webglDepthbuffer=[];for(let r=0;r<6;r++)if(n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[r]),i.__webglDepthbuffer[r]===void 0)i.__webglDepthbuffer[r]=e.createRenderbuffer(),me(i.__webglDepthbuffer[r],t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,a=i.__webglDepthbuffer[r];e.bindRenderbuffer(e.RENDERBUFFER,a),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,a)}}else if(t.texture.mipmaps.length>0?n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[0]):n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer),i.__webglDepthbuffer===void 0)i.__webglDepthbuffer=e.createRenderbuffer(),me(i.__webglDepthbuffer,t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,r=i.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,r),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,r)}n.bindFramebuffer(e.FRAMEBUFFER,null)}let _e=[];function ve(e){return Math.min(i.maxSamples,e.samples)}function ye(e){let n=r.get(e);return e.samples>0&&t.has(`WEBGL_multisampled_render_to_texture`)===!0&&n.__useRenderToTexture!==!1}function be(e){let t=o.render.frame;u.get(e)!==t&&(u.set(e,t),e.update())}function xe(e,t){let n=e.colorSpace,r=e.format,i=e.type;return e.isCompressedTexture===!0||e.isVideoTexture===!0||n!==`srgb-linear`&&n!==``&&(Tr.getTransfer(n)===`srgb`?(r!==1023||i!==1009)&&L(`WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.`):R(`WebGLTextures: Unsupported texture color space:`,n)),t}function Se(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement?(l.width=e.naturalWidth||e.width,l.height=e.naturalHeight||e.height):typeof VideoFrame<`u`&&e instanceof VideoFrame?(l.width=e.displayWidth,l.height=e.displayHeight):(l.width=e.width,l.height=e.height),l}this.allocateTextureUnit=function(){let e=ee;return e>=i.maxTextures&&L(`WebGLTextures: Trying to use `+(e+1)+` texture units while this GPU supports only `+i.maxTextures),ee+=1,e},this.resetTextureUnits=function(){ee=0},this.getTextureUnits=function(){return ee},this.setTextureUnits=function(e){ee=e},this.setTexture2D=ne,this.setTexture2DArray=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?de(a,t,i):(t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null),n.bindTexture(e.TEXTURE_2D_ARRAY,a.__webglTexture,e.TEXTURE0+i))},this.setTexture3D=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?de(a,t,i):n.bindTexture(e.TEXTURE_3D,a.__webglTexture,e.TEXTURE0+i)},this.setTextureCube=re,this.rebindTextures=function(t,n,i){let a=r.get(t);n!==void 0&&pe(a.__webglFramebuffer,t,t.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),i!==void 0&&ge(t)},this.setupRenderTarget=function(t){let i=t.texture,s=r.get(t),c=r.get(i);t.addEventListener(`dispose`,O),T(t);let l=t.textures,u=t.isWebGLCubeRenderTarget===!0,d=l.length>1;if(d||(c.__webglTexture===void 0&&(c.__webglTexture=e.createTexture()),c.__version=i.version,o.memory.textures++),u){s.__webglFramebuffer=[];for(let t=0;t<6;t++)if(i.mipmaps.length>0){s.__webglFramebuffer[t]=[];for(let n=0;n<i.mipmaps.length;n++)s.__webglFramebuffer[t][n]=e.createFramebuffer()}else s.__webglFramebuffer[t]=e.createFramebuffer()}else{if(i.mipmaps.length>0){s.__webglFramebuffer=[];for(let t=0;t<i.mipmaps.length;t++)s.__webglFramebuffer[t]=e.createFramebuffer()}else s.__webglFramebuffer=e.createFramebuffer();if(d)for(let t=0,n=l.length;t<n;t++){let n=r.get(l[t]);n.__webglTexture===void 0&&(n.__webglTexture=e.createTexture(),o.memory.textures++)}if(t.samples>0&&ye(t)===!1){s.__webglMultisampledFramebuffer=e.createFramebuffer(),s.__webglColorRenderbuffer=[],n.bindFramebuffer(e.FRAMEBUFFER,s.__webglMultisampledFramebuffer);for(let n=0;n<l.length;n++){let r=l[n];s.__webglColorRenderbuffer[n]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,s.__webglColorRenderbuffer[n]);let i=a.convert(r.format,r.colorSpace),o=a.convert(r.type),c=S(r.internalFormat,i,o,r.normalized,r.colorSpace,t.isXRRenderTarget===!0),u=ve(t);e.renderbufferStorageMultisample(e.RENDERBUFFER,u,c,t.width,t.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+n,e.RENDERBUFFER,s.__webglColorRenderbuffer[n])}e.bindRenderbuffer(e.RENDERBUFFER,null),t.depthBuffer&&(s.__webglDepthRenderbuffer=e.createRenderbuffer(),me(s.__webglDepthRenderbuffer,t,!0)),n.bindFramebuffer(e.FRAMEBUFFER,null)}}if(u){n.bindTexture(e.TEXTURE_CUBE_MAP,c.__webglTexture),se(e.TEXTURE_CUBE_MAP,i);for(let n=0;n<6;n++)if(i.mipmaps.length>0)for(let r=0;r<i.mipmaps.length;r++)pe(s.__webglFramebuffer[n][r],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,r);else pe(s.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,0);y(i)?b(e.TEXTURE_CUBE_MAP):i.mipmaps.length>0&&e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}else if(d){for(let i=0,a=l.length;i<a;i++){let a=l[i],o=r.get(a),c=e.TEXTURE_2D;(t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(c=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(c,o.__webglTexture),se(c,a),pe(s.__webglFramebuffer,t,a,e.COLOR_ATTACHMENT0+i,c,0),y(a)&&b(c)}n.unbindTexture()}else{let r=e.TEXTURE_2D;if((t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(r=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(r,c.__webglTexture),se(r,i),i.mipmaps.length>0)for(let n=0;n<i.mipmaps.length;n++)pe(s.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,r,n);else pe(s.__webglFramebuffer,t,i,e.COLOR_ATTACHMENT0,r,0);y(i)?b(r):i.mipmaps.length>0&&e.texParameteri(r,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}t.depthBuffer&&ge(t)},this.updateRenderTargetMipmap=function(e){let t=e.textures;for(let i=0,a=t.length;i<a;i++){let a=t[i];if(y(a)&&a.mipmapsAutoUpdate===!0){let t=x(e),i=r.get(a).__webglTexture;n.bindTexture(t,i),b(t),n.unbindTexture()}}},this.updateMultisampleRenderTarget=function(t){if(t.samples>0){if(ye(t)===!1){let i=t.textures,a=t.width,o=t.height,s=e.COLOR_BUFFER_BIT,l=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,u=r.get(t),d=i.length>1;if(d)for(let t=0;t<i.length;t++)n.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,null),n.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,null,0);n.bindFramebuffer(e.READ_FRAMEBUFFER,u.__webglMultisampledFramebuffer),t.texture.mipmaps.length>0?n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglFramebuffer[0]):n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglFramebuffer);for(let n=0;n<i.length;n++){if(t.resolveDepthBuffer&&(t.depthBuffer&&(s|=e.DEPTH_BUFFER_BIT),t.stencilBuffer&&t.resolveStencilBuffer&&(s|=e.STENCIL_BUFFER_BIT)),d){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,u.__webglColorRenderbuffer[n]);let t=r.get(i[n]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,t,0)}e.blitFramebuffer(0,0,a,o,0,0,a,o,s,e.NEAREST),c===!0&&(_e.length=0,_e.push(e.COLOR_ATTACHMENT0+n),t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&_e.push(l),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,_e))}if(n.bindFramebuffer(e.READ_FRAMEBUFFER,null),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),d)for(let t=0;t<i.length;t++){n.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,u.__webglColorRenderbuffer[t]);let a=r.get(i[t]).__webglTexture;n.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,a,0)}n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglMultisampledFramebuffer)}else if(t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&c){let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[n])}}},this.setupDepthRenderbuffer=ge,this.setupFrameBufferTexture=pe,this.useMultisampledRTT=ye,this.dispose=function(){for(let e of m){let t=e.deref();t!==void 0&&(t.isRenderTarget===!0?A(t):k(t))}m.clear(),d.clear()}}function tf(e,t){function n(n,r=``){let i,a=Tr.getTransfer(r);if(n===1009)return e.UNSIGNED_BYTE;if(n===1017)return e.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return e.UNSIGNED_SHORT_5_5_5_1;if(n===35902)return e.UNSIGNED_INT_5_9_9_9_REV;if(n===35899)return e.UNSIGNED_INT_10F_11F_11F_REV;if(n===1010)return e.BYTE;if(n===1011)return e.SHORT;if(n===1012)return e.UNSIGNED_SHORT;if(n===1013)return e.INT;if(n===1014)return e.UNSIGNED_INT;if(n===1015)return e.FLOAT;if(n===1016)return e.HALF_FLOAT;if(n===1021)return e.ALPHA;if(n===1022)return e.RGB;if(n===1023)return e.RGBA;if(n===1026)return e.DEPTH_COMPONENT;if(n===1027)return e.DEPTH_STENCIL;if(n===1028)return e.RED;if(n===1029)return e.RED_INTEGER;if(n===1030)return e.RG;if(n===1031)return e.RG_INTEGER;if(n===1033)return e.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779){if(a===`srgb`){if(i=t.get(`WEBGL_compressed_texture_s3tc_srgb`),i!==null){if(n===33776)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null}else if(i=t.get(`WEBGL_compressed_texture_s3tc`),i!==null){if(n===33776)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null}if(n===35840||n===35841||n===35842||n===35843){if(i=t.get(`WEBGL_compressed_texture_pvrtc`),i!==null){if(n===35840)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null}if(n===36196||n===37492||n===37496||n===37488||n===37489||n===37490||n===37491){if(i=t.get(`WEBGL_compressed_texture_etc`),i!==null){if(n===36196||n===37492)return a===`srgb`?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(n===37496)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC;if(n===37488)return i.COMPRESSED_R11_EAC;if(n===37489)return i.COMPRESSED_SIGNED_R11_EAC;if(n===37490)return i.COMPRESSED_RG11_EAC;if(n===37491)return i.COMPRESSED_SIGNED_RG11_EAC}else return null}if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821){if(i=t.get(`WEBGL_compressed_texture_astc`),i!==null){if(n===37808)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null}if(n===36492||n===36494||n===36495){if(i=t.get(`EXT_texture_compression_bptc`),i!==null){if(n===36492)return a===`srgb`?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null}if(n===36283||n===36284||n===36285||n===36286){if(i=t.get(`EXT_texture_compression_rgtc`),i!==null){if(n===36283)return i.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null}return n===1020?e.UNSIGNED_INT_24_8:e[n]===void 0?null:e[n]}return{convert:n}}var nf=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,rf=`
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

}`,af=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Co(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Zs({vertexShader:nf,fragmentShader:rf,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new co(new zs(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},of=class extends or{constructor(e,t){super();let n=this,r=null,i=1,a=null,o=`local-floor`,s=1,c=null,l=null,u=null,d=null,f=null,p=null,m=typeof XRWebGLBinding<`u`,h=new af,g={},_=t.getContextAttributes(),v=null,y=null,b=[],x=[],S=new z,C=null,w=null,T=new Fc;T.viewport=new Ir;let E=new Fc;E.viewport=new Ir;let D=[T,E],O=new Hc,k=null,A=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(e){let t=b[e];return t===void 0&&(t=new _i,b[e]=t),t.getTargetRaySpace()},this.getControllerGrip=function(e){let t=b[e];return t===void 0&&(t=new _i,b[e]=t),t.getGripSpace()},this.getHand=function(e){let t=b[e];return t===void 0&&(t=new _i,b[e]=t),t.getHandSpace()};function j(e){let t=x.indexOf(e.inputSource);if(t===-1)return;let n=b[t];n!==void 0&&(n.update(e.inputSource,e.frame,c||a),n.dispatchEvent({type:e.type,data:e.inputSource}))}function M(){r.removeEventListener(`select`,j),r.removeEventListener(`selectstart`,j),r.removeEventListener(`selectend`,j),r.removeEventListener(`squeeze`,j),r.removeEventListener(`squeezestart`,j),r.removeEventListener(`squeezeend`,j),r.removeEventListener(`end`,M),r.removeEventListener(`inputsourceschange`,N);for(let e=0;e<b.length;e++){let t=x[e];t!==null&&(x[e]=null,b[e].disconnect(t))}k=null,A=null,h.reset();for(let e in g)delete g[e];if(e.setRenderTarget(v),f=null,d=null,u=null,r=null,y=null,ie.stop(),n.isPresenting=!1,e.setPixelRatio(C),e.setSize(S.width,S.height,!1),w!==null){let e=w.camera;e.fov=w.fov,e.zoom=w.zoom,e.updateProjectionMatrix(),w=null}n.dispatchEvent({type:`sessionend`})}this.setFramebufferScaleFactor=function(e){i=e,n.isPresenting===!0&&L(`WebXRManager: Cannot change framebuffer scale while presenting.`)},this.setReferenceSpaceType=function(e){o=e,n.isPresenting===!0&&L(`WebXRManager: Cannot change reference space type while presenting.`)},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(e){c=e},this.getBaseLayer=function(){return d===null?f:d},this.getBinding=function(){return u===null&&m&&(u=new XRWebGLBinding(r,t)),u},this.getFrame=function(){return p},this.getSession=function(){return r},this.setSession=async function(l){if(r=l,r!==null){if(v=e.getRenderTarget(),r.addEventListener(`select`,j),r.addEventListener(`selectstart`,j),r.addEventListener(`selectend`,j),r.addEventListener(`squeeze`,j),r.addEventListener(`squeezestart`,j),r.addEventListener(`squeezeend`,j),r.addEventListener(`end`,M),r.addEventListener(`inputsourceschange`,N),_.xrCompatible!==!0&&await t.makeXRCompatible(),C=e.getPixelRatio(),e.getSize(S),m&&`createProjectionLayer`in XRWebGLBinding.prototype){let n=null,a=null,o=null;_.depth&&(o=_.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,n=_.stencil?Kt:Gt,a=_.stencil?zt:Pt);let s={colorFormat:t.RGBA8,depthFormat:o,scaleFactor:i};u=this.getBinding(),d=u.createProjectionLayer(s),r.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),y=new Rr(d.textureWidth,d.textureHeight,{format:Wt,type:kt,depthTexture:new xo(d.textureWidth,d.textureHeight,a,void 0,void 0,void 0,void 0,void 0,void 0,n),stencilBuffer:_.stencil,colorSpace:e.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let n={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:i};f=new XRWebGLLayer(r,t,n),r.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),y=new Rr(f.framebufferWidth,f.framebufferHeight,{format:Wt,type:kt,colorSpace:e.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(s),c=null,a=await r.requestReferenceSpace(o),ie.setContext(r),ie.start(),n.isPresenting=!0,n.dispatchEvent({type:`sessionstart`})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return h.getDepthTexture()};function N(e){for(let t=0;t<e.removed.length;t++){let n=e.removed[t],r=x.indexOf(n);r>=0&&(x[r]=null,b[r].disconnect(n))}for(let t=0;t<e.added.length;t++){let n=e.added[t],r=x.indexOf(n);if(r===-1){for(let e=0;e<b.length;e++)if(e>=x.length){x.push(n),r=e;break}else if(x[e]===null){x[e]=n,r=e;break}if(r===-1)break}let i=b[r];i&&i.connect(n)}}function ee(e,t){t===null?e.matrixWorld.copy(e.matrix):e.matrixWorld.multiplyMatrices(t.matrixWorld,e.matrix),e.matrixWorldInverse.copy(e.matrixWorld).invert()}this.updateCamera=function(e){if(r===null)return;let t=e.near,n=e.far;h.texture!==null&&(h.depthNear>0&&(t=h.depthNear),h.depthFar>0&&(n=h.depthFar)),O.near=E.near=T.near=t,O.far=E.far=T.far=n,(k!==O.near||A!==O.far)&&(r.updateRenderState({depthNear:O.near,depthFar:O.far}),k=O.near,A=O.far),O.layers.mask=e.layers.mask|6,T.layers.mask=O.layers.mask&-5,E.layers.mask=O.layers.mask&-3;let i=e.parent,a=O.cameras;ee(O,i);for(let e=0;e<a.length;e++)ee(a[e],i);O.projectionMatrix.copy(T.projectionMatrix),O.projectionMatrixInverse.copy(T.projectionMatrixInverse),w===null&&e.isPerspectiveCamera&&(w={camera:e,fov:e.fov,zoom:e.zoom}),te(e,O,i)};function te(e,t,n){n===null?e.matrix.copy(t.matrixWorld):(e.matrix.copy(n.matrixWorld),e.matrix.invert(),e.matrix.multiply(t.matrixWorld)),e.matrix.decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse),e.isPerspectiveCamera&&(e.fov=lr*2*Math.atan(1/e.projectionMatrix.elements[5]),e.zoom=1)}this.getCamera=function(){return O},this.getFoveation=function(){if(d!==null||f!==null)return s},this.setFoveation=function(e){s=e,d!==null&&(d.fixedFoveation=e),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=e)},this.hasDepthSensing=function(){return h.texture!==null},this.getDepthSensingMesh=function(){return h.getMesh(O)},this.getCameraTexture=function(e){return g[e]};let ne=null;function re(t,i){if(l=i.getViewerPose(c||a),p=i,l!==null){let t=l.views;f!==null&&(e.setRenderTargetFramebuffer(y,f.framebuffer),e.setRenderTarget(y));let i=!1;t.length!==O.cameras.length&&(O.cameras.length=0,i=!0);for(let n=0;n<t.length;n++){let r=t[n],a=null;if(f!==null)a=f.getViewport(r);else{let t=u.getViewSubImage(d,r);a=t.viewport,n===0&&(e.setRenderTargetTextures(y,t.colorTexture,t.depthStencilTexture),e.setRenderTarget(y))}let o=D[n];o===void 0&&(o=new Fc,o.layers.enable(n),o.viewport=new Ir,D[n]=o),o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.projectionMatrix.fromArray(r.projectionMatrix),o.projectionMatrixInverse.copy(o.projectionMatrix).invert(),o.viewport.set(a.x,a.y,a.width,a.height),n===0&&(O.matrix.copy(o.matrix),O.matrix.decompose(O.position,O.quaternion,O.scale)),i===!0&&O.cameras.push(o)}let a=r.enabledFeatures;if(a&&a.includes(`depth-sensing`)&&r.depthUsage==`gpu-optimized`&&m){u=n.getBinding();let e=u.getDepthInformation(t[0]);e&&e.isValid&&e.texture&&h.init(e,r.renderState)}if(a&&a.includes(`camera-access`)&&m){e.state.unbindTexture(),u=n.getBinding();for(let e=0;e<t.length;e++){let n=t[e].camera;if(n){let e=g[n];e||(e=new Co,g[n]=e);let t=u.getCameraImage(n);e.sourceTexture=t}}}}for(let e=0;e<b.length;e++){let t=x[e],n=b[e];t!==null&&n!==void 0&&n.update(t,i,c||a)}ne&&ne(t,i),i.detectedPlanes&&n.dispatchEvent({type:`planesdetected`,data:i}),p=null}let ie=new rl;ie.setAnimationLoop(re),this.setAnimationLoop=function(e){ne=e},this.dispose=function(){}}},sf=new Vr,cf=new V;cf.set(-1,0,0,0,1,0,0,0,1);function lf(e,t){function n(e,t){e.matrixAutoUpdate===!0&&e.updateMatrix(),t.value.copy(e.matrix)}function r(t,n){n.color.getRGB(t.fogColor.value,qs(e)),n.isFog?(t.fogNear.value=n.near,t.fogFar.value=n.far):n.isFogExp2&&(t.fogDensity.value=n.density)}function i(e,t,n,r,i){t.isNodeMaterial?t.uniformsNeedUpdate=!1:t.isMeshBasicMaterial?a(e,t):t.isMeshLambertMaterial?(a(e,t),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)):t.isMeshToonMaterial?(a(e,t),d(e,t)):t.isMeshPhongMaterial?(a(e,t),u(e,t),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)):t.isMeshStandardMaterial?(a(e,t),f(e,t),t.isMeshPhysicalMaterial&&p(e,t,i)):t.isMeshMatcapMaterial?(a(e,t),m(e,t)):t.isMeshDepthMaterial?a(e,t):t.isMeshDistanceMaterial?(a(e,t),h(e,t)):t.isMeshNormalMaterial?a(e,t):t.isLineBasicMaterial?(o(e,t),t.isLineDashedMaterial&&s(e,t)):t.isPointsMaterial?c(e,t,n,r):t.isSpriteMaterial?l(e,t):t.isShadowMaterial?(e.color.value.copy(t.color),e.opacity.value=t.opacity):t.isShaderMaterial&&(t.uniformsNeedUpdate=!1)}function a(e,r){e.opacity.value=r.opacity,r.color&&e.diffuse.value.copy(r.color),r.emissive&&e.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(e.map.value=r.map,n(r.map,e.mapTransform)),r.alphaMap&&(e.alphaMap.value=r.alphaMap,n(r.alphaMap,e.alphaMapTransform)),r.bumpMap&&(e.bumpMap.value=r.bumpMap,n(r.bumpMap,e.bumpMapTransform),e.bumpScale.value=r.bumpScale,r.side===1&&(e.bumpScale.value*=-1)),r.normalMap&&(e.normalMap.value=r.normalMap,n(r.normalMap,e.normalMapTransform),e.normalScale.value.copy(r.normalScale),r.side===1&&e.normalScale.value.negate()),r.displacementMap&&(e.displacementMap.value=r.displacementMap,n(r.displacementMap,e.displacementMapTransform),e.displacementScale.value=r.displacementScale,e.displacementBias.value=r.displacementBias),r.emissiveMap&&(e.emissiveMap.value=r.emissiveMap,n(r.emissiveMap,e.emissiveMapTransform)),r.specularMap&&(e.specularMap.value=r.specularMap,n(r.specularMap,e.specularMapTransform)),r.alphaTest>0&&(e.alphaTest.value=r.alphaTest);let i=t.get(r),a=i.envMap,o=i.envMapRotation;a&&(e.envMap.value=a,e.envMapRotation.value.setFromMatrix4(sf.makeRotationFromEuler(o)).transpose(),a.isCubeTexture&&a.isRenderTargetTexture===!1&&e.envMapRotation.value.premultiply(cf),e.reflectivity.value=r.reflectivity,e.ior.value=r.ior,e.refractionRatio.value=r.refractionRatio),r.lightMap&&(e.lightMap.value=r.lightMap,e.lightMapIntensity.value=r.lightMapIntensity,n(r.lightMap,e.lightMapTransform)),r.aoMap&&(e.aoMap.value=r.aoMap,e.aoMapIntensity.value=r.aoMapIntensity,n(r.aoMap,e.aoMapTransform))}function o(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform))}function s(e,t){e.dashSize.value=t.dashSize,e.totalSize.value=t.dashSize+t.gapSize,e.scale.value=t.scale}function c(e,t,r,i){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.size.value=t.size*r,e.scale.value=i*.5,t.map&&(e.map.value=t.map,n(t.map,e.uvTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function l(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.rotation.value=t.rotation,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function u(e,t){e.specular.value.copy(t.specular),e.shininess.value=Math.max(t.shininess,1e-4)}function d(e,t){t.gradientMap&&(e.gradientMap.value=t.gradientMap)}function f(e,t){e.metalness.value=t.metalness,t.metalnessMap&&(e.metalnessMap.value=t.metalnessMap,n(t.metalnessMap,e.metalnessMapTransform)),e.roughness.value=t.roughness,t.roughnessMap&&(e.roughnessMap.value=t.roughnessMap,n(t.roughnessMap,e.roughnessMapTransform)),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)}function p(e,t,r){e.ior.value=t.ior,t.diffuseRoughness>0&&(e.diffuseRoughness.value=t.diffuseRoughness,t.diffuseRoughnessMap&&(e.diffuseRoughnessMap.value=t.diffuseRoughnessMap,n(t.diffuseRoughnessMap,e.diffuseRoughnessMapTransform))),t.sheen>0&&(e.sheenColor.value.copy(t.sheenColor).multiplyScalar(t.sheen),e.sheenRoughness.value=t.sheenRoughness,t.sheenColorMap&&(e.sheenColorMap.value=t.sheenColorMap,n(t.sheenColorMap,e.sheenColorMapTransform)),t.sheenRoughnessMap&&(e.sheenRoughnessMap.value=t.sheenRoughnessMap,n(t.sheenRoughnessMap,e.sheenRoughnessMapTransform))),t.clearcoat>0&&(e.clearcoat.value=t.clearcoat,e.clearcoatRoughness.value=t.clearcoatRoughness,t.clearcoatMap&&(e.clearcoatMap.value=t.clearcoatMap,n(t.clearcoatMap,e.clearcoatMapTransform)),t.clearcoatRoughnessMap&&(e.clearcoatRoughnessMap.value=t.clearcoatRoughnessMap,n(t.clearcoatRoughnessMap,e.clearcoatRoughnessMapTransform)),t.clearcoatNormalMap&&(e.clearcoatNormalMap.value=t.clearcoatNormalMap,n(t.clearcoatNormalMap,e.clearcoatNormalMapTransform),e.clearcoatNormalScale.value.copy(t.clearcoatNormalScale),t.side===1&&e.clearcoatNormalScale.value.negate())),t.dispersion>0&&(e.dispersion.value=t.dispersion),t.retroreflectivity>0&&(e.retroreflectivity.value=t.retroreflectivity),t.iridescence>0&&(e.iridescence.value=t.iridescence,e.iridescenceIOR.value=t.iridescenceIOR,e.iridescenceThicknessMinimum.value=t.iridescenceThicknessMinimum,e.iridescenceThicknessMaximum.value=t.iridescenceThicknessMaximum,t.iridescenceMap&&(e.iridescenceMap.value=t.iridescenceMap,n(t.iridescenceMap,e.iridescenceMapTransform)),t.iridescenceThicknessMap&&(e.iridescenceThicknessMap.value=t.iridescenceThicknessMap,n(t.iridescenceThicknessMap,e.iridescenceThicknessMapTransform))),t.transmission>0&&(e.transmission.value=t.transmission,e.transmissionSamplerMap.value=r.texture,e.transmissionSamplerSize.value.set(r.width,r.height),t.transmissionMap&&(e.transmissionMap.value=t.transmissionMap,n(t.transmissionMap,e.transmissionMapTransform)),e.thickness.value=t.thickness,t.thicknessMap&&(e.thicknessMap.value=t.thicknessMap,n(t.thicknessMap,e.thicknessMapTransform)),e.attenuationDistance.value=t.attenuationDistance,e.attenuationColor.value.copy(t.attenuationColor)),t.anisotropy>0&&(e.anisotropyVector.value.set(t.anisotropy*Math.cos(t.anisotropyRotation),t.anisotropy*Math.sin(t.anisotropyRotation)),t.anisotropyMap&&(e.anisotropyMap.value=t.anisotropyMap,n(t.anisotropyMap,e.anisotropyMapTransform))),e.specularIntensity.value=t.specularIntensity,e.specularColor.value.copy(t.specularColor),t.specularColorMap&&(e.specularColorMap.value=t.specularColorMap,n(t.specularColorMap,e.specularColorMapTransform)),t.specularIntensityMap&&(e.specularIntensityMap.value=t.specularIntensityMap,n(t.specularIntensityMap,e.specularIntensityMapTransform))}function m(e,t){t.matcap&&(e.matcap.value=t.matcap)}function h(e,n){let r=t.get(n).light;e.referencePosition.value.setFromMatrixPosition(r.matrixWorld),e.nearDistance.value=r.shadow.camera.near,e.farDistance.value=r.shadow.camera.far}return{refreshFogUniforms:r,refreshMaterialUniforms:i}}function uf(e,t,n,r){let i={},a={};function o(e,t){let n=t.program;r.uniformBlockBinding(e,n,i[e.id])}function s(e,n){let o=i[e.id];o===void 0&&(m(e),o=c(e),i[e.id]=o,e.addEventListener(`dispose`,g));let s=n.program;r.updateUBOMapping(e,s);let u=t.render.frame;a[e.id]!==u&&(l(e),a[e.id]=u)}function c(t){let n=e.createBuffer(),r=t.__size,i=t.usage;return e.bindBuffer(e.UNIFORM_BUFFER,n),e.bufferData(e.UNIFORM_BUFFER,r,i),e.bindBuffer(e.UNIFORM_BUFFER,null),n}function l(t){let n=i[t.id],r=t.uniforms,a=t.__cache;e.bindBuffer(e.UNIFORM_BUFFER,n);for(let e=0,t=r.length;e<t;e++){let t=r[e];if(Array.isArray(t))for(let n=0,r=t.length;n<r;n++)u(t[n],e,n,a);else u(t,e,0,a)}e.bindBuffer(e.UNIFORM_BUFFER,null)}function u(t,n,r,i){if(f(t,n,r,i)===!0){let n=t.__offset,r=t.value;if(Array.isArray(r)){let e=0;for(let n=0;n<r.length;n++){let i=r[n],a=h(i,!0);d(i,t.__data,e),e+=a.storage/Float32Array.BYTES_PER_ELEMENT}}else d(r,t.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,n,t.__data)}}function d(e,t,n){typeof e==`number`||typeof e==`boolean`?t[n]=e:e.isMatrix3?(t[n]=e.elements[0],t[n+1]=e.elements[1],t[n+2]=e.elements[2],t[n+3]=0,t[n+4]=e.elements[3],t[n+5]=e.elements[4],t[n+6]=e.elements[5],t[n+7]=0,t[n+8]=e.elements[6],t[n+9]=e.elements[7],t[n+10]=e.elements[8],t[n+11]=0):ArrayBuffer.isView(e)?t.set(e.subarray(0,t.length-n),n):e.toArray(t,n)}function f(e,t,n,r){let i=e.value,a=t+`_`+n;if(Array.isArray(i)){r[a]===void 0&&(r[a]=[]);let e=r[a],t=!1;for(let n=0;n<i.length;n++)p(i[n],e,n)===!0&&(t=!0);return t}return p(i,r,a)}function p(e,t,n){if(t[n]===void 0)return t[n]=typeof e==`number`||typeof e==`boolean`?e:ArrayBuffer.isView(e)?e.slice():e.clone(),!0;{let r=t[n];if(typeof e==`number`||typeof e==`boolean`){if(r!==e)return t[n]=e,!0}else if(ArrayBuffer.isView(e))return!0;else if(r.equals(e)===!1)return r.copy(e),!0}return!1}function m(e){let t=e.uniforms,n=0;for(let e=0,r=t.length;e<r;e++){let r=Array.isArray(t[e])?t[e]:[t[e]];for(let i=0,a=r.length;i<a;i++){let a=r[i],o=Array.isArray(a.value)?a.value:[a.value],s=Array.isArray(t[e])||Array.isArray(a.value),c=n;for(let e=0,t=o.length;e<t;e++){let t=h(o[e],s),r=n%16,i=r%t.boundary,a=r+i;n+=i,a!==0&&16-a<t.storage&&(n+=16-a),e===0&&(c=n),n+=t.storage}a.__data=new(a.type===`int`?Int32Array:a.type===`uint`?Uint32Array:Float32Array)((n-c)/Float32Array.BYTES_PER_ELEMENT),a.__offset=c}}let r=n%16;return r>0&&(n+=16-r),e.__size=n,e.__cache={},this}function h(e,t){let n={boundary:0,storage:0};return typeof e==`number`||typeof e==`boolean`?(n.boundary=4,n.storage=4):e.isVector2?(n.boundary=8,n.storage=8):e.isVector3||e.isColor?(n.boundary=16,n.storage=12):e.isVector4?(n.boundary=16,n.storage=16):e.isMatrix3?(n.boundary=16,n.storage=48):e.isMatrix4?(n.boundary=16,n.storage=64):e.isTexture?L(`WebGLRenderer: Texture samplers can not be part of an uniforms group.`):ArrayBuffer.isView(e)?(n.boundary=16,n.storage=e.byteLength):L(`WebGLRenderer: Unsupported uniform value type.`,e),t===!0&&(n.boundary=16,n.storage=Math.ceil(n.storage/16)*16),n}function g(t){let n=t.target;n.removeEventListener(`dispose`,g),e.deleteBuffer(i[n.id]),delete i[n.id],delete a[n.id]}function _(){for(let t in i)e.deleteBuffer(i[t]);i={},a={}}return{bind:o,update:s,dispose:_}}var df=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),ff=null;function pf(){return ff===null&&(ff=new fo(df,16,16,Yt,It),ff.name=`DFG_LUT`,ff.minFilter=Et,ff.magFilter=Et,ff.wrapS=xt,ff.wrapT=xt,ff.generateMipmaps=!1,ff.needsUpdate=!0),ff}var mf=class{constructor(e={}){let{canvas:t=$n(),context:n=null,depth:r=!0,stencil:i=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:s=!0,preserveDrawingBuffer:c=!1,powerPreference:l=`default`,failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:f=kt}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<`u`&&n instanceof WebGLRenderingContext)throw Error(`THREE.WebGLRenderer: WebGL 1 is not supported since r163.`);p=n.getContextAttributes().alpha}else p=a;let m=f,h=new Set([Zt,Xt,Jt]),g=new Set([kt,Pt,Mt,zt,Lt,Rt]),_=new Uint32Array(4),v=new Int32Array(4),y={textures:[],min:[],max:[],resolution:[]},b=null,x=null,S=[],C=[],w=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let T=this,E=!1,D=null,O=null,k=null,A=null;this._outputColorSpace=Un;let j=0,M=0,N=null,ee=-1,te=null,ne=new Ir,re=new Ir,ie=null,ae=new Si(0),oe=0,se=t.width,ce=t.height,le=1,ue=null,de=null,fe=new Ir(0,0,se,ce),pe=new Ir(0,0,se,ce),me=!1,he=new go,ge=new vo,_e=!1,ve=!1,ye=new Vr,be=new B,xe=new Ir,Se={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Ce=!1;function we(){return N===null?le:1}let P=n;function Te(e,n){return t.getContext(e,n)}let Ee,De,F,Oe,I,ke,Ae,je,Me,Ne,Pe,Fe,Ie,Le,Re,ze,Be,Ve,He,Ue,We,Ge,Ke;try{let e={alpha:!0,depth:r,stencil:i,antialias:o,premultipliedAlpha:s,preserveDrawingBuffer:c,powerPreference:l,failIfMajorPerformanceCaveat:u};if(`setAttribute`in t&&t.setAttribute(`data-engine`,`three.js r187`),t.addEventListener(`webglcontextlost`,Ye,!1),t.addEventListener(`webglcontextrestored`,Xe,!1),t.addEventListener(`webglcontextcreationerror`,Ze,!1),P===null){let t=`webgl2`;if(P=Te(t,e),P===null)throw Te(t)?Error(`THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.`):Error(`THREE.WebGLRenderer: Error creating WebGL context.`)}qe()}catch(e){throw t.removeEventListener(`webglcontextlost`,Ye,!1),t.removeEventListener(`webglcontextrestored`,Xe,!1),t.removeEventListener(`webglcontextcreationerror`,Ze,!1),R(`WebGLRenderer: `+e.message),e}function qe(){Ee=new Nl(P),Ee.init(),We=new tf(P,Ee),De=new pl(P,Ee,e,We),F=new $d(P,Ee),De.reversedDepthBuffer&&d&&F.buffers.depth.setReversed(!0),O=P.createFramebuffer(),k=P.createFramebuffer(),A=P.createFramebuffer(),Oe=new Il(P),I=new Nd,ke=new ef(P,Ee,F,I,De,We,Oe),Ae=new Ml(T),je=new il(P),Ge=new dl(P,je),Me=new Pl(P,je,Oe,Ge),Ne=new Rl(P,Me,je,Ge,Oe),Ve=new Ll(P,De,ke),Re=new ml(I),Pe=new Md(T,Ae,Ee,De,Ge,Re),Fe=new lf(T,I),Ie=new Ld,Le=new Wd(Ee),Be=new ul(T,Ae,F,Ne,p,s),ze=new Qd(T,Ne,De),Ke=new uf(P,Oe,De,F),He=new fl(P,Ee,Oe),Ue=new Fl(P,Ee,Oe),Oe.programs=Pe.programs,T.capabilities=De,T.extensions=Ee,T.properties=I,T.renderLists=Ie,T.shadowMap=ze,T.state=F,T.info=Oe}m!==1009&&(w=new Bl(m,t.width,t.height,o,r,i));let Je=new of(T,P);this.xr=Je,this.getContext=function(){return P},this.getContextAttributes=function(){return P.getContextAttributes()},this.forceContextLoss=function(){let e=Ee.get(`WEBGL_lose_context`);e&&e.loseContext()},this.forceContextRestore=function(){let e=Ee.get(`WEBGL_lose_context`);e&&e.restoreContext()},this.getPixelRatio=function(){return le},this.setPixelRatio=function(e){e!==void 0&&(le=e,this.setSize(se,ce,!1))},this.getSize=function(e){return e.set(se,ce)},this.setSize=function(e,n,r=!0){Je.isPresenting?L(`WebGLRenderer: Can't change size while VR device is presenting.`):(se=e,ce=n,t.width=Math.floor(e*le),t.height=Math.floor(n*le),r===!0&&(t.style.width=e+`px`,t.style.height=n+`px`),w!==null&&w.setSize(t.width,t.height),this.setViewport(0,0,e,n))},this.getDrawingBufferSize=function(e){return e.set(se*le,ce*le).floor()},this.setDrawingBufferSize=function(e,n,r){se=e,ce=n,le=r,t.width=Math.floor(e*r),t.height=Math.floor(n*r),this.setViewport(0,0,e,n)},this.setEffects=function(e){if(m===1009)R(`WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.`);else{if(e){for(let t=0;t<e.length;t++)if(e[t].isOutputPass===!0){L(`WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.`);break}}w.setEffects(e||[])}},this.getCurrentViewport=function(e){return e.copy(ne)},this.getViewport=function(e){return e.copy(fe)},this.setViewport=function(e,t,n,r){e.isVector4?fe.set(e.x,e.y,e.z,e.w):fe.set(e,t,n,r),F.viewport(ne.copy(fe).multiplyScalar(we()).round())},this.getScissor=function(e){return e.copy(pe)},this.setScissor=function(e,t,n,r){e.isVector4?pe.set(e.x,e.y,e.z,e.w):pe.set(e,t,n,r),F.scissor(re.copy(pe).multiplyScalar(we()).round())},this.getScissorTest=function(){return me},this.setScissorTest=function(e){F.setScissorTest(me=e)},this.setOpaqueSort=function(e){ue=e},this.setTransparentSort=function(e){de=e},this.getClearColor=function(e){return e.copy(Be.getClearColor())},this.setClearColor=function(){Be.setClearColor(...arguments)},this.getClearAlpha=function(){return Be.getClearAlpha()},this.setClearAlpha=function(){Be.setClearAlpha(...arguments)},this.clear=function(e=!0,t=!0,n=!0){let r=0;if(e){let e=!1;if(N!==null){let t=N.texture.format;e=h.has(t)}if(e){let e=N.texture.type,t=g.has(e),n=Be.getClearColor(),r=Be.getClearAlpha(),i=n.r,a=n.g,o=n.b;t?(_[0]=i,_[1]=a,_[2]=o,_[3]=r,P.clearBufferuiv(P.COLOR,0,_)):(v[0]=i,v[1]=a,v[2]=o,v[3]=r,P.clearBufferiv(P.COLOR,0,v))}else r|=P.COLOR_BUFFER_BIT}t&&(r|=P.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),n&&(r|=P.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(0xffffffff)),r!==0&&P.clear(r)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(e){e.setRenderer(this),D=e},this.dispose=function(){t.removeEventListener(`webglcontextlost`,Ye,!1),t.removeEventListener(`webglcontextrestored`,Xe,!1),t.removeEventListener(`webglcontextcreationerror`,Ze,!1),Be.dispose(),Ie.dispose(),Le.dispose(),ke.dispose(),I.dispose(),Ae.dispose(),Ne.dispose(),Me.dispose(),Ge.dispose(),Ke.dispose(),Pe.dispose(),Je.dispose(),Je.removeEventListener(`sessionstart`,it),Je.removeEventListener(`sessionend`,at),ot.stop()};function Ye(e){e.preventDefault(),tr(`WebGLRenderer: Context Lost.`),E=!0}function Xe(){tr(`WebGLRenderer: Context Restored.`),E=!1;let e=Oe.autoReset,t=ze.enabled,n=ze.autoUpdate,r=ze.needsUpdate,i=ze.type;qe(),Oe.autoReset=e,ze.enabled=t,ze.autoUpdate=n,ze.needsUpdate=r,ze.type=i}function Ze(e){R(`WebGLRenderer: A WebGL context could not be created. Reason: `,e.statusMessage)}function Qe(e){let t=e.target;t.removeEventListener(`dispose`,Qe),$e(t)}function $e(e){et(e),I.remove(e)}function et(e){let t=I.get(e).programs;t!==void 0&&(t.forEach(function(e){Pe.releaseProgram(e)}),e.isShaderMaterial&&Pe.releaseShaderCache(e))}this.renderBufferDirect=function(e,t,n,r,i,a){t===null&&(t=Se);let o=i.isMesh&&i.matrixWorld.determinantAffine()<0,s=_t(e,t,n,r,i);F.setMaterial(r,o);let c=n.index,l=1;if(r.wireframe===!0){if(c=Me.getWireframeAttribute(n),c===void 0)return;l=2}let u=n.drawRange,d=n.attributes.position,f=u.start*l,p=(u.start+u.count)*l;a!==null&&(f=Math.max(f,a.start*l),p=Math.min(p,(a.start+a.count)*l)),c===null?d!=null&&(f=Math.max(f,0),p=Math.min(p,d.count)):(f=Math.max(f,0),p=Math.min(p,c.count));let m=p-f;if(m<0||m===1/0)return;Ge.setup(i,r,s,n,c);let h,g=He;if(c!==null&&(h=je.get(c),g=Ue,g.setIndex(h)),i.isMesh)r.wireframe===!0?(F.setLineWidth(r.wireframeLinewidth*we()),g.setMode(P.LINES)):g.setMode(P.TRIANGLES);else if(i.isLine){let e=r.linewidth;e===void 0&&(e=1),F.setLineWidth(e*we()),i.isLineSegments?g.setMode(P.LINES):i.isLineLoop?g.setMode(P.LINE_LOOP):g.setMode(P.LINE_STRIP)}else i.isPoints?g.setMode(P.POINTS):i.isSprite&&g.setMode(P.TRIANGLES);if(i.isBatchedMesh){if(Ee.get(`WEBGL_multi_draw`))g.renderMultiDraw(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount);else{let e=i._multiDrawStarts,t=i._multiDrawCounts,n=i._multiDrawCount,a=c?je.get(c).bytesPerElement:1,o=I.get(r).currentProgram.getUniforms();for(let r=0;r<n;r++)o.setValue(P,`_gl_DrawID`,r),g.render(e[r]/a,t[r])}}else if(i.isInstancedMesh)g.renderInstances(f,m,i.count);else if(n.isInstancedBufferGeometry){let e=n._maxInstanceCount===void 0?1/0:n._maxInstanceCount,t=Math.min(n.instanceCount,e);g.renderInstances(f,m,t)}else g.render(f,m)};function tt(e,t,n,r){D!==null&&e.isNodeMaterial&&D.setObject(r,e),_e===!0&&Re.setState(e,n,!1),e.transparent===!0&&e.side===2&&e.forceSinglePass===!1?(e.side=1,e.needsUpdate=!0,pt(e,t,r),e.side=0,e.needsUpdate=!0,pt(e,t,r),e.side=2):pt(e,t,r)}this.compile=function(e,t,n=null){n===null&&(n=e),D!==null&&D.renderStart(e,t,n),x=Le.get(n),x.init(t),C.push(x),n.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(x.pushLight(e),e.castShadow&&x.pushShadow(e))}),e!==n&&e.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(x.pushLight(e),e.castShadow&&x.pushShadow(e))}),x.setupLights(),D!==null&&D.updateLights(x.state.lightsArray),ve=this.localClippingEnabled,_e=Re.init(this.clippingPlanes,ve),_e===!0&&Re.setGlobalState(this.clippingPlanes,t),D!==null&&ze.render(x.state.shadowsArray,n,t);let r=new Set;return e.traverse(function(e){if(!(e.isMesh||e.isPoints||e.isLine||e.isSprite))return;let i=e.material;if(i){if(Array.isArray(i))for(let a=0;a<i.length;a++){let o=i[a];tt(o,n,t,e),r.add(o)}else tt(i,n,t,e),r.add(i)}}),x=C.pop(),D!==null&&D.renderEnd(),r},this.compileAsync=function(e,t,n=null){let r=this.compile(e,t,n);return new Promise(t=>{function n(){r.forEach(function(e){let t=I.get(e).currentProgram;(t===void 0||t.isReady())&&r.delete(e)}),r.size===0?t(e):setTimeout(n,10)}Ee.get(`KHR_parallel_shader_compile`)===null?setTimeout(n,10):n()})};let nt=null;function rt(e){nt&&nt(e)}function it(){ot.stop()}function at(){ot.start()}let ot=new rl;ot.setAnimationLoop(rt),typeof self<`u`&&ot.setContext(self),this.setAnimationLoop=function(e){nt=e,Je.setAnimationLoop(e),e===null?ot.stop():ot.start()},Je.addEventListener(`sessionstart`,it),Je.addEventListener(`sessionend`,at),this.render=function(e,t){if(t!==void 0&&t.isCamera!==!0){R(`WebGLRenderer.render: camera is not an instance of THREE.Camera.`);return}if(E===!0)return;D!==null&&D.renderStart(e,t);let n=Je.enabled===!0&&Je.isPresenting===!0,r=w!==null&&(N===null||n)&&w.begin(T,N);if(e.matrixWorldAutoUpdate===!0&&e.updateMatrixWorld(),t.parent===null&&t.matrixWorldAutoUpdate===!0&&t.updateMatrixWorld(),Je.enabled===!0&&Je.isPresenting===!0&&(w===null||w.isCompositing()===!1)&&(Je.cameraAutoUpdate===!0&&Je.updateCamera(t),t=Je.getCamera()),e.isScene===!0&&e.onBeforeRender(T,e,t,N),x=Le.get(e,C.length),x.init(t),x.state.textureUnits=ke.getTextureUnits(),C.push(x),ye.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),t.isArrayCamera?ge.setFromArrayCamera(t):he.setFromProjectionMatrix(ye,Yn,t.reversedDepth),ve=this.localClippingEnabled,_e=Re.init(this.clippingPlanes,ve),b=Ie.get(e,S.length),b.init(),S.push(b),this.info.render.frame++,Je.enabled===!0&&Je.isPresenting===!0){let e=T.xr.getDepthSensingMesh();e!==null&&st(e,t,-1/0,T.sortObjects)}st(e,t,0,T.sortObjects),b.finish(),D!==null&&D.updateLights(x.state.lightsArray),T.sortObjects===!0&&b.sort(ue,de),Ce=Je.enabled===!1||Je.isPresenting===!1||Je.hasDepthSensing()===!1,Ce&&Be.addToRenderList(b,e),this.info.autoReset===!0&&this.info.reset(),_e===!0&&Re.beginShadows();let i=x.state.shadowsArray;if(ze.render(i,e,t),_e===!0&&Re.endShadows(),(r&&w.hasRenderPass())===!1){let n=b.opaque,r=b.transmissive;if(x.setupLights(),t.isArrayCamera){let i=t.cameras;if(r.length>0)for(let t=0,a=i.length;t<a;t++)lt(n,r,e,i[t]);Ce&&Be.render(e);for(let t=0,n=i.length;t<n;t++){let n=i[t];ct(b,e,n,n.viewport)}}else r.length>0&&lt(n,r,e,t),Ce&&Be.render(e),ct(b,e,t)}N!==null&&M===0&&(ke.updateMultisampleRenderTarget(N),ke.updateRenderTargetMipmap(N)),r&&w.end(T),e.isScene===!0&&e.onAfterRender(T,e,t),Ge.resetDefaultState(),ee=-1,te=null,C.pop(),C.length>0?(x=C[C.length-1],ke.setTextureUnits(x.state.textureUnits),_e===!0&&Re.setGlobalState(T.clippingPlanes,x.state.camera)):x=null,S.pop(),b=S.length>0?S[S.length-1]:null,D!==null&&D.renderEnd()};function st(e,t,n,r){if(e.visible===!1)return;if(e.layers.test(t.layers)){if(e.isGroup)n=e.renderOrder;else if(e.isLOD)e.autoUpdate===!0&&e.update(t);else if(e.isLight)x.pushLight(e),e.castShadow&&x.pushShadow(e);else if(e.isSprite){let i=t.isArrayCamera?ge:he;if(!e.frustumCulled||e.intersectsFrustum(i)){r&&xe.setFromMatrixPosition(e.matrixWorld).applyMatrix4(ye);let i=Ne.update(e),a=e.material;a.visible&&b.push(e,i,a,n,xe.z,null,t)}}else if(e.isMesh||e.isLine||e.isPoints){let i=t.isArrayCamera?ge:he;if(!e.frustumCulled||e.intersectsFrustum(i)){let i=Ne.update(e),a=e.material;if(r&&(e.boundingSphere===void 0?(i.boundingSphere===null&&i.computeBoundingSphere(),xe.copy(i.boundingSphere.center)):(e.boundingSphere===null&&e.computeBoundingSphere(),xe.copy(e.boundingSphere.center)),xe.applyMatrix4(e.matrixWorld).applyMatrix4(ye)),Array.isArray(a)){let r=i.groups;for(let o=0,s=r.length;o<s;o++){let s=r[o],c=a[s.materialIndex];c&&c.visible&&b.push(e,i,c,n,xe.z,s,t)}}else a.visible&&b.push(e,i,a,n,xe.z,null,t)}}}let i=e.children;for(let e=0,a=i.length;e<a;e++)st(i[e],t,n,r)}function ct(e,t,n,r){let{opaque:i,transmissive:a,transparent:o}=e;x.setupLightsView(n),_e===!0&&Re.setGlobalState(T.clippingPlanes,n),r&&F.viewport(ne.copy(r)),i.length>0&&ut(i,t,n),a.length>0&&ut(a,t,n),o.length>0&&ut(o,t,n),F.buffers.depth.setTest(!0),F.buffers.depth.setMask(!0),F.buffers.color.setMask(!0),F.setPolygonOffset(!1)}function lt(e,t,n,r){if((n.isScene===!0?n.overrideMaterial:null)!==null)return;if(x.state.transmissionRenderTarget[r.id]===void 0){let e=Ee.has(`EXT_color_buffer_half_float`)||Ee.has(`EXT_color_buffer_float`);x.state.transmissionRenderTarget[r.id]=new Rr(1,1,{generateMipmaps:!0,type:e?It:kt,minFilter:Ot,samples:Math.max(4,De.samples),stencilBuffer:i,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Tr.workingColorSpace})}let a=x.state.transmissionRenderTarget[r.id],o=r.viewport||ne;a.setSize(o.z*T.transmissionResolutionScale,o.w*T.transmissionResolutionScale);let s=T.getRenderTarget(),c=T.getActiveCubeFace(),l=T.getActiveMipmapLevel();T.setRenderTarget(a),T.getClearColor(ae),oe=T.getClearAlpha(),oe<1&&T.setClearColor(0xffffff,.5),T.clear(),Ce&&Be.render(n);let u=T.toneMapping;T.toneMapping=0;let d=r.viewport;if(r.viewport!==void 0&&(r.viewport=void 0),x.setupLightsView(r),_e===!0&&Re.setGlobalState(T.clippingPlanes,r),ut(e,n,r),ke.updateMultisampleRenderTarget(a),ke.updateRenderTargetMipmap(a),Ee.has(`WEBGL_multisampled_render_to_texture`)===!1){let e=!1;for(let i=0,a=t.length;i<a;i++){let{object:a,geometry:o,material:s,group:c}=t[i];if(s.side===2&&a.layers.test(r.layers)){let t=s.side;s.side=1,s.needsUpdate=!0,dt(a,n,r,o,s,c),s.side=t,s.needsUpdate=!0,e=!0}}e===!0&&(ke.updateMultisampleRenderTarget(a),ke.updateRenderTargetMipmap(a))}T.setRenderTarget(s,c,l),T.setClearColor(ae,oe),d!==void 0&&(r.viewport=d),T.toneMapping=u}function ut(e,t,n){let r=t.isScene===!0?t.overrideMaterial:null;for(let i=0,a=e.length;i<a;i++){let a=e[i],{object:o,geometry:s,group:c}=a,l=a.material;l.allowOverride===!0&&r!==null&&(l=r),o.layers.test(n.layers)&&dt(o,t,n,s,l,c)}}function dt(e,t,n,r,i,a){D!==null&&i.isNodeMaterial&&D.setObject(e,i),e.onBeforeRender(T,t,n,r,i,a),e.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse,e.matrixWorld),e.normalMatrix.getNormalMatrix(e.modelViewMatrix),i.onBeforeRender(T,t,n,r,e,a),i.transparent===!0&&i.side===2&&i.forceSinglePass===!1?(i.side=1,i.needsUpdate=!0,T.renderBufferDirect(n,t,r,i,e,a),i.side=0,i.needsUpdate=!0,T.renderBufferDirect(n,t,r,i,e,a),i.side=2):T.renderBufferDirect(n,t,r,i,e,a),e.onAfterRender(T,t,n,r,i,a)}function ft(e){let t=0;for(let n of e)n.texture!==null&&t++;return t}function pt(e,t,n){t.isScene!==!0&&(t=Se);let r=I.get(e),i=x.state.lights,a=x.state.shadowsArray,o=i.state.version,s=Pe.getParameters(e,i.state,a,t,n,x.state.lightProbeGridArray),c=Pe.getProgramCacheKey(s),l=r.programs;r.environment=e.isMeshStandardMaterial||e.isMeshLambertMaterial||e.isMeshPhongMaterial?t.environment:null,r.fog=t.fog;let u=e.isMeshStandardMaterial||e.isMeshLambertMaterial&&!e.envMap||e.isMeshPhongMaterial&&!e.envMap;r.envMap=Ae.get(e.envMap||r.environment,u),r.envMapRotation=r.environment!==null&&e.envMap===null?t.environmentRotation:e.envMapRotation,l===void 0&&(e.addEventListener(`dispose`,Qe),l=new Map,r.programs=l,r.programVariants=new Map);let d=l.get(c);if(d!==void 0){if(r.currentProgram===d&&r.lightsStateVersion===o)return gt(e,s),d}else s.uniforms=Pe.getUniforms(e),D!==null&&e.isNodeMaterial&&D.build(e,n,s),e.onBeforeCompile(s,T),d=Pe.acquireProgram(s,c),l.set(c,d),r.uniforms=s.uniforms;let f=r.uniforms;return(!e.isShaderMaterial&&!e.isRawShaderMaterial||e.clipping===!0)&&(f.clippingPlanes=Re.uniform),gt(e,s),r.needsLights=yt(e),r.lightsStateVersion=o,r.needsLights&&(f.ambientLightColor.value=i.state.ambient,f.lightProbe.value=i.state.probe,f.sunLights.value=i.state.sun,f.sunLightShadows.value=i.state.sunShadow,f.directionalLights.value=i.state.directional,f.directionalLightShadows.value=i.state.directionalShadow,f.spotLights.value=i.state.spot,f.spotLightShadows.value=i.state.spotShadow,f.rectAreaLights.value=i.state.rectArea,f.ltc_1.value=i.state.rectAreaLTC1,f.ltc_2.value=i.state.rectAreaLTC2,f.pointLights.value=i.state.point,f.pointLightShadows.value=i.state.pointShadow,f.hemisphereLights.value=i.state.hemi,f.sunShadowMatrix.value=i.state.sunShadowMatrix,f.sunShadowCascade.value=i.state.sunShadowCascade,f.directionalShadowMatrix.value=i.state.directionalShadowMatrix,f.spotLightMatrix.value=i.state.spotLightMatrix,f.spotLightMap.value=i.state.spotLightMap,f.pointShadowMatrix.value=i.state.pointShadowMatrix),r.numLightProbeGrids=ft(x.state.lightProbeGridArray),r.currentProgram=d,r.uniformsList=null,d}function mt(e,t,n,r,i){let a=I.get(e),o=a.currentProgram.id+`,`+r+`,`+i,s=a.programVariants.get(o);return s===void 0?(s=pt(e,t,n),a.programVariants.set(o,s)):(a.currentProgram=s,a.uniformsList=null,a.outputColorSpace=r,a.toneMapping=i),s}function ht(e){if(e.uniformsList===null){let t=e.currentProgram.getUniforms();e.uniformsList=Yu.seqWithValue(t.seq,e.uniforms)}return e.uniformsList}function gt(e,t){let n=I.get(e);n.outputColorSpace=t.outputColorSpace,n.batching=t.batching,n.batchingColor=t.batchingColor,n.instancing=t.instancing,n.instancingColor=t.instancingColor,n.instancingMorph=t.instancingMorph,n.skinning=t.skinning,n.morphTargets=t.morphTargets,n.morphNormals=t.morphNormals,n.morphColors=t.morphColors,n.morphTargetsCount=t.morphTargetsCount,n.numClippingPlanes=t.numClippingPlanes,n.numIntersection=t.numClipIntersection,n.vertexAlphas=t.vertexAlphas,n.vertexTangents=t.vertexTangents,n.toneMapping=t.toneMapping}function _t(e,t,n,r,i){t.isScene!==!0&&(t=Se),ke.resetTextureUnits();let a=t.fog,o=r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial?t.environment:null,s=N===null?T.outputColorSpace:N.isXRRenderTarget===!0?N.texture.colorSpace:Tr.workingColorSpace,c=r.isMeshStandardMaterial||r.isMeshLambertMaterial&&!r.envMap||r.isMeshPhongMaterial&&!r.envMap,l=Ae.get(r.envMap||o,c),u=r.vertexColors===!0&&!!n.attributes.color&&n.attributes.color.itemSize===4,d=!!n.attributes.tangent&&(!!r.normalMap||r.anisotropy>0),f=!!n.morphAttributes.position,p=!!n.morphAttributes.normal,m=!!n.morphAttributes.color,h=0;r.toneMapped&&(N===null||N.isXRRenderTarget===!0)&&(h=T.toneMapping);let g=n.morphAttributes.position||n.morphAttributes.normal||n.morphAttributes.color,_=g===void 0?0:g.length,v=I.get(r),b=x.state.lights;if(_e===!0&&(ve===!0||e!==te)){let t=e===te&&r.id===ee;Re.setState(r,e,t)}let S=!1,C=!1;r.version===v.__version?v.needsLights&&v.lightsStateVersion!==b.state.version||i.isBatchedMesh&&v.batching===!1||!i.isBatchedMesh&&v.batching===!0||i.isBatchedMesh&&v.batchingColor===!0&&i._colorsTexture===null||i.isBatchedMesh&&v.batchingColor===!1&&i._colorsTexture!==null||i.isInstancedMesh&&v.instancing===!1||!i.isInstancedMesh&&v.instancing===!0||i.isSkinnedMesh&&v.skinning===!1||!i.isSkinnedMesh&&v.skinning===!0||i.isInstancedMesh&&v.instancingColor===!0&&i.instanceColor===null||i.isInstancedMesh&&v.instancingColor===!1&&i.instanceColor!==null||i.isInstancedMesh&&v.instancingMorph===!0&&i.morphTexture===null||i.isInstancedMesh&&v.instancingMorph===!1&&i.morphTexture!==null?S=!0:v.envMap===l?r.fog===!0&&v.fog!==a||v.numClippingPlanes!==void 0&&(v.numClippingPlanes!==Re.numPlanes||v.numIntersection!==Re.numIntersection)?S=!0:v.vertexAlphas===u&&v.vertexTangents===d&&v.morphTargets===f&&v.morphNormals===p&&v.morphColors===m&&v.morphTargetsCount===_&&v.numLightProbeGrids===ft(x.state.lightProbeGridArray)?(v.outputColorSpace!==s||v.toneMapping!==h)&&(C=!0):S=!0:S=!0:(S=!0,v.__version=r.version);let w=v.currentProgram;(S===!0||C===!0)&&(w=C===!0?mt(r,t,i,s,h):pt(r,t,i),D&&r.isNodeMaterial&&D.onUpdateProgram(r,w,v));let E=!1,O=!1,k=!1,A=w.getUniforms(),j=v.uniforms;if(F.useProgram(w.program)&&(E=!0,O=!0,k=!0),r.id!==ee&&(ee=r.id,O=!0),E||te!==e){F.buffers.depth.getReversed()&&e.reversedDepth!==!0&&(e._reversedDepth=!0,e.updateProjectionMatrix()),A.setValue(P,`projectionMatrix`,e.projectionMatrix),A.setValue(P,`viewMatrix`,e.matrixWorldInverse);let t=A.map.cameraPosition;t!==void 0&&t.setValue(P,be.setFromMatrixPosition(e.matrixWorld)),De.logarithmicDepthBuffer&&A.setValue(P,`logDepthBufFC`,2/(Math.log(e.far+1)/Math.LN2)),(r.isMeshPhongMaterial||r.isMeshToonMaterial||r.isMeshLambertMaterial||r.isMeshBasicMaterial||r.isMeshStandardMaterial||r.isShaderMaterial)&&A.setValue(P,`isOrthographic`,e.isOrthographicCamera===!0),te!==e&&(te=e,O=!0,k=!0)}if(v.needsLights&&(b.state.sunShadowMap.length>0&&A.setValue(P,`sunShadowMap`,b.state.sunShadowMap,ke),b.state.directionalShadowMap.length>0&&A.setValue(P,`directionalShadowMap`,b.state.directionalShadowMap,ke),b.state.spotShadowMap.length>0&&A.setValue(P,`spotShadowMap`,b.state.spotShadowMap,ke),b.state.pointShadowMap.length>0&&A.setValue(P,`pointShadowMap`,b.state.pointShadowMap,ke)),i.isSkinnedMesh){A.setOptional(P,i,`bindMatrix`),A.setOptional(P,i,`bindMatrixInverse`);let e=i.skeleton;e&&(e.boneTexture===null&&e.computeBoneTexture(),A.setValue(P,`boneTexture`,e.boneTexture,ke))}i.isBatchedMesh&&(A.setOptional(P,i,`batchingTexture`),A.setValue(P,`batchingTexture`,i._matricesTexture,ke),A.setOptional(P,i,`batchingIdTexture`),A.setValue(P,`batchingIdTexture`,i._indirectTexture,ke),A.setOptional(P,i,`batchingColorTexture`),i._colorsTexture!==null&&A.setValue(P,`batchingColorTexture`,i._colorsTexture,ke));let M=n.morphAttributes;if((M.position!==void 0||M.normal!==void 0||M.color!==void 0)&&Ve.update(i,n,w),(O||v.receiveShadow!==i.receiveShadow)&&(v.receiveShadow=i.receiveShadow,A.setValue(P,`receiveShadow`,i.receiveShadow)),(r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial)&&r.envMap===null&&t.environment!==null&&(j.envMapIntensity.value=t.environmentIntensity),j.dfgLUT!==void 0&&(j.dfgLUT.value=pf()),O){if(A.setValue(P,`toneMappingExposure`,T.toneMappingExposure),v.needsLights&&vt(j,k),a&&r.fog===!0&&Fe.refreshFogUniforms(j,a),Fe.refreshMaterialUniforms(j,r,le,ce,x.state.transmissionRenderTarget[e.id]),v.needsLights&&v.numLightProbeGrids>0){let e=y,t=0;for(let n of x.state.lightProbeGridArray)n.texture!==null&&(e.textures[t]=n.texture,e.min[t]=n.boundingBox.min,e.max[t]=n.boundingBox.max,e.resolution[t]=n.resolution,t++);for(let n in e)e[n].length=t;j.probesSH.value=e.textures,j.probesMin.value=e.min,j.probesMax.value=e.max,j.probesResolution.value=e.resolution}Yu.upload(P,ht(v),j,ke)}if(r.isShaderMaterial&&r.uniformsNeedUpdate===!0&&(Yu.upload(P,ht(v),j,ke),r.uniformsNeedUpdate=!1),r.isSpriteMaterial&&A.setValue(P,`center`,i.center),A.setValue(P,`modelViewMatrix`,i.modelViewMatrix),A.setValue(P,`normalMatrix`,i.normalMatrix),A.setValue(P,`modelMatrix`,i.matrixWorld),r.uniformsGroups!==void 0){let e=r.uniformsGroups;for(let t=0,n=e.length;t<n;t++){let n=e[t];Ke.update(n,w),Ke.bind(n,w)}}return w}function vt(e,t){e.ambientLightColor.needsUpdate=t,e.lightProbe.needsUpdate=t,e.sunLights.needsUpdate=t,e.sunLightShadows.needsUpdate=t,e.directionalLights.needsUpdate=t,e.directionalLightShadows.needsUpdate=t,e.pointLights.needsUpdate=t,e.pointLightShadows.needsUpdate=t,e.spotLights.needsUpdate=t,e.spotLightShadows.needsUpdate=t,e.rectAreaLights.needsUpdate=t,e.hemisphereLights.needsUpdate=t}function yt(e){return e.isMeshLambertMaterial||e.isMeshToonMaterial||e.isMeshPhongMaterial||e.isMeshStandardMaterial||e.isShadowMaterial||e.isShaderMaterial&&e.lights===!0}this.getActiveCubeFace=function(){return j},this.getActiveMipmapLevel=function(){return M},this.getRenderTarget=function(){return N},this.setRenderTargetTextures=function(e,t,n){let r=I.get(e);r.__autoAllocateDepthBuffer=e.resolveDepthBuffer===!1,r.__autoAllocateDepthBuffer===!1&&(r.__useRenderToTexture=!1),I.get(e.texture).__webglTexture=t,I.get(e.depthTexture).__webglTexture=r.__autoAllocateDepthBuffer?void 0:n,r.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(e,t){let n=I.get(e);n.__webglFramebuffer=t,n.__useDefaultFramebuffer=t===void 0},this.setRenderTarget=function(e,t=0,n=0){N=e,j=t,M=n;let r=null,i=!1,a=!1;if(e){let o=I.get(e);if(o.__useDefaultFramebuffer!==void 0){F.bindFramebuffer(P.FRAMEBUFFER,o.__webglFramebuffer),ne.copy(e.viewport),re.copy(e.scissor),ie=e.scissorTest,F.viewport(ne),F.scissor(re),F.setScissorTest(ie),ee=-1;return}if(o.__webglFramebuffer===void 0)ke.setupRenderTarget(e);else if(o.__hasExternalTextures)ke.rebindTextures(e,I.get(e.texture).__webglTexture,I.get(e.depthTexture).__webglTexture);else if(e.depthBuffer){let t=e.depthTexture;if(o.__boundDepthTexture!==t){if(t!==null&&I.has(t)&&(e.width!==t.image.width||e.height!==t.image.height))throw Error(`THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.`);ke.setupDepthRenderbuffer(e)}}let s=e.texture;(s.isData3DTexture||s.isDataArrayTexture||s.isCompressedArrayTexture)&&(a=!0);let c=I.get(e).__webglFramebuffer;e.isWebGLCubeRenderTarget?(r=Array.isArray(c[t])?c[t][n]:c[t],i=!0):r=e.samples>0&&ke.useMultisampledRTT(e)===!1?I.get(e).__webglMultisampledFramebuffer:Array.isArray(c)?c[n]:c,ne.copy(e.viewport),re.copy(e.scissor),ie=e.scissorTest}else ne.copy(fe).multiplyScalar(le).floor(),re.copy(pe).multiplyScalar(le).floor(),ie=me;if(n!==0&&(r=O),F.bindFramebuffer(P.FRAMEBUFFER,r)&&F.drawBuffers(e,r),F.viewport(ne),F.scissor(re),F.setScissorTest(ie),i){let r=I.get(e.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_CUBE_MAP_POSITIVE_X+t,r.__webglTexture,n)}else if(a){let r=t;for(let t=0;t<e.textures.length;t++){let i=I.get(e.textures[t]);P.framebufferTextureLayer(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0+t,i.__webglTexture,n,r)}}else if(e!==null&&n!==0){let t=I.get(e.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,t.__webglTexture,n)}ee=-1};function bt(e){let t=I.get(e);return(t.__readFormat!==e.format||t.__readType!==e.type)&&(t.__readFormat=e.format,t.__readType=e.type,t.__formatReadable=De.textureFormatReadable(e.format),t.__typeReadable=De.textureTypeReadable(e.type)),t}this.readRenderTargetPixels=function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget)){R(`WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);return}let c=I.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o],Array.isArray(c)&&(c=c[0])),c){F.bindFramebuffer(P.FRAMEBUFFER,c);try{let o=e.textures[s],c=o.format,l=o.type;e.textures.length>1&&P.readBuffer(P.COLOR_ATTACHMENT0+s);let u=bt(o);if(u.__formatReadable===!1){R(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.`);return}if(u.__typeReadable===!1){R(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.`);return}t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i&&P.readPixels(t,n,r,i,We.convert(c),We.convert(l),a)}finally{let e=N===null?null:I.get(N).__webglFramebuffer;F.bindFramebuffer(P.FRAMEBUFFER,e)}}},this.readRenderTargetPixelsAsync=async function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget))throw Error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);let c=I.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o],Array.isArray(c)&&(c=c[0])),c){if(t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i){F.bindFramebuffer(P.FRAMEBUFFER,c);let o=e.textures[s],l=o.format,u=o.type;e.textures.length>1&&P.readBuffer(P.COLOR_ATTACHMENT0+s);let d=bt(o);if(d.__formatReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.`);if(d.__typeReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.`);let f=P.createBuffer();P.bindBuffer(P.PIXEL_PACK_BUFFER,f),P.bufferData(P.PIXEL_PACK_BUFFER,a.byteLength,P.STREAM_READ),P.readPixels(t,n,r,i,We.convert(l),We.convert(u),0),P.bindBuffer(P.PIXEL_PACK_BUFFER,null);let p=N===null?null:I.get(N).__webglFramebuffer;F.bindFramebuffer(P.FRAMEBUFFER,p);let m=P.fenceSync(P.SYNC_GPU_COMMANDS_COMPLETE,0);return P.flush(),await ir(P,m,4),P.bindBuffer(P.PIXEL_PACK_BUFFER,f),P.getBufferSubData(P.PIXEL_PACK_BUFFER,0,a),P.bindBuffer(P.PIXEL_PACK_BUFFER,null),P.deleteBuffer(f),P.deleteSync(m),a}throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.`)}},this.copyFramebufferToTexture=function(e,t=null,n=0){let r=2**-n,i=Math.floor(e.image.width*r),a=Math.floor(e.image.height*r),o=t===null?0:t.x,s=t===null?0:t.y;ke.setTexture2D(e,0),P.copyTexSubImage2D(P.TEXTURE_2D,n,0,0,o,s,i,a),F.unbindTexture()},this.copyTextureToTexture=function(e,t,n=null,r=null,i=0,a=0){let o,s,c,l,u,d,f,p,m,h=e.isCompressedTexture?e.mipmaps[a]:e.image;if(n!==null)o=n.max.x-n.min.x,s=n.max.y-n.min.y,c=n.isBox3?n.max.z-n.min.z:1,l=n.min.x,u=n.min.y,d=n.isBox3?n.min.z:0;else{let t=2**-i;o=Math.floor(h.width*t),s=Math.floor(h.height*t),c=e.isDataArrayTexture?h.depth:e.isData3DTexture?Math.floor(h.depth*t):1,l=0,u=0,d=0}r===null?(f=0,p=0,m=0):(f=r.x,p=r.y,m=r.z);let g=We.convert(t.format),_=We.convert(t.type),v;t.isData3DTexture?(ke.setTexture3D(t,0),v=P.TEXTURE_3D):t.isDataArrayTexture||t.isCompressedArrayTexture?(ke.setTexture2DArray(t,0),v=P.TEXTURE_2D_ARRAY):(ke.setTexture2D(t,0),v=P.TEXTURE_2D),F.activeTexture(P.TEXTURE0),F.pixelStorei(P.UNPACK_FLIP_Y_WEBGL,t.flipY),F.pixelStorei(P.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),F.pixelStorei(P.UNPACK_ALIGNMENT,t.unpackAlignment);let y=F.getParameter(P.UNPACK_ROW_LENGTH),b=F.getParameter(P.UNPACK_IMAGE_HEIGHT),x=F.getParameter(P.UNPACK_SKIP_PIXELS),S=F.getParameter(P.UNPACK_SKIP_ROWS),C=F.getParameter(P.UNPACK_SKIP_IMAGES);F.pixelStorei(P.UNPACK_ROW_LENGTH,h.width),F.pixelStorei(P.UNPACK_IMAGE_HEIGHT,h.height),F.pixelStorei(P.UNPACK_SKIP_PIXELS,l),F.pixelStorei(P.UNPACK_SKIP_ROWS,u),F.pixelStorei(P.UNPACK_SKIP_IMAGES,d);let w=e.isDataArrayTexture||e.isData3DTexture,T=t.isDataArrayTexture||t.isData3DTexture;if(e.isDepthTexture){let n=I.get(e),r=I.get(t),h=I.get(n.__renderTarget),g=I.get(r.__renderTarget);F.bindFramebuffer(P.READ_FRAMEBUFFER,h.__webglFramebuffer),F.bindFramebuffer(P.DRAW_FRAMEBUFFER,g.__webglFramebuffer);for(let n=0;n<c;n++)w&&(P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,I.get(e).__webglTexture,i,d+n),P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,I.get(t).__webglTexture,a,m+n)),P.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,P.DEPTH_BUFFER_BIT,P.NEAREST);F.bindFramebuffer(P.READ_FRAMEBUFFER,null),F.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else if(i!==0||e.isRenderTargetTexture||I.has(e)){let n=I.get(e),r=I.get(t);F.bindFramebuffer(P.READ_FRAMEBUFFER,k),F.bindFramebuffer(P.DRAW_FRAMEBUFFER,A);for(let e=0;e<c;e++)w?P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,n.__webglTexture,i,d+e):P.framebufferTexture2D(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,n.__webglTexture,i),T?P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,r.__webglTexture,a,m+e):P.framebufferTexture2D(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,r.__webglTexture,a),i===0?T?P.copyTexSubImage3D(v,a,f,p,m+e,l,u,o,s):P.copyTexSubImage2D(v,a,f,p,l,u,o,s):P.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,P.COLOR_BUFFER_BIT,P.NEAREST);F.bindFramebuffer(P.READ_FRAMEBUFFER,null),F.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else T?e.isDataTexture||e.isData3DTexture?P.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h.data):t.isCompressedArrayTexture?P.compressedTexSubImage3D(v,a,f,p,m,o,s,c,g,h.data):P.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h):e.isDataTexture?P.texSubImage2D(P.TEXTURE_2D,a,f,p,o,s,g,_,h.data):e.isCompressedTexture?P.compressedTexSubImage2D(P.TEXTURE_2D,a,f,p,h.width,h.height,g,h.data):P.texSubImage2D(P.TEXTURE_2D,a,f,p,o,s,g,_,h);F.pixelStorei(P.UNPACK_ROW_LENGTH,y),F.pixelStorei(P.UNPACK_IMAGE_HEIGHT,b),F.pixelStorei(P.UNPACK_SKIP_PIXELS,x),F.pixelStorei(P.UNPACK_SKIP_ROWS,S),F.pixelStorei(P.UNPACK_SKIP_IMAGES,C),a===0&&t.generateMipmaps===!0&&t.mipmapsAutoUpdate===!0&&P.generateMipmap(v),F.unbindTexture()},this.initRenderTarget=function(e){I.get(e).__webglFramebuffer===void 0&&ke.setupRenderTarget(e)},this.initTexture=function(e){e.isCubeTexture?ke.setTextureCube(e,0):e.isData3DTexture?ke.setTexture3D(e,0):e.isDataArrayTexture||e.isCompressedArrayTexture?ke.setTexture2DArray(e,0):ke.setTexture2D(e,0),F.unbindTexture()},this.resetState=function(){j=0,M=0,N=null,F.reset(),Ge.reset()},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}get coordinateSystem(){return Yn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Tr._getDrawingBufferColorSpace(e),t.unpackColorSpace=Tr._getUnpackColorSpace()}},hf=(e,t=0,n=1)=>e<t?t:e>n?n:e;function gf(e=1){let t=e>>>0||1,n=()=>{t=t+0x6d2b79f5|0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296};return n.range=(e,t)=>e+(t-e)*n(),n.int=(e,t)=>Math.floor(n.range(e,t+1)),n.pick=e=>e[Math.floor(n()*e.length)],n.sign=()=>n()<.5?-1:1,n}function _f(e){let t=0x811c9dc5;for(let n of String(e))t^=n.codePointAt(0),t=Math.imul(t,16777619);return t>>>0}function vf(e){let t=Math.imul(e|0,0x4bf19f61)|0,n=(e,n)=>{let r=Math.imul(e,374761393)^Math.imul(n,668265263)^t;return r=Math.imul(r^r>>>13,0x4bf19f61),((r^r>>>16)>>>0)/4294967296};return(e,t)=>{let r=Math.floor(e),i=Math.floor(t),a=e-r,o=t-i,s=a*a*(3-2*a),c=o*o*(3-2*o),l=n(r,i),u=n(r+1,i),d=n(r,i+1),f=n(r+1,i+1);return(l+(u-l)*s+(d+(f-d)*s-(l+(u-l)*s))*c)*2-1}}function U(e,t){let n=document.createElement(`canvas`);return n.width=Math.max(1,Math.round(e)),n.height=Math.max(1,Math.round(t)),n}var yf=e=>e.getContext(`2d`,{willReadFrequently:!0}),bf=e=>e.naturalWidth||e.videoWidth||e.width,xf=e=>e.naturalHeight||e.videoHeight||e.height;function Sf(e,t,n){let r=bf(e),i=xf(e),a=t/Math.max(r,i),o=Math.max(2,Math.round(r*a)),s=Math.max(2,Math.round(i*a)),c=U(o+n*2,s+n*2),l=yf(c);return l.imageSmoothingQuality=`high`,l.drawImage(e,n,n,o,s),{canvas:c,x:n,y:n,w:o,h:s}}function Cf(e,t,n,r={x:0,y:0,w:t,h:n}){let i=yf(U(t,n));i.drawImage(e,r.x,r.y,r.w,r.h);let a=i.getImageData(0,0,t,n).data,o=new Uint8ClampedArray(t*n),s=!1,c=Math.round(r.x)+1,l=Math.round(r.x+r.w)-1,u=Math.round(r.y)+1,d=Math.round(r.y+r.h)-1;for(let e=u;e<d&&!s;e+=3)for(let n=c;n<l;n+=3)if(a[(e*t+n)*4+3]<250){s=!0;break}for(let e=0;e<t*n;e++)o[e]=s?a[e*4+3]:a[e*4]*a[e*4+3]/255;return o}function wf(e,t,n,r){let i=new Float32Array(t*n),a=1.4142;for(let r=0;r<t*n;r++)i[r]=e[r]?0:1e6;for(let e=0;e<n;e++)for(let n=0;n<t;n++){let o=e*t+n,s=i[o];s!==0&&(n>0?s=Math.min(s,i[o-1]+1):r&&(s=Math.min(s,1)),e>0?(s=Math.min(s,i[o-t]+1),n>0&&(s=Math.min(s,i[o-t-1]+a)),n<t-1&&(s=Math.min(s,i[o-t+1]+a))):r&&(s=Math.min(s,1)),i[o]=s)}for(let e=n-1;e>=0;e--)for(let o=t-1;o>=0;o--){let s=e*t+o,c=i[s];c!==0&&(o<t-1?c=Math.min(c,i[s+1]+1):r&&(c=Math.min(c,1)),e<n-1?(c=Math.min(c,i[s+t]+1),o<t-1&&(c=Math.min(c,i[s+t+1]+a)),o>0&&(c=Math.min(c,i[s+t-1]+a))):r&&(c=Math.min(c,1)),i[s]=c)}return i}function Tf(e,t,n,r=128){let i=new Uint8Array(t*n),a=new Uint8Array(t*n);for(let o=0;o<t*n;o++)i[o]=+(e[o]>=r),a[o]=1-i[o];let o=wf(a,t,n,!0),s=wf(i,t,n,!1),c=new Float32Array(t*n);for(let e=0;e<t*n;e++)c[e]=i[e]?o[e]-.5:.5-s[e];return c}function Ef(e,t=2){let n=e.width,r=e.height,i=yf(e).getImageData(0,0,n,r).data,a=n,o=r,s=-1,c=-1;for(let e=0;e<r;e++)for(let t=0;t<n;t++)i[(e*n+t)*4+3]>6&&(t<a&&(a=t),t>s&&(s=t),e<o&&(o=e),e>c&&(c=e));if(s<0)return{canvas:e,dx:0,dy:0};a=Math.max(0,a-t),o=Math.max(0,o-t),s=Math.min(n-1,s+t),c=Math.min(r-1,c+t);let l=U(s-a+1,c-o+1);return yf(l).drawImage(e,-a,-o),{canvas:l,dx:a,dy:o}}function Df(e,t){let n=Ef(e);return n.canvas.toLocal=(e,r)=>[t.x+e*t.w-n.dx,t.y+r*t.h-n.dy],n.canvas.photoScale=t.w,n.canvas}function Of(e,t={}){let{seed:n=1,rim:r=6,ragged:i=2.5,grow:a=0,mask:o=null,bounds:s=null,paperColor:c=[250,248,241],fibre:l=1}=t,u=e.width,d=e.height,f=yf(e).getImageData(0,0,u,d).data,p=t.alpha||null;if(!p){if(o)p=Cf(o,u,d);else{p=new Uint8ClampedArray(u*d);for(let e=0;e<u*d;e++)p[e]=f[e*4+3]}}let m=Tf(p,u,d),h=U(u,d),g=yf(h),_=g.createImageData(u,d),v=_.data,y=vf(n*7+1),b=vf(n*7+2),x=vf(n*7+3),S=vf(n*7+4),C=vf(n*7+5),w=vf(n*7+6),T=hf(Math.max(u,d)/5,28,90),E=2.6*l,D=a*1.7+i*1.3+E+2,[O,k,A]=c;for(let e=0;e<d;e++)for(let t=0;t<u;t++){let n=e*u+t,o=m[n];if(o<-D)continue;let c=1;if(s){let n=Math.min(t+.5-s.x,s.x+s.w-t-.5,e+.5-s.y,s.y+s.h-e-.5);if(n<=-.5)continue;c=hf(n+.5)}let l=x(t/7.5,e/7.5),d=C(t/2.1,e/2.1),p=o+(a>0?a*hf(1+.6*b(t/T,e/T),.35,1.7):0)+i*(.8*l+.4*d),h=hf(p*.85+.5);if(E>0&&p<.3&&p>-E){let n=w(t/1.15,e/1.15);n>.2&&(h=Math.max(h,hf((n-.2)*1.5)*(1+p/E)*.75))}if(h*=c,h<=.004)continue;let g=f[n*4+3]/255,_=1;if(r>0){let n=o-r*hf(.85+1.25*y(t/T,e/T),.06,2.3)+i*(.7*S(t/6,e/6)+.45*d);g*=hf(n*.8+.5),n>-1.8&&n<.4&&(_=.95)}let j=(.962+.038*d)*_,M=n*4;v[M]=O*j*(1-g)+f[M]*g,v[M+1]=k*j*(1-g)+f[M+1]*g,v[M+2]=A*j*(1-g)+f[M+2]*g,v[M+3]=h*255}return g.putImageData(_,0,0),h}function kf(e,t={}){let{seed:n=1,size:r=360,subject:i=null,keep:a=.8,rough:o=.2,rim:s=7,ragged:c=2.6}=t,l=Sf(e,r,Math.ceil(c*3+8)),u=gf(n),d=l.x+l.w*(i?i.x+i.w/2:.5),f=l.y+l.h*(i?i.y+i.h/2:.5),p=l.w*(i?i.w*.6:a/2),m=l.h*(i?i.h*.6:a/2),h=t.points||u.int(6,9),g=u()*6.283,_=[];for(let e=0;e<h;e++){let t=g+(e+u.range(-.3,.3))/h*6.283,n=1+u.range(-o,o*1.3),r=Math.cos(t),i=Math.sin(t),a=1/(Math.abs(r)**4+Math.abs(i)**4)**.25;_.push([d+r*p*n*a,f+i*m*n*a])}let v=[],y=(e,t,n,r)=>{if(n===0){v.push(e);return}let i=Math.hypot(t[0]-e[0],t[1]-e[1])||1,a=u.range(-1,1)*r*i,o=[(e[0]+t[0])/2-(t[1]-e[1])/i*a,(e[1]+t[1])/2+(t[0]-e[0])/i*a];y(e,o,n-1,r*.6),y(o,t,n-1,r*.6)};for(let e=0;e<h;e++)y(_[e],_[(e+1)%h],4,.13);let b=U(l.canvas.width,l.canvas.height),x=yf(b);return x.fillStyle=`#fff`,x.beginPath(),v.forEach((e,t)=>t?x.lineTo(e[0],e[1]):x.moveTo(e[0],e[1])),x.closePath(),x.fill(),Df(Of(l.canvas,{seed:n,rim:s,ragged:c,mask:b,bounds:{x:l.x,y:l.y,w:l.w,h:l.h},paperColor:t.paperColor,fibre:t.fibre}),l)}function Af(e,t,n={}){let{seed:r=1,size:i=360,margin:a=9,ragged:o=2.4,choke:s=1}=n,c=Sf(e,i,Math.ceil(a*2+o*3+8)),l=c.canvas.width,u=c.canvas.height,d=Cf(t,l,u,c),f=yf(c.canvas),p=f.getImageData(0,0,l,u),m=p.data;if(s>0){let e=Tf(d,l,u);for(let t=0;t<l*u;t++)m[t*4+3]=Math.min(m[t*4+3],hf(e[t]-s+.5)*255)}else for(let e=0;e<l*u;e++)m[e*4+3]=Math.min(m[e*4+3],d[e]);return f.putImageData(p,0,0),Df(Of(c.canvas,{seed:r,rim:0,grow:a,ragged:o,alpha:d,paperColor:n.paperColor,fibre:n.fibre}),c)}function jf(e,t,n){let r=(r,i)=>r>=0&&i>=0&&r<t&&i<n&&e[i*t+r]===1,i=[[1,0],[1,1],[0,1],[-1,1],[-1,0],[-1,-1],[0,-1],[1,-1]],a=new Uint8Array(t*n),o=[],s=0;for(let e=0;e<n&&s<60;e++)for(let c=0;c<t&&s<60;c++){if(!r(c,e)||r(c-1,e)||a[e*t+c])continue;s++;let l=[],u=c,d=e,f=4;for(let o=0;o<t*n*4;o++){l.push([u,d]),a[d*t+u]=1;let n=-1;for(let e=1;e<=8;e++){let t=i[(f+e)%8];if(r(u+t[0],d+t[1])){n=(f+e)%8;break}}if(n<0||(u+=i[n][0],d+=i[n][1],f=(n+4)%8,u===c&&d===e&&l.length>2))break}l.length>o.length&&(o=l)}return o}function Mf(e,t){let n=e.length;if(n<4)return e.slice();let r=e.concat([e[0]]),i=new Uint8Array(n+1),a=0,o=-1;for(let t=1;t<n;t++){let n=Math.hypot(e[t][0]-e[0][0],e[t][1]-e[0][1]);n>o&&(o=n,a=t)}i[0]=i[a]=i[n]=1;let s=[[0,a],[a,n]];for(;s.length;){let[e,n]=s.pop();if(n-e<2)continue;let a=r[e][0],o=r[e][1],c=r[n][0]-a,l=r[n][1]-o,u=c*c+l*l||1,d=0,f=-1;for(let t=e+1;t<n;t++){let e=r[t][0]-a,n=r[t][1]-o,i=hf((e*c+n*l)/u),s=Math.hypot(e-c*i,n-l*i);s>d&&(d=s,f=t)}d>t&&f>0&&(i[f]=1,s.push([e,f],[f,n]))}let c=[];for(let t=0;t<n;t++)i[t]&&c.push(e[t]);return c}function Nf(e,t,n={}){let{seed:r=1,size:i=360,margin:a=10,fill:o=`photo`,thickness:s=2.2,maxPoints:c=13,edgeColor:l=`#b9b1a0`,paperColor:u=`#f7f4ec`}=n,d=Sf(e,i,Math.ceil(a+s+8)),f=d.canvas.width,p=d.canvas.height,m=gf(r),h=Tf(Cf(t,f,p,d),f,p),g=new Uint8Array(f*p);for(let e=0;e<f*p;e++)g[e]=+(h[e]>-a);let _=jf(g,f,p);if(_.length<8)_=[[d.x,d.y],[d.x+d.w,d.y],[d.x+d.w,d.y+d.h],[d.x,d.y+d.h]];else{let e=n.snip||Math.max(4,a*.85),t=Mf(_,e);for(let n=0;n<12&&t.length>c;n++)e*=1.25,t=Mf(_,e);_=t}let v=0,y=0;for(let e of _)v+=e[0],y+=e[1];v/=_.length,y/=_.length,_=_.map(([e,t])=>{let n=Math.hypot(e-v,t-y)||1,r=m.range(.5,2.5);return[e+(e-v)/n*r+m.range(-1,1),t+(t-y)/n*r+m.range(-1,1)]});let b=_.map(()=>m.range(-1,1)),x=(e,t,n)=>{e.beginPath(),e.moveTo(_[0][0]+t,_[0][1]+n);for(let r=0;r<_.length;r++){let i=_[r],a=_[(r+1)%_.length],o=Math.hypot(a[0]-i[0],a[1]-i[1])||1,s=b[r]*Math.min(1.5,o*.02);e.quadraticCurveTo((i[0]+a[0])/2-(a[1]-i[1])/o*s+t,(i[1]+a[1])/2+(a[0]-i[0])/o*s+n,a[0]+t,a[1]+n)}e.closePath()},S=U(f,p),C=yf(S);C.fillStyle=l;for(let e=s;e>0;e-=.7)x(C,e*.45,e),C.fill();if(C.save(),x(C,0,0),C.clip(),C.fillStyle=u,C.fillRect(0,0,f,p),o===`photo`)C.drawImage(d.canvas,0,0);else{let e=U(f,p),t=yf(e);t.drawImage(d.canvas,0,0);let n=t.getImageData(0,0,f,p);for(let e=0;e<f*p;e++)n.data[e*4+3]=Math.min(n.data[e*4+3],hf(h[e]+.5)*255);t.putImageData(n,0,0),C.drawImage(e,0,0)}C.lineWidth=1.6,C.strokeStyle=`rgba(255,255,255,.4)`,x(C,0,0),C.stroke();let w=0;for(let e=0;e<_.length;e++){let t=_[e],n=_[(e+1)%_.length];w+=t[0]*n[1]-n[0]*t[1]}C.strokeStyle=`rgba(40,30,20,.4)`,C.lineWidth=.9;for(let e=0;e<_.length;e++){let t=_[(e+_.length-1)%_.length],n=_[e],r=_[(e+1)%_.length];if(((n[0]-t[0])*(r[1]-n[1])-(n[1]-t[1])*(r[0]-n[0]))*w>=0||m()>.7)continue;let i=Math.hypot(n[0]-t[0],n[1]-t[1])||1,a=m.range(3,8);C.beginPath(),C.moveTo(n[0],n[1]),C.lineTo(n[0]+(n[0]-t[0])/i*a,n[1]+(n[1]-t[1])/i*a),C.stroke()}return C.restore(),Df(S,d)}function Pf(e){let t=e.slice().sort((e,t)=>e[0]-t[0]||e[1]-t[1]),n=(e,t,n)=>(t[0]-e[0])*(n[1]-e[1])-(t[1]-e[1])*(n[0]-e[0]),r=[],i=[];for(let e of t){for(;r.length>=2&&n(r.at(-2),r.at(-1),e)<=0;)r.pop();r.push(e)}for(let e of t.reverse()){for(;i.length>=2&&n(i.at(-2),i.at(-1),e)<=0;)i.pop();i.push(e)}return r.slice(0,-1).concat(i.slice(0,-1))}function Ff(e,t,n){let r=0;for(let i=0;i<e.length;i++){let a=e[i],o=e[(i+1)%e.length],s=(o[0]-a[0])*(n-a[1])-(o[1]-a[1])*(t-a[0]);if(!(Math.abs(s)<1e-6)){if(r&&Math.sign(s)!==r)return!1;r=Math.sign(s)}}return!0}function If(e,t,n={}){let{seed:r=1,size:i=360,margin:a=14,maxPoints:o=6,fill:s=`photo`,rim:c=5,ragged:l=1.6,fibre:u=1.2,paperColor:d=`#f7f4ec`}=n,f=Sf(e,i,Math.ceil(a+i*.12+10)),p=f.canvas.width,m=f.canvas.height,h=gf(r),g=Tf(Cf(t,p,m,f),p,m),_=new Uint8Array(p*m);for(let e=0;e<p*m;e++)_[e]=+(g[e]>-a);let v=jf(_,p,m),y=v.length>=8?Pf(v):[[f.x,f.y],[f.x+f.w,f.y],[f.x+f.w,f.y+f.h],[f.x,f.y+f.h]],b=y,x=y.slice();for(;x.length>o;){let e=0,t=1/0;for(let n=0;n<x.length;n++){let r=x[(n+x.length-1)%x.length],i=x[n],a=x[(n+1)%x.length],o=Math.abs((i[0]-r[0])*(a[1]-r[1])-(i[1]-r[1])*(a[0]-r[0]));o<t&&(t=o,e=n)}x.splice(e,1)}let S=0,C=0;for(let e of x)S+=e[0],C+=e[1];S/=x.length,C/=x.length;let w=1,T=()=>x.map(([e,t])=>[S+(e-S)*w,C+(t-C)*w]);for(let e=0;e<40&&!b.every(([e,t])=>Ff(T(),e,t));e++)w+=.02;x=T().map(([e,t])=>[e+h.range(-2.5,2.5),t+h.range(-2.5,2.5)]);let E=U(p,m),D=yf(E);if(D.beginPath(),x.forEach(([e,t],n)=>n?D.lineTo(e,t):D.moveTo(e,t)),D.closePath(),D.save(),D.clip(),D.fillStyle=d,D.fillRect(0,0,p,m),s===`photo`)D.drawImage(f.canvas,0,0);else{let e=U(p,m),t=yf(e);t.drawImage(f.canvas,0,0);let n=t.getImageData(0,0,p,m);for(let e=0;e<p*m;e++)n.data[e*4+3]=Math.min(n.data[e*4+3],hf(g[e]+.5)*255);t.putImageData(n,0,0),D.drawImage(e,0,0)}D.strokeStyle=`rgba(60,45,30,.10)`,D.lineWidth=1;for(let e=0;e<x.length;e++){let t=x[e],n=x[(e+1)%x.length],r=h.range(.06,.12);D.beginPath(),D.moveTo(t[0]+(S-t[0])*r,t[1]+(C-t[1])*r),D.lineTo(n[0]+(S-n[0])*r,n[1]+(C-n[1])*r),D.stroke()}return D.restore(),Df(Of(E,{seed:r,rim:c,ragged:l,fibre:u}),f)}function Lf(e,t={}){let{seed:n=1,texture:r=null,tint:i=null,alpha:a=.9}=t,o=gf(n),s=Math.max(8,Math.round(e));if(!r){let e=Math.round(t.height||s*.3),n=U(s,e),r=yf(n);r.fillStyle=i||`#e9dcb4`,r.globalAlpha=a,r.beginPath(),r.moveTo(o()*3,0),r.lineTo(s-o()*3,0);for(let t=0;t<=e;t+=3)r.lineTo(s-o()*3,t);r.lineTo(o()*3,e);for(let t=e;t>=0;t-=3)r.lineTo(o()*3,t);return r.fill(),n}let c=bf(r),l=xf(r),u=Math.round(t.height||Math.min(s*.3,s/c*l*1.6)),d=u/l,f=U(s,u),p=yf(f);if(p.save(),o()<.5&&(p.translate(s,0),p.scale(-1,1)),o()<.5&&(p.translate(0,u),p.scale(1,-1)),s>=c*d*.85)p.drawImage(r,0,0,s,u);else{let e=Math.ceil(s/2)+6,t=e/d;p.drawImage(r,0,0,t,l,0,0,e,u);let n=U(s,u),i=yf(n);i.drawImage(r,c-t,0,t,l,s-e,0,e,u),i.globalCompositeOperation=`destination-in`;let a=i.createLinearGradient(s-e,0,s-e+12,0);a.addColorStop(0,`rgba(0,0,0,0)`),a.addColorStop(1,`#000`),i.fillStyle=a,i.fillRect(0,0,s,u),p.drawImage(n,0,0)}if(p.restore(),i){let e=U(s,u);yf(e).drawImage(f,0,0),p.globalCompositeOperation=`color`,p.fillStyle=i,p.fillRect(0,0,s,u),p.globalCompositeOperation=`soft-light`,p.fillStyle=i,p.fillRect(0,0,s,u),p.globalCompositeOperation=`destination-in`,p.drawImage(e,0,0),p.globalCompositeOperation=`source-over`}let m=U(s,u),h=yf(m);return h.globalAlpha=a,h.drawImage(f,0,0),m}function Rf(e,t,n,r,i={}){let a=U(n,r),o=yf(a);o.save(),o.translate(n/2,r/2),o.rotate(i.rot||0),o.scale(i.flipX?-1:1,i.flipY?-1:1);let s=Math.max(n/bf(e),r/xf(e))*(i.zoom||1.15);return o.drawImage(e,-bf(e)*s/2,-xf(e)*s/2,bf(e)*s,xf(e)*s),o.restore(),o.globalCompositeOperation=`source-in`,o.fillStyle=t,o.fillRect(0,0,n,r),a}function zf(e,t,n={}){let{seed:r=1,width:i=4,color:a=`#222`,wobble:o=1.2,passes:s=2,closed:c=!1}=n,l=vf(r*3+11),u=t.length;if(u<2)return;let d=e=>c?t[(e%u+u)%u]:t[hf(e,0,u-1)],f=[],p=c?u:u-1;for(let e=0;e<p;e++){let t=d(e-1),n=d(e),r=d(e+1),i=d(e+2),a=Math.max(2,Math.ceil(Math.hypot(r[0]-n[0],r[1]-n[1])/4));for(let e=0;e<a;e++){let o=e/a,s=o*o,c=s*o;f.push([0,1].map(e=>.5*(2*n[e]+(r[e]-t[e])*o+(2*t[e]-5*n[e]+4*r[e]-i[e])*s+(3*n[e]-t[e]-3*r[e]+i[e])*c)))}}c?f.push(f[0],f[1],f[2],f[3]||f[0]):f.push(t[u-1]),e.save(),e.lineCap=`round`,e.lineJoin=`round`,e.strokeStyle=a;for(let t=0;t<s;t++){let n=t*17.3+r*.37,a=f.map(([e,r],i)=>[e+o*(l(i*.11+n,t*5.1)+t*.5),r+o*(l(i*.11+n+40,t*5.1+9)-t*.4)]);for(let r=0;r<a.length-1;r+=9){e.lineWidth=Math.max(.4,(t?i*.62:i)*(.85+.3*l(r*.07+n,77))),e.beginPath(),e.moveTo(a[r][0],a[r][1]);for(let t=r+1;t<=Math.min(r+9,a.length-1);t++)e.lineTo(a[t][0],a[t][1]);e.stroke()}}e.restore()}var Bf=[`#e8543f`,`#3f8fe8`,`#f2b632`,`#57b86b`],Vf={cardboard:`cardboard.jpg`,paper:`paper-white.jpg`,grain:`construction-grain.jpg`,wood:`wood.jpg`,desk:`desk-wood.jpg`,kraft:`kraft.jpg`,tapeLong:`tape-long.png`,tapeShort:`tape-short.png`,crayonStrokes:`crayon-strokes.png`,crayonFill:`crayon-fill.png`,eye1:`googly-eye-1.png`,eye2:`googly-eye-2.png`,bark:`bark.jpg`,rock:`rock.jpg`,ground:`ground.jpg`},Hf={},Uf=null,Wf=`#26221f`,Gf=e=>new Promise((t,n)=>{let r=new Image;/^https?:/.test(e)&&!e.startsWith(location.origin)&&(r.crossOrigin=`anonymous`),r.onload=()=>t(r),r.onerror=()=>n(Error(`paperkit: could not load `+e)),r.src=e});function Kf(e=`/textures/`){return Uf||=Promise.all(Object.entries(Vf).map(async([t,n])=>{Hf[t]=await Gf(e+n)})).then(()=>!0)}var qf=()=>{if(!Hf.grain)throw Error(`paperkit: call await loadKit() first`)};async function Jf({img:e,mask:t}){let n=e=>/^(\.{0,2}\/|[a-z]+:)/i.test(e)?e:`/samples/`+e,[r,i]=await Promise.all([Gf(n(e)),Gf(n(t))]);return{img:r,mask:i}}var W=e=>e.getContext(`2d`,{willReadFrequently:!0}),Yf=(e,t=0,n=1)=>e<t?t:e>n?n:e,Xf=(e,t,n)=>e.map(([e,r])=>[e+t.range(-n,n),r+t.range(-n,n)]),Zf=(e,t,n)=>e.map(([e,r])=>[e+t,r+n]),Qf=e=>e.naturalWidth||e.width,$f=e=>e.naturalHeight||e.height;function ep(e){let t=parseInt(e.replace(`#`,``),16);return[t>>16&255,t>>8&255,t&255]}function tp(e,t){let n=t<0?0:255,r=Math.abs(t);return`#`+ep(e).map(e=>Math.round(e+(n-e)*r).toString(16).padStart(2,`0`)).join(``)}function np(e,t,n,r=0){e.beginPath(),e.moveTo(t[0][0],t[0][1]);for(let i=0;i<t.length;i++){let a=t[i],o=t[(i+1)%t.length];if(r&&n){let t=Math.hypot(o[0]-a[0],o[1]-a[1])||1,i=n.range(-r,r);e.quadraticCurveTo((a[0]+o[0])/2-(o[1]-a[1])/t*i,(a[1]+o[1])/2+(o[0]-a[0])/t*i,o[0],o[1])}else e.lineTo(o[0],o[1])}e.closePath()}function rp(e,t,n,r,i=.08){let a=[],o=r()*6.283;for(let s=0;s<n;s++){let c=o+(s+r.range(-.25,.25))/n*6.283,l=1+r.range(-i,i);a.push([Math.cos(c)*e*l,Math.sin(c)*t*l])}return a}function ip(e,t,n,r,{scale:i=.5,color:a=null,r:o=null,rot:s=0}={}){let c=Hf[t];if(e.save(),t===`cardboard`){let t=Math.min(c.width,n/i),a=Math.min(c.height,r/i);e.drawImage(c,(o?o():.5)*(c.width-t),(o?o():.5)*(c.height-a),t,a,0,0,n,r)}else{let t=e.createPattern(c,`repeat`);t.setTransform(new DOMMatrix().translate(o?-o()*c.width*i:0,o?-o()*c.height*i:0).rotate(s).scale(i)),e.fillStyle=t,e.fillRect(0,0,n,r)}a&&(e.globalCompositeOperation=`multiply`,e.fillStyle=a,e.fillRect(0,0,n,r)),e.restore()}function ap(e,t={}){let n=gf(t.seed||1),r=t.edge===`torn`?Math.ceil((t.ragged??2.4)*3+6):4,i=t.thick||0,a=1/0,o=1/0,s=-1/0,c=-1/0;for(let[t,n]of e)a=Math.min(a,t),o=Math.min(o,n),s=Math.max(s,t),c=Math.max(c,n);let l=Math.ceil(s-a)+r*2,u=Math.ceil(c-o)+r*2+i,d=Zf(e,r-a,r-o),f=U(l,u);ip(W(f),t.tex||`grain`,l,u,{scale:t.scale??.5,color:t.color,r:n,rot:t.texRot||0}),t.decorate&&t.decorate(W(f),l,u,r-a,r-o,n);let p=U(l,u),m=W(p);m.save(),np(m,d,n,t.bow??1),m.clip(),m.drawImage(f,0,0),m.restore(),t.edge===`torn`&&(p=Of(p,{seed:t.seed||1,rim:t.rim??2,ragged:t.ragged??2.4,fibre:t.fibreAmount??1,paperColor:t.fibre||[250,248,241]}));let h=U(l,u),g=W(h);if(i){let e=U(l,u),n=W(e);n.drawImage(p,0,0),n.globalCompositeOperation=`source-atop`,n.fillStyle=t.sideShade||`rgba(50,35,20,.5)`,n.fillRect(0,0,l,u);for(let t=i;t>=1;t--)g.drawImage(e,0,t)}return g.drawImage(p,0,0),h.ox=r-a,h.oy=r-o,h}function op(e,t,n,r,i={}){let{rot:a=0,scale:o=1,shadow:s=null,ox:c=t.ox??t.width/2,oy:l=t.oy??t.height/2,alpha:u=1}=i;e.save(),e.translate(n,r),e.rotate(a),e.scale(o,o),e.globalAlpha=u,s&&(e.shadowColor=`rgba(25,15,5,${s.a??.35})`,e.shadowBlur=s.blur??4,e.shadowOffsetX=s.dx??1,e.shadowOffsetY=s.dy??2),e.drawImage(t,-c,-l),e.restore()}function sp(e,t,n=1.3){let r=W(e);r.save(),r.globalCompositeOperation=`destination-in`;let i=r.createPattern(Hf.crayonFill,`repeat`);return i.setTransform(new DOMMatrix().translate(-t()*200,-t()*200).rotate(t.range(-25,25)).scale(n)),r.fillStyle=i,r.fillRect(0,0,e.width,e.height),r.restore(),e}function cp(e,t=8){let n=e.width,r=e.height,i=W(e).getImageData(0,0,n,r).data,a=n,o=r,s=-1,c=-1;for(let e=0;e<r;e++)for(let r=0;r<n;r++)i[(e*n+r)*4+3]>t&&(r<a&&(a=r),r>s&&(s=r),e<o&&(o=e),e>c&&(c=e));return s<0?null:{x0:a,y0:o,x1:s,y1:c,data:i}}function lp(e,t,n,r=1){let i=cp(e);if(!i)return{canvas:e,pivot:[t,n]};let a=Math.max(0,i.x0-r),o=Math.max(0,i.y0-r),s=Math.min(e.width-1,i.x1+r),c=Math.min(e.height-1,i.y1+r),l=U(s-a+1,c-o+1);return W(l).drawImage(e,-a,-o),{canvas:l,pivot:[t-a,n-o]}}function up(e,t){let n=t/Math.max(e.width,e.height);if(n>=1)return e;let r=U(e.width*n,e.height*n),i=W(r);return i.imageSmoothingQuality=`high`,i.drawImage(e,0,0,r.width,r.height),r}function dp(e){let t=cp(e,40);if(!t)return e.shift=[0,0],e;let n=e.width,r=Math.max(3,Math.round((t.y1-t.y0)*.1)),i=0,a=0;for(let e=t.y1-r;e<=t.y1;e++)for(let r=t.x0;r<=t.x1;r++)t.data[(e*n+r)*4+3]>40&&(i+=r,a++);let o=a?i/a:(t.x0+t.x1)/2,s=Math.ceil(Math.max(o-t.x0,t.x1-o))+1,c=U(s*2,t.y1-t.y0+2),l=Math.round(s-o),u=-t.y0+1;return W(c).drawImage(e,l,u),c.shift=[l,u],c}function fp(e){let t=gf(e),n=Array.from({length:64},()=>t()*2-1);return e=>{let t=Math.floor(e),r=e-t,i=r*r*(3-2*r);return n[(t%64+64)%64]*(1-i)+n[((t+1)%64+64)%64]*i}}function pp(e,t,n={}){let{seed:r=1,width:i=3,color:a=Wf,closed:o=!1,wobble:s=1,redo:c=.55}=n,l=gf(r),u=t.length;if(u<2)return;let d=e=>o?t[(e%u+u)%u]:t[Yf(e,0,u-1)],f=[],p=o?l.int(0,u-1):0,m=o?u+1:u-1;for(let e=0;e<m;e++){let t=p+e,n=d(t-1),r=d(t),i=d(t+1),a=d(t+2),s=Math.max(2,Math.ceil(Math.hypot(i[0]-r[0],i[1]-r[1])/2)),c=o&&e===m-1?Math.ceil(s*l.range(.25,.6)):s;for(let e=0;e<c;e++){let t=e/s,o=t*t,c=o*t;f.push([0,1].map(e=>.5*(2*r[e]+(i[e]-n[e])*t+(2*n[e]-5*r[e]+4*i[e]-a[e])*o+(3*r[e]-n[e]-3*i[e]+a[e])*c)))}}if(!o){f[f.length-1]||t[u-1];let e=t[u-1],n=t[u-2],r=Math.hypot(e[0]-n[0],e[1]-n[1])||1,a=l.range(0,i*.9);f.push(e,[e[0]+(e[0]-n[0])/r*a,e[1]+(e[1]-n[1])/r*a])}let h=f.length;if(h<3)return;let g=[0];for(let e=1;e<h;e++)g.push(g[e-1]+Math.hypot(f[e][0]-f[e-1][0],f[e][1]-f[e-1][1]));let _=g[h-1]||1,v=fp(r*5+1),y=fp(r*5+2),b=fp(r*5+3),x=l()*50,S=o?l.range(1.2,3)*s:0;f=f.map(([e,t],n)=>{let r=g[n]/_;return[e+s*1.3*v(g[n]/19+x)+S*r,t+s*1.3*y(g[n]/19+x)-S*.6*r]});let C=(t,n,r,i)=>{let a=[],o=[];for(let e=t;e<=n;e++){let s=f[Math.max(t,e-1)],c=f[Math.min(n,e+1)],l=Math.hypot(c[0]-s[0],c[1]-s[1])||1,u=-(c[1]-s[1])/l,d=(c[0]-s[0])/l,p=g[e]-g[t],m=g[n]-g[e],h=r*(.8+.34*b(g[e]/13+x));h*=Math.min(1,.6+p/(r*2.2))*Math.min(1,.3+m/(r*3));let _=f[e][0]+u*i,v=f[e][1]+d*i;a.push([_+u*h/2,v+d*h/2]),o.push([_-u*h/2,v-d*h/2])}e.beginPath(),a.forEach((t,n)=>n?e.lineTo(t[0],t[1]):e.moveTo(t[0],t[1]));for(let t=o.length-1;t>=0;t--)e.lineTo(o[t][0],o[t][1]);e.closePath(),e.fill(),e.beginPath(),e.arc(f[t][0],f[t][1],r*.42,0,6.3),e.fill()};if(e.save(),e.fillStyle=a,C(0,h-1,i,0),l()<c&&h>12){let e=Math.floor(h*l.range(.05,.45));C(e,Math.min(h-1,e+Math.floor(h*l.range(.25,.5))),i*l.range(.45,.7),l.sign()*i*l.range(.3,.7))}e.restore()}function mp(e,t,n,r,i=3.6){let a=Zf(rp(i,i,9,r,.12),t,n);e.save(),e.shadowColor=`rgba(30,20,10,.5)`,e.shadowBlur=1.5,e.shadowOffsetX=.6,e.shadowOffsetY=1,e.fillStyle=`#b48a2c`,np(e,a,r,.4),e.fill(),e.restore(),e.strokeStyle=`rgba(90,64,14,.8)`,e.lineWidth=.7,np(e,a,r,.4),e.stroke(),e.fillStyle=`rgba(248,230,160,.95)`,np(e,Zf(rp(i*.4,i*.33,6,r,.2),t-i*.25,n-i*.3)),e.fill()}function hp(e,t,n,r){return Lf(e,{seed:n,texture:e>110?Hf.tapeLong:Hf.tapeShort,tint:t,alpha:.9,height:r})}var gp=new WeakMap;function _p(e){let t=gp.get(e.mask);if(t)return t;let n=Qf(e.mask),r=$f(e.mask),i=Math.min(1,512/Math.max(n,r)),a=Math.max(2,Math.round(n*i)),o=Math.max(2,Math.round(r*i)),s=U(a,o),c=W(s);c.drawImage(e.mask,0,0,a,o);let l=c.getImageData(0,0,a,o),u=l.data,d=!1;for(let e=3;e<u.length;e+=28)if(u[e]<250){d=!0;break}let f=a,p=o,m=-1,h=-1;for(let e=0;e<a*o;e++){let t=d?u[e*4+3]:u[e*4];if(u[e*4]=u[e*4+1]=u[e*4+2]=255,u[e*4+3]=t,t>127){let t=e%a,n=e/a|0;t<f&&(f=t),t>m&&(m=t),n<p&&(p=n),n>h&&(h=n)}}let g=m<0;if(g){f=0,p=0,m=a-1,h=o-1;for(let e=3;e<u.length;e+=4)u[e]=255}return c.putImageData(l,0,0),t={canvas:s,empty:g,box:{x:f/a,y:p/o,w:(m-f+1)/a,h:(h-p+1)/o}},gp.set(e.mask,t),t}var vp={classroom:{bg:`#5a4332`,desk:`#e2d6c6`,floor:{base:`cardboard`,baseTint:`#efe4d2`,sheet:`#6fb98a`,fibre:[208,233,214],line:`#fff`,marks:`pitch`,tapes:[`#79c2c6`,`#f0a3b4`,`#f0cf6a`,`#79c2c6`]}},campfire:{bg:`#15131f`,desk:`#3d3a55`,art:{real:{tex:`ground`,sheet:`#e3decb`,fibre:[222,218,200]},paper:{tex:`grain`,sheet:`#6f9457`,fibre:[214,232,204],tufts:!0}},floor:{base:`kraft`,baseTint:`#6b5540`,sheet:`#b98f5c`,fibre:[236,214,180],line:`#fff3d6`,marks:`ring`,tapes:[`#d9743a`,`#8a5a34`,`#d9743a`,`#8a5a34`]}},office:{bg:`#5d626c`,desk:`#b6bcc8`,floor:{base:`cardboard`,baseTint:`#c4c8d0`,sheet:`#4f7fa8`,fibre:[205,222,238],line:`#fff`,marks:`grid`,tapes:[`#f0cf6a`,`#d7dbe2`,`#f0cf6a`,`#d7dbe2`]}},plate:{bg:`#241d18`,desk:`#7a5c44`,floor:{base:`cardboard`,baseTint:`#8f7c66`,tex:`paper`,sheet:`#e3d3ae`,fibre:[244,236,214],line:`#3b2a1e`,marks:`plate`,corners:`mount`,tapes:[]}}},yp=[{id:`real`,name:`Real materials`},{id:`paper`,name:`Cut paper and crayon`}],bp=`real`;function xp(e){bp=yp.some(t=>t.id===e)?e:`real`}function Sp(e){let t=vp[e]??vp.classroom;return t.art?{...t,floor:{...t.floor,...t.art[bp]}}:t}var Cp=[{id:`ripsticker`,name:`Sticker with a ripped edge`},{id:`fold`,name:`Fold and rip`},{id:`tight`,name:`Tight torn edge`},{id:`sticker`,name:`Clean sticker`},{id:`scissor`,name:`Scissor cut`},{id:`foldphoto`,name:`Fold and rip, photo kept`},{id:`rough`,name:`Rough rip`}],wp=`ripsticker`;function Tp(e){wp=Cp.some(t=>t.id===e)?e:`ripsticker`}var Ep=[{id:`white`,name:`White paper`},{id:`photo`,name:`Photo background`},{id:`kraft`,name:`Kraft paper`}],Dp=`white`;function Op(e){Dp=Ep.some(t=>t.id===e)?e:`white`}var kp=new Set([`ripsticker`,`fold`,`tight`,`sticker`,`scissor`]);function Ap([e,t,n]){e/=255,t/=255,n/=255;let r=Math.max(e,t,n),i=Math.min(e,t,n),a=(r+i)/2,o=r-i;if(!o)return[0,0,a];let s=o/(1-Math.abs(2*a-1));return[(r===e?((t-n)/o+6)%6:r===t?(n-e)/o+2:(e-t)/o+4)/6,s,a]}function jp([e,t,n]){let r=(1-Math.abs(2*n-1))*t,i=r*(1-Math.abs(e*6%2-1)),a=n-r/2,o=Math.floor(e*6)%6,[s,c,l]=[[r,i,0],[i,r,0],[0,r,i],[0,i,r],[i,0,r],[r,0,i]][o];return[(s+a)*255,(c+a)*255,(l+a)*255]}var Mp=new WeakMap;function Np(e){let t=Mp.get(e.img);if(t)return t;let n=U(48,48),r=U(48,48);W(n).drawImage(e.img,0,0,48,48),W(r).drawImage(_p(e).canvas,0,0,48,48);let i=W(n).getImageData(0,0,48,48).data,a=W(r).getImageData(0,0,48,48).data,o=e=>{let t=0,n=0,r=0,a=0;for(let o=0;o<2304;o++)i[o*4+3]>200&&e(o)&&(t+=i[o*4],n+=i[o*4+1],r+=i[o*4+2],a++);return a?[t/a,n/a,r/a,a]:null},s=o(e=>a[e*4+3]<40);if((!s||s[3]<92.16)&&(s=o(e=>{let t=e%48,n=e/48|0;return t<2||n<2||t>=46||n>=46})),!s)t=[247,244,236];else{let[e,n,r]=Ap(s);t=jp([e,Math.min(n*.6,.42),.7+.2*r])}return Mp.set(e.img,t),t}function Pp(e,t,n,r){let i=e.width,a=e.height,o=W(e),s=o.getImageData(0,0,i,a),c=s.data,l=fp(n*9+1),u=fp(n*9+2),d=fp(n*9+3),f=fp(n*9+4),p=.1*l(.37);for(let e=0;e<i;e++){let n=t+(e-i/2)*p+5*l(e/38)+1.7*u(e/6.5)+.7*d(e/2.1),o=r*Yf(.9+1.2*f(e/30),.1,2.3);for(let t=Math.max(0,Math.floor(n-o-4));t<a;t++){let r=(t*i+e)*4;if(!c[r+3])continue;let a=n-t,s=Yf(a*.85+.5);if(a<.3&&a>-2.4){let n=d(e*.83+t*1.37);n>.2&&(s=Math.max(s,Yf((n-.2)*1.5)*(1+a/2.4)*.7))}if(s<=.004){c[r+3]=0;continue}let l=Yf((a-o)*.8+.5),u=.962+.038*d(e/2.1+t*.7);c[r]=250*u*(1-l)+c[r]*l,c[r+1]=248*u*(1-l)+c[r+1]*l,c[r+2]=241*u*(1-l)+c[r+2]*l,c[r+3]*=s}}o.putImageData(s,0,0)}function Fp(e,t,n,r,i=Dp){let a=e.width,o=e.height,s=W(e),c=s.getImageData(0,0,a,o),l=c.data,u=gf(r*29+1),[d,f]=e.toLocal(0,0),[p,m]=e.toLocal(1,1),h=U(a,o);W(h).drawImage(t,d,f,p-d,m-f);let g=W(h).getImageData(0,0,a,o).data,_=W(U(a,o));if(i===`kraft`)ip(_,`kraft`,a,o,{scale:.6,r:u}),_.fillStyle=`rgba(255,240,215,.2)`,_.fillRect(0,0,a,o);else if(i===`construction`)ip(_,`grain`,a,o,{scale:.5,r:u,color:gm[r%gm.length]});else if(i===`graph`){ip(_,`paper`,a,o,{scale:.6,r:u,color:`#f6f9fc`});let e=Math.max(5,Math.round(Math.max(a,o)/30));_.lineWidth=Math.max(1,e/7);for(let t of[0,1])for(let n=0,i=r*3%e;i<(t?o:a);i+=e,n++)_.strokeStyle=n%5?`rgba(60,120,200,.5)`:`rgba(40,95,185,.85)`,_.beginPath(),t?(_.moveTo(0,i+.5),_.lineTo(a,i+.5)):(_.moveTo(i+.5,0),_.lineTo(i+.5,o)),_.stroke()}else ip(_,`paper`,a,o,{scale:.6,r:u,color:`rgb(${Np(n).map(Math.round)})`});let v=_.getImageData(0,0,a,o).data,y=new Uint8Array(a*o);for(let e=0;e<a*o;e++)y[e]=+(l[e*4+3]>110);let b=Rp(y,a,o),x=fp(r*29+2),S=fp(r*29+3),C=Math.max(3,Math.max(a,o)*.016);for(let e=0;e<o;e++)for(let t=0;t<a;t++){let n=e*a+t,r=n*4,i=l[r+3];if(!i)continue;let o=l[r],s=l[r+1],c=l[r+2],u=Math.min(o,s,c),d=Math.max(o,s,c),f=b[n],p=1-g[r+3]/255;if(u>205&&d-u<26&&f<C*1.8+1&&(p=1),p<.02)continue;let m=Math.min(1.03,(o+s+c)/741),h=C*(.75+.55*x(t/8+e/19)+.3*S(e/6-t/23)),_=Math.max(Yf(1-f/Math.max(1,h)),+(i<215))*.66;for(let e=0;e<3;e++){let t=v[r+e]*m,n=t+([252,250,244][e]-t)*_;l[r+e]=l[r+e]+(n-l[r+e])*p}}s.putImageData(c,0,0)}function Ip(e,t,n,r=`whole`){let{canvas:i,box:a}=_p(e),o=Qf(e.img),s=$f(e.img),c=a.w*o,l=a.h*s,u=r===`top`&&c/l<1,d=(a.y+a.h*.53)*s,f=.06*Math.max(c,l),p=Math.max(0,a.x*o-f),m=Math.max(0,a.y*s-f),h=Math.min(o,(a.x+a.w)*o+f),g=u?Math.min(s,d+l*.08):Math.min(s,(a.y+a.h)*s+f),_=h-p,v=g-m,y=Math.min(1,n*1.5/Math.max(_,v)),b=Math.max(8,Math.round(_*y)),x=Math.max(8,Math.round(v*y)),S=U(b,x),C=U(b,x),w=W(S);w.imageSmoothingQuality=`high`,w.drawImage(e.img,p,m,_,v,0,0,b,x),W(C).drawImage(i,p/o*i.width,m/s*i.height,_/o*i.width,v/s*i.height,0,0,b,x);let T=Math.max(5,n*.04),E=Dp===`white`?hm[_m]??null:Dp,D=Dp===`white`&&E?1.9:1,O=Math.round(n*.8),k=wp===`ripsticker`?Af(S,C,{seed:t,size:O,margin:Math.max(3,n*.022)*D,ragged:.95,fibre:.7}):wp===`tight`?Af(S,C,{seed:t,size:O,margin:Math.max(4,n*.035)}):wp===`sticker`?Af(S,C,{seed:t,size:O,margin:Math.max(2,n*.016)*D,ragged:.4,fibre:0}):wp===`scissor`?Nf(S,C,{seed:t,size:O,margin:Math.max(4,n*.035)*(D>1?1.4:1),fill:`paper`,thickness:2}):wp===`rough`?kf(S,{seed:t,size:O,rim:O*.02,ragged:2.4}):(e=>If(S,C,{seed:t,size:O,margin:T,fill:e,maxPoints:9,rim:Math.max(2,n*.014),ragged:1.3,fibre:1}))(wp===`foldphoto`?`photo`:`paper`);return u&&Pp(k,k.toLocal(0,(d-m)/v)[1],t,Math.max(2,n*.014)),E&&kp.has(wp)&&Fp(k,C,e,t,E),_m===`plate`&&ym(k,n),k.headPart=u?`top`:`whole`,{cut:k,mask:C,crop:{x0:p,y0:m,cw:_,ch:v,sw:o,sh:s}}}function Lp(e,{seed:t=1,size:n=256,part:r=`whole`,eyes:i=!1,mouth:a=!0}={}){qf();let{cut:o,mask:s,crop:c}=Ip(e,t,n,r),l={eyes:[],layout:`none`};if(i){let[n,r]=o.toLocal(0,0),[i,u]=o.toLocal(1,1),d=U(o.width,o.height);W(d).drawImage(s,n,r,i-n,u-r);let f=Array.isArray(e.eyes)&&e.eyes.length===2?e.eyes.map(([e,t])=>o.toLocal((e*c.sw-c.x0)/c.cw,(t*c.sh-c.y0)/c.ch)):null;zp(o,d,{size:Math.max(o.width,o.height),seed:t,r:gf(t*31+5),mouth:a,info:l,own:f})}let u=up(o,n),d=u.width/o.width,f=dp(u),p=up(f,n),m=p.width/f.width;p.headPart=o.headPart;let h=l.eyes.map(e=>[(e.x*d+f.shift[0])*m/p.width,(e.y*d+f.shift[1])*m/p.height]);p.eyes=l.eyes.map((e,t)=>({x:h[t][0],y:h[t][1],r:e.r*d*m/p.height}));let g=null,_=(e,t)=>{g??=W(p).getImageData(0,0,p.width,p.height).data;let n=Math.round(e*(p.width-1)),r=Math.round(t*(p.height-1));return n>=0&&r>=0&&n<p.width&&r<p.height&&g[(r*p.width+n)*4+3]>90};return p.edge=e=>{for(let t=0;t<1;t+=1/p.height)for(let n of t?[e+t,e-t]:[e])if(!(n<0||n>1)){for(let e=1;e>=0;e-=1/p.width)if(_(e,n))return[e-.5,n]}return[.4,e]},p.spot=()=>{let e=[...h];h.length===2&&e.push([(h[0][0]+h[1][0])/2,Math.max(h[0][1],h[1][1])+.12]);let t=null,n=-1;for(let r=.2;r<=.82;r+=.06)for(let i=.14;i<=.86;i+=.06){if(![[0,0],[.07,0],[-.07,0],[0,.07],[0,-.07]].every(([e,t])=>_(i+e,r+t)))continue;let a=e.length?Math.min(...e.map(([e,t])=>Math.hypot((i-e)*(p.width/p.height),r-t))):1-Math.hypot(i-.5,r-.45);a>n&&(n=a,t=[i-.5,r])}return t},p}function Rp(e,t,n){let r=new Float32Array(t*n);for(let i=0;i<t*n;i++)r[i]=e[i]?1e6:0;let i=(e,i)=>e<0||i<0||e>=t||i>=n?0:r[i*t+e];for(let e=0;e<n;e++)for(let n=0;n<t;n++){let a=e*t+n;r[a]&&(r[a]=Math.min(r[a],i(n-1,e)+1,i(n,e-1)+1,i(n-1,e-1)+1.414,i(n+1,e-1)+1.414))}for(let e=n-1;e>=0;e--)for(let n=t-1;n>=0;n--){let a=e*t+n;r[a]&&(r[a]=Math.min(r[a],i(n+1,e)+1,i(n,e+1)+1,i(n+1,e+1)+1.414,i(n-1,e+1)+1.414))}return r}function zp(e,t,{size:n,seed:r,r:i,mouth:a,info:o,own:s=null}){let c=Math.min(1,96/Math.max(t.width,t.height)),l=Math.max(4,Math.round(t.width*c)),u=Math.max(4,Math.round(t.height*c)),d=U(l,u);W(d).drawImage(t,0,0,l,u);let f=W(d).getImageData(0,0,l,u).data,p=new Uint8Array(l*u),m=u,h=0;for(let e=0;e<l*u;e++)if(f[e*4+3]>127){p[e]=1;let t=e/l|0;t<m&&(m=t),t>h&&(h=t)}if(h<m)return;let g=Rp(p,l,u),_=(e,t)=>e<0||t<0||e>=l||t>=u?0:g[Math.round(t)*l+Math.round(e)]||0,v=u/l>1.6,y=v?.3:.4,b=v?.9:.55,x=l/2,S=u/2,C=-1;for(let e=m;e<=h;e++)for(let t=0;t<l;t++){let n=g[e*l+t];if(!n)continue;let r=n*(1-b*Math.abs((e-m)/Math.max(1,h-m)-y));r>C&&(C=r,x=t,S=e)}let w=_(x,S),T=n*c,E=(e,t,n,r)=>{if(_(e,t)>=n)return[e,t];let i=e,a=t,o=1e9,s=x,c=S,l=0;for(let u=Math.floor(t-r);u<=t+r;u++)for(let d=Math.floor(e-r);d<=e+r;d++){let r=_(d,u);if(r<=0)continue;let f=Math.hypot(d-e,u-t);r>=n&&f<o&&(o=f,i=d,a=u),r>l&&(l=r,s=d,c=u)}return o<1e9?[i,a]:[s,c]},D=Yf(w*.42,T*.05,T*.12),O,k=s?.map(([e,t])=>[e*c,t*c]);if(k&&k.every(([e,t])=>_(e,t)>0))o.layout=`own`,O=k,D=Yf(Math.hypot(k[0][0]-k[1][0],k[0][1]-k[1][1])*.5,T*.055,T*.13);else if(D*2.05<=w*1.3){o.layout=`side-by-side`;let e=D*1.08;S=Math.max(S,m+D*1.4),O=[E(x-e,S+i.range(-.15,.15)*D,D*.55,w+2),E(x+e,S+i.range(-.15,.15)*D,D*.55,w+2)]}else o.layout=`stacked`,D=Yf(w*.8,T*.05,T*.095),O=[E(x,S-D*1.12,Math.min(w*.6,D*.5),D*2),E(x,S+D*1.12,Math.min(w*.6,D*.5),D*2)];let A=W(e);if(a&&o.layout===`side-by-side`){let e=(O[0][1]+O[1][1])/2+D*1.75,t=(O[0][0]+O[1][0])/2;if(_(t,e)>D*.35&&_(t-D,e-D*.2)>0&&_(t+D,e-D*.2)>0){let a=e=>e/c,s=D*i.range(.8,1.05);pp(A,[[a(t-s),a(e-D*.28)],[a(t-s*.35),a(e+D*.16)],[a(t+s*.4),a(e+D*.12)],[a(t+s),a(e-D*.34)]],{seed:r+3,width:Math.max(2,n*.013),wobble:.5,redo:.3}),o.mouth=!0}}O.forEach(([e,t],n)=>{let r=D*(n?.84:1)/c,a=e/c,s=t/c;A.save(),A.translate(a,s),A.rotate(i.range(-1.3,1.3)),A.shadowColor=`rgba(25,15,5,.45)`,A.shadowBlur=Math.max(1.5,r*.18),A.shadowOffsetX=r*.06,A.shadowOffsetY=r*.12,A.drawImage(n?Hf.eye2:Hf.eye1,-r,-r,r*2,r*2),A.restore(),o.eyes.push({x:a,y:s,r,onSubject:_(e,t)>0})})}function Bp(e,{seed:t=1,size:n=224,mouth:r=!0,eyes:i=!0}={}){qf();let a=gf(t*31+5),{cut:o,mask:s}=Ip(e,t,n),[c,l]=o.toLocal(0,0),[u,d]=o.toLocal(1,1),f=U(o.width,o.height);W(f).drawImage(s,c,l,u-c,d-l);let p=W(f).getImageData(0,0,f.width,f.height).data,m=0,h=0,g=0;for(let e=0;e<f.height;e+=2)for(let t=0;t<f.width;t+=2)p[(e*f.width+t)*4+3]>127&&(m++,h+=t,g+=e);let _=0,v=1;if(m>20){let t=h/m,n=g/m,r=0,i=0,a=0;for(let e=0;e<f.height;e+=2)for(let o=0;o<f.width;o+=2)if(p[(e*f.width+o)*4+3]>127){let s=o-t,c=e-n;r+=s*s,i+=c*c,a+=s*c}let o=.5*Math.atan2(2*a,r-i),s=r+i,c=r*i-a*a,l=Math.sqrt(Math.max(0,s*s/4-c));if(v=Math.sqrt((s/2+l)/Math.max(1e-6,s/2-l)),v>1.25&&!_p(e).empty){for(_=Math.PI/2-o;_>Math.PI/2;)_-=Math.PI;for(;_<=-Math.PI/2;)_+=Math.PI;if(Math.abs(_)>1.05){let e=Math.cos(o),r=Math.sin(o),i=0;for(let a=0;a<f.height;a+=2)for(let o=0;o<f.width;o+=2)if(p[(a*f.width+o)*4+3]>127){let s=(o-t)*e+(a-n)*r;i+=s*s*s}Math.sin(o+_)<0==i>0&&(_+=_>0?-Math.PI:Math.PI)}}}let y=e=>{let t=Math.abs(Math.cos(_)),n=Math.abs(Math.sin(_)),r=Math.ceil(e.width*t+e.height*n)+2,i=Math.ceil(e.width*n+e.height*t)+2,a=U(r,i),o=W(a);return o.imageSmoothingQuality=`high`,o.translate(r/2,i/2),o.rotate(_),o.drawImage(e,-e.width/2,-e.height/2),o.setTransform(1,0,0,1,0,0),a},b=_?y(o):o,x=_?y(f):f;if(Math.min(1,n/Math.max(b.width,b.height))<1){b=up(b,n);let e=U(b.width,b.height);W(e).drawImage(x,0,0,e.width,e.height),x=e}let S={rotation:_,elongation:v,eyes:[],layout:`none`};i&&m>20&&zp(b,x,{size:n,seed:t,r:a,mouth:r,info:S});let C=dp(b),w=up(C,n),T=w.width/C.width;return S.eyes.forEach(e=>{e.x=(e.x+C.shift[0])*T,e.y=(e.y+C.shift[1])*T,e.r*=T}),w.info=S,w}function Vp(e,t,n,r=150){let i=U(r,r),a=W(i),o=r/2;a.translate(o,o),n(a),a.setTransform(1,0,0,1,0,0);let s=lp(i,o,o);return{name:e,canvas:s.canvas,pivot:s.pivot,at:t}}var G=e=>e*128;function Hp(e,t,n={}){let r=gf(n.seed||1),i=Math.ceil(t+8),a=Math.ceil(e+8),o=U(i,a),s=W(o),c=t/2,l=i/2,u=[];for(let e=Math.PI;e<=2*Math.PI+.01;e+=Math.PI/7)u.push([l+Math.cos(e)*c*r.range(.96,1.02),4+c+Math.sin(e)*c*r.range(.94,1.02)]);for(let t=4+c+10;t<4+e-c;t+=10)u.push([l+c+r.range(-.5,.5),t]);for(let t=0;t<=Math.PI+.01;t+=Math.PI/7)u.push([l+Math.cos(t)*c*r.range(.96,1.02),4+e-c+Math.sin(t)*c*r.range(.94,1.02)]);for(let t=4+e-c-10;t>4+c;t-=10)u.push([l-c+r.range(-.5,.5),t]);let d=U(i,a),f=W(d);if(ip(f,`wood`,i,a,{scale:.3,r,rot:90}),f.fillStyle=`rgba(252,236,204,.5)`,f.fillRect(0,0,i,a),(n.gold||n.tint)&&(f.globalCompositeOperation=`multiply`,f.fillStyle=n.gold?`#f3c63f`:n.tint,f.fillRect(0,0,i,a),f.globalCompositeOperation=`source-over`),s.save(),np(s,u),s.clip(),s.drawImage(d,0,0),n.gold)for(let t=0;t<e*.7;t++){s.save(),s.translate(l+r.range(-c,c),4+r.range(0,e)),s.rotate(r()*3),s.fillStyle=r.pick([`rgba(255,250,210,.9)`,`rgba(255,255,255,.85)`,`rgba(190,130,20,.7)`,`rgba(255,225,120,.9)`]);let t=r.range(.7,1.8);s.fillRect(-t/2,-t/2,t,t*r.range(.6,1.2)),s.restore()}if(s.restore(),np(s,u),s.strokeStyle=`rgba(95,62,28,.5)`,s.lineWidth=1,s.stroke(),n.gold){let t=[`#e0417a`,`#35b0e6`,`#62d36a`,`#f4f4ff`,`#b05ce0`];for(let n=4+e*.36,i=0;n<4+e-c;n+=e*r.range(.13,.18),i++){let e=l+r.range(-c*.25,c*.25),a=c*r.range(.42,.58),o=Zf(rp(a,a,6,r,.1),e,n);s.save(),s.shadowColor=`rgba(40,20,0,.5)`,s.shadowBlur=1.5,s.shadowOffsetY=1,s.fillStyle=t[i%t.length],np(s,o),s.fill(),s.restore(),s.fillStyle=`rgba(255,255,255,.75)`,np(s,[o[0],o[1],[e,n]]),s.fill(),s.fillStyle=`rgba(0,0,30,.2)`,np(s,[o[3],o[4],[e,n]]),s.fill()}}return o}function Up(){return _m===`campfire`?(e,t,n)=>{e.save(),e.globalAlpha=.55,e.globalCompositeOperation=`multiply`,ip(e,`kraft`,t,n,{scale:.5}),e.restore(),e.fillStyle=`rgba(255,232,196,.2)`,e.fillRect(0,0,t,n)}:_m===`office`?(e,t,n)=>{e.save(),e.lineWidth=1;for(let r of[0,1])for(let i=3.5,a=0;i<(r?n:t);i+=6,a++)e.strokeStyle=a%5?`rgba(255,255,255,.34)`:`rgba(255,255,255,.7)`,e.beginPath(),r?(e.moveTo(0,i),e.lineTo(t,i)):(e.moveTo(i,0),e.lineTo(i,n)),e.stroke();e.restore()}:_m===`plate`?(e,t,n)=>{e.save(),e.fillStyle=`rgba(241,226,189,.3)`,e.fillRect(0,0,t,n),e.strokeStyle=`rgba(59,42,30,.42)`,e.lineWidth=.8,e.beginPath();for(let r=-n;r<t;r+=4.5)e.moveTo(r,0),e.lineTo(r+n,n);e.stroke(),e.restore()}:null}var Wp=(e={})=>{let t=Up();return t?{...e,decorate:(n,r,i,a,o,s)=>{e.decorate?.(n,r,i,a,o,s),t(n,r,i)}}:e},Gp=(e,t)=>(n,r,i,a={})=>ap(Xf(n,e,.9),Wp({tex:`grain`,color:r,scale:.4,seed:t*7+i,bow:1.1,thick:1,sideShade:`rgba(40,28,16,.45)`,...a}));function Kp(e,t,n,r,i,a,o,s,c,l,u,d){let f=Vp(r,i,i=>{i.rotate(s),op(i,n([[-o/2,-o*.55],[o/2,-o*.55],[o*.46,a],[-o*.46,a]],c,d),0,0),u===`foot`?op(i,n([[-o*.62,a-o*.5],[o*.62,a-o*.5],[o*.78,a+o*.1],[-o*.78,a+o*.1]],l,d+20),(r===`legL`?-1:1)*o*.22,0):op(i,ap(Zf(rp(o*.62,o*.62,8,e,.08),0,a),Wp({tex:`grain`,color:l,scale:.4,seed:t*7+d+20,thick:1})),0,0),mp(i,e.range(-.5,.5),e.range(-.5,.5),e)});return f.tip=[i[0]+Math.sin(-s)*a/128,i[1]-Math.cos(s)*a/128],f}var qp=(e,t)=>(n,r,i={})=>pp(n,r,{seed:e.int(1,1e6),width:t,wobble:1,...i});function Jp(e,t,n,r,i,a,o=null){let s=qp(e,t),c=Vp(n,i,n=>{s(n,Xf([[0,0],[r*2,a*.5],[+r,a-1]],e,1.6));let i=Zf(rp(G(.072),G(.034),8,e,.06),r*G(.05),a+G(.012));o&&(n.save(),np(n,i),n.clip(),n.drawImage(Rf(Hf.crayonFill,o,G(.2),G(.12),{rot:e.range(-.4,.4)}),r*G(.05)-G(.1),a-G(.045)),n.restore()),s(n,i,{closed:!0,width:t*.85,redo:.15,wobble:.6})});return c.tip=[i[0]+r*1/128,i[1]-a/128],c}function Yp(e,t,n,r,i,a,o,s=null){let c=qp(e,t),l=Vp(n,i,n=>{if(c(n,Xf([[0,0],[a*.55,o*.42+r*2],[a,o]],e,1.6)),s){let i=Zf(rp(G(.05),G(.045),8,e,.07),a,o);n.save(),np(n,i),n.clip(),n.drawImage(Rf(Hf.crayonFill,s,G(.14),G(.14),{rot:e.range(-.4,.4)}),a-G(.07),o-G(.07)),n.restore(),c(n,i,{closed:!0,width:t*.85,redo:.15,wobble:.6}),c(n,[[a-G(.01),o-G(.045)],[a+r*G(.012),o-G(.075)]],{width:t*.8,redo:0,wobble:.3})}else for(let[i,s]of[[r*9,7],[r*2,11],[-r*5,8]])c(n,[[a,o],[a+i+e.range(-1.5,1.5),o+s+e.range(-1.5,1.5)]],{width:t*.8,redo:0,wobble:.4})});return l.tip=[i[0]+a/128,i[1]-o/128],l}function Xp(e,{color:t=Bf[0],seed:n=1,skin:r=`plain`}={}){qf();let i=gf(n*17+3),a=[];if(e===`stick`){let o=G(.84),s=G(.15),c=[0,.72],l=Hp(o,s,{seed:n,gold:r===`gold`});return a.push(Vp(`stick`,[0,0],e=>{e.save(),e.rotate(i.range(-.03,.03)),e.drawImage(l,-l.width/2,-l.height+4),e.restore(),op(e,hp(G(.34),tp(t,.12),n+2,G(.095)),i.range(-2,2),-G(.7),{rot:i.range(-.2,.2),shadow:{blur:1.5,dx:0,dy:1,a:.3}}),r!==`gold`&&op(e,hp(G(.2),tp(t,.12),n+3,G(.07)),i.range(-1,1),-G(.2),{rot:i.range(-.5,.5),shadow:{blur:1,dx:0,dy:1,a:.25}})},190)),{style:e,height:c[1],parts:a,neck:c,hand:[.3,.46]}}if(e===`doll`){let r=tp(t,-.28),o=`#f3e3c4`,s=`#3a342f`,c=[0,.71],l=Gp(i,n),u=(e,t,a,o,s,c,u,d)=>Kp(i,n,l,e,t,a,o,s,r,c,u,d),d=.3,f=.645,p=G(.285),m=G(.33);return a.push(Vp(`torso`,[0,.26],e=>{let n=G(.3),r=G(.37),i=G(.48);op(e,l([[-n/2,-i],[n/2,-i],[r/2,0],[-r/2,0]],t,1,{decorate:(e,n,r)=>{e.drawImage(Rf(Hf.crayonStrokes,tp(t,.45),n*1.4,r*.3,{zoom:1}),-n*.2,r*.3)}}),0,0)})),a.push(u(`legL`,[-.085,d],p,G(.105),.03,s,`foot`,2)),a.push(u(`legR`,[.085,d],p,G(.105),-.03,s,`foot`,3)),a.push(u(`armL`,[-.165,f],m,G(.088),.2,o,`hand`,4)),a.push(u(`armR`,[.165,f],m,G(.088),-.2,o,`hand`,5)),{style:e,height:c[1],parts:a,neck:c,hand:a[4].tip}}if(e===`doodle`){let n=G(.034),r=[0,.7],o=(e,t,r={})=>pp(e,t,{seed:i.int(1,1e6),width:n,wobble:1,...r});a.push(Vp(`torso`,[0,.27],e=>{let n=-G(.225),r=G(.165),a=G(.225);e.save(),np(e,Zf(rp(r*.9,a*.9,11,i,.1),i.range(-3,4),n+i.range(-2,4))),e.clip(),e.drawImage(Rf(Hf.crayonFill,t,r*2.4,a*2.4,{rot:i.range(-.5,.5)}),-r*1.2,n-a*1.2),e.restore(),o(e,Zf(rp(r,a,9,i,.07),0,n),{closed:!0})}));let s=(e,t)=>Jp(i,n,e,t,[t*.075,.3],G(.275)),c=(e,t)=>Yp(i,n,e,t,[t*.15,.6],t*G(.1),G(.3));return a.push(s(`legL`,-1),s(`legR`,1),c(`armL`,-1),c(`armR`,1)),{style:e,height:r[1],parts:a,neck:r,hand:a[4].tip}}throw Error(`paperkit: unknown body style `+e)}function Zp(e,{color:t=Bf[0],seed:n=1,skin:r=`plain`}={}){qf();let i=gf(n*37+5),a=[],o=.3,s=[.3,.62];if(e===`stick`){let c=Hp(G(.62),G(.15),{seed:n,gold:r===`gold`});return a.push(Vp(`stick`,[0,0],e=>{e.save(),e.rotate(i.range(-.03,.03)),e.drawImage(c,-c.width/2,-c.height+4),e.restore(),op(e,hp(G(.3),tp(t,.12),n+2,G(.09)),i.range(-1,1),-G(.17),{rot:i.range(-.4,.4),shadow:{blur:1,dx:0,dy:1,a:.25}})},190)),{style:e,parts:a,hips:[[0,o],[0,o]],shoulder:s,hand:[.5,.42]}}let c=[[-.11,.32999999999999996],[.11,.32999999999999996]],l=.45;if(e===`doll`){let e=Gp(i,n),r=tp(t,-.1),o=(r,a,o,s)=>Kp(i,n,e,r,a,G(.3),G(.115),o,t,`#3a342f`,`foot`,s);a.push(o(`legL`,c[0],.04,2),o(`legR`,c[1],-.04,3)),a.push(Kp(i,n,e,`armR`,s,G(l),G(.098),-1,r,`#f3e3c4`,`hand`,5))}else if(e===`doodle`){let e=G(.034);a.push(Jp(i,e,`legL`,-1,c[0],G(.29),t),Jp(i,e,`legR`,1,c[1],G(.29),t)),a.push(Yp(i,e,`armR`,1,s,G(l)*Math.sin(1),G(l)*Math.cos(-1),t))}else throw Error(`paperkit: unknown body style `+e);return{style:e,parts:a,hips:c,shoulder:s,hand:a[2].tip}}function Qp(e=.6,{seed:t=1}={}){return qf(),Hp(G(e),G(.085),{seed:t+9})}function $p(e,{seed:t=1}={}){qf();let n=gf(t*13+1),r=U(144,144),i=W(r);op(i,ap(rp(63,63,18,n,.022),Wp({tex:`grain`,color:e,scale:.5,seed:t,bow:2.2,thick:2,sideShade:`rgba(40,28,16,.45)`})),72,71);let a=U(144,144);return zf(W(a),Zf(rp(47.36,47.36,12,n,.035),72,72),{seed:t+1,width:6.5,color:`#fff`,wobble:1.6,closed:!0,passes:2}),sp(a,n,1),i.globalAlpha=.92,i.drawImage(a,0,0),i.globalAlpha=1,r.margin=8,r}function em({w:e=22,h:t=12,px:n=64,seed:r=1,margin:i=1,look:a={}}={}){qf();let o={...vp.classroom.floor,...a},s=gf(r*11+7),c=n/64,l=i*n,u=Math.round(e*n+l*2),d=Math.round(t*n+l*2),f=U(u,d),p=W(f);p.drawImage(Hf[o.base],0,0,u,d),p.globalCompositeOperation=`multiply`,p.fillStyle=o.baseTint,p.fillRect(0,0,u,d),p.globalCompositeOperation=`source-over`,op(p,ap(Xf([[0,0],[e*n,0],[e*n,t*n],[0,t*n]],s,1.5*c),{tex:o.tex??`grain`,color:o.sheet,scale:.85*c,edge:`torn`,rim:2.4*c,ragged:2.2*c,fibre:o.fibre,seed:r}),l,l,{shadow:{blur:4*c,dx:+c,dy:2.5*c,a:.38}});let m=U(u,d),h=W(m),g=(e,t={})=>zf(h,e.map(([e,t])=>[l+e*n,l+t*n]),{seed:s.int(1,1e6),width:6.5*c,color:o.line,wobble:2.2*c,passes:2,...t}),_=.35;if(o.marks!==`plate`){if(g([[.14999999999999997,_],[e*.33,.38],[e*.66,.31999999999999995],[e-_+.25,_]]),g([[.24999999999999997,t-_],[e*.4,t-_-.04],[e-_+.2,t-_+.02]]),g([[_,.14999999999999997],[.38,t*.5],[_,t-_+.2]]),g([[e-_,.19999999999999998],[e-_-.03,t*.5],[e-_,t-_+.25]]),o.marks===`pitch`&&g([[e/2,.24999999999999997],[e/2+.05,t*.5],[e/2-.02,t-_+.1]]),o.marks===`grid`){for(let n=1;n<e;n++)g([[n,_],[n,t-_]],{width:1.5*c,wobble:.25*c,passes:1,color:`rgba(255,255,255,.5)`});for(let n=1;n<t;n++)g([[_,n],[e-_,n]],{width:1.5*c,wobble:.25*c,passes:1,color:`rgba(255,255,255,.5)`})}let n=[];for(let r=0;r<14;r++){let i=r/14*6.283+.3,a=t*.265*s.range(.97,1.03);n.push([e/2+Math.cos(i)*a,t/2+Math.sin(i)*a])}if(o.marks!==`grid`&&g(n,{closed:!0}),o.tufts)for(let n=0;n<70;n++){let n=s.range(.5,e-.5),r=s.range(.5,t-.5);for(let e=0;e<s.int(2,3);e++)g([[n+e*.09,r],[n+e*.09+s.range(-.05,.05),r-s.range(.12,.2)]],{width:2.6*c,wobble:.4*c,passes:1,color:`#3f6b36`})}}sp(m,s,1.5*c),p.globalAlpha=.9,p.drawImage(m,0,0),p.globalAlpha=1,o.marks===`plate`&&xm(p,{w:e,h:t,px:n,m:l,k:c,r:s,seed:r,ink:o.line});let v=o.tapes;return o.corners!==`mount`&&[[l,l,-.78],[l+e*n,l,.78],[l,l+t*n,.78],[l+e*n,l+t*n,-.78]].forEach(([e,t,i],a)=>op(p,hp(1.9*n,v[(a+r)%4],r+20+a,.5*n),e+s.range(-3,3)*c,t+s.range(-3,3)*c,{rot:i+s.range(-.1,.1),shadow:{blur:2*c,dx:0,dy:+c,a:.3}})),{canvas:f,margin:i}}var tm=`#3b2a1e`,nm=`"Baskerville","Hoefler Text","Palatino","Times New Roman",serif`,rm=[`fern`,`mushroom`,`beetle`,`butterfly`,`nautilus`,`peyote`,`ginkgo`,`dragonfly`],im={fern:`Dryopteris filix-mas`,mushroom:`Amanita muscaria`,beetle:`Lucanus cervus`,butterfly:`Vanessa cardui`,nautilus:`Nautilus pompilius`,peyote:`Lophophora williamsii`,ginkgo:`Ginkgo biloba`,dragonfly:`Libellula depressa`},am=[`fern`,`foxglove`,`poppy`,`iris`,`lily`,`datura`,`monkshood`,`cactus1`,`cactus2`,`cereus`,`peyote`,`mushroom`,`pineapple`,`cassava`,`banana`,`beetle`,`swallowtail`,`nautilus`,`dragonfly`],om=[`arum`,`cattail`,`orchids`,`hummingbirds`,`treeferns`,`beetles`],sm={},cm=null,lm=!1;function um(e=`/plates/`){return cm??=Promise.all([...am.map(async t=>{sm[t]=await Gf(e+t+`.webp`)}),...om.map(async t=>{sm[`sheet-`+t]=await Gf(e+`sheet-`+t+`.jpg`)})]).then(()=>(lm=!0,!0))}var dm=()=>lm,fm=e=>sm[e]??null,pm=[[`beetle`,`Lucanus cervus`],[`swallowtail`,`Papilio machaon`],[`nautilus`,`Nautilus pompilius`],[`mushroom`,`Amanita muscaria`],[`peyote`,`Lophophora williamsii`],[`dragonfly`,`Libellula depressa`],[`cactus2`,`Echinocactus`],[`lily`,`Lilium martagon`]],mm=[[`fern`,`Athyrium filix-femina`,1.95,4.75,3.1,-.1],[`monkshood`,`Aconitum napellus`,2.45,1.75,1.9,.06],[`mushroom`,`Amanita muscaria`,6.65,2,1.7,.03],[`nautilus`,`Nautilus pompilius`,10.25,1.7,1.25,-.12],[`swallowtail`,`Papilio machaon`,14.35,1.75,1.45,.22],[`lily`,`Lilium martagon`,6.75,4.95,2.2,-.05],[`dragonfly`,`Libellula depressa`,10.35,3.65,1,.3],[`poppy`,`Papaver somniferum`,13.7,4.9,2.3,.05],[`foxglove`,`Digitalis purpurea`,15.75,5.75,2.9,-.04],[`iris`,`Iris pseudacorus`,2.75,8,2.3,.08],[`beetle`,`Lucanus cervus`,6.85,7.95,1.35,-.2],[`peyote`,`Lophophora williamsii`,10.2,8.5,.95,0],[`cactus2`,`Echinocactus ebenacanthus`,14.6,8.55,1.3,.04]],hm={classroom:`construction`,campfire:`kraft`,office:`graph`},gm=[`#f4d56e`,`#f3a9b9`,`#93c8ec`,`#f6b585`,`#c7b0ea`,`#f2f0e8`],_m=null;function vm(e){let t=_m;return _m=hm[e]||e===`plate`?e:null,t!==_m}function ym(e,t){let n=e.width,r=e.height,i=U(n,r),a=W(i),o=U(n,r),s=W(o),c=Math.max(1,t*.006);a.drawImage(e,0,0),a.globalCompositeOperation=`multiply`,a.fillStyle=`#f1e2bd`,a.fillRect(0,0,n,r),a.globalCompositeOperation=`destination-in`,a.drawImage(e,0,0);for(let t=0;t<8;t++)s.drawImage(e,Math.cos(t*.785)*c,Math.sin(t*.785)*c);s.globalCompositeOperation=`source-in`,s.fillStyle=`rgba(59,42,30,.9)`,s.fillRect(0,0,n,r);let l=W(e);l.save(),l.setTransform(1,0,0,1,0,0),l.globalCompositeOperation=`source-over`,l.clearRect(0,0,n,r),l.drawImage(o,0,0),l.drawImage(i,0,0),l.restore()}function bm(e,t,n,r,i,a=1,{ink:o=tm,root:s=!0}={}){let c=gf(a*53+5),l=Math.max(.6,i*.02);e.save(),e.translate(n,r),e.lineCap=`round`,e.lineJoin=`round`,e.strokeStyle=o;let u=(t,n)=>e.moveTo(t*i,n*i),d=(t,n,r,a)=>e.quadraticCurveTo(t*i,n*i,r*i,a*i),f=(t,n,r,a,o,s)=>e.bezierCurveTo(t*i,n*i,r*i,a*i,o*i,s*i),p=(t=1)=>{e.lineWidth=l*t,e.stroke()},m=t=>{e.save(),e.translate(c.range(-.02,.02)*i,c.range(-.02,.02)*i),e.fillStyle=t,e.fill(),e.restore()},h=(t,n=1)=>{e.beginPath(),t.forEach(([t,n],r)=>r?e.lineTo(t*i,n*i):u(t,n)),p(n)},g=(t,n,r,a,o=0)=>{e.beginPath(),e.ellipse(t*i,n*i,r*i,a*i,o,0,6.283)},_=(t,n,r)=>{g(t,n,r,r),e.fillStyle=o,e.fill()};if(t===`mushroom`){e.beginPath(),u(-.13,0),d(-.15,.5,-.2,.74),d(-.34,.9,0,.93),d(.34,.9,.2,.74),d(.15,.5,.13,0),e.closePath(),m(`rgba(238,226,196,.8)`),p(1.1);for(let e=0;e<7;e++)h([[.04+e*.012,.12+e*.1],[.13+e*.006,.16+e*.1]],.5);g(0,.3,.2,.05),m(`rgba(238,226,196,.9)`),p(.9),e.beginPath(),u(-.86,.06),f(-.8,-.92,.8,-.92,.86,.06),d(0,.26,-.86,.06),e.closePath(),m(`rgba(188,66,44,.62)`),p(1.3);for(let e=-6;e<=6;e++)h([[e*.12,.1+.05*(1-Math.abs(e)/6)],[e*.03,.05]],.45);for(let[t,n,r]of[[-.45,-.3,.09],[-.1,-.52,.1],[.3,-.38,.08],[.55,-.12,.07],[-.62,-.02,.06],[.05,-.18,.07]])g(t,n,r,r*.7),e.fillStyle=`rgba(250,244,226,.95)`,e.fill(),p(.6);for(let e=0;e<6;e++){let t=-.5+e*.2+c.range(-.04,.04);h([[t,.95],[t+c.range(-.05,.05),.8-c.range(0,.1)]],.6)}}else if(t===`fern`){let t=e=>.16*Math.sin(e*2.2)-.05,n=e=>.95-1.9*e;for(let r=1;r<=12;r++)for(let i of[-1,1]){let a=r/13,o=.56*Math.sin(Math.PI*a)**.7*(1-.35*a)+.07,s=t(a),c=n(a),l=s+i*o,f=c-o*.38,g=(s+l)/2,_=(c+f)/2,v=(f-c)*.3,y=-(l-s)*.3;e.beginPath(),u(s,c),d(g+v,_+y,l,f),d(g-v,_-y,s,c),m(`rgba(104,138,78,.55)`),p(.7),h([[s,c],[l,f]],.4)}e.beginPath(),u(t(0),n(0));for(let r=.05;r<=1.001;r+=.05)e.lineTo(t(r)*i,n(r)*i);p(1.4)}else if(t===`beetle`){for(let t of[-1,1])h([[t*.3,-.5],[t*.7,-.72],[t*.86,-.56]],1),h([[t*.44,.05],[t*.8,.1],[t*.95,.32]],1),h([[t*.38,.5],[t*.7,.72],[t*.78,.96]],1),h([[t*.08,-.86],[t*.22,-1],[t*.42,-.94]],.7),e.beginPath(),u(t*.1,-.82),d(t*.42,-1.12,t*.3,-.66),p(1.2);g(0,.22,.47,.62),m(`rgba(58,92,96,.62)`),p(1.3);for(let t of[-1,1])for(let n=1;n<=3;n++)e.beginPath(),u(t*.11*n,-.3),d(t*(.13*n+.09),.2,t*.08*n,.74),p(.45);h([[0,-.38],[0,.84]],.9),g(0,-.5,.36,.2),m(`rgba(84,66,50,.62)`),p(1.2),g(0,-.76,.17,.12),m(`rgba(84,66,50,.7)`),p(1.1)}else if(t===`butterfly`){for(let t of[-1,1]){e.beginPath(),u(0,0),f(t*.6,0,t*.95,.35,t*.6,.8),f(t*.35,.95,t*.1,.5,0,.15),e.closePath(),m(`rgba(226,172,74,.6)`),p(1.1),e.beginPath(),u(0,-.1),f(t*.3,-.95,t*1.05,-.85,t*.95,-.25),f(t*.9,0,t*.3,.05,0,0),e.closePath(),m(`rgba(214,128,48,.62)`),p(1.2);for(let[e,n]of[[.62,-.78],[.9,-.55],[.9,-.22],[.5,-.02]])h([[0,-.05],[t*e,n]],.4);for(let[e,n]of[[.74,.42],[.52,.8],[.2,.6]])h([[0,.08],[t*e,n]],.4);_(t*.66,-.5,.075),g(t*.66,-.5,.12,.12),p(.5),_(t*.5,.48,.05),h([[0,-.36],[t*.14,-.7],[t*.27,-.8]],.6),_(t*.27,-.8,.025)}g(0,.04,.055,.42),e.fillStyle=o,e.fill()}else if(t===`nautilus`){let t=e=>{let t=.105*Math.exp(.215*e);return[Math.cos(e)*t,Math.sin(e)*t]},n=3.2*Math.PI;e.beginPath();for(let r=n-2*Math.PI;r<=n;r+=.1){let[a,o]=t(r);r===n-2*Math.PI?u(a,o):e.lineTo(a*i,o*i)}e.closePath(),m(`rgba(206,160,96,.5)`);for(let r=2*Math.PI+.3;r<n-.5;r+=.33){let[n,i]=t(r),[a,o]=t(r-2*Math.PI),s=.18*Math.hypot(n-a,i-o);e.beginPath(),u(n,i),d((n+a)/2-Math.sin(r)*s,(i+o)/2+Math.cos(r)*s,a,o),p(.55)}e.beginPath();for(let r=0;r<=n;r+=.08){let[n,a]=t(r);r?e.lineTo(n*i,a*i):u(n,a)}{let[r,a]=t(n-2*Math.PI);e.lineTo(r*i,a*i)}p(1.3);for(let e=n-1.6;e<n-.2;e+=.14){let[n,r]=t(e);h([[n*.86,r*.86],[n*.97,r*.97]],.45)}}else if(t===`peyote`){if(s&&(e.beginPath(),u(-.3,.45),d(-.1,.8,0,1),d(.1,.8,.3,.45),e.closePath(),m(`rgba(200,168,118,.5)`),p(1)),s)for(let e=0;e<4;e++)h([[(e%2?1:-1)*.12,.62+e*.07],[(e%2?1:-1)*(.26+c.range(0,.08)),.7+e*.07]],.45);e.beginPath(),u(-.8,.36),f(-.86,-.76,.86,-.76,.8,.36),d(0,.6,-.8,.36),e.closePath(),m(`rgba(112,156,138,.66)`),p(1.3);for(let t=-3;t<=3;t++)if(e.beginPath(),u(0,-.46),d(t*.31,-.12,t*.235,.42-Math.abs(t)*.03),p(.6),t<3)for(let n of[.4,.72])g((t+.5)*.27*n*1.05,-.46+n*.8,.045,.04),e.fillStyle=`rgba(250,246,232,.95)`,e.fill(),p(.5);for(let t=0;t<9;t++){let n=-Math.PI/2+(t-4)*.3;g(Math.cos(n)*.2,-.5+Math.sin(n)*.2,.18,.055,n),e.fillStyle=`rgba(232,150,176,.85)`,e.fill(),p(.55)}g(0,-.52,.06,.05),e.fillStyle=`rgba(236,200,84,.95)`,e.fill(),p(.5)}else if(t===`ginkgo`){e.beginPath(),u(0,.3),f(-.9,.1,-1,-.6,-.5,-.8),d(-.25,-.95,-.05,-.74),e.lineTo(0,-.42*i),e.lineTo(.05*i,-.74*i),d(.25,-.95,.5,-.8),f(1,-.6,.9,.1,0,.3),e.closePath(),m(`rgba(204,180,78,.58)`),p(1.2);for(let e=0;e<15;e++){let t=-2.75+e/14*2.36,n=.62+.2*Math.sin(e/14*Math.PI);e!==7&&h([[0,.3],[Math.cos(t)*n,.3+Math.sin(t)*n*1.25]],.4)}e.beginPath(),u(0,.3),d(.06,.65,-.04,.96),p(1.3)}else if(t===`dragonfly`){for(let e of[-1,1])for(let[t,n,r]of[[-.58,-.13,.5],[-.36,.15,.47]]){g(e*(r+.06),t,r,.115,e*n),m(`rgba(168,200,206,.42)`),p(.8),h([[e*.08,t+.02],[e*(2*r+.02),t+e*0+Math.sin(n)*r*1.6*0]],.4);for(let n=1;n<=5;n++){let i=e*(.1+n*r*.34);h([[i,t-.09],[i+e*.03,t+.09]],.3)}_(e*(2*r-.08),t-.06+(n>0?.1:0),.03)}h([[0,-.36],[0,.95]],2.6);for(let e=0;e<8;e++)h([[-.045,-.24+e*.15],[.045,-.24+e*.15]],.5);g(0,-.5,.1,.17),m(`rgba(66,108,120,.75)`),p(1.1),g(0,-.72,.1,.08),e.fillStyle=o,e.fill()}e.restore()}function xm(e,{w:t,h:n,px:r,m:i,k:a,r:o,seed:s,ink:c}){let l=e=>i+e*r;e.save();for(let r=0;r<70;r++)e.fillStyle=`rgba(150,98,48,${o.range(.05,.16)})`,np(e,Zf(rp(o.range(1.5,8)*a,o.range(1.5,7)*a,7,o,.3),l(o.range(.2,t-.2)),l(o.range(.2,n-.2)))),e.fill();e.strokeStyle=c,e.globalAlpha=.78,e.lineWidth=2.6*a,e.strokeRect(l(.3),l(.3),(t-.6)*r,(n-.6)*r),e.lineWidth=.9*a,e.strokeRect(l(.43),l(.43),(t-.86)*r,(n-.86)*r),e.globalAlpha=.66,e.fillStyle=c,e.textAlign=`center`,e.textBaseline=`middle`,lm?mm.forEach(([t,n,i,a,o,s],c)=>{let u=sm[t],d=o*r,f=d*Qf(u)/$f(u);e.save(),e.translate(l(i),l(a)),e.rotate(s),e.globalCompositeOperation=`multiply`,e.globalAlpha=.74,e.drawImage(u,-f/2,-d/2,f,d),e.restore(),e.globalAlpha=.72,e.font=`${Math.round(.15*r)}px ${nm}`,e.fillText(`Fig. ${c+1}.`,l(i),l(a+o/2+.16)),e.font=`italic ${Math.round(.17*r)}px ${nm}`,e.fillText(n,l(i),l(a+o/2+.36))}):[[`fern`,2.25,5,1],[`mushroom`,6.55,1.75,.72],[`nautilus`,10.55,1.55,.74],[`butterfly`,14.5,3.75,.8],[`dragonfly`,14.75,6.55,.8],[`beetle`,6.6,8.1,.72],[`peyote`,10.4,8.35,.68],[`ginkgo`,2.2,8.2,.6],[`ginkgo`,2.4,2.05,.5]].forEach(([t,n,i,a],o)=>{bm(e,t,l(n),l(i),a*r,s+o,{ink:c}),o>7||(e.font=`${Math.round(.17*r)}px ${nm}`,e.fillText(`Fig. ${o+1}.`,l(n),l(i+a+.2)),e.font=`italic ${Math.round(.19*r)}px ${nm}`,e.fillText(im[t],l(n),l(i+a+.42)))}),e.globalAlpha=.66,e.font=`${Math.round(.26*r)}px ${nm}`,e.fillText(`N A T U R A L   H I S T O R Y`,l(t/2-3.6),l(.74)),e.font=`italic ${Math.round(.24*r)}px ${nm}`,e.fillText(`Plate IV.`,l(t/2+3.9),l(.74)),e.globalAlpha=1;for(let[i,o,s,c]of[[0,0,1,1],[t,0,-1,1],[0,n,1,-1],[t,n,-1,-1]]){let t=.62*r,n=[[l(i)-s*5*a,l(o)-c*5*a],[l(i)+s*t,l(o)-c*5*a],[l(i)-s*5*a,l(o)+c*t]];e.save(),e.shadowColor=`rgba(20,12,6,.45)`,e.shadowBlur=3*a,e.shadowOffsetY=1.5*a,e.fillStyle=`#2c2420`,np(e,n),e.fill(),e.restore(),e.strokeStyle=`rgba(214,180,110,.7)`,e.lineWidth=1.2*a,e.beginPath(),e.moveTo(l(i)+s*t*.8,l(o)-c*2*a),e.lineTo(l(i)-s*2*a,l(o)+c*t*.8),e.stroke()}e.restore()}function Sm({seed:e=1}={}){qf();let t=Math.round(G(.5)*2)+28,n=U(t,t),r=W(n),i=t/2,a=t*.62,o=t*.36,s=e=>{r.beginPath(),r.moveTo(-.8*o*e,.36*o*e),r.bezierCurveTo(-.86*o*e,-.76*o*e,.86*o*e,-.76*o*e,.8*o*e,.36*o*e),r.quadraticCurveTo(0,.6*o*e,-.8*o*e,.36*o*e),r.closePath()};r.fillStyle=`rgba(25,15,5,.32)`,r.beginPath(),r.ellipse(i+3,a+o*.5,o*.86,o*.16,0,0,6.3),r.fill(),r.save(),r.translate(i,a),r.fillStyle=`#fbf7ea`,s(1.13),r.fill(),r.beginPath(),r.arc(0,-.52*o,.36*o,0,6.3),r.fill();let c=r.createLinearGradient(-o,-o,o,o);return c.addColorStop(0,`#a9c8ae`),c.addColorStop(1,`#5f8a78`),r.fillStyle=c,s(1),r.fill(),r.restore(),bm(r,`peyote`,i,a,o,e,{root:!1}),n}function Cm(e,t,n,r){qf();let i=U(e,t),a=W(i),o=gf(n*61+3),s=0;r({add:(e,t,r={})=>{let i=ap(Xf(e,o,r.jit??1.4),{tex:r.tex??`grain`,color:t,scale:.45,seed:n*13+ ++s,bow:r.bow??.7});op(a,i,0,0,{ox:i.ox,oy:i.oy,shadow:{blur:3,dx:1,dy:2,a:.32}})},rect:(e,t,n,r)=>[[e,t],[e+n,t],[e+n,t+r],[e,t+r]],oval:(e,t,n,r,i=14)=>Array.from({length:i},(a,o)=>[e+Math.cos(o/i*6.283)*n,t+Math.sin(o/i*6.283)*r]),mark:(e,t,n=4,r={})=>zf(a,e,{seed:o.int(1,1e6),width:n,color:t,wobble:1,passes:1,...r}),r:o,g:a});let c=U(e,t),l=W(c),u=U(e,t),d=W(u);for(let e=0;e<12;e++)d.drawImage(i,Math.cos(e*.524)*5,Math.sin(e*.524)*5);return d.globalCompositeOperation=`source-in`,d.fillStyle=`#fffdf6`,d.fillRect(0,0,e,t),l.drawImage(u,0,0),l.drawImage(i,0,0),c}var wm=[`#d8432f`,`#2f6fc0`,`#2f9a55`,`#8a55d6`,`#f08a24`],Tm={pine:e=>Cm(200,330,e,({add:e,rect:t,mark:n,r})=>{e(t(88,250,24,66),`#7a5230`),e([[18,264],[182,264],[100,150]],`#2c6340`),e([[36,194],[164,194],[100,92]],`#367549`),e([[54,128],[146,128],[100,24]],`#438856`);for(let e=0;e<9;e++){let t=60+e*22,i=100+r.range(-.5,.5)*(t-20)*.6;n([[i-9,t],[i,t+4],[i+9,t]],`rgba(20,50,30,.45)`,3)}}),tent:e=>Cm(310,230,e,({add:e,mark:t})=>{e([[18,208],[292,208],[155,34]],`#d9743a`),e([[122,208],[188,208],[155,100]],`#8a4a22`),e([[150,40],[150,14],[176,26]],`#f0cf6a`),t([[155,34],[150,16]],`#5a3a22`,3),t([[60,160],[22,214]],`rgba(90,60,30,.6)`,2.5),t([[250,160],[288,214]],`rgba(90,60,30,.6)`,2.5),t([[70,190],[110,120],[140,70]],`rgba(255,220,180,.35)`,5)}),bush:e=>Cm(260,170,e,({add:e,oval:t,mark:n,r})=>{e(t(70,110,56,46),`#2c6340`,{bow:1.2}),e(t(180,112,62,44),`#2c6340`,{bow:1.2}),e(t(126,84,70,58),`#367549`,{bow:1.2});for(let e=0;e<7;e++){let e=r.range(50,210),t=r.range(60,130);n([[e,t],[e+6,t-9]],`rgba(20,50,30,.5)`,3)}}),moon:e=>Cm(190,190,e,({add:e,oval:t})=>{e(t(95,95,78,78,22),`#f6ebb8`,{bow:1}),e(t(64,72,15,13),`#e3d596`),e(t(116,116,21,18),`#e3d596`),e(t(122,62,9,8),`#e3d596`)}),star:e=>Cm(96,96,e,({add:e})=>{e(Array.from({length:10},(e,t)=>{let n=t/10*6.283-1.571,r=t%2?17:38;return[48+Math.cos(n)*r,48+Math.sin(n)*r]}),`#f8dc62`,{jit:.8,bow:.2})}),pencil:e=>Cm(96,370,e,({add:e,rect:t,mark:n})=>{e(t(26,74,44,222),`#f2c230`),e([[26,74],[70,74],[48,18]],`#ecd0a2`),e([[41,36],[55,36],[48,14]],`#3a3835`),e(t(26,294,44,24),`#b9bec6`),e(t(26,316,44,36),`#f2a3ae`),n([[41,82],[40,290]],`rgba(170,120,10,.5)`,3),n([[56,82],[57,290]],`rgba(170,120,10,.5)`,3),n([[28,302],[68,302]],`rgba(90,95,105,.6)`,2.5),n([[28,310],[68,310]],`rgba(90,95,105,.6)`,2.5)}),crayon:e=>Cm(84,310,e,({add:t,rect:n,mark:r})=>{let i=wm[e%wm.length];t(n(20,66,44,226),i),t([[24,66],[60,66],[51,20],[33,20]],tp(i,-.12)),t(n(16,118,52,118),tp(i,.5)),r([[20,138],[34,132],[48,140],[64,134]],`#2a2623`,3),r([[20,216],[34,210],[48,218],[64,212]],`#2a2623`,3)}),dino:e=>Cm(350,300,e,({add:e,oval:t,mark:n})=>{e([[10,200],[80,170],[150,112],[215,92],[240,42],[300,46],[327,72],[300,97],[256,97],[250,150],[236,216],[236,274],[200,274],[200,226],[140,226],[140,274],[104,274],[104,220],[60,215]],`#6fbf73`,{bow:1}),e([[94,166],[116,150],[100,132]],`#3f8f4f`),e([[134,130],[158,112],[140,94]],`#3f8f4f`),e([[180,106],[202,96],[186,74]],`#3f8f4f`),e(t(170,170,16,13),`#96d99a`),e(t(212,190,10,9),`#96d99a`),e(t(128,190,12,10),`#96d99a`),e(t(286,62,9,9,10),`#fffdf6`),n([[285,62],[288,63]],`#26221f`,5),n([[292,84],[304,88],[316,82]],`#26221f`,3)}),glue:e=>Cm(150,300,e,({add:e,rect:t,mark:n})=>{e([[36,112],[114,112],[124,284],[26,284]],`#fbfbf5`),e([[50,82],[100,82],[114,112],[36,112]],`#f1f1ea`),e([[58,82],[92,82],[82,20],[68,20]],`#f07a1c`),e(t(42,160,66,72),`#3f8fe8`),n([[52,186],[98,186]],`#fff`,5),n([[52,206],[86,206]],`#fff`,4)}),ruler:e=>Cm(76,390,e,({add:e,rect:t,mark:n})=>{e(t(16,12,44,366),`#e9c46a`);for(let e=0;e<18;e++)n([[18,26+e*20],[e%5?32:42,26+e*20]],`rgba(70,50,20,.7)`,2.2)}),apple:e=>Cm(184,204,e,({add:e,oval:t,mark:n})=>{e(t(92,120,70,66,18),`#d8432f`,{bow:1}),e([[96,60],[134,30],[142,56],[112,68]],`#4a8f5c`,{bow:1.4}),n([[92,62],[96,36]],`#5a3a22`,5),n([[52,96],[46,120],[54,142]],`rgba(255,220,210,.6)`,6)}),monitor:e=>Cm(340,300,e,({add:e,rect:t})=>{e(t(150,216,40,52),`#5a6068`),e(t(100,262,140,24),`#3b4048`),e(t(20,20,300,204),`#3b4048`),e(t(38,38,264,166),`#cfe6f6`,{tex:`paper`}),e(t(70,132,30,58),`#3f8fe8`),e(t(120,102,30,88),`#57b86b`),e(t(170,150,30,40),`#f2b632`),e(t(220,80,30,110),`#e8543f`)}),mug:e=>Cm(230,250,e,({add:t,rect:n,oval:r,mark:i})=>{i([[158,112],[196,118],[200,160],[156,178]],`#e4e4de`,16,{wobble:.4}),t([[40,84],[160,84],[150,226],[50,226]],`#f7f7f2`),t(n(44,124,112,36),wm[(e+1)%wm.length]),t(r(100,86,58,13),`#5a3a22`),i([[84,64],[76,46],[88,30],[80,14]],`rgba(255,255,255,.75)`,5),i([[116,66],[108,48],[120,32]],`rgba(255,255,255,.6)`,5)}),plant:e=>Cm(260,330,e,({add:e,rect:t,r:n})=>{let r=(t,n,r,i,a,o)=>{let s=t+Math.cos(r)*i,c=n+Math.sin(r)*i,l=(t+s)/2,u=(n+c)/2,d=-Math.sin(r)*a,f=Math.cos(r)*a;e([[t,n],[l+d,u+f],[s,c],[l-d,u-f]],o,{bow:1.6})};for(let e=0;e<9;e++)r(130+n.range(-14,14),214,-1.571+(e-4)*.34+n.range(-.06,.06),n.range(120,180),n.range(20,30),e%2?`#3f8f55`:`#57a86b`);e([[70,222],[190,222],[172,312],[88,312]],`#c96f4a`),e(t(60,204,140,26),`#d98560`)}),papers:e=>Cm(270,170,e,({add:e,rect:t,mark:n,r})=>{for(let n=0;n<7;n++)e(t(22+r.range(-7,7),136-n*16,222,17),n%2?`#eef1f5`:`#fbfbf7`,{tex:`paper`});n([[44,46],[120,44],[200,47]],`rgba(60,80,130,.5)`,2.5)}),stapler:e=>Cm(270,160,e,({add:e,rect:t,oval:n})=>{e(t(20,116,228,24),`#3b4048`),e([[30,110],[236,100],[242,64],[62,50],[26,76]],`#d8432f`,{bow:1.2}),e(n(54,88,11,11,10),`#3b4048`)})};function Em(e,t=1){return Tm[e](t)}function Dm({size:e=512,tint:t=`#e2d6c6`}={}){qf();let n=U(e,e),r=W(n);return r.drawImage(Hf.desk,0,0,e,e),r.globalCompositeOperation=`multiply`,r.fillStyle=t,r.fillRect(0,0,e,e),n}function Om(e,t,n,r,{color:i=`rgba(40,25,10,.16)`,width:a=5,passes:o=2,corners:s=0}={}){for(let s=0;s<o;s++){let o=a*(1-s*.35),c=[[0,0],[t,0],[t,n],[0,n]];c.forEach((t,n)=>zf(e,[t,[(t[0]+c[(n+1)%4][0])/2+r.range(-1,1),(t[1]+c[(n+1)%4][1])/2+r.range(-1,1)],c[(n+1)%4]],{seed:r.int(1,1e6),width:o*2,color:i,wobble:1,passes:1}))}if(s)for(let[a,o]of[[0,0],[t,0],[t,n],[0,n]])e.fillStyle=i,np(e,Zf(rp(s,s,8,r,.2),a,o)),e.fill(),e.fill()}function km(e,{w:t=1,d:n=1,h:r=1,seed:i=1,letter:a=null}={}){qf();let o=gf(i*19+11),s=Math.min(1,512/(Math.max(t,n,r)*128)),c=e=>Math.max(8,Math.round(e*128*s)),l=(e,t)=>{let n=U(c(e),c(t));return[n,W(n),n.width,n.height]},[u,d,f,p]=l(t,n),[m,h,g,_]=l(t,r),[v,y,b,x]=l(n,r);if(e===`stickynotes`){let e=`#f8e16c`;ip(d,`grain`,f,p,{scale:.5,color:e,r:o}),d.fillStyle=`rgba(190,150,20,.10)`,d.fillRect(0,0,f,p*.16);for(let e=0;e<3;e++)d.strokeStyle=`rgba(150,120,20,${o.range(.12,.25)})`,d.lineWidth=1,d.strokeRect(o.range(.5,3),o.range(.5,3),f-o.range(2,6),p-o.range(2,6));let t=Math.max(2,Math.round(p/34));for(let e=0;e<t;e++){let n=p*(.3+.55*e/t),r=f*o.range(.55,.9),a=[];for(let e=f*.12;e<r;e+=o.range(5,9))a.push([e,n+o.range(-4,4)+(a.length%2?-3:3)]);a.length>2&&pp(d,a,{seed:i+e,width:1.7,color:`#2a3f8f`,wobble:.5,redo:0})}d.fillStyle=`rgba(255,250,200,.55)`,np(d,[[f,p],[f-f*.16,p],[f,p-p*.13]]),d.fill(),d.strokeStyle=`rgba(120,95,10,.4)`,d.lineWidth=1.2,d.beginPath(),d.moveTo(f-f*.16,p),d.lineTo(f,p-p*.13),d.stroke();for(let[t,n,r]of[[h,g,_],[y,b,x]]){ip(t,`grain`,n,r,{scale:.5,color:tp(e,-.1),r:o});let i=o()<.7?[r*o.range(.45,.6),r*o.range(.72,.85),o.pick([`rgba(240,140,175,.75)`,`rgba(120,200,225,.75)`])]:null;i&&(t.fillStyle=i[2],t.fillRect(0,i[0],n,i[1]-i[0]));for(let e=o.range(.5,2);e<r;e+=o.range(1.5,2.8))t.strokeStyle=o()<.12?`rgba(255,252,215,${o.range(.3,.6)})`:`rgba(120,92,10,${o.range(.1,.36)})`,t.lineWidth=o.range(.5,1.1),t.beginPath(),t.moveTo(0,e+o.range(-.4,.4)),t.lineTo(n*.5,e+o.range(-.5,.5)),t.lineTo(n,e+o.range(-.4,.4)),t.stroke();t.fillStyle=`rgba(60,40,0,.14)`,t.fillRect(0,r-3,n,3)}}else if(e===`woodblock`){let e=o.pick([`#d8432f`,`#2f6fc0`,`#2f9a55`,`#e2a51c`]),t=a||`ABCDEFGHJKLMNPRSTUXYZ`[o.int(0,20)];for(let[n,r,i,a]of[[d,f,p,!0],[h,g,_,!1],[y,b,x,!1]]){ip(n,`wood`,r,i,{scale:.55,r:o,rot:a?0:90}),n.fillStyle=`rgba(250,228,188,.38)`,n.fillRect(0,0,r,i);let s=Math.min(r,i)*.13,c=U(r,i),l=W(c);if(l.strokeStyle=e,l.lineWidth=Math.min(r,i)*.07,l.lineJoin=`round`,np(l,Xf([[s,s],[r-s,s],[r-s,i-s],[s,i-s]],o,1.5),o,1.5),l.stroke(),l.fillStyle=e,l.textAlign=`center`,l.textBaseline=`middle`,a)l.font=`900 ${Math.round(Math.min(r,i)*.62)}px "Arial Rounded MT Bold","Avenir Next","Helvetica Neue",Arial,sans-serif`,l.translate(r/2,i/2+Math.min(r,i)*.03),l.rotate(o.range(-.06,.06)),l.fillText(t,0,0),l.setTransform(1,0,0,1,0,0);else{let e=Math.min(r,i)*.2,t=[];for(let n=0;n<10;n++){let a=n/10*6.283-1.57,o=n%2?e*.45:e;t.push([r/2+Math.cos(a)*o,i/2+Math.sin(a)*o])}np(l,Xf(t,o,1.2)),l.fill()}n.globalAlpha=.4,n.drawImage(c,0,0),sp(c,o,1.1),n.globalAlpha=.85,n.drawImage(c,0,0),n.globalAlpha=1,Om(n,r,i,o,{color:`rgba(70,40,10,.14)`,width:4.5,corners:5}),n.strokeStyle=`rgba(255,240,210,.35)`,n.lineWidth=1.5,n.strokeRect(3.5,3.5,r-7,i-7)}}else if(e===`eraser`){let e=(e,t,n)=>{ip(e,`grain`,t,n,{scale:.45,color:`#f2a3ae`,r:o});for(let r=0;r<t*n/260;r++)e.fillStyle=o()<.5?`rgba(255,235,238,.35)`:`rgba(150,60,80,.16)`,e.fillRect(o()*t,o()*n,o.range(.8,2),o.range(.8,2));Om(e,t,n,o,{color:`rgba(120,40,60,.13)`,width:6,corners:Math.min(t,n)*.09});let r=Math.min(t,n)*.24;for(let[i,a]of[[0,0],[t,0],[t,n],[0,n]])for(let t=0;t<4;t++)e.fillStyle=`rgba(105,30,52,.1)`,np(e,Zf(rp(r*(1-t*.22),r*(1-t*.22),9,o,.12),i,a)),e.fill();zf(e,[[6,n-6],[5,7],[t*.5,4.5],[t-7,5]],{seed:o.int(1,1e6),width:3,color:`rgba(255,236,240,.5)`,wobble:.8,passes:1}),zf(e,[[8,n-4],[t*.5,n-4.5],[t-5,n-5],[t-4.5,8]],{seed:o.int(1,1e6),width:3.5,color:`rgba(110,35,55,.22)`,wobble:.8,passes:1})},t=(e,t,n,r,i)=>{let a=U(r*2+8,i*2+8),s=W(a);s.fillStyle=`rgba(70,68,78,.2)`;for(let e=0;e<4;e++)np(s,Zf(rp(r*o.range(.5,1),i*o.range(.5,1),9,o,.3),r+4+o.range(-2,2),i+4+o.range(-2,2)),o,3),s.fill();sp(a,o,.6),e.save(),e.translate(t,n),e.rotate(o.range(-.6,.6)),e.drawImage(a,-r-4,-i-4),e.restore()},n=(e,t,n)=>{let r=t*o.range(.24,.3),i=t*o.range(.72,.8),a=U(Math.ceil(i-r),n),s=W(a);ip(s,`paper`,a.width,n,{scale:.6,r:o,color:`#f4efe2`}),s.fillStyle=`#3d6fb8`,s.fillRect(0,n*.2,a.width,Math.max(2,n*.07)),s.fillRect(0,n*.73,a.width,Math.max(2,n*.07)),s.fillStyle=`rgba(60,40,20,.16)`,s.fillRect(0,0,2,n),s.fillRect(a.width-2,0,2,n),e.save(),e.shadowColor=`rgba(60,20,30,.4)`,e.shadowBlur=3,e.drawImage(a,r,0),e.restore()};e(d,f,p),t(d,f*.12,p*o.range(.3,.7),f*.07,p*.22),t(d,f*.9,p*o.range(.3,.7),f*.05,p*.18),n(d,f,p),e(h,g,_),h.fillStyle=`rgba(90,60,60,.14)`,h.fillRect(0,_*.78,g,_*.22),t(h,g*.1,_*.6,g*.05,_*.25),n(h,g,_),e(y,b,x),y.fillStyle=`rgba(90,60,60,.14)`,y.fillRect(0,x*.78,b,x*.22),t(y,b*.5,x*.5,b*.22,x*.2)}else if([`log`,`stone`,`fire`,`binder`,`box`,`partition`,`bench`].includes(e)){let r=[[d,f,p,`top`],[h,g,_,`front`],[y,b,x,`side`]],a=(e,t,n)=>{for(let r=0;r<t*n/220;r++)e.fillStyle=o()<.5?`rgba(255,255,255,.22)`:`rgba(30,30,34,.2)`,e.fillRect(o()*t,o()*n,o.range(.8,2.4),o.range(.8,2.4))},s=(e,t,n,r)=>{ip(e,`grain`,t,n,{scale:.5,color:r,r:o}),a(e,t,n),Om(e,t,n,o,{color:`rgba(25,25,30,.2)`,width:7,corners:Math.min(t,n)*.14})};if(e===`log`){let e=t>=n;for(let[t,n,i,a]of r){let r=a===(e?`side`:`front`),s=a===`top`&&!e;if(!r&&bp===`real`?ip(t,`bark`,n,i,{scale:.42,r:o,rot:(a===`top`?s:!e)?0:90}):!r&&bp===`paper`?ip(t,`grain`,n,i,{scale:.5,color:`#a06f42`,r:o}):(ip(t,`wood`,n,i,{scale:.5,r:o,rot:s?90:0}),t.globalCompositeOperation=`multiply`,t.fillStyle=r?`#ecd0a6`:`#b98456`,t.fillRect(0,0,n,i),t.globalCompositeOperation=`source-over`),r)for(let e=1;e<=4;e++)t.strokeStyle=`rgba(95,58,26,${.55-e*.08})`,t.lineWidth=1.6,t.beginPath(),t.ellipse(n/2+o.range(-2,2),i/2+o.range(-2,2),n*.45*e/4,i*.45*e/4,0,0,6.3),t.stroke();else for(let e=0;e<10;e++){let e=o.range(.06,.94),r=o.range(0,.5),a=r+o.range(.25,.5);zf(t,s?[[n*e,i*r],[n*e+o.range(-2,2),i*(r+a)/2],[n*e,i*a]]:[[n*r,i*e],[n*(r+a)/2,i*e+o.range(-2,2)],[n*a,i*e]],{seed:o.int(1,1e6),width:o.range(1.5,3.5),color:`rgba(40,22,8,.55)`,wobble:1.2,passes:1})}Om(t,n,i,o,{color:`rgba(40,22,8,.22)`,width:5,corners:4})}}else if(e===`stone`){for(let[e,t,n,i]of r)bp===`real`?(ip(e,`rock`,t,n,{scale:.5,r:o}),e.fillStyle=i===`top`?`rgba(255,255,255,.3)`:`rgba(255,255,255,.12)`,e.fillRect(0,0,t,n),Om(e,t,n,o,{color:`rgba(12,12,18,.28)`,width:6,corners:Math.min(t,n)*.12})):s(e,t,n,i===`top`?`#aaa9a3`:`#8b8a85`);pp(d,[[f*.2,p*.3],[f*.45,p*.5],[f*.55,p*.45],[f*.8,p*.75]],{seed:i+1,width:1.4,color:`#55534f`,wobble:.9,redo:0})}else if(e===`fire`){s(h,g,_,`#77756f`),s(y,b,x,`#77756f`);let e=bp===`real`;e?ip(d,`ground`,f,p,{scale:.5,color:`#54463c`,r:o}):(ip(d,`grain`,f,p,{scale:.5,color:`#35302c`,r:o}),a(d,f,p));let t=Math.min(f,p),n=(e,t,n,r,i)=>{d.fillStyle=i,np(d,Zf(rp(n,r,10,o,.22),e,t)),d.fill()};for(let r=0;r<9;r++){let i=r/9*6.283+o.range(-.1,.1),a=f/2+Math.cos(i)*t*.4,s=p/2+Math.sin(i)*t*.4;if(!e){n(a,s,t*o.range(.075,.1),t*o.range(.07,.095),o.pick([`#9a9892`,`#85837d`,`#a8a6a0`]));continue}let c=Zf(rp(t*o.range(.085,.11),t*o.range(.08,.105),10,o,.2),a,s),l=o.range(.2,.36);d.save(),d.shadowColor=`rgba(0,0,0,.7)`,d.shadowBlur=t*.025,d.shadowOffsetX=t*.012,d.shadowOffsetY=t*.02,d.fillStyle=`#6d6b66`,np(d,c),d.fill(),d.restore(),d.save(),np(d,c),d.clip(),ip(d,`rock`,f,p,{scale:.3,r:o}),d.fillStyle=`rgba(255,255,255,${l})`,d.fillRect(0,0,f,p),d.strokeStyle=`rgba(15,15,20,.5)`,d.lineWidth=t*.018,np(d,c),d.stroke(),d.restore()}d.save(),d.shadowColor=`rgba(255,150,40,.9)`,d.shadowBlur=t*.12,n(f/2,p/2,t*.28,t*.27,`#e8543f`),d.restore(),n(f/2+t*.02,p/2+t*.02,t*.19,t*.18,`#f29a2e`),n(f/2,p/2+t*.03,t*.1,t*.095,`#ffe07a`)}else if(e===`binder`){let e=o.pick([`#2f4a7a`,`#7a2f35`,`#2f6a4a`]);for(let[t,n,i]of r)ip(t,`grain`,n,i,{scale:.45,color:e,r:o}),Om(t,n,i,o,{color:`rgba(10,10,20,.22)`,width:4,corners:3});let t=(e,t,n,r,a)=>{e.save(),e.shadowColor=`rgba(0,0,0,.35)`,e.shadowBlur=2,e.fillStyle=`#f6f1e4`,e.fillRect(t,n,r,a),e.restore(),pp(e,[[t+r*.15,n+a*.5],[t+r*.4,n+a*.4],[t+r*.6,n+a*.6],[t+r*.85,n+a*.5]],{seed:i+2,width:1.4,color:`#2a3f8f`,wobble:.6,redo:0})};t(d,f*.2,p*.12,f*.6,Math.min(p*.2,f*1.2)),t(h,g*.2,_*.2,g*.6,_*.22),y.fillStyle=`rgba(255,255,255,.75)`,y.fillRect(2,x*.12,b-4,x*.5);for(let e=x*.14;e<x*.6;e+=2.4)y.strokeStyle=`rgba(120,120,130,.35)`,y.lineWidth=.6,y.beginPath(),y.moveTo(2,e),y.lineTo(b-2,e),y.stroke()}else if(e===`partition`)for(let[e,t,n,i]of r)ip(e,`grain`,t,n,{scale:.4,color:i===`top`?`#cfd5de`:`#7f8da3`,r:o}),a(e,t,n),i!==`top`&&(e.fillStyle=`#cfd5de`,e.fillRect(0,0,t,Math.max(3,n*.1)),e.fillStyle=`rgba(30,40,60,.25)`,e.fillRect(0,n-3,t,3)),Om(e,t,n,o,{color:`rgba(20,25,40,.18)`,width:3,corners:2});else if(e===`bench`){for(let[e,t,n,i]of r)ip(e,`grain`,t,n,{scale:.4,color:i===`top`?`#ece3cf`:`#a9b1bf`,r:o}),i!==`top`&&(e.fillStyle=`#d9cfb8`,e.fillRect(0,0,t,Math.max(3,n*.22)),e.fillStyle=`rgba(30,40,60,.25)`,e.fillRect(0,n-3,t,3)),Om(e,t,n,o,{color:`rgba(20,25,40,.16)`,width:3,corners:2});let e=Math.min(f,p);for(let t=0,n=Math.max(2,Math.round(Math.max(f,p)/(e*1.5)));t<n;t++){let r=(t+.5)/n+o.range(-.08,.08),i=f>=p?f*r:f/2,a=f>=p?p/2:p*r,s=e*o.range(.5,.66),c=s*1.3,l=o()<.3;if(d.save(),d.translate(i,a),d.rotate(o.range(-.7,.7)),d.shadowColor=`rgba(0,0,0,.3)`,d.shadowBlur=2,d.fillStyle=l?`#f8e16c`:`#fdfcf7`,l?d.fillRect(-s*.3,-s*.3,s*.6,s*.6):d.fillRect(-s/2,-c/2,s,c),d.shadowColor=`transparent`,d.strokeStyle=`rgba(60,70,110,.45)`,d.lineWidth=.8,!l)for(let e=0;e<5;e++){let t=-c*.32+e*c*.15;d.beginPath(),d.moveTo(-s*.36,t),d.lineTo(s*o.range(.1,.36),t),d.stroke()}d.restore()}}else{for(let[e,t,n]of r)ip(e,`cardboard`,t,n,{scale:.6,r:o}),e.globalCompositeOperation=`multiply`,e.fillStyle=`#ead6b0`,e.fillRect(0,0,t,n),e.globalCompositeOperation=`source-over`,Om(e,t,n,o,{color:`rgba(70,45,15,.18)`,width:5,corners:4});let e=`rgba(198,164,104,.88)`;d.fillStyle=e,d.fillRect(0,p*.41,f,p*.18),y.fillStyle=e,y.fillRect(b*.41,0,b*.18,x*.34),d.strokeStyle=`rgba(60,40,15,.5)`,d.lineWidth=1,d.beginPath(),d.moveTo(0,p/2),d.lineTo(f,p/2),d.stroke()}}else if([`specimen`,`books`,`inkpot`].includes(e)){let t=[[d,f,p,`top`],[h,g,_,`front`],[y,b,x,`side`]];if(e===`specimen`){let e=rm[(i*3+1)%rm.length];for(let[n,r,a,s]of t){ip(n,`paper`,r,a,{scale:.6,color:s===`top`?`#f1e7cc`:`#e2d4b2`,r:o});let t=Math.min(r,a),c=t*.07;n.strokeStyle=tm,n.globalAlpha=.8,n.lineWidth=Math.max(1.2,t*.018),n.strokeRect(c,c,r-2*c,a-2*c),n.lineWidth=Math.max(.6,t*.007),n.strokeRect(c*1.6,c*1.6,r-3.2*c,a-3.2*c);let l=lm?pm[(i*3+(s===`top`?1:s===`front`?4:6))%pm.length]:null;if(n.globalAlpha=.86,l){let e=sm[l[0]],t=Math.min(r*.72/Qf(e),a*.62/$f(e));n.globalCompositeOperation=`multiply`,n.globalAlpha=.96,n.drawImage(e,r/2-Qf(e)*t/2,a*.43-$f(e)*t/2,Qf(e)*t,$f(e)*t),n.globalCompositeOperation=`source-over`,n.globalAlpha=.86}else bm(n,s===`top`?e:rm[(i*3+(s===`front`?4:6))%rm.length],r/2,a*.45,t*.3,i+s.length);n.fillStyle=tm,n.textAlign=`center`,n.textBaseline=`middle`,n.font=`italic ${Math.round(t*.085)}px ${nm}`,n.fillText(l?l[1]:s===`top`?im[e]:`No. ${i*7+s.length}`,r/2,a*.88),n.globalAlpha=1,Om(n,r,a,o,{color:`rgba(80,50,20,.16)`,width:4,corners:3})}}else if(e===`books`){let e=[`#6b2d2a`,`#2f4a3c`,`#27384f`,`#5a4326`],n=Math.max(2,Math.round(r/.24)),a=`rgba(214,176,98,.9)`;ip(d,`grain`,f,p,{scale:.45,color:e[i%4],r:o});let s=Math.min(f,p);d.strokeStyle=a,d.lineWidth=Math.max(1.5,s*.02),d.strokeRect(s*.1,s*.1,f-s*.2,p-s*.2),d.lineWidth=Math.max(.7,s*.008),d.strokeRect(s*.15,s*.15,f-s*.3,p-s*.3),d.save(),d.globalAlpha=.9,bm(d,`ginkgo`,f/2,p/2,s*.2,i,{ink:`#d6b062`}),d.restore(),Om(d,f,p,o,{color:`rgba(10,8,6,.25)`,width:4,corners:4});for(let[r,s,c,l]of t.slice(1))for(let t=0;t<n;t++){let u=c*t/n,d=c/n,f=e[(i+t)%4],p=o.range(-.03,.03)*s;if(r.save(),r.beginPath(),r.rect(0,u,s,d),r.clip(),l===`front`){ip(r,`grain`,s,c,{scale:.45,color:f,r:o}),r.fillStyle=a;for(let e of[.14,.2,.8,.86])r.fillRect(s*e+p,u+d*.12,Math.max(1,s*.012),d*.76);r.fillRect(s*.36+p,u+d*.42,s*.28,Math.max(1,d*.1))}else{ip(r,`paper`,s,c,{scale:.6,color:`#e9dcc0`,r:o});for(let e=u+d*.2;e<u+d*.84;e+=1.7)r.strokeStyle=`rgba(110,80,40,${o.range(.12,.32)})`,r.lineWidth=.6,r.beginPath(),r.moveTo(0,e),r.lineTo(s,e+o.range(-.4,.4)),r.stroke();r.fillStyle=f,r.fillRect(0,u,s,d*.16),r.fillRect(0,u+d*.86,s,d*.14)}r.fillStyle=`rgba(10,8,6,.3)`,r.fillRect(0,u+d-1.5,s,1.5),r.restore()}}else for(let[e,n,r,i]of t){let t=e.createLinearGradient(0,0,n,0);if(t.addColorStop(0,`#1a2030`),t.addColorStop(.3,`#34405a`),t.addColorStop(.5,`#1d2434`),t.addColorStop(1,`#10141f`),e.fillStyle=t,e.fillRect(0,0,n,r),i===`top`){let t=Math.min(n,r);e.strokeStyle=`rgba(150,170,210,.45)`,e.lineWidth=t*.03,e.beginPath(),e.arc(n/2,r/2,t*.33,0,6.3),e.stroke(),e.fillStyle=`#c49a62`,e.beginPath(),e.arc(n/2,r/2,t*.22,0,6.3),e.fill(),e.strokeStyle=tm,e.lineWidth=t*.018,e.stroke();for(let i=0;i<26;i++){e.fillStyle=o()<.5?`rgba(90,58,26,.5)`:`rgba(240,214,170,.5)`;let i=o()*6.283,a=o()*t*.19;e.fillRect(n/2+Math.cos(i)*a,r/2+Math.sin(i)*a,1.6,1.6)}}else{e.fillStyle=`rgba(190,205,235,.3)`,e.fillRect(n*.14,r*.06,n*.07,r*.86);let i=n*.2,a=r*.34,s=n*.6,c=r*.42;ip(e,`paper`,n,r,{scale:.6,color:`#efe3c6`,r:o}),e.globalCompositeOperation=`destination-over`,e.globalCompositeOperation=`source-over`,e.fillStyle=t,e.fillRect(0,0,n,a),e.fillRect(0,a+c,n,r),e.fillRect(0,0,i,r),e.fillRect(i+s,0,n,r),e.fillStyle=`rgba(190,205,235,.3)`,e.fillRect(n*.08,r*.06,n*.07,r*.86),e.strokeStyle=tm,e.lineWidth=Math.max(.8,n*.012),e.strokeRect(i+s*.06,a+c*.08,s*.88,c*.84),e.fillStyle=tm,e.textAlign=`center`,e.textBaseline=`middle`,e.font=`${Math.round(c*.36)}px ${nm}`,e.fillText(`INK`,n/2,a+c*.42),e.font=`italic ${Math.round(c*.2)}px ${nm}`,e.fillText(`sepia`,n/2,a+c*.74)}Om(e,n,r,o,{color:`rgba(0,0,0,.25)`,width:3,corners:3})}}else throw Error(`paperkit: unknown obstacle kind `+e);return{top:u,side:v,front:m}}function Am(e=!0){qf();let t=gf(e?41:42),n=U(48,48),r=W(n),i=e=>{let t=[];for(let n=0;n<18;n++){let r=n/18*6.283;t.push([e*16*Math.sin(r)**3,-e*(13*Math.cos(r)-5*Math.cos(2*r)-2*Math.cos(3*r)-Math.cos(4*r))])}return t};if(op(r,ap(Xf(i(1.22),t,.8),{tex:`paper`,scale:.5,seed:5,bow:.8,thick:1}),24.5,23),e)op(r,ap(Xf(i(.98),t,.7),{tex:`grain`,color:`#e0392f`,scale:.4,seed:6,bow:.8}),24+t.range(-.8,.8),23+t.range(-.8,.8));else{let e=U(48,48);zf(W(e),Zf(i(.9),24,23),{seed:9,width:2.6,color:`#b9b0a2`,wobble:.6,closed:!0,passes:1}),sp(e,t,.8),r.drawImage(e,0,0)}return n}function jm(e){qf();let t=String(e??``).slice(0,16)||`?`,n=gf(_f(t)),r=`700 21px "Marker Felt","Chalkboard SE","Comic Sans MS","Segoe Print",cursive`,i=W(U(4,4));i.font=r;let a=[...t].map(e=>i.measureText(e).width+.6),o=a.reduce((e,t)=>e+t,0),s=o+16,c=ap(Xf([[-s/2,-16],[s/2,-16],[s/2,16],[-s/2,16]],n,1.4),{tex:`paper`,scale:.6,seed:_f(t),bow:.8,thick:1,sideShade:`rgba(60,50,40,.4)`}),l=W(c);l.font=r,l.textBaseline=`middle`,l.textAlign=`left`,l.fillStyle=Wf;let u=c.ox-o/2;return[...t].forEach((e,t)=>{l.save(),l.translate(u+a[t]/2,c.oy+1+n.range(-1.1,1.1)),l.rotate(n.range(-.06,.06)),l.fillText(e,-a[t]/2+.3,0),l.restore(),u+=a[t]}),c}function Mm(e,t=1){qf();let n=gf(t*23+9);return lp(ap(rp(n.range(6.5,9.5),n.range(4.5,8),n.int(4,6),n,.3),{tex:n()<.25?`paper`:`grain`,color:e,scale:.4,edge:`torn`,rim:.7,ragged:1.1,fibreAmount:.7,seed:t}),0,0).canvas}function Nm({seed:e=1,color:t=`#8fd0ea`,size:n=.8}={}){qf();let r=Math.round(G(n)),i=U(r,r),a=W(i);a.translate(r/2,r/2);for(let[n,i]of[[.75,0],[-.7,1]]){let o=hp(r*.92,t,e+i,r*.26);a.save(),a.rotate(n),a.drawImage(o,-o.width/2,-o.height/2),a.restore()}return i}function Pm(e,t){let n=t.length,r=(e,t)=>[(e[0]+t[0])/2,(e[1]+t[1])/2],i=r(t[n-1],t[0]);e.beginPath(),e.moveTo(i[0],i[1]);for(let i=0;i<n;i++){let a=r(t[i],t[(i+1)%n]);e.quadraticCurveTo(t[i][0],t[i][1],a[0],a[1])}e.closePath()}function Fm({w:e=1.6,h:t=1.6,seed:n=1}={}){qf();let r=gf(n*17+3),i=Math.round(e*64),a=Math.round(t*64),o=U(i,a),s=W(o),c=a/5;for(let e=0;e<5;e++){let t=e*c,n=r.range(0,3),o=i-r.range(0,3);s.save(),s.beginPath(),s.rect(n,t+1,o-n,c-2),s.clip(),bp===`real`?(ip(s,`wood`,i,a,{scale:.5,r}),s.globalCompositeOperation=`multiply`,s.fillStyle=r.pick([`#a67648`,`#b48352`,`#986a40`]),s.fillRect(0,0,i,a),s.globalCompositeOperation=`source-over`):ip(s,`grain`,i,a,{scale:.5,color:r.pick([`#b98a58`,`#a97a4a`]),r}),s.fillStyle=`rgba(255,240,210,.2)`,s.fillRect(0,t+1,i,2),s.fillStyle=`rgba(30,15,5,.4)`,s.fillRect(0,t+c-4,i,3),s.fillStyle=`rgba(40,22,8,.6)`;for(let e of[7,i-9])s.beginPath(),s.arc(e,t+c/2,1.8,0,7),s.fill();s.restore()}return o}function Im({seed:e=1,radius:t=.6,cap:n=!0,ink:r=!1}={}){qf();let i=gf(e*41+3),a=Math.min(1,372/(t*2*128)),o=t*128*a,s=Math.ceil(o*2+12),c=s/2,l=s/2,u=U(s,s),d=W(u),f=U(s,s),p=W(f);p.fillStyle=`#fff`,p.strokeStyle=`#fff`,p.lineCap=`round`;let m=(e,t,n,r,a,o)=>{Pm(p,Zf(rp(n,r,a,i,o),e,t)),p.fill()};m(c,l,o*.64,o*.58,9,.14);let h=i.int(4,6),g=i()*6.283;for(let e=0;e<h;e++){let t=g+(e+i.range(-.3,.3))/h*6.283,n=o*i.range(.2,.34),r=Math.min(o*i.range(.46,.68),o*.96-n);m(c+Math.cos(t)*r,l+Math.sin(t)*r,n,n*i.range(.75,1),7,.12)}for(let e=0;e<3;e++){let t=i()*6.283,n=o*i.range(.045,.085),r=o*.94-n,a=c+Math.cos(t)*r,s=l+Math.sin(t)*r;m(a,s,n,n*.9,6,.1),e===0&&(p.lineWidth=Math.max(1.5,o*.025),p.beginPath(),p.moveTo(a,s),p.quadraticCurveTo(c+Math.cos(t+.25)*r*.75,l+Math.sin(t+.25)*r*.75,c+Math.cos(t)*r*.5,l+Math.sin(t)*r*.5),p.stroke())}let _=(e,t=null)=>{let n=U(s,s),r=W(n);return r.drawImage(f,0,0),t&&(r.globalCompositeOperation=`destination-out`,r.drawImage(f,t[0],t[1])),r.globalCompositeOperation=`source-in`,r.fillStyle=e,r.fillRect(0,0,s,s),n},v=_(r?`rgb(32,26,42)`:`rgb(250,250,244)`),y=W(v);y.globalCompositeOperation=`destination-out`;for(let e=0;e<14;e++){y.fillStyle=`rgba(0,0,0,.034)`;let t=o*(.56-e*.034);Pm(y,Zf(rp(t,t*.88,9,i,.16),c+o*i.range(-.05,.09),l+o*i.range(-.05,.09))),y.fill()}d.save(),d.globalAlpha=.95,d.shadowColor=`rgba(40,35,20,.4)`,d.shadowBlur=Math.max(2,o*.03),d.shadowOffsetX=1,d.shadowOffsetY=Math.max(1.5,o*.022),d.drawImage(v,0,0),d.restore();let b=Math.max(1.5,o*.028);d.globalAlpha=.55,d.drawImage(_(r?`rgb(6,4,12)`:`rgb(150,150,132)`,[-b,-b*1.3]),0,0),d.globalAlpha=r?.3:.95,d.drawImage(_(r?`rgb(160,160,200)`:`rgb(255,255,255)`,[b,b*1.3]),0,0),d.globalAlpha=1;let x=U(s,s),S=W(x);for(let t=0;t<4;t++){let n=3.6+i.range(-.9,.9),r=o*i.range(.28,.6),a=c+Math.cos(n)*r,s=l+Math.sin(n)*r,u=o*i.range(.1,.24),d=n+1.57+i.range(-.3,.3);zf(S,[[a-Math.cos(d)*u,s-Math.sin(d)*u],[a+Math.cos(n)*u*.15,s+Math.sin(n)*u*.15],[a+Math.cos(d)*u,s+Math.sin(d)*u]],{seed:e+t,width:Math.max(2,o*i.range(.03,.055)),color:`#fff`,wobble:.4,passes:1})}for(let e=0;e<5;e++)S.fillStyle=`#fff`,S.beginPath(),S.arc(c+i.range(-.6,.6)*o,l+i.range(-.6,.5)*o,Math.max(1,o*i.range(.012,.028)),0,6.3),S.fill();if(S.globalCompositeOperation=`destination-in`,S.drawImage(f,0,0),d.globalAlpha=r?.45:1,d.drawImage(x,0,0),d.globalAlpha=1,n&&!r){let e=i()*6.283,t=o*.5,n=Math.max(14,o*.3),r=n*.62,a=n*.3;d.save(),d.translate(c+Math.cos(e)*t,l+Math.sin(e)*t),d.rotate(e+i.range(-.5,.5)),d.shadowColor=`rgba(40,25,10,.45)`,d.shadowBlur=3,d.shadowOffsetX=1.5,d.shadowOffsetY=2;let s=Xf([[-n/2,-r/2],[n/2,-a/2],[n/2,a/2],[-n/2,r/2]],i,.6);d.fillStyle=`#f07a1c`,np(d,s,i,.8),d.fill(),d.shadowColor=`transparent`,d.strokeStyle=`rgba(150,60,5,.7)`,d.lineWidth=1,np(d,s,i,.8),d.stroke();for(let e=1;e<5;e++){let t=-n/2+n*e/5.5,i=r/2-(r-a)/2*(e/5.5);d.strokeStyle=`rgba(150,60,5,.45)`,d.beginPath(),d.moveTo(t,-i),d.lineTo(t+.6,i),d.stroke()}d.strokeStyle=`rgba(255,225,180,.85)`,d.lineWidth=Math.max(1.2,n*.07),d.lineCap=`round`,d.beginPath(),d.moveTo(-n*.4,-r*.26),d.lineTo(n*.38,-a*.24),d.stroke(),d.restore()}return u.scale=128*a,u}function Lm({seed:e=1,color:t=`#e23b3b`}={}){qf();let n=gf(e*43+7),r=Math.round(G(.5))+14,i=U(r,r),a=W(i),o=r/2,s=r*.74,c=G(.2),l=c*.46,u=G(.37),d=n.range(-.22,.22),f=(e,t,r,i)=>Zf(rp(r,i,18,n,.015),e,t);a.save(),a.shadowColor=`rgba(25,15,5,.45)`,a.shadowBlur=5,a.shadowOffsetX=5003,a.shadowOffsetY=4,a.fillStyle=`#000`,np(a,f(o-5e3,s+2,c*1.02,l*1.05)),a.fill(),a.restore(),a.fillStyle=tp(t,-.38),np(a,f(o,s+3.2,c,l)),a.fill(),a.fillStyle=t,np(a,f(o,s,c,l)),a.fill(),a.fillStyle=tp(t,.3),np(a,f(o-c*.12,s-l*.12,c*.7,l*.62)),a.fill(),a.fillStyle=`rgba(255,255,255,.7)`,np(a,f(o-c*.42,s-l*.36,c*.2,l*.16)),a.fill(),a.strokeStyle=tp(t,-.5),a.lineWidth=1,np(a,f(o,s,c,l)),a.stroke();let p=o+Math.sin(d)*u,m=s-Math.cos(d)*u-1,h=Math.max(2.6,G(.03));a.fillStyle=`#5d646c`,np(a,f(o,s-1,h*1.7,h*.8)),a.fill(),a.fillStyle=`#7d8790`,np(a,[[o-h,s-1],[o+h,s-1],[p,m]]),a.fill(),a.fillStyle=`#eef2f5`,np(a,[[o-h,s-1],[o-h*.1,s-1],[p,m]]),a.fill(),a.strokeStyle=`rgba(30,34,40,.75)`,a.lineWidth=.9,np(a,[[o-h,s-1],[o+h,s-1],[p,m]]),a.stroke(),a.fillStyle=`#fff`;let g=4.2;return np(a,[[p,m-g],[p+1,m-1],[p+g,m],[p+1,m+1],[p,m+g],[p-1,m+1],[p-g,m],[p-1,m-1]]),a.fill(),i}var Rm=Bf,zm=-.4,Bm=.9,Vm=2.5,Hm=new B,Um=new Set([`pine`,`bush`,`plant`]),Wm={classroom:{seed:11,sides:!0,litter:[`crayon`,`pencil`,`crayon`,`ruler`,`crayon`],kinds:[{kind:`crayon`,w:4,far:[2.6,3.3],near:[1.15,1.55],group:[2,4],spread:.6,fan:.17,seeds:5},{kind:`pencil`,w:3,far:[3.2,4],near:[1.4,1.7],group:[1,3],spread:.65,fan:.14,seeds:4},{kind:`ruler`,w:1,far:[3.3,4],near:null,group:[1,1],spread:1,fan:.22,seeds:3},{kind:`dino`,w:2,far:[2.6,3.3],near:[1.15,1.5],group:[1,1],spread:1,fan:.05,seeds:4},{kind:`glue`,w:2,far:[2.4,3],near:[1.2,1.5],group:[1,2],spread:.9,fan:.08,seeds:3},{kind:`apple`,w:3,far:null,near:[.9,1.2],group:[1,3],spread:.8,fan:.06,seeds:3}]},campfire:{seed:23,sides:!0,kinds:[{kind:`pine`,w:6,far:[3.2,5],near:[1.3,1.8],group:[1,3],spread:.6,fan:.03,seeds:14},{kind:`bush`,w:3,far:null,near:[.7,1],group:[1,2],spread:.75,fan:.02,seeds:5},{kind:`tent`,w:1.2,far:null,near:[1.3,1.6],group:[1,1],spread:1,fan:.03,seeds:2,max:2}],sky:[[`moon`,21.6,4.6,.4,1.9],[`star`,-4.6,4.4,1,.5],[`star`,-5.4,3.2,3.4,.38,2],[`star`,-3.9,5.2,3,.42,3],[`star`,22.6,3,3.2,.4,4],[`star`,20.4,5.6,2.2,.36,5],[`star`,23.2,5.2,1.4,.44,6]]},office:{seed:37,sides:!1,kinds:[{kind:`monitor`,w:3,far:[2.9,3.4],near:[1.4,1.7],group:[1,2],spread:.95,fan:.03,seeds:4},{kind:`plant`,w:2,far:[3,3.7],near:[1.3,1.7],group:[1,1],spread:1,fan:.04,seeds:3},{kind:`mug`,w:3,far:null,near:[.9,1.2],group:[1,2],spread:.85,fan:.06,seeds:3},{kind:`papers`,w:2,far:null,near:[.8,1.05],group:[1,2],spread:.55,fan:.1,seeds:3},{kind:`stapler`,w:2,far:null,near:[.6,.8],group:[1,1],spread:1,fan:.08,seeds:2}]}},Gm=.6,Km=1.65;function K(e){let t=new bo(e);return t.colorSpace=Un,t.anisotropy=4,t}function qm(e,t,n,r={}){let i=new Xa({map:e.isTexture?e:K(e),transparent:!0,alphaTest:r.soft?0:.35,depthWrite:!r.soft,side:2});return new co(new zs(t,n),i)}function Jm(e,t,n,r){let i=qm(e,t,n,r);return i.rotation.x=-Math.PI/2,i}function Ym(e,t=64,n=64){let r=document.createElement(`canvas`);return r.width=t,r.height=n,e(r.getContext(`2d`),t,n),r}function Xm(){let e=Ym(e=>{e.lineCap=`round`,e.lineJoin=`round`,e.strokeStyle=`#7a5230`,e.lineWidth=15,e.beginPath(),e.moveTo(96,96),e.lineTo(146,146),e.stroke(),e.strokeStyle=`#3a2c22`,e.lineWidth=11,e.beginPath(),e.arc(176,176,44,0,7),e.stroke(),e.lineCap=`butt`,e.strokeStyle=`#e8b48a`,e.lineWidth=40,e.beginPath(),e.moveTo(40,40),e.lineTo(92,92),e.stroke(),e.strokeStyle=`#e2533f`,e.lineWidth=56,e.beginPath(),e.moveTo(-30,-30),e.lineTo(58,58),e.stroke(),e.strokeStyle=`#fff6e6`,e.lineWidth=56;for(let t of[8,34])e.beginPath(),e.moveTo(t-5,t-5),e.lineTo(t+5,t+5),e.stroke();e.strokeStyle=`#b53a2c`,e.lineWidth=60,e.beginPath(),e.moveTo(54,54),e.lineTo(62,62),e.stroke(),e.fillStyle=`#e8b48a`,e.beginPath(),e.arc(106,106,29,0,7),e.fill(),e.lineCap=`round`,e.strokeStyle=`#f0c29c`,e.lineWidth=13;for(let t of[-1,0,1]){let n=108+t*13,r=108+t*13;e.beginPath(),e.moveTo(n+13,r-13),e.lineTo(n-9,r+9),e.stroke()}e.strokeStyle=`rgba(120,70,40,.55)`,e.lineWidth=2;for(let t of[-.5,.5]){let n=108+t*13,r=108+t*13;e.beginPath(),e.moveTo(n+15,r-15),e.lineTo(n-10,r+10),e.stroke()}},256,256),t=Ym(t=>{t.drawImage(e,0,0),t.globalCompositeOperation=`source-in`,t.fillStyle=`#fffdf6`,t.fillRect(0,0,256,256)},256,256);return Ym(n=>{n.save(),n.shadowColor=`rgba(20,12,6,.45)`,n.shadowBlur=6,n.shadowOffsetY=4,n.drawImage(t,0,0),n.restore();for(let e=0;e<14;e++)n.drawImage(t,Math.cos(e/14*6.283)*5,Math.sin(e/14*6.283)*5);n.fillStyle=`rgba(200,235,255,.38)`,n.beginPath(),n.arc(176,176,40,0,7),n.fill(),n.drawImage(e,0,0),n.strokeStyle=`rgba(255,255,255,.85)`,n.lineWidth=5,n.lineCap=`round`,n.beginPath(),n.arc(176,176,28,3.5,4.5),n.stroke()},256,256)}var Zm=e=>{let t=Math.max(0,Math.min(1,e));return t*t*(3-2*t)},Qm=.35;function $m(e){e.traverse(e=>{if(e.geometry&&e.geometry.dispose(),e.material)for(let t of[].concat(e.material))t.map&&!t.map.shared&&t.map.dispose(),t.dispose()})}var eh=(e,t)=>Math.atan2(-e,-t),th=(e,t,n,r)=>e+(t-e)*(1-Math.exp(-n*r));function nh(e,t,n){let r=document.createElement(`canvas`);r.width=e.width,r.height=e.height;let i=r.getContext(`2d`);i.drawImage(e,0,0);let a=(n*9301+49297)%233280,o=()=>(a=(a*9301+49297)%233280)/233280,s=r.width,c=r.height,l=[[s,0,-1,1],[0,c*.5,1,1],[0,0,1,1],[s,c*.55,-1,1]];for(let e=0;e<Math.min(t,l.length);e++){let[t,n,r,a]=l[e],u=Math.min(s,c)*(.36+o()*.1),d=[];for(let e=0;e<=10;e++){let i=e/10*(Math.PI/2),s=u*(.78+o()*.44);d.push([t+r*Math.cos(i)*s,n+a*Math.sin(i)*s])}i.globalCompositeOperation=`destination-out`,i.beginPath(),i.moveTo(t-r*8,n-a*8),i.lineTo(d[0][0]+r*4,d[0][1]-a*8);for(let[e,t]of d)i.lineTo(e,t);i.lineTo(t-r*8,d[10][1]+a*4),i.closePath(),i.fill(),i.globalCompositeOperation=`source-atop`,i.lineJoin=`round`;let f=()=>{i.beginPath(),d.forEach(([e,t],n)=>n?i.lineTo(e,t):i.moveTo(e,t)),i.stroke()};i.strokeStyle=`#f6f2e8`,i.lineWidth=7,f(),i.strokeStyle=`rgba(70,52,36,.22)`,i.lineWidth=1,f()}return r}var rh=e=>1.2+1.1*ge(ve[e]?.size).h,ih=class{constructor(e){this.r=new mf({canvas:e,antialias:(devicePixelRatio||1)<2||/[?&]aa=1/.test(location.search)}),this.r.setPixelRatio(Math.min(devicePixelRatio||1,2)),this.scene=new wi,this.scene.background=new Si(`#5a4332`),this.cam=new Fc(28,1,1,300),this.camBase=new B,this.camTarget=new B(r.w/2,0,r.h/2+.3),this.shake=0,this.players=new Map,this.weapons=new Map,this.items=new Map,this.weaponTex=new Map,this.scraps=new Map,this.confetti=[],this.pickups=new Map,this.pins=new Map,this.critters=new Map,this.heartDrops=new Map,this.shards=new Map,this.traps=new Map,this.rings=[],this.glue=[],this.glueKey=``,this.build=`photo`,this.bubbles=[],this.freeze=0,this.punch=0,this.ready=!1,this.fit(),addEventListener(`resize`,()=>this.fit()),this.init().catch(e=>console.error(`[render] could not load the paper kit`,e))}async init(){await Kf(`/efc/textures/`),this.buildArena(),this.tapeTexPlain=K(Nm({seed:4})),this.tapeTexPlain.shared=!0;{let e=Am(!1),t=Am(!0),n=Ym((n,r,i)=>{n.drawImage(e,0,0,r,i),n.save(),n.beginPath(),n.rect(0,0,r/2,i),n.clip(),n.drawImage(t,0,0,r,i),n.restore()},e.width,e.height);this.hearts=[K(e),K(t),K(n)];for(let e of this.hearts)e.shared=!0}this.pinTexPlain=K(Lm({seed:2})),this.pinTexPlain.shared=!0,this.dressPickups(),vm(n[r.stage]?.theme),this.zoneScale=22,this.zoneMargin=7,this.zoneCanvas=document.createElement(`canvas`),this.zoneCanvas.width=(r.w+14)*22,this.zoneCanvas.height=(r.h+14)*22,this.zoneTex=K(this.zoneCanvas),this.zone=new co(new zs(r.w+14,r.h+14),new Xa({map:this.zoneTex,transparent:!0,depthWrite:!1})),this.zone.rotation.x=-Math.PI/2,this.zone.position.set(r.w/2,.045,r.h/2),this.zone.renderOrder=3,this.zone.visible=!1,this.scene.add(this.zone),this.ash=Ym((e,t,n)=>{for(let r=0;r<420;r++)e.fillStyle=Math.random()<.5?`rgba(0,0,0,${.25+Math.random()*.4})`:`rgba(${150+Math.random()*60|0},${140+Math.random()*50|0},${130+Math.random()*40|0},${Math.random()*.22})`,e.fillRect(Math.random()*t,Math.random()*n,1+Math.random()*2.5,1+Math.random()*2.5)},160,160),this.ready=!0}buildArena(){let e=Sp(n[r.stage]?.theme);this.scene.background=new Si(e.bg);let t=this.arena=new hi;this.scene.add(t),this.scenery=[],this.flutter=[],this.twinkle=[],n[r.stage]?.theme===`plate`?this.buildPlateScenery(t):this.buildCraftScenery(t,n[r.stage]?.theme),t.add(new Cc(0xffffff,0xa89880,2.2));let a=new Rc(0xffffff,1.1);a.position.set(-5,14,9),t.add(a);let o=K(Dm({size:512,tint:e.desk}));o.wrapS=o.wrapT=bt,o.repeat.set(7,5);let c=new co(new zs(110,78),new Xa({map:o}));c.rotation.x=-Math.PI/2,c.position.set(r.w/2,-.03,r.h/2),t.add(c);let{canvas:l,margin:u}=em({w:r.w,h:r.h,px:64,seed:3,look:e.floor});this.margin=u;let d=Jm(Ym((e,t,n)=>{e.filter=`blur(5px)`,e.fillStyle=`rgba(20,12,6,.55)`,e.fillRect(6,6,t-12,n-12)},128,80),r.w+2*u+1,r.h+2*u+1,{soft:!0});d.position.set(r.w/2+.12,-.02,r.h/2+.18),t.add(d);let f=new co(new zs(r.w+2*u,r.h+2*u),new Xa({map:K(l)}));f.rotation.x=-Math.PI/2,f.position.set(r.w/2,0,r.h/2),t.add(f),this.blob=K(Ym(e=>{let t=e.createRadialGradient(32,32,4,32,32,30);t.addColorStop(0,`rgba(20,14,8,.5)`),t.addColorStop(1,`rgba(20,14,8,0)`),e.fillStyle=t,e.fillRect(0,0,64,64)})),this.blob.shared=!0,this.halo=K(Ym(e=>{let t=e.createRadialGradient(32,32,2,32,32,31);t.addColorStop(0,`rgba(255,255,255,.95)`),t.addColorStop(.5,`rgba(255,255,255,.42)`),t.addColorStop(1,`rgba(255,255,255,0)`),e.fillStyle=t,e.fillRect(0,0,64,64)})),this.halo.shared=!0,this.arrowTex=K(Ym(e=>{e.fillStyle=`rgba(255,255,255,.9)`;for(let t=34;t<128;t+=22)e.fillRect(11,t,10,13);e.beginPath(),e.moveTo(16,0),e.lineTo(32,28),e.lineTo(0,28),e.fill()},32,128)),this.arrowTex.shared=!0;for(let e of n[r.stage]?.decor??[]){let n=Jm(Ym((e,t,n)=>{e.filter=`blur(6px)`,e.fillStyle=`rgba(10,8,4,.7)`,e.fillRect(12,12,t-24,n-24)}),e.w+.75,e.h+.75,{soft:!0});n.position.set(e.x+e.w/2+.07,.018,e.z+e.h/2+.11),n.renderOrder=.95,t.add(n);let r=Jm(Fm({w:e.w,h:e.h,seed:Math.round(e.z*7)+1}),e.w,e.h);r.position.set(e.x+e.w/2,.024,e.z+e.h/2),r.renderOrder=1,t.add(r)}if(this.blowers=null,s.fan){let e=(e,n,i,a,o,s)=>{let c=K(Ym((t,r,i)=>{t.fillStyle=e,t.fillRect(0,0,r,i),t.fillStyle=n;for(let e=i*.16;e<i*.88;e+=i*.1)t.fillRect(r*.06,e,r*.88,i*.055)},200,96)),l=K(Ym((t,r,i)=>{t.fillStyle=e,t.fillRect(0,0,r,i),t.strokeStyle=n,t.lineWidth=6,t.strokeRect(8,8,r-16,i-16),t.fillStyle=s,t.font=`${Math.round(i*.62)}px sans-serif`,t.textAlign=`center`,t.textBaseline=`middle`,t.fillText(o,r/2,i/2+4)},160,160)),u=Array.from({length:6},(t,n)=>new $s(n===a?{map:c}:n===2||n===4?{map:l}:{color:e})),d=new co(new wo(1.7,1.5,3.4),u);return d.position.set(0,.75,r.h/2),t.add(d),{m:d,face:u[a],lit:[u[2],u[4]],glow:new Si(i),x:0}};this.blowers={1:e(`#eef3f7`,`#4a86b8`,`#3d9be0`,0,`❄`,`#2f7fc4`),[-1]:e(`#4a4744`,`#e2622a`,`#ff7a2a`,1,`♨`,`#ff8a3a`)},this.placeBlowers()}if(this.flames=[],s.fire){let e=s.fire,n=km(`fire`,{w:2,d:2,h:.4,seed:5}).top,r=e.r*2.5,i=Jm(Ym(e=>{let t=e.createRadialGradient(64,64,6,64,64,62);t.addColorStop(0,`rgba(255,170,60,.55)`),t.addColorStop(1,`rgba(255,120,30,0)`),e.fillStyle=t,e.fillRect(0,0,128,128)},128,128),e.r*6,e.r*6,{soft:!0});i.position.set(e.x,.012,e.z),i.renderOrder=1,t.add(i),this.fireGlow=i;let a=Jm(Ym((e,t,r)=>{e.beginPath(),e.arc(t/2,r/2,t/2-2,0,7),e.clip(),e.drawImage(n,0,0,t,r)},256,256),r,r);a.position.set(e.x,.02,e.z),a.renderOrder=1,t.add(a);let o=Ym(e=>{for(let[t,n]of[[`#e8543f`,1],[`#f29a2e`,.72],[`#ffe07a`,.42]])e.fillStyle=t,e.beginPath(),e.moveTo(32,62),e.bezierCurveTo(32-26*n,62,32-22*n,62-34*n,32,62-58*n),e.bezierCurveTo(32+22*n,62-34*n,32+26*n,62,32,62),e.fill()});for(let[n,r,i]of[[0,0,1.25],[-.36,.14,.85],[.34,.2,.9],[.05,-.3,.8]]){let a=new hi;a.position.set(e.x+n,.03,e.z+r+.25),a.rotation.x=zm;let s=qm(o,.85*i,1.25*i);s.position.y=.6*i,a.add(s),t.add(a),this.flames.push({sp:a,k:i,ph:n*9+r*5})}}let p=K(Ym((e,t,n)=>{e.filter=`blur(7px)`,e.fillStyle=`rgba(20,12,6,.6)`,e.fillRect(12,12,t-24,n-24)}));if(p.shared=!0,this.boxes=[],i.forEach((e,n)=>{if(e.low)return;let r=e.tall??1,i=km(e.kind??`woodblock`,{w:e.w,d:e.h,h:r,seed:n+1,letter:`EFCB`[n-1]??null}),a=e=>new $s({map:K(e)}),o=a(i.side),s=a(i.front),c=a(i.top),l=new co(new wo(e.w,r,e.h),[o,o,c,c,s,s]);l.position.set(e.x+e.w/2,r/2,e.z+e.h/2),t.add(l),this.boxes.push({x:e.x+e.w/2,z:e.z+e.h/2,mats:[o,s,c],char:0});let u=Jm(p,e.w+.9,e.h+.9,{soft:!0});u.position.set(e.x+e.w/2+.12,.012,e.z+e.h/2+.16),u.renderOrder=1,t.add(u)}),this.buildStream(t),this.flies=[],s.fire){let e=K(Ym(e=>{let t=e.createRadialGradient(16,16,1,16,16,15);t.addColorStop(0,`rgba(250,255,190,1)`),t.addColorStop(.3,`rgba(210,240,120,.7)`),t.addColorStop(1,`rgba(180,230,90,0)`),e.fillStyle=t,e.fillRect(0,0,32,32)},32,32));for(let n=0;n<10;n++){let n=new Ua(new ka({map:e,depthWrite:!1,transparent:!0}));n.scale.set(.13,.13,1),n.renderOrder=4,this.flies.push({m:n,x:-1+Math.random()*(r.w+2),z:-.8+Math.random()*(r.h+1.6),y:.8+Math.random()*1.3,ph:Math.random()*40}),t.add(n)}}}buildStream(e){this.water=null;let t=i.filter(e=>e.low);if(!t.length)return;let n=t[0].x,r=t[0].w,a=Math.min(...t.map(e=>e.z))-.02,o=Math.max(...t.map(e=>e.z+e.h))+.02,s=e=>.12*Math.sin(e*1.15+.6)+.05*Math.sin(e*2.9+2),c=e=>n-.07+s(e)-.04*Math.sin(e*2.3+1),l=e=>n+r+.07+s(e)+.04*Math.sin(e*1.9+4),u=(t,n,r,i,s,c)=>{let l=[],u=[],d=[];for(let e=0;e<=72;e++){let r=a+(o-a)*e/72;if(l.push(t(r),i,r,n(r),i,r),u.push(0,r*c,1,r*c),e<72){let t=e*2;d.push(t,t+1,t+2,t+1,t+3,t+2)}}let f=new va;f.setAttribute(`position`,new oa(l,3)),f.setAttribute(`uv`,new oa(u,2)),f.setIndex(d);let p=new co(f,new Xa({map:r,transparent:!0,depthWrite:!1,side:2}));return p.renderOrder=s,e.add(p),p},d=Math.random,f=K(Ym((e,t,n)=>{let r=e.createLinearGradient(0,0,t,0);r.addColorStop(0,`#27525f`),r.addColorStop(.3,`#3a7b8a`),r.addColorStop(.72,`#43899a`),r.addColorStop(1,`#2f6573`),e.fillStyle=r,e.fillRect(0,0,t,n);let i=t=>{for(let r of[-n,0,n])e.save(),e.translate(0,r),t(),e.restore()};for(let r=0;r<90;r++){let r=d()*t,a=d()*n,o=5+d()*14,s=3+d()*7,c=d()<.55?`rgba(14,40,50,.13)`:`rgba(190,230,230,.08)`;i(()=>{e.fillStyle=c,e.beginPath(),e.ellipse(r,a,o,s,0,0,7),e.fill()})}e.lineCap=`round`;for(let r=0;r<10;r++){let a=t*(.14+.5*d()),o=n*r/10+d()*12,s=t*(.16+.22*d()),c=.28+d()*.3,l=1.4+d()*1.4;i(()=>{e.strokeStyle=`rgba(232,248,246,${c})`,e.lineWidth=l,e.beginPath(),e.moveTo(a,o),e.quadraticCurveTo(a+s*.25,o-4,a+s*.5,o),e.quadraticCurveTo(a+s*.75,o+4,a+s,o),e.stroke()})}},128,256));f.wrapT=bt,this.water=u(c,l,f,.013,.8,.5);let p=e=>K(Ym((t,n,r)=>{let i=t.createLinearGradient(0,0,n,0);i.addColorStop(0,`rgba(48,34,20,0)`),i.addColorStop(.3,`rgba(48,34,20,.5)`),i.addColorStop(.42,`rgba(34,24,14,.85)`),e?(i.addColorStop(.5,`rgba(8,22,28,.6)`),i.addColorStop(1,`rgba(8,22,28,0)`)):(i.addColorStop(.5,`rgba(255,255,255,.2)`),i.addColorStop(.62,`rgba(255,255,255,0)`),i.addColorStop(1,`rgba(255,255,255,0)`)),t.fillStyle=i,t.fillRect(0,0,n,r)},64,4));u(e=>c(e)-.15,e=>c(e)+.2,p(!0),.015,.9,.5),u(e=>l(e)+.15,e=>l(e)-.2,p(!1),.015,.9,.5)}placeBlowers(){if(this.blowers){this.cam.updateMatrixWorld(),this.cam.updateProjectionMatrix();for(let e of[1,-1]){let t=this.blowers[e],n=-e,i=-60,a=r.w+60;for(let e=0;e<28;e++){let e=(i+a)/2;Hm.set(e,.75,r.h/2).project(this.cam).x<n?i=e:a=e}t.x=e>0?Math.min(i,-.95):Math.max(i,r.w+.95),t.m.position.x=t.x}}}buildCraftScenery(e,t){let n=Wm[t];if(!n)return;this.craftTex??=new Map,this.sceneryShadow??=(()=>{let e=K(Ym(e=>{let t=e.createRadialGradient(32,32,2,32,32,30);t.addColorStop(0,`rgba(20,12,6,.55)`),t.addColorStop(1,`rgba(20,12,6,0)`),e.fillStyle=t,e.fillRect(0,0,64,64)}));return e.shared=!0,e})();let i=(e,t)=>{let n=e+`:`+t,r=this.craftTex.get(n);if(!r){let i=Em(e,t);r=K(i),r.shared=!0,r.aspect=i.width/i.height,this.craftTex.set(n,r)}return r},a=t===`campfire`,o=r.w,s=n.seed,c=()=>(s=Math.imul(s,1664525)+0x3c6ef35f>>>0,s/4294967296),l=(e,t)=>e+(t-e)*c(),u=(t,n,r,o,s,l,u)=>{let d=i(t,n),f=s*d.aspect,p=new hi,m=qm(d,f,s);m.position.y=s/2,m.scale.x=l,a&&m.material.color.setRGB(.6,.66,.84),p.add(m),p.position.set(r,-.02,o),p.rotation.x=-.3,p.rotation.z=u,e.add(p);let h=Jm(this.sceneryShadow,f*1.1,.9,{soft:!0});h.position.set(r+.15,-.024,o+.2),e.add(h),Um.has(t)&&this.scenery.push({g:p,ph:c()*9,amp:.006+.004*s,base:u})},d={},f=``,p=(e,t,r,a=1)=>{let o=n.kinds.filter(t=>t[e]&&t.kind!==f&&(!t.max||(d[t.kind]??0)<t.max));if(!o.length)return 0;let s=c()*o.reduce((e,t)=>e+t.w,0),p=o[o.length-1];for(let e of o)if((s-=e.w)<=0){p=e;break}f=p.kind,d[p.kind]=(d[p.kind]??0)+1;let m=p.group[0]+Math.floor(c()*(p.group[1]-p.group[0]+1)),h=0;for(let n=0;n<m;n++){let o=l(...p[e])*a*(n?l(.76,1):1),s=Math.floor(c()*p.seeds),d=o*i(p.kind,s).aspect,f=n-(m-1)/2;u(p.kind,s,t+f*d*p.spread+l(-.1,.1),r+(n%2?.09:-.09)*n+l(-.12,.12),o,c()<.5?1:-1,f*p.fan+l(-.07,.07)),h=Math.max(h,d*(1+(m-1)*p.spread))}return h};for(let e=l(-3.8,-2.4);e<o+3.6;)e+=p(`far`,e,l(-4.6,-3.3))*.5+l(.8,2.4);f=``;for(let e=l(-2.8,-1);e<o+2.6;)e+=p(`near`,e,l(-2.2,-1.45))*.5+l(1,2.8);if(n.sides)for(let e of[-1,1])for(let t=l(.1,1.3);t<6.9;t+=l(1.2,2.5)){let n=c()<.45,r=l(n?3.4:1.9,n?4.9:2.8);p(n?`far`:`near`,e<0?-r:o+r,t+l(-.3,.3),n?.8:1.5)}for(let t=0;t<(n.litter?16:0);t++){let r=i(n.litter[Math.floor(c()*n.litter.length)],Math.floor(c()*5)),a=l(1.3,2.1),s=c()<.5,u=s?l(-4.5,o+4.5):c()<.5?-l(1.6,5.2):o+l(1.6,5.2),d=s?l(-5,-1.4):l(-.5,7.6),f=Jm(r,a*r.aspect,a);f.position.set(u,-.021+t*3e-4,d),f.rotation.z=l(0,6.283),e.add(f)}for(let[t,r,a,o,s,l=1]of n.sky??[]){let n=i(t,l),u=qm(n,s*n.aspect,s);u.position.set(r,a,o),u.rotation.x=-.3,e.add(u),t===`star`&&this.twinkle.push({m:u,ph:c()*9})}}stageShots(e,t,i=()=>!0){if(!this.ready)return;let a=e.filter(e=>n[e]&&(n[e].theme!==`plate`||dm())),o=e.filter(e=>n[e]&&!a.includes(e));if(a.length){let e=r.stage,n=this.r.domElement,i=document.createElement(`canvas`),o=i.getContext(`2d`),s=1.6;i.width=352,i.height=220,this.shotSize=[480,320];try{for(let e of a){l(e),this.setStage(),this.r.render(this.scene,this.cam);let a=1,c=-1,u=1,d=-1;for(let[e,t,n]of[[0,0,0],[r.w,0,0],[0,0,r.h],[r.w,0,r.h],[0,1.3,0],[r.w,1.3,0]]){let r=new B(e,t,n).project(this.cam);a=Math.min(a,r.x),c=Math.max(c,r.x),u=Math.min(u,r.y),d=Math.max(d,r.y)}let f=(c-a)/2*n.width,p=(d-u)/2*n.height,m=Math.max(f,p*s)*1.03,h=m/s;o.drawImage(n,((a+c)/2+1)/2*n.width-m/2,(1-(u+d)/2)/2*n.height-h/2,m,h,0,0,i.width,i.height),t(e,i.toDataURL(`image/jpeg`,.85))}}finally{this.shotSize=null,l(e),this.setStage()}}o.length&&um(`/efc/plates/`).then(()=>{let e=()=>i()?this.stageShots(o,t,i):setTimeout(e,1500);e()}).catch(()=>{})}mend(e,t,n,r){let i=r&&this.weaponMesh(r);i&&(this.scene.add(i),(this.flyers??=[]).push({m:i,id:e,x:t,z:n,t:0}))}artTex(e){this.plateTex??=new Map;let t=this.plateTex.get(e);return t||(t=K(fm(e)),t.shared=!0,this.plateTex.set(e,t)),t}buildPlateScenery(e){if(!dm()){um(`/efc/plates/`).then(()=>{this.ready&&n[r.stage]?.theme===`plate`&&this.setStage()}).catch(e=>console.warn(`[render] the plates did not load`,e));return}let t=e=>this.artTex(e);this.sceneryShadow??=(()=>{let e=K(Ym(e=>{let t=e.createRadialGradient(32,32,2,32,32,30);t.addColorStop(0,`rgba(20,12,6,.55)`),t.addColorStop(1,`rgba(20,12,6,0)`),e.fillStyle=t,e.fillRect(0,0,64,64)}));return e.shared=!0,e})();let i=r.w;for(let[n,r,a,o,s]of[[`orchids`,-3.5,2.3,3.5,.17],[`treeferns`,-3.2,6.7,3.1,-.24],[`hummingbirds`,i+3.5,2.6,3.5,-.15],[`beetles`,i+3.1,6.9,2.9,.28],[`arum`,4,-3,2.9,.1],[`cattail`,12.7,-3.1,2.9,-.13]]){let i=fm(`sheet-`+n),c=o/Math.max(i.width,i.height),l=i.width*c,u=i.height*c,d=Jm(this.sceneryShadow,l*1.25,u*1.2,{soft:!0});d.position.set(r+.1,-.026,a+.14),d.rotation.z=s,e.add(d);let f=Jm(t(`sheet-`+n),l,u);f.position.set(r,-.018,a),f.rotation.z=s,e.add(f)}[[`pineapple`,.6,-3.5,4.4],[`cereus`,4.3,-3.6,4],[`banana`,8.1,-3.5,4.3],[`cassava`,12,-3.6,4.4,-1],[`cactus1`,15.9,-3.5,3.5],[`foxglove`,-1.2,-2.4,3.3],[`poppy`,2.5,-2.4,3],[`iris`,6.1,-2.4,3.2],[`lily`,10.1,-2.4,3.2],[`monkshood`,13.8,-2.4,3.3],[`datura`,17.7,-2.4,3.1,-1],[`fern`,.4,-1.4,2.3],[`mushroom`,4.6,-1.4,1.5],[`cactus2`,8.9,-1.45,1.7],[`fern`,12.6,-1.4,2.2,-1],[`mushroom`,16.3,-1.4,1.4,-1],[`datura`,-3.7,2.4,3],[`poppy`,-3.8,5.2,2.8,-1],[`iris`,-2.2,1,2.6],[`fern`,-1.9,3.7,2.1,-1],[`cactus2`,-2.1,6.2,1.5],[`foxglove`,i+3.7,2.5,3.1,-1],[`monkshood`,i+3.8,5.3,2.9],[`lily`,i+2.2,1.1,2.6,-1],[`fern`,i+1.9,3.8,2.1],[`cactus1`,i+2.2,6.3,1.7]].forEach(([n,r,i,a,o=1])=>{let s=fm(n),c=a*s.width/s.height,l=new hi,u=qm(t(n),c,a);u.position.y=a/2,u.scale.x=o,l.add(u),l.position.set(r,-.02,i),l.rotation.x=-.3,e.add(l);let d=Jm(this.sceneryShadow,c*1.1,.9,{soft:!0});d.position.set(r+.15,-.024,i+.2),e.add(d),this.scenery.push({g:l,ph:Math.random()*9,amp:.008+.006*a,base:Math.sin(r*12.9898+i*78.233)*.07})});for(let[n,r,a,o]of[[2.2,3.5,-2,.9],[12.9,3.9,-2.9,1],[i+2.7,2.9,3.1,.8],[-2.7,2.7,4.4,.8]]){let i=qm(t(`swallowtail`),o,o*.92);i.rotation.x=-.3,e.add(i),this.flutter.push({m:i,x:n,y:r,z:a,ph:Math.random()*9})}}dressPickups(){let e=n[r.stage]?.theme===`plate`;if(e&&!this.peyoteTex&&(this.peyoteTex=K(Sm({seed:4})),this.peyoteTex.shared=!0),e&&dm()&&!this.peyoteReal){let e=fm(`peyote`);this.peyoteTex=K(Ym((t,n,r)=>{let i=n*e.height/e.width;t.drawImage(e,0,r*.94-i,n,i)},256,256)),this.peyoteTex.shared=!0,this.peyoteReal=!0}this.tapeTex=this.tapeTexPlain,this.pinTex=e?this.peyoteTex:this.pinTexPlain}setStage(){if(!this.ready)return;this.scene.remove(this.arena),$m(this.arena),this.buildArena(),this.dressPickups(),vm(n[r.stage]?.theme)&&this.rebuild();let e=this.zoneScale,t=this.zoneMargin,i=(r.w+2*t)*e,a=(r.h+2*t)*e;(this.zoneCanvas.width!==i||this.zoneCanvas.height!==a)&&(this.zoneCanvas.width=i,this.zoneCanvas.height=a,this.zoneTex.dispose(),this.zoneTex=K(this.zoneCanvas),this.zone.material.map=this.zoneTex,this.zone.geometry.dispose(),this.zone.geometry=new zs(r.w+2*t,r.h+2*t),this.zone.position.set(r.w/2,.045,r.h/2)),this.zone.visible=!1,this.camTarget.set(r.w/2,0,r.h/2+.3),this.glueKey=``,this.fit()}emote(e,t){let n=this.players.get(e);if(!n||!this.ready)return;let r=new Ua(new ka({map:K(Ym(e=>{e.fillStyle=`#fff`,e.beginPath(),e.arc(48,48,44,0,7),e.fill(),e.lineWidth=4,e.strokeStyle=`#3a2c22`,e.stroke(),e.font=`54px sans-serif`,e.textAlign=`center`,e.textBaseline=`middle`,e.fillText(t,48,52)},96,96)),depthTest:!1,transparent:!0}));r.userData.w=1.35,r.userData.h=1.35,r.position.set(n.g.position.x,n.top+1.25,n.g.position.z+n.back),r.renderOrder=7,this.scene.add(r),this.bubbles.push({s:r,life:1,slow:.55}),n.pop=.5}fit(){let e=this.shotSize?.[0]??innerWidth,t=this.shotSize?.[1]??innerHeight;this.r.setSize(e,t,!1),this.cam.aspect=e/t,this.cam.updateProjectionMatrix();let n=matchMedia(`(pointer: coarse)`).matches||location.search.includes(`touch`)?Math.min(56,e*.066):0,i=.985-2*n/e,a=new B(0,1,n?.72:.84).normalize(),o=[];for(let e of[-.3,r.w+.3])o.push(new B(e,0,r.h+.45),new B(e,0,-.3),new B(e,2.8,.3));let s=4,c=200;for(let e=0;e<26;e++){let e=(s+c)/2;this.cam.position.copy(this.camTarget).addScaledVector(a,e),this.cam.lookAt(this.camTarget),this.cam.updateMatrixWorld(),o.every(e=>{let t=e.clone().project(this.cam);return Math.abs(t.x)<=i&&t.y<=.97&&t.y>=-.985})?c=e:s=e}this.camBase.copy(this.camTarget).addScaledVector(a,c),this.cam.position.copy(this.camBase),this.cam.lookAt(this.camTarget);{let e=this.camBase.distanceTo(this.camTarget),t=this.cam.near,n=this.cam.far;this.pullUnits=-(Gm*t*n/((n-t)*e*e))*2**24}{let e=this.camBase.clone().sub(this.camTarget).normalize().y;this.camSin=Math.max(.3,e),this.camCos=Math.sqrt(1-this.camSin**2)}this.placeBlowers()}pull(e,t=Gm){let n=(this.pullUnits??0)*(t/Gm);return e.traverse(e=>{let t=e.material;!t||t.isSpriteMaterial||t.polygonOffset&&t.polygonOffsetUnits===n||(t.polygonOffset||(t.polygonOffset=!0,t.polygonOffsetFactor=0,t.needsUpdate=!0),t.polygonOffsetUnits=n)}),e}pullAt(e,t,n){let r=Gm;for(let a of i){if(a.low)continue;let i=Math.max(a.x,Math.min(e,a.x+a.w)),o=Math.max(a.z,Math.min(t,a.z+a.h)),s=Math.hypot(e-i,t-o),c=Math.min(1,Math.max(0,(n+.75-s)/.3))*Math.min(1,Math.max(0,(t-a.z+.3)/.3));c>0&&(r=Math.max(r,Gm+Math.max(0,(a.tall??1)/(this.camSin??.7)+.25-Gm)*c))}return r}pullAll(e){let t=[];for(let n of e.players){let e=this.players.get(n.id);e&&t.push({o:e,x:n.x,z:n.z,pl:this.pullAt(n.x,n.z,n.r)})}t.sort((e,t)=>e.z-t.z);for(let e=1;e<t.length;e++)for(let n=0;n<e;n++){let r=t[n],i=t[e];Math.abs(r.x-i.x)<1.8&&(i.pl=Math.max(i.pl,r.pl-(i.z-r.z)*(this.camCos??.7)+.02))}for(let e of t)this.pull(e.o.g,e.pl);for(let e of this.weapons.values())this.pull(e.g,this.pullAt(e.g.position.x,e.g.position.z,.3))}item(e){let t=ve[e];if(!t)return null;let n=this.items.get(e);if(n?.failedAt){if(performance.now()-n.failedAt<3e3)return null;this.items.delete(e),n=null}if(n&&!n.then)return n;if(!n){let n=Jf({img:Ce(t),mask:we(t)}).then(t=>this.items.set(e,t),()=>this.items.set(e,{failedAt:performance.now()}));this.items.set(e,n)}return null}weaponTexture(e){if(this.weaponTex.has(e))return this.weaponTex.get(e);let t=this.item(e);if(!t)return null;let n=Bp(t,{seed:e.length*7+e.charCodeAt(0),eyes:!1}),r=K(n);return r.shared=!0,r.aspect=n.width/n.height,this.weaponTex.set(e,r),r}weaponMesh(e){let t=this.weaponTexture(e);if(!t)return null;let n=rh(e),r=Jm(t,t.aspect>=1?n:n*t.aspect,t.aspect>=1?n/t.aspect:n);return r.userData.item=e,r}handMesh(e){let t=this.weaponTexture(e);if(!t)return null;let n=rh(e)*.92,r=t.aspect>=1?n:n*t.aspect,i=t.aspect>=1?n/t.aspect:n,a=qm(t,r,i);return a.position.y=i/2-.06,a.userData.len=i-.06,a.userData.wid=r,a}buildCharacter(e){let t=this.item(e.body);if(!t)return null;let n=Rm[e.slot%Rm.length],r=e.id*13+1,i=this.build===`photo`,a=new hi,o=$p(n,{seed:r}),s=Jm(o,2*e.r*o.width/128,2*e.r*o.height/128);s.position.y=.02,s.renderOrder=1,a.add(s);let c=new hi;c.rotation.x=zm,a.add(c);let l=new hi;c.add(l);let d=i?Zp(e.style,{color:n,seed:r}):Xp(e.style,{color:n,seed:r}),f=Lp({...t,eyes:ve[e.body]?.eyes??null},{seed:r,part:i?`whole`:`top`,eyes:!0}),p=i?1.05:Bm,m=f.width/f.height*p,h=i?1.4:1.25;m>h&&(p*=h/m,m=h);let g=i?[0,e.style===`stick`?.44:.3]:[d.neck[0],d.neck[1]-.05],_=new hi;_.position.set(g[0],g[1],i?.02:.06);let v=qm(f,m,p);v.position.y=p/2,_.add(v),l.add(_),this.crownTex??=(()=>{let e=K(Ym(e=>{let t=()=>{e.beginPath(),e.moveTo(14,82),e.lineTo(8,26),e.lineTo(38,52),e.lineTo(64,10),e.lineTo(90,52),e.lineTo(120,26),e.lineTo(114,82),e.closePath()};e.lineJoin=`round`,t(),e.strokeStyle=`#fffdf6`,e.lineWidth=15,e.stroke(),t(),e.fillStyle=`#f6c531`,e.fill(),e.strokeStyle=`#3a2c22`,e.lineWidth=4,e.stroke();for(let[t,n,r,i]of[[64,62,9,`#e8543f`],[34,68,6,`#3f8fe8`],[94,68,6,`#3f8fe8`],[8,24,5,`#fffdf6`],[64,9,5,`#fffdf6`],[120,24,5,`#fffdf6`]])e.beginPath(),e.arc(t,n,r,0,7),e.fillStyle=i,e.fill(),e.lineWidth=3,e.stroke()},128,96));return e.shared=!0,e})();let y=Math.max(.34,Math.min(.6,m*.62)),b=qm(this.crownTex,y,y*.75);b.position.set(0,p+y*.2,.025),b.rotation.z=-.1,b.visible=!1,_.add(b);let x=new hi;x.position.set(g[0]-m*.3,g[1]+p*.62,-.03),x.rotation.z=.6,x.scale.setScalar(.72),l.add(x);let S=d.parts.find(e=>e.name===`armR`),C,w;if(i){let[e,t]=f.edge(.58);C=[Math.min(e*m-.05,.5),g[1]+p*(1-t)],w=S?[C[0]+d.hand[0]-d.shoulder[0],C[1]+d.hand[1]-d.shoulder[1]]:[e*m+.24,C[1]-.1]}else C=S?S.at:d.hand,w=d.hand;S||(C=w);let T=new hi;T.position.set(C[0],C[1],.09),l.add(T);let E=new hi;E.position.set(w[0]-C[0],w[1]-C[1],-.02),E.rotation.z=-.35,T.add(E);let D={};if(d.parts.forEach((e,t)=>{let n=new hi,r=e.canvas.width/128,a=e.canvas.height/128,o=qm(e.canvas,r,a);o.position.set(r/2-e.pivot[0]/128,e.pivot[1]/128-a/2,0),n.add(o),D[e.name]=n,e===S?(n.position.set(0,0,.01),T.add(n)):(n.position.set(e.at[0],e.at[1],(i?.03:0)+t*.008),l.add(n))}),!S){let e=Qp(.56,{seed:r}),t=qm(e,e.width/128,e.height/128);t.rotation.z=Math.PI/2+.08,t.position.set(w[0]-.2,w[1]-.03,.06),l.add(t)}let O=qm(this.tapeTex,.46,.46);if(O.rotation.z=.3,O.visible=!1,i){let e=f.spot?.();O.position.set(e?e[0]*m:.02,e?p*(1-e[1]):p*.45,.03),_.add(O)}else O.position.set(.02,d.neck[1]*.62,.05),l.add(O);let k=e.r/u.PLAYER_R*Km;k=Math.min(k,Vm/(g[1]+p)),c.scale.setScalar(k),E.scale.setScalar(1.15/k);let A=(g[1]+p)*k,j=A*Math.cos(zm),M=A*Math.sin(zm),N=new hi,ee=new zs(.34,1);ee.translate(0,.5,0);let te=new co(ee,new Xa({map:this.arrowTex,transparent:!0,depthWrite:!1}));te.rotation.x=-Math.PI/2,te.position.y=.04,te.renderOrder=2,N.add(te),N.visible=!1,a.add(N);let ne=new hi;ne.position.y=.45,ne.visible=!1,a.add(ne);let re=new co(new Bs(e.r*1.2,e.r*1.36,48,1,Math.PI/2,Math.PI*2),new Xa({color:`#fff`,transparent:!0,opacity:.6,side:2,depthWrite:!1}));re.rotation.x=-Math.PI/2,re.position.y=.03,re.renderOrder=2,a.add(re);let ie=new hi;ie.position.y=.5,ie.visible=!1;let ae=new co(new Bs(e.r+.42,e.r+.62,24,1,-1.15,2.3),new Xa({color:`#ffffff`,transparent:!0,opacity:.85,side:2,depthWrite:!1}));ae.rotation.x=-Math.PI/2,ae.renderOrder=3,ie.add(ae),a.add(ie);let oe=new hi,se=new ts;se.moveTo(e.r*1.42,-e.r*.34),se.lineTo(e.r*1.95,0),se.lineTo(e.r*1.42,e.r*.34),se.closePath();let ce=new co(new Vs(se),new Xa({color:n,side:2,depthWrite:!1})),le=new co(new Vs(se),new Xa({color:`#ffffff`,side:2,depthWrite:!1}));le.scale.setScalar(1.16),le.position.x=-e.r*.27,ce.position.z=.002;let ue=new hi;ue.rotation.x=-Math.PI/2,ue.add(le,ce),oe.add(ue),oe.position.y=.035,a.add(oe);let de=new Ua(new ka({map:this.badge(n,e.maxHp,e.maxHp,0),depthTest:!1}));de.position.set(0,j+.44,M),de.renderOrder=5,a.add(de),this.starTex??=(()=>{let e=K(Ym(e=>{e.beginPath();for(let t=0;t<10;t++){let n=t/10*Math.PI*2-Math.PI/2,r=t%2?11:24;e[t?`lineTo`:`moveTo`](32+Math.cos(n)*r,33+Math.sin(n)*r)}e.closePath(),e.lineJoin=`round`,e.lineWidth=9,e.strokeStyle=`#fffdf6`,e.stroke(),e.fillStyle=`#ffd023`,e.fill()},64,64));return e.shared=!0,e})();let fe=new Ua(new ka({map:this.starTex,depthTest:!1}));fe.scale.set(.4,.4,1),fe.position.set(0,j+.44,M),fe.renderOrder=6,fe.visible=!1,a.add(fe),this.spiralTex??=(()=>{let e=K(Ym(e=>{e.fillStyle=`#fffdf6`,e.beginPath(),e.arc(32,32,30,0,7),e.fill(),e.strokeStyle=`#26221f`,e.lineWidth=3,e.stroke(),e.lineWidth=4.5,e.lineCap=`round`,e.beginPath();for(let t=0;t<15.7;t+=.2)e[t?`lineTo`:`moveTo`](32+Math.cos(t)*1.6*t,32+Math.sin(t)*1.6*t);e.stroke()},64,64));return e.shared=!0,e})();let pe=(f.eyes??[]).map(e=>{let t=Math.max(.12,e.r*p*2.2),n=qm(this.spiralTex,t,t);return n.position.set((e.x-.5)*m,p*(1-e.y),.015),n.visible=!1,_.add(n),n});return this.scene.add(a),{g:a,key:[e.body,e.style,e.name,e.slot,e.r,e.maxHp].join(`|`),lean:c,flip:l,parts:D,head:_,hm:v,hc:f,dmg:0,patch:O,crown:b,crownUp:y*.62,top:j,back:M,arm:T,grip:E,gripKey:null,arrow:N,am:te,swoosh:ne,swooshReach:0,ring:re,notch:oe,guardArc:ie,dashWas:1,tag:de,star:fe,hm:v,spirals:pe,color:n,backG:x,scale:k,slot:e.slot,phase:0,move:0,fall:0,face:1,px:e.x,pz:e.z,alive:!0}}scrap(e){this.scraps.has(e)||this.scraps.set(e,Array.from({length:6},(t,n)=>{let r=K(Mm(e,n+1));return r.shared=!0,r}));let t=this.scraps.get(e);return t[Math.floor(Math.random()*t.length)]}spark(e,t){this.burst(e,t,-1,9)}setBuild(e){this.build=e===`head`?`head`:`photo`,this.rebuild()}setTint(e){Op(e),this.rebuild()}setArt(e){xp(e),this.setStage()}setLook(e){Tp(e),this.rebuild()}rebuild(){for(let e of this.weaponTex.values())e.dispose();this.weaponTex.clear();for(let e of this.players.values())this.scene.remove(e.g),$m(e.g);for(let e of this.weapons.values())this.scene.remove(e.g),$m(e.g);this.players.clear(),this.weapons.clear()}retape(e){let t=this.players.get(e);if(!t)return;let n=qm(this.tapeTex,.5,.5);n.position.set(t.g.position.x,.9,t.g.position.z);let r=Math.random()*Math.PI*2;this.confetti.push({m:n,vx:Math.cos(r)*3.5,vz:Math.sin(r)*3.5,vy:6.5,life:1.8,spin:14}),this.scene.add(n),t.patchPop=1,t.pop=.6}say(e,t){let n=this.players.get(e);if(!n||!this.ready)return;if(this.slipTex??=new Map,!this.slipTex.has(t)){let e=jm(t),n=K(e);n.shared=!0,n.userData={w:e.width,h:e.height},this.slipTex.set(t,n)}let r=this.slipTex.get(t),i={width:r.userData.w,height:r.userData.h},a=new Ua(new ka({map:r,depthTest:!1,transparent:!0}));a.userData.w=i.width/128*1.7,a.userData.h=i.height/128*1.7,a.position.set(n.g.position.x+(Math.random()-.5)*.8,n.top+1.05,n.g.position.z+n.back),a.renderOrder=6,this.scene.add(a),this.bubbles.push({s:a,life:1})}pop(e,t){let n=this.players.get(e);n&&(n.pop=t===`dodge`?-.6:t===`cast`?.7:1,(t===`hurt`||t===`block`)&&(n.rattle=1,this.freeze=Math.max(this.freeze,t===`hurt`?.08:.06)),t===`hurt`?(n.reel=1,this.shake=Math.max(this.shake,.16),this.impact(n.g.position.x,n.top*.55,n.g.position.z+n.back,1.5)):(t===`block`||t===`clash`||t===`deflect`)&&this.impact(n.g.position.x,n.top*.55,n.g.position.z+n.back,.95))}hit(e,t,n,r=1,i=!1){let a=this.players.get(e);if(!a||!this.ready)return;let o=a.g.position.x,s=a.g.position.z,c=o-(t??o),l=s-(n??s),u=Math.hypot(c,l);u<.05?(c=-a.face,l=0):(c/=u,l/=u);let d=r>=2?1.7:1;a.pop=1,a.rattle=d,a.reel=d,a.reelDir=c>=0?1:-1,this.freeze=Math.max(this.freeze,i?.05:.07*d),this.shake=Math.max(this.shake,.15*d),this.impact(o-c*.35,a.top*.55,s+a.back-l*.35,1.35*d);let f=Math.atan2(l,c);for(let e=0;e<Math.round(8*d);e++){let t=qm(this.scrap(e%2?`#ffffff`:`#f2b632`),.22,.22);t.position.set(o,.8,s);let n=f+(Math.random()-.5)*1.3,r=(3+Math.random()*5)*(.7+.3*d);this.confetti.push({m:t,vx:Math.cos(n)*r,vz:Math.sin(n)*r,vy:2.5+Math.random()*4.5,life:1.2+Math.random()*.7,spin:(Math.random()-.5)*20}),this.scene.add(t)}let p=Math.min(3,Math.max(1,r));for(let e=0;e<p;e++){let t=qm(this.lostHeart(a.color),.36,.36);t.position.set(o+(e-(p-1)/2)*.32,a.top+.5,s+a.back+.02),this.confetti.push({m:t,vx:c*1.8+(Math.random()-.5)*1.2,vz:l*1.8+.5,vy:5.5+Math.random()*1.5,life:1.5,spin:(Math.random()-.5)*9}),this.scene.add(t)}i&&(this.slow=.42,this.punch=Math.max(this.punch,.55))}lostHeart(e){this.lostHearts??=new Map;let t=this.lostHearts.get(e);return t||(t=K(Ym(t=>{t.beginPath();for(let e=0;e<=24;e++){let n=e/24*6.283,r=16*Math.sin(n)**3,i=-(13*Math.cos(n)-5*Math.cos(2*n)-2*Math.cos(3*n)-Math.cos(4*n));t[e?`lineTo`:`moveTo`](32+r*1.4,30+i*1.4)}t.closePath(),t.lineJoin=`round`,t.lineWidth=9,t.strokeStyle=e,t.stroke(),t.fillStyle=`#fffdf6`,t.fill()})),t.shared=!0,this.lostHearts.set(e,t)),t}impact(e,t,n,r){if(!this.ready)return;this.impactTex??=(()=>{let e=K(Ym(e=>{let t=(t,n,r,i)=>{e.beginPath();for(let i=0;i<t*2;i++){let a=i/(t*2)*6.283,o=(i%2?n:r)*(.88+.24*Math.abs(Math.sin(i*2.7)));e[i?`lineTo`:`moveTo`](64+Math.cos(a)*o,64+Math.sin(a)*o)}e.closePath(),e.fillStyle=i,e.fill()};t(11,30,62,`#fffdf6`),t(11,22,46,`#ffd23a`),t(9,12,26,`#fffdf6`)},128,128));return e.shared=!0,e})();let i=new Ua(new ka({map:this.impactTex,depthTest:!1,transparent:!0,rotation:Math.random()*6.283}));i.position.set(e,t,n),i.renderOrder=6,this.scene.add(i),(this.hits??=[]).push({m:i,life:0,size:r})}badge(e,t,n,r,i=0,a=0,o=0){this.badges??=new Map;let s=`${e}|${t}|${n}|${r}|${i}|${a}|${o}`,c=this.badges.get(s);if(c)return c;let l=t>1?t:0,u=i&&l?1:0,d=o&&l?1:0,f=l?(l+u+d)*58+30:80;return c=K(Ym(t=>{let i=e=>{t.beginPath(),t.roundRect(e,e,f-2*e,80-2*e,(80-2*e)/2)};t.fillStyle=`#fffdf6`,i(2),t.fill(),t.fillStyle=e,i(9),t.fill();let o=(e,n,r)=>{t.beginPath();for(let i=0;i<=24;i++){let a=i/24*6.283,o=16*Math.sin(a)**3,s=-(13*Math.cos(a)-5*Math.cos(2*a)-2*Math.cos(3*a)-Math.cos(4*a));t[i?`lineTo`:`moveTo`](e+o*r,n+s*r)}t.closePath()},s=(e,n,r,i,a)=>{t.save(),t.translate(e,n),t.rotate(r),t.fillStyle=`#8fd0ea`,t.strokeStyle=`#fffdf6`,t.lineWidth=3,t.beginPath(),t.roundRect(-i/2,-a/2,i,a,3),t.fill(),t.stroke(),t.restore()};for(let e=0;e<l;e++){let i=15+58*(e+u+.5),c=e<n-1||e===n-1&&!r,d=e===n-1&&r;o(i,38,1.25),t.fillStyle=`rgba(40,20,10,.38)`,t.fill(),(c||d)&&(t.save(),d&&(t.beginPath(),t.rect(i-30,0,30,80),t.clip()),o(i,38,1.25),t.fillStyle=`#fffdf6`,t.fill(),t.restore()),a&&e===l-1&&s(i,39,-.5,50,13)}if(d){let e=15+58*(l+u+.5);s(e,40,.75,46,15),s(e,40,-.7,46,15)}},f,80)),c.shared=!0,this.badges.set(s,c),c}drawBurn(e,t=1,n=1){this.burnRect=n>.5?e:null;let r=this.zoneCanvas,i=r.getContext(`2d`),a=this.zoneScale,o=this.zoneMargin,s=this.time,c=e=>(e+o)*a,l=e=>(e+o)*a,u=(e,t)=>.17*Math.sin(e*1.9+t)+.09*Math.sin(e*4.7+t*2.3)+.035*Math.sin(e*11+s*4+t),d=[],f=.35;for(let t=e.x0;t<e.x1;t+=f)d.push([t,e.z0+u(t,.3),0,-1]);for(let t=e.z0;t<e.z1;t+=f)d.push([e.x1+u(t,1.7),t,1,0]);for(let t=e.x1;t>e.x0;t-=f)d.push([t,e.z1+u(t,2.9),0,1]);for(let t=e.z1;t>e.z0;t-=f)d.push([e.x0+u(t,4.1),t,-1,0]);let p=()=>{i.beginPath(),d.forEach(([e,t],n)=>n?i.lineTo(c(e),l(t)):i.moveTo(c(e),l(t))),i.closePath()},m=null,h=0;if(t<1){let e=[0];for(let t=1;t<=d.length;t++){let n=d[t-1],r=d[t%d.length];e.push(e[t-1]+Math.hypot(r[0]-n[0],r[1]-n[1])*a)}let n=e[d.length],r=(this.burnStarts??[[0,0]]).map(([t,n])=>{let r=0,i=1/0;return d.forEach(([e,a],o)=>{let s=(e-t)**2+(a-n)**2;s<i&&(i=s,r=o)}),e[r]}).sort((e,t)=>e-t),i=0;r.forEach((e,t)=>{i=Math.max(i,(t+1<r.length?r[t+1]:r[0]+n)-e)});let o=t*i/2+.5,s=[];for(let e of r){let t=s[s.length-1];t&&e-o<=t[1]?t[1]=e+o:s.push([e-o,e+o])}s.length>1&&s[0][0]+n<=s[s.length-1][1]&&(s[0][0]=s.pop()[0]-n),m=[],s.forEach((e,t)=>{let r=t+1<s.length?s[t+1][0]:s[0][0]+n;m.push(Math.min(n,e[1]-e[0]),Math.max(.01,r-e[1]))}),h=-s[0][0]}let g=()=>{i.setLineDash(m??[]),i.lineDashOffset=h};if(i.setLineDash([]),i.shadowBlur=0,i.globalAlpha=1,i.globalCompositeOperation=`source-over`,i.lineJoin=`round`,i.lineCap=`round`,i.clearRect(0,0,r.width,r.height),n>0){i.globalAlpha=n,i.fillStyle=`rgba(30,17,9,0.84)`,i.fillRect(0,0,r.width,r.height),i.globalAlpha=.7*n,i.fillStyle=this.ashPattern??=i.createPattern(this.ash,`repeat`),i.fillRect(0,0,r.width,r.height),i.globalAlpha=1;for(let e=0;e<110;e++){let t=.5+.5*Math.sin(s*(1.2+e%5*.45)+e*2.1);if(t<.2)continue;let o=e*.6180339%1*r.width,c=(e*.7548776+.13)%1*r.height,l=a*(.045+e%3*.035);i.fillStyle=`rgba(255,96,24,${(.22*t*n).toFixed(2)})`,i.beginPath(),i.arc(o,c,l*3,0,7),i.fill(),i.fillStyle=`rgba(255,${150+e%3*35},60,${(.85*t*n).toFixed(2)})`,i.beginPath(),i.arc(o,c,l,0,7),i.fill()}i.globalCompositeOperation=`destination-out`,i.fillStyle=`#000`,i.shadowColor=`#000`,i.shadowBlur=a*.3,p(),i.fill(),i.shadowBlur=0,i.globalCompositeOperation=`source-over`}if(i.save(),p(),i.clip(),g(),i.strokeStyle=`rgba(88,48,16,0.24)`,i.lineWidth=a*2.2,p(),i.stroke(),i.strokeStyle=`rgba(60,30,10,0.36)`,i.lineWidth=+a,p(),i.stroke(),i.restore(),g(),i.strokeStyle=`rgba(190,52,12,0.26)`,i.lineWidth=a*1.1,p(),i.stroke(),i.strokeStyle=`rgba(255,120,30,0.42)`,i.lineWidth=a*.6,p(),i.stroke(),i.shadowColor=`rgba(255,110,20,0.95)`,i.shadowBlur=9,i.strokeStyle=`rgba(255,128,36,0.95)`,i.lineWidth=3,p(),i.stroke(),i.shadowBlur=0,i.setLineDash([]),t>=1){for(let e=0;e<d.length;e+=2){let[t,r,o,u]=d[e],f=a*(.22+.2*Math.sin(s*9+e*1.7)+.08*Math.sin(s*23+e))*(.5+.5*n),p=a*.13;f<a*.08||(i.fillStyle=e%4?`rgba(255,150,40,0.85)`:`rgba(255,214,110,0.9)`,i.beginPath(),i.moveTo(c(t)-u*p,l(r)+o*p),i.lineTo(c(t)+o*f,l(r)+u*f),i.lineTo(c(t)+u*p,l(r)-o*p),i.closePath(),i.fill())}i.strokeStyle=`rgba(255,226,140,0.9)`,i.lineWidth=1.3,i.setLineDash([5,11]),i.lineDashOffset=-s*26,p(),i.stroke(),i.setLineDash([])}this.zoneTex.needsUpdate=!0}cast(e,t){if(!this.ready)return;let n={dazzle:u.DAZZLE_R,spin:u.SPIN_R,stomp:u.STOMP_R,gust:u.GUST_RANGE,magnet:u.MAGNET_R,leap:e.land?u.LEAP_R:1.1}[e.move]??1.1,r=e.move===`gust`,i=new co(new Bs(.86,1,48,1,r?-Math.PI/3:0,r?2*Math.PI/3:Math.PI*2),new Xa({color:e.move===`dazzle`?`#fff46b`:Rm[t%Rm.length],transparent:!0,opacity:.9,side:2,depthWrite:!1})),a=new hi;i.rotation.x=-Math.PI/2,a.add(i),a.position.set(e.x,.3,e.z),a.rotation.y=Math.atan2(-e.fz,e.fx),a.renderOrder=4,this.scene.add(a),this.rings.push({g:a,m:i,life:0,reach:n}),e.move===`stomp`&&(this.shake=.45),this.pop(e.id,`cast`)}leap(e,t){let n=this.players.get(e.id);n&&(n.leap={t:0,x0:e.x0,z0:e.z0}),this.cast({...e,move:`leap`,land:!0,fx:1,fz:0},t)}cheer(e){let t=this.players.get(e);t&&(t.cheer=1.6)}knock(e,t,n){let r=this.players.get(e);if(!r)return;let i=r.g.position.x-(t??r.g.position.x),a=r.g.position.z-(n??r.g.position.z),o=Math.hypot(i,a);if(o<.05){let e=Math.random()*Math.PI*2;i=Math.cos(e),a=Math.sin(e)}else i/=o,a/=o;r.fly={t:0,dx:i,dz:a,spin:i>=0?-1:1},this.freeze=Math.max(this.freeze,.06)}finish(){this.punch=1,this.freeze=Math.max(this.freeze,.1)}burst(e,t,n,r=26){if(!this.ready)return;let i=n<0?[`#ffffff`,`#f2b632`]:[Rm[n%Rm.length],`#ffffff`,`#f7f4ec`];for(let n=0;n<r;n++){let r=qm(this.scrap(i[n%i.length]),.22,.22);r.position.set(e,.8,t);let a=Math.random()*Math.PI*2,o=2+Math.random()*5;this.confetti.push({m:r,vx:Math.cos(a)*o,vz:Math.sin(a)*o,vy:3+Math.random()*5,life:1.4+Math.random()*.8,spin:(Math.random()-.5)*20}),this.scene.add(r)}this.shake=n<0?.12:.35}screenOf(e,t,n){let r=(this.sv??=new B).set(e,t,n).project(this.cam),i=this.r.domElement.getBoundingClientRect();return{x:i.left+(r.x+1)/2*i.width,y:i.top+(1-r.y)/2*i.height}}signAt(e){let t=this.players.get(e);if(!t?.tag)return null;let n=t.tag.getWorldPosition(this.sv2??=new B);return this.screenOf(n.x,n.y+.34,n.z)}drawBoxes(e){for(this.boxG||(this.boxG=new hi,this.scene.add(this.boxG));this.boxG.children.length<e.length;){let e=new co(new Bs(.93,1,36),new Xa({transparent:!0,depthTest:!1,side:2}));e.rotation.x=-Math.PI/2,e.renderOrder=9,this.boxG.add(e)}this.boxG.children.forEach((t,n)=>{let r=e[n];t.visible=!!r,r&&(t.position.set(r.x,.03,r.z),t.scale.setScalar(r.r),t.material.color.set(r.c))})}draw(e,t){if(e.boxes&&this.drawBoxes(e.boxes),!this.ready){this.r.render(this.scene,this.cam);return}if(this.freeze>0){this.freeze-=t,this.r.render(this.scene,this.cam);return}this.slow>0&&(this.slow-=t,t*=.22),this.time=(this.time??0)+t;let i=new Set;for(let n of e.players){i.add(n.id);let r=this.players.get(n.id),a=[n.body,n.style,n.name,n.slot,n.r,n.maxHp].join(`|`);if(r&&r.key!==a&&(this.scene.remove(r.g),$m(r.g),this.players.delete(n.id),r=null),!r){if(r=this.buildCharacter(n),!r)continue;this.pull(r.g),this.players.set(n.id,r)}let o=Math.hypot(n.x-r.px,n.z-r.pz)/Math.max(t,.001);if(r.px=n.x,r.pz=n.z,r.rattle=th(r.rattle??0,0,10,t),r.g.position.set(n.x+(Math.random()-.5)*r.rattle*.3,0,n.z+(Math.random()-.5)*r.rattle*.3),r.leap){if(r.leap.t+=t/.36,r.leap.t>=1)r.leap=null;else{let e=r.leap.t,t=1-(1-e)**2;r.g.position.set(r.leap.x0+(n.x-r.leap.x0)*t,Math.sin(Math.PI*e)*2.1,r.leap.z0+(n.z-r.leap.z0)*t)}}r.notch.rotation.y=Math.atan2(-n.fz,n.fx),n.alive&&!r.alive&&(r.fall=0,r.fly=null);let s=!n.alive&&r.fly?r.fly:null;if(s){s.t=Math.min(1,s.t+t*1.5);let e=1-(1-s.t)**2;r.g.position.x+=s.dx*2.6*e,r.g.position.z+=s.dz*2.6*e}r.ring.visible=r.notch.visible=n.alive,r.alive=n.alive,r.cheer=Math.max(0,(r.cheer??0)-t),r.move=th(r.move,n.alive&&(o>.6||r.cheer>0)?1:0,12,t),r.phase+=t*(n.dashing?24:13)*(.3+r.move);let c=Math.sin(r.phase)*r.move,l=Math.abs(Math.sin(r.phase))*r.move;r.fall=th(r.fall,+!n.alive,10,t),r.reel=th(r.reel??0,0,9,t),r.lean.rotation.x=zm+(-Math.PI/2+.03-zm)*r.fall,r.lean.position.y=l*(r.cheer>0?.34:.1)*r.scale*(1-r.fall)+.06*r.fall+(s?Math.sin(Math.PI*s.t)*1.7:0),r.lean.rotation.z=c*.05*(1-r.fall)+(n.stun&&n.alive?Math.sin(this.time*17)*.2:0)+(n.trip&&n.alive?Math.sin(this.time*3+n.id)*.12:0)-(r.reel??0)*(r.reelDir??1)*.3*(1-r.fall)+(s?s.spin*(1-(1-s.t)**2)*Math.PI*4:0);{let t=!!n.trip&&n.alive;if(t&&n.id===e.meId&&(this.meTrip=2),t||r.tripOn){r.tripOn=t;for(let e of r.spirals??[])e.visible=t,e.rotation.z=-this.time*5;r.hm&&(t?r.hm.material.color.setHSL((this.time*.22+n.id*.31)%1,.85,.72):r.hm.material.color.setRGB(1,1,1))}}Math.abs(n.fx)>.25&&(r.face=n.fx<0?-1:1);let d=n.dashing&&n.alive;r.flip.scale.x=th(r.flip.scale.x,r.face*(d?.06:1),d?45:18,t);let f=r.parts;f.legL&&(f.legL.rotation.z=c*.6,f.legR.rotation.z=-c*.6),f.armL&&(f.armL.rotation.z=-c*.45);let p=n.alive?n.swing:null,m=n.charge/u.MAX_CHARGE,h=(n.cos??.4)<-.5,g=(n.cos??.4)>.6,_=p?p.phase===`wind`?1.25+.45*p.t:p.phase===`hit`?1.7-3.2*p.t:-1.5+.5*p.t:0,v=_*.95-.1,y=0;if(p&&h){let e=p.phase===`hit`?.5*p.t:p.phase===`rec`?.5+.5*Zm(p.t*2.2):0;v=p.phase===`wind`?.6+.9*p.t:Qm,p.phase===`wind`?r.pop=Math.max(r.pop??0,.55*p.t):r.flip.scale.x=r.face*Math.cos(e*2*Math.PI)}else p&&g&&(v=p.phase===`wind`?.5+.5*p.t:p.phase===`hit`?1-1.5*p.t:-.5+.35*p.t,y=p.phase===`wind`?-.1*p.t:p.phase===`hit`?.12*Math.sin(Math.PI/2*p.t):.12*(1-Zm(p.t*2)));r.lunge=th(r.lunge??0,y,40,t),r.lean.position.x=n.fx*r.lunge,r.lean.position.z=n.fz*r.lunge;let b=p?v:n.charge>0?.9+m*.9+(m>.95?(Math.random()-.5)*.14:0):c*.3;if(r.arm.rotation.z=th(r.arm.rotation.z,b,p?70:18,t),r.gripLen&&r.fall<.05){let e=r.arm.rotation.z;for(let t=0;t<8;t++){r.arm.rotation.z=e,r.arm.updateWorldMatrix(!0,!0);let t=(r.gripWid||0)/2,n=1/0;for(let[e,i]of[[-t,r.gripLen],[t,r.gripLen],[-t,0],[t,0]])n=Math.min(n,r.grip.localToWorld(Hm.set(e,i,0)).y);if(n>=.08)break;e*=.78}}f.stick&&(f.stick.rotation.z=c*.14+(p?_*.25:0)),r.pop=th(r.pop??0,0,9,t),r.lean.scale.set(r.scale*(1+r.pop*.3),r.scale*(1-r.pop*.22),r.scale);let x=Math.max(0,Math.min(1,n.dash??1));x>=1&&r.dashWas<1&&(r.ringPulse=1),r.dashWas=x,r.ringPulse=th(r.ringPulse??0,0,6,t),r.ring.geometry.setDrawRange(0,Math.round(x*48)*6),r.ring.material.color.set(x>=1?`#fff46b`:`#ffffff`),r.ring.material.opacity=x>=1?.75+r.ringPulse*.25:.5,r.ring.scale.setScalar(1+r.ringPulse*.3),r.head.rotation.z=Math.sin(r.phase*.5+n.id)*.05+c*.06+(f.stick?f.stick.rotation.z*.8:0),f.stick&&(r.head.position.x=-Math.sin(f.stick.rotation.z)*.7),r.lean.visible=!(n.hurt&&n.alive&&Math.floor(this.time*14)%2==0),r.tag.material.opacity=n.alive?.86:.4;{let e=n.pw&&n.alive?1:0,t=n.sh&&n.alive?1:0,i=`${n.maxHp}|${n.alive?n.hp:0}|${n.alive&&n.ch?1:0}|${e}|${n.bonus||0}|${t}`;if(r.badgeKey!==i){r.badgeKey=i;let a=this.badge(r.color,n.maxHp,n.alive?n.hp:0,n.alive&&n.ch?1:0,e,n.bonus||0,t),o=.4*a.image.width/a.image.height;r.tag.material.map=a,r.tag.scale.set(o,.4,1),r.star.position.x=n.maxHp>1?.22-o/2:0}}if(r.star.visible=!!n.pw&&n.alive,r.star.visible){let e=.31*(1+.1*Math.sin(this.time*7+n.id));r.star.scale.set(e,e,1)}r.guardArc.visible=!!n.guard&&n.alive,r.guardArc.visible&&(r.guardArc.rotation.y=Math.atan2(-n.fz,n.fx)),r.crown.visible=!!n.crown&&n.alive;{let e=r.top+.44+(r.crown.visible?r.crownUp*r.scale:0);r.tag.position.y=e,r.star.position.y=e,r.crown.rotation.z=-.1+.05*Math.sin(this.time*3+n.id)}r.patch.visible=!!n.sh&&n.alive,r.patch.visible&&!r.hadTape&&(r.patchPop=1),r.hadTape=r.patch.visible,r.patchPop=th(r.patchPop??0,0,8,t),r.patch.scale.setScalar(1+r.patchPop*1.1),r.patch.rotation.z=.3+r.patchPop*1.2;let S=Math.max(0,Math.min(4,n.maxHp-n.hp));S!==r.dmg&&(r.dmg=S,r.hm.material.map.dispose(),r.hm.material.map=K(S?nh(r.hc,S,n.id*7+3):r.hc));let C=n.alive&&n.w?n.held:null,w=C?C+`:`+(n.am||1):null;if(r.gripKey!==w&&(!C||this.weaponTexture(C))){for(let e of[...r.grip.children])r.grip.remove(e),$m(e);let e=C?n.am||1:0;for(let t=0;t<e;t++){let n=new hi;n.rotation.z=(t-(e-1)/2)*.32,n.position.z=-t*.004,n.add(this.handMesh(C)),r.grip.add(n)}r.gripKey=w,r.gripLen=e?r.grip.children[0].children[0].userData.len??0:0,r.gripWid=e?r.grip.children[0].children[0].userData.wid??0:0}let T=n.alive&&n.spare?n.spare:null;if(r.spareKey!==T&&(!T||this.weaponTexture(T))){for(let e of[...r.backG.children])r.backG.remove(e),$m(e);if(T){let e=this.handMesh(T);e&&(e.position.y=0,r.backG.add(e))}r.spareKey=T}if(r.swoosh.visible=!!p&&p.phase!==`rec`,r.swoosh.visible){let e=Math.acos(Math.max(-1,Math.min(1,n.cos??.4))),t=n.reach+`:`+e;if(r.swooshReach!==t){r.swoosh.clear();let i=new co(new Bs(e>2?.15:n.reach*.45,n.reach,40,1,-e,2*e),new Xa({color:`#fff`,transparent:!0,opacity:.5,side:2,depthWrite:!1}));i.rotation.x=-Math.PI/2,i.renderOrder=3,r.swoosh.add(i),r.swooshReach=t}r.swoosh.rotation.y=Math.atan2(-n.fz,n.fx),r.swoosh.children[0].material.opacity=p.phase===`wind`?.05+.13*p.t:.6}let E=n.id===e.meId&&n.alive&&n.w&&n.charge>0;if(r.arrow.visible=!!E,E){let e=eh(n.fx,n.fz),i=1.2+n.charge/u.MAX_CHARGE*3.2;if(!r.aimOn)r.aimA=e,r.aimL=i;else{let n=e-r.aimA;r.aimA+=Math.atan2(Math.sin(n),Math.cos(n))*(1-Math.exp(-24*t)),r.aimL=th(r.aimL,i,24,t)}let a=-Math.sin(r.aimA),o=-Math.cos(r.aimA);r.arrow.rotation.y=r.aimA,r.arrow.position.set(a*(n.r+.25),0,o*(n.r+.25)),r.am.scale.y=r.aimL}r.aimOn=!!E}for(let[e,t]of this.players)i.has(e)||(this.scene.remove(t.g),$m(t.g),this.players.delete(e));let a=new Set;for(let n of e.weapons){a.add(n.id);let e=this.weapons.get(n.id);if(!e&&n.from&&this.weapons.has(n.from)&&(e=this.weapons.get(n.from),this.weapons.delete(n.from),this.weapons.set(n.id,e)),!e){let t=n.item&&this.weaponMesh(n.item);if(!t)continue;let r=new hi,i=new hi,a=Jm(this.blob,1.1,1.1,{soft:!0});a.position.y=.02,a.renderOrder=1,i.add(t),r.add(a,i),this.scene.add(r),this.streakTex??=(()=>{let e=K(Ym((e,t,n)=>{let r=e.createLinearGradient(0,0,t,0);r.addColorStop(0,`rgba(232,60,40,0)`),r.addColorStop(1,`rgba(232,60,40,.9)`),e.fillStyle=r,e.beginPath(),e.moveTo(0,n/2),e.lineTo(t,2),e.lineTo(t,n-2),e.closePath(),e.fill()},128,32));return e.shared=!0,e})();let o=Jm(this.streakTex,1.9,.5,{soft:!0});o.position.y=.3,o.renderOrder=4,o.material.opacity=0,this.scene.add(o);let s=new co(new Bs(.5,.58,40),new Xa({color:`#ffffff`,transparent:!0,opacity:0,side:2,depthWrite:!1}));s.rotation.x=-Math.PI/2,s.position.y=.03,s.renderOrder=2,r.add(s),e={g:r,spin:i,rot:Math.random()*6,streak:o,ring:s,px:n.x,pz:n.z,ang:0},this.pull(r),this.weapons.set(n.id,e)}{let t=n.x-e.px,r=n.z-e.pz;Math.hypot(t,r)>.01&&(e.ang=Math.atan2(r,t)),e.px=n.x,e.pz=n.z}e.streak.material.opacity=th(e.streak.material.opacity,n.hot?.85:0,n.hot?30:14,t),e.streak.visible=e.streak.material.opacity>.02,e.streak.position.set(n.x-+Math.cos(e.ang),.3,n.z-+Math.sin(e.ang)),e.streak.rotation.z=-e.ang,e.ring.material.opacity=th(e.ring.material.opacity,n.g?.75:0,10,t),e.ring.scale.setScalar(1+.08*Math.sin(this.time*5+e.rot)),e.hop==null&&n.g&&e.sx!=null&&Math.hypot(n.x-e.sx,n.z-e.sz)>.6&&(e.hop=0,e.hx=e.sx,e.hz=e.sz);let r=n.x,i=n.z,o=0;{let r=this.zone.visible?this.burnRect:null,i=!!r&&n.g&&(n.x<r.x0||n.x>r.x1||n.z<r.z0||n.z>r.z1);i!==e.hotOut&&(e.hotOut=i,e.ring.material.color.set(i?`#ff7a2a`:`#ffffff`)),i&&(o=.05*Math.abs(Math.sin(this.time*21+e.rot)),Math.random()<t*5&&this.spark(n.x+(Math.random()-.5)*.5,n.z+(Math.random()-.5)*.5))}if(e.hop!=null){if(e.hop+=t/.45,e.hop>=1)e.hop=null;else{let a=1-(1-e.hop)**2;r=e.hx+(n.x-e.hx)*a,i=e.hz+(n.z-e.hz)*a,o=Math.sin(Math.PI*e.hop)*1.5,e.rot+=t*16}}e.hop??(e.sx=n.x,e.sz=n.z),e.g.position.set(r,o,i),n.g||(e.rot+=t*22),e.spin.rotation.y=e.rot,e.spin.position.y=th(e.spin.position.y,n.g?.05:n.item?.kind===`roller`&&!n.hot?.28:.7,12,t)}for(let[e,t]of this.weapons)a.has(e)||(this.scene.remove(t.g,t.streak),$m(t.g),$m(t.streak),this.weapons.delete(e));let o=(e.glue??[]).map(e=>`${e.x},${e.z},${e.r}`).join(`|`);if(o!==this.glueKey){for(let e of this.glue)this.scene.remove(e),$m(e);this.glue=(e.glue??[]).map((e,t)=>{let i=Im({seed:t+3,radius:e.r,ink:n[r.stage]?.theme===`plate`}),a=i.width/(i.scale||128),o=Jm(i,a,a*i.height/i.width,{soft:!0});return o.position.set(e.x,.014,e.z),o.rotation.z=t*2.1,o.renderOrder=1,this.scene.add(o),o}),this.glueKey=o}let c=new Set;for(let t of e.traps??[]){if(c.add(t.id),this.traps.has(t.id))continue;let e=Im({seed:t.id,radius:t.r,cap:!1}),n=e.width/(e.scale||128),r=Jm(e,n,n*e.height/e.width,{soft:!0});r.material.color.set(`#ffe24a`),r.position.set(t.x,.016,t.z),r.renderOrder=1,this.gooTex??=(()=>{let e=K(Ym(e=>{e.fillStyle=`#ffe24a`,e.strokeStyle=`#b98f00`,e.lineWidth=4,e.beginPath(),e.ellipse(32,34,24,20,0,0,7),e.fill(),e.stroke(),e.fillStyle=`rgba(255,255,255,.7)`,e.beginPath(),e.ellipse(24,26,7,4,-.5,0,7),e.fill()}));return e.shared=!0,e})();let i=this.players.get(t.o)?.g.position,a=new Ua(new ka({map:this.gooTex,depthTest:!1}));a.renderOrder=6,r.userData={age:0,blob:a,fx:i?.x??t.x,fz:i?.z??t.z},r.scale.setScalar(.001),this.scene.add(r,a),this.traps.set(t.id,r)}for(let[e,t]of this.traps)c.has(e)||(t.userData.blob&&this.scene.remove(t.userData.blob),this.scene.remove(t),$m(t),this.traps.delete(e));for(let e of this.traps.values()){let n=e.userData;if(n.age>.6)continue;n.age+=t;let r=Math.min(1,n.age/.25);if(n.blob&&r>=1)this.scene.remove(n.blob),n.blob.material.dispose(),n.blob=null;else if(n.blob){n.blob.position.set(n.fx+(e.position.x-n.fx)*r,.95*(1-r)+.06+Math.sin(Math.PI*r)*.9,n.fz+(e.position.z-n.fz)*r);let t=.42+.3*r;n.blob.scale.set(t,t*(1-.25*r),1)}let i=Math.min(1,Math.max(0,(n.age-.2)/.18));e.scale.setScalar(Math.max(.001,1+2.70158*(i-1)**3+1.70158*(i-1)**2))}for(let e=this.rings.length-1;e>=0;e--){let n=this.rings[e];n.life+=t/.38;let r=1-(1-Math.min(1,n.life))**3;n.g.scale.setScalar(Math.max(.05,n.reach*r)),n.m.material.opacity=.9*(1-Math.min(1,n.life)**2),n.life>=1&&(this.scene.remove(n.g),$m(n.g),this.rings.splice(e,1))}this.fireKick=th(this.fireKick??0,0,5,t),this.fireFlare=th(this.fireFlare??0,this.fireBoost||0,6,t);for(let e of this.flames??[]){let t=.9+.1*Math.sin(this.time*7+e.ph)+.04*Math.sin(this.time*17+e.ph*3),n=1+.16*Math.sin(this.time*9+e.ph*2)+.07*Math.sin(this.time*23+e.ph),r=this.fireFlare,i=this.fireKick;e.sp.scale.set(t*(1+.35*r+.1*i),n*(1+.9*r+.3*i),1),e.sp.rotation.z=.07*Math.sin(this.time*2.1+e.ph)+.03*Math.sin(this.time*5.3+e.ph*2)}this.water&&(this.water.material.map.offset.y=this.time*.1);for(let e of this.scenery??[])e.g.rotation.z=(e.base??0)+Math.sin(this.time*.8+e.ph)*e.amp;for(let e of this.twinkle??[]){let t=1+.16*Math.sin(this.time*2.3+e.ph);e.m.scale.set(t,t,1)}for(let e of this.flutter??[]){let t=this.time;e.m.position.set(e.x+Math.sin(t*.5+e.ph)*.5,e.y+Math.sin(t*1.1+e.ph*2)*.25,e.z+Math.cos(t*.4+e.ph)*.3),e.m.scale.x=.2+.8*Math.abs(Math.sin(t*6+e.ph))}for(let e of this.flies??[]){let t=this.time;e.m.position.set(e.x+Math.sin(t*.37+e.ph)*.9+Math.sin(t*1.3+e.ph*2)*.12,e.y+Math.sin(t*.6+e.ph*1.7)*.3,e.z+Math.cos(t*.29+e.ph)*.7),e.m.material.opacity=.9*Math.max(0,Math.sin(t*.8+e.ph))**2}this.flames?.length&&this.fireGlow&&(this.fireGlow.material.opacity=.8+.2*Math.sin(this.time*7));let l=r.stage+`:`+(e.spills??[]).length;if(l!==this.spillKey){for(let e of this.spills??[])this.scene.remove(e),$m(e);this.spills=(e.spills??[]).map((e,t)=>{let n=Im({seed:t+11,radius:1,cap:!1}),r=n.width/(n.scale||128),i=Jm(n,r,r*n.height/n.width,{soft:!0});return i.position.set(e.x,.014,e.z),i.rotation.z=t*1.7,i.renderOrder=1,this.scene.add(i),i}),this.spillKey=l}this.frostCol??=[new Si(`#8a5a34`),new Si(`#dff4ff`),new Si];let d=Math.max(0,Math.min(1,e.frost??0));(this.spills??[]).forEach((t,n)=>{let r=e.spills?.[n];r&&(t.scale.setScalar(r.r),t.material.color.copy(this.frostCol[2].copy(this.frostCol[0]).lerp(this.frostCol[1],d)),t.material.opacity=.85+.15*d)}),this.embers??=new Map;let f=new Set;for(let t of e.embers??[]){f.add(t.id);let e=this.embers.get(t.id);if(!e){this.emberRingTex??=(()=>{let e=K(Ym(e=>{e.strokeStyle=`#ff7a2a`,e.lineWidth=7,e.beginPath(),e.arc(32,32,26,0,7),e.stroke(),e.fillStyle=`rgba(255,120,40,.22)`,e.fill()}));return e.shared=!0,e})(),this.coalTex??=(()=>{let e=K(Ym(e=>{let t=e.createRadialGradient(32,32,2,32,32,30);t.addColorStop(0,`#fff3b0`),t.addColorStop(.35,`#ff9a2e`),t.addColorStop(1,`rgba(232,84,63,0)`),e.fillStyle=t,e.fillRect(0,0,64,64)}));return e.shared=!0,e})();let n=Jm(this.emberRingTex,1,1,{soft:!0});n.renderOrder=2;let r=new Ua(new ka({map:this.coalTex,depthWrite:!1})),i=[0,1,2].map(()=>new Ua(new ka({map:this.coalTex,depthWrite:!1,transparent:!0})));this.scene.add(n,r,...i),e={ring:n,coal:r,trail:i},this.embers.set(t.id,e),t.t>u.EMBER_FLY_TICKS*.6&&(this.fireKick=1)}let n=s.fire??t,r=Math.max(0,Math.min(1,1-t.t/u.EMBER_FLY_TICKS)),i=(u.EMBER_R+.3)*2;if(e.ring.position.set(t.x,.03,t.z),t.t>0){let a=1.5+.22*Math.hypot(t.x-n.x,t.z-n.z),o=(e,r)=>r.position.set(n.x+(t.x-n.x)*e,.45-.27*e+Math.sin(Math.PI*e)*a,n.z+(t.z-n.z)*e),s=.26+.3*Math.min(1,r*4);o(r,e.coal),e.coal.scale.set(s,s,1),e.trail.forEach((e,t)=>{let n=r-.05*(t+1);if(e.visible=n>0,!e.visible)return;o(n,e);let i=s*(.8-.2*t);e.scale.set(i,i,1),e.material.opacity=.5-.14*t}),e.ring.scale.setScalar(i*(1.45-.45*Zm(r))),e.ring.material.opacity=.18+.62*Zm(r)}else{e.landed??=this.time;let n=Math.exp(-(this.time-e.landed)*8);for(let t of e.trail)t.visible=!1;let r=(.75+.15*Math.sin(this.time*12+t.id))*(1+.55*n);e.coal.position.set(t.x,.18+.25*n+(t.f?.45:0),t.z),e.coal.scale.set(r,r,1),e.ring.scale.setScalar(i*(1+.2*n)),e.ring.material.opacity=.9}}this.emberOut??=[];for(let[e,t]of this.embers)if(!f.has(e)){this.embers.delete(e);for(let e of t.trail??[])this.scene.remove(e),e.material.dispose();this.emberOut.push({...t,life:1,s0:t.coal.scale.x,a0:t.ring.material.opacity})}for(let e=this.emberOut.length-1;e>=0;e--){let n=this.emberOut[e];n.life-=t/.5;let r=Math.max(0,n.life);n.coal.material.opacity=r,n.coal.scale.setScalar(n.s0*(.5+.5*r)),n.coal.position.y+=t*.25,n.ring.material.opacity=n.a0*r,n.life<=0&&(this.scene.remove(n.ring,n.coal),$m(n.ring),$m(n.coal),this.emberOut.splice(e,1))}let p=Math.sign(e.wind||0)||e.warn||0,m=Math.abs(e.wind||0);p&&!this.windLines&&(this.windLines=Array.from({length:12},(e,t)=>{let n=Jm(Ym((e,t,n)=>{let r=e.createLinearGradient(0,0,t,0);r.addColorStop(0,`rgba(255,255,255,0)`),r.addColorStop(.5,`rgba(255,255,255,.9)`),r.addColorStop(1,`rgba(255,255,255,0)`),e.fillStyle=r,e.fillRect(0,n/2-2,t,4)},128,16),2.4,.3,{soft:!0});return n.renderOrder=4,n.userData.u=t/12,this.scene.add(n),n}));for(let[e,n]of(this.windLines??[]).entries()){if(n.visible=!!p,!p)continue;n.material.color.set(p>0?`#cfeaff`:`#ffcf9c`),n.userData.u=(n.userData.u+t*(.2+.8*m))%1;let i=p>0?n.userData.u:1-n.userData.u;n.position.set(-1+i*(r.w+2),.5+e%3*.25,.6+e*.618%1*(r.h-1.2)),n.material.opacity=(.25+.55*m)*Math.sin(Math.PI*n.userData.u)}for(let e of[1,-1]){let t=this.blowers?.[e];if(!t)continue;let n=p===e?.35+.65*m:0;t.m.position.x=t.x+(n?Math.sin(this.time*70)*.02*(1+m):0),t.m.position.y=.75+(n?Math.sin(this.time*53)*.015:0);for(let e of t.lit)e.emissive.copy(t.glow).multiplyScalar(n*.45);t.face.emissive.copy(t.glow).multiplyScalar(n*.8),e===-1&&this.heatCue&&t.face.emissive.setRGB(1,.22,.08).multiplyScalar(this.heatCue)}let h=new Set;for(let n of e.pins??[]){h.add(n.id);let e=this.pins.get(n.id);if(!e){e=new Ua(new ka({map:this.pinTex,depthWrite:!1})),e.renderOrder=4,e.center.set(.5,.1),e.scale.set(.74,.74,1),e.position.set(n.x,.1,n.z);let t=Jm(this.halo,1.3,1.3,{soft:!0});t.material.color.set(`#ff2416`),t.material.opacity=0,t.position.set(n.x,.032,n.z),t.renderOrder=2,this.scene.add(t),e.userData.halo=t,e.userData.drop=-(n.id%7*.07),this.scene.add(e),this.pins.set(n.id,e)}e.position.x=th(e.position.x,n.x,24,t),e.position.z=th(e.position.z,n.z,24,t),e.userData.air=th(e.userData.air??0,+!!n.f,n.f?16:10,t),e.position.y=.1+.75*e.userData.air,e.material.rotation=n.f?e.material.rotation+t*15:0;let r=.38;if(e.userData.drop<.72){let n=e.userData.drop+=t;if(e.visible=n>=0,n<r){let t=Math.max(0,n)/r;e.position.y=.1+5.5*(1-t*t),e.material.rotation=Math.PI/2}else if(n<.72){let t=(n-r)/.34;e.position.y=.1+.55*Math.sin(Math.PI*t),e.material.rotation=Math.PI/2*(1-t)**2}else e.material.rotation=0}{let i=e.userData.halo,a=e.userData.drop>=r&&!n.f;i.position.x=e.position.x,i.position.z=e.position.z,i.material.opacity=th(i.material.opacity,a?(.3+.2*(.5+.5*Math.sin(this.time*5+n.id)))*e.material.color.r:0,10,t)}}for(let[e,t]of this.pins)h.has(e)||(this.scene.remove(t,t.userData.halo),$m(t),$m(t.userData.halo),this.pins.delete(e));let g=e.ignite||0,_=!!e.zone,v=n[r.stage]?.theme??`classroom`;this.burnFade=_?Math.min(1,(this.burnFade||0)+t/1.3):0,this.zone.visible=_||g>.5;{if(!this.rim||this.rim[0].parent!==this.scene){let e=K(Ym((e,t,n)=>{let r=e.createLinearGradient(0,0,0,n);r.addColorStop(0,`rgba(255,40,20,.95)`),r.addColorStop(.35,`rgba(255,60,20,.4)`),r.addColorStop(1,`rgba(255,60,20,0)`),e.fillStyle=r,e.fillRect(0,0,t,n)},8,64));e.shared=!0,this.rim=[0,Math.PI,Math.PI/2,-Math.PI/2].map(t=>{let n=new co(new zs(1,1),new Xa({map:e,transparent:!0,depthWrite:!1,opacity:0}));return n.rotation.set(-Math.PI/2,0,t),n.renderOrder=3,n.visible=!1,this.scene.add(n),n})}let n=_?e.zone:null,r=.7,i=n?.5+.3*Math.sin(this.time*6):0;this.rim.forEach((e,a)=>{if(e.material.opacity=th(e.material.opacity,i,8,t),e.visible=!!n&&e.material.opacity>.02,!n)return;let o=(n.x0+n.x1)/2,s=(n.z0+n.z1)/2,c=Math.max(.01,n.x1-n.x0),l=Math.max(.01,n.z1-n.z0);a===0?(e.position.set(o,.05,n.z0+r/2),e.scale.set(c,r,1)):a===1?(e.position.set(o,.05,n.z1-r/2),e.scale.set(c,r,1)):a===2?(e.position.set(n.x0+r/2,.05,s),e.scale.set(l,r,1)):(e.position.set(n.x1-r/2,.05,s),e.scale.set(l,r,1))})}if(this.zone.visible){if(this.burnAcc=(this.burnAcc??1)+t,this.burnAcc>=.05){this.burnAcc=0;{let e=r.w,t=r.h;this.burnStarts=v===`campfire`?[[e/2,0],[e/2,t],[0,t/2],[e,t/2]]:v===`office`?[[e,t/2],[e,t/2-1.2],[e,t/2+1.2]]:[[0,0]]}this.drawBurn(e.zone??{x0:0,z0:0,x1:r.w,z1:r.h},_?1:Zm((g-.5)*2),this.burnFade)}}else this.burnAcc=1;{let n=e.zone,r=(e,t)=>n&&_&&(e<n.x0||e>n.x1||t<n.z0||t>n.z1)?1:0,i=Math.min(1,t*2.5);for(let e of this.boxes??[]){let t=r(e.x,e.z);if(e.char===t)continue;e.char=Math.abs(t-e.char)<.02?t:e.char+(t-e.char)*i;let n=1-.68*e.char;for(let t of e.mats)t.color.setRGB(n,n*(1-.12*e.char),n*(1-.2*e.char))}for(let e of this.pins.values()){let t=r(e.position.x,e.position.z)?.4:1;e.material.color.setRGB(t,t,t)}}{let e=g>0&&g<1&&!_,n=Math.min(1,g*2);if(this.fireBoost=e&&v===`campfire`?n:0,this.heatCue=e&&v===`office`?n:0,e&&!this.cue){this.coalTex??=(()=>{let e=K(Ym(e=>{let t=e.createRadialGradient(32,32,2,32,32,30);t.addColorStop(0,`#fff3b0`),t.addColorStop(.35,`#ff9a2e`),t.addColorStop(1,`rgba(232,84,63,0)`),e.fillStyle=t,e.fillRect(0,0,64,64)}));return e.shared=!0,e})();let e=()=>new Ua(new ka({map:this.coalTex,depthWrite:!1,depthTest:!1})),t=new Ua(new ka({map:K(Xm()),depthTest:!1}));t.center.set(.6875,.3125);let n=new co(new va().setAttribute(`position`,new ra(new Float32Array(9),3)),new Xa({color:`#fff6b8`,transparent:!0,opacity:.5,depthTest:!1,depthWrite:!1,side:2}));n.frustumCulled=!1,n.renderOrder=6,t.userData.beam=n,this.scene.add(n),this.cue={glow:e(),sparks:[e(),e(),e(),e()],lens:t},this.scene.add(this.cue.glow,t,...this.cue.sparks)}if(this.cue){let i=this.cue,a=r.w,o=r.h,c=v===`campfire`&&s.fire?[s.fire.x,.7,s.fire.z]:v===`office`?[(this.blowers?.[-1]?.x??a+1)-.6,1,o/2]:[.2,.08,.2],l=v===`campfire`?[[a/2,0],[a/2,o],[0,o/2],[a,o/2]]:v===`office`?[[a,o/2],[a,o/2-1.2],[a,o/2+1.2]]:[],u=v===`classroom`||v===`plate`,d=i.lens.userData.beam;i.hand=Math.max(0,Math.min(1,(i.hand??0)+(e&&u?t/.35:-t/.45)));let f=1-(1-i.hand)**3,p=-1.1-4.5*(1-f)+.03*Math.sin(this.time*5),m=.95+2.6*(1-f)+.03*Math.sin(this.time*3.7),h=.8-2.2*(1-f);i.lens.visible=i.hand>0,i.lens.position.set(p,m,h),i.lens.scale.set(3.3,3.3,1),i.lens.renderOrder=7;let g=e&&u?Math.max(0,Math.min(1,(n-.3)/.45)):0;if(i.glow.visible=e&&(!u||g>.15),d.visible=g>0,d.visible){let e=d.geometry.attributes.position,t=.46,n=.5*(1-g);Hm.set(c[0]-p,c[1]-m,c[2]-h).cross(this.cam.getWorldDirection(new B)).normalize(),e.setXYZ(0,p+Hm.x*t,m+Hm.y*t,h+Hm.z*t),e.setXYZ(1,p-Hm.x*t,m-Hm.y*t,h-Hm.z*t),e.setXYZ(2,c[0]+n,c[1],c[2]+n*.4),e.needsUpdate=!0,d.material.opacity=(.35+.4*g)*(.9+.1*Math.sin(this.time*40))}if(e){let e=(u?.3+2.1*g:1+2.4*n)*(1+.08*Math.sin(this.time*30));i.glow.position.set(...c),i.glow.scale.set(e,e,1),i.glow.renderOrder=6}i.sparks.forEach((t,r)=>{let i=l[r],a=Zm(Math.max(0,Math.min(1,n*1.3-r*.1)));t.visible=e&&!!i&&a>0&&a<1,t.visible&&(t.position.set(c[0]+(i[0]-c[0])*a,c[1]*(1-a)+.1+Math.sin(Math.PI*a)*2,c[2]+(i[1]-c[2])*a),t.scale.set(.5,.5,1),t.renderOrder=6)})}}{this.shardTex??=(()=>{let e=K(Ym(e=>{let t=7,n=()=>(t=(t*9301+49297)%233280)/233280;for(let t=0;t<9;t++){let r=20+n()*88,i=20+n()*88,a=n()*6.28,o=9+n()*13;e.beginPath();for(let t=0;t<3;t++){let s=a+t*2.1+n()*.7;e[t?`lineTo`:`moveTo`](r+Math.cos(s)*o,i+Math.sin(s)*o*.8)}e.closePath(),e.fillStyle=t%2?`rgba(214,236,244,.95)`:`rgba(244,251,253,.95)`,e.fill(),e.strokeStyle=`rgba(58,44,34,.6)`,e.lineWidth=1.6,e.stroke()}},128,128));return e.shared=!0,e})();let n=new Set,r=e.players.find(t=>t.id===e.meId),i=!!r?.sh&&r.alive;for(let r of e.shards??[]){n.add(r.id);let e=this.shards.get(r.id);if(!e){e=Jm(this.shardTex,1,1,{soft:!0}),e.position.set(r.x,.03,r.z),e.rotation.z=r.id*1.7,e.renderOrder=2,this.scene.add(e),this.shards.set(r.id,e);let t=new co(new Bs(.66,.8,44),new Xa({color:`#ffd23a`,transparent:!0,opacity:0,side:2,depthWrite:!1}));t.rotation.x=-Math.PI/2,t.position.set(r.x,.04,r.z),t.renderOrder=3;let n=new Ua(new ka({map:this.tapeTexPlain,depthTest:!1,transparent:!0,opacity:0}));n.scale.set(.5,.5,1),n.renderOrder=6,this.scene.add(t,n),e.userData={ring:t,tape:n}}e.material.opacity=.82+.18*Math.sin(this.time*4+r.id);let a=Math.sin(this.time*7+r.id),{ring:o,tape:s}=e.userData;o.material.opacity=th(o.material.opacity,i?.75+.25*a:0,10,t),o.scale.setScalar(1+.14*a),s.material.opacity=th(s.material.opacity,+!!i,10,t),s.position.set(r.x,1+.12*a,r.z)}for(let[e,t]of this.shards)n.has(e)||(this.scene.remove(t,t.userData.ring,t.userData.tape),t.userData.ring.geometry.dispose(),t.userData.ring.material.dispose(),t.userData.tape.material.dispose(),$m(t),this.shards.delete(e));for(let e=(this.flyers?.length??0)-1;e>=0;e--){let n=this.flyers[e],r=this.players.get(n.id);if(n.t+=t/.32,n.t>=1||!r){this.scene.remove(n.m),this.flyers.splice(e,1);continue}let i=n.t*n.t*(3-2*n.t);n.m.position.set(n.x+(r.g.position.x-n.x)*i,.3+.8*i+Math.sin(Math.PI*n.t)*.9,n.z+(r.g.position.z-n.z)*i),n.m.rotation.z=n.t*8}}{let n=new Set;for(let r of e.critters??[]){n.add(r.id);let e=this.critters.get(r.id);if(!e){e=new hi;let t=Jm(this.blob,.95,.95,{soft:!0});t.position.y=.02,t.renderOrder=1;let n=Jm(fm(`beetle`)?this.artTex(`beetle`):this.blob,.64,1.04);n.name=`b`,n.position.y=.07,n.renderOrder=2,this.pull(n),e.add(t,n),e.position.set(r.x,0,r.z),this.scene.add(e),this.critters.set(r.id,e)}e.position.x=th(e.position.x,r.x,16,t),e.position.z=r.z,e.getObjectByName(`b`).rotation.z=(r.d>0?-1:1)*Math.PI/2+Math.sin(this.time*15+r.id)*.13}for(let[e,t]of this.critters)n.has(e)||(this.scene.remove(t),$m(t),this.critters.delete(e));let r=new Set;for(let t of e.hearts??[]){r.add(t.id);let e=this.heartDrops.get(t.id);if(!e){e=new hi;let n=Jm(this.blob,.8,.8,{soft:!0});n.position.y=.02,n.renderOrder=1;let r=qm(this.hearts[1],1,1);r.name=`h`,r.rotation.x=zm,this.pull(r);let i=Jm(this.halo,1.7,1.7,{soft:!0});i.name=`halo`,i.material.color.set(`#ffe15a`),i.material.blending=2,i.position.y=.03,i.renderOrder=2,e.add(n,i,r),e.position.set(t.x,0,t.z),this.scene.add(e),this.heartDrops.set(t.id,e)}{let n=e.getObjectByName(`halo`),r=.5+.5*Math.sin(this.time*4+t.id);n.material.opacity=.4+.3*r,n.scale.setScalar(.9+.2*r)}let n=e.getObjectByName(`h`),i=1+.12*Math.max(0,Math.sin(this.time*6+t.id));n.position.y=.5+Math.sin(this.time*3+t.id)*.07,n.scale.set(.55*i,.55*i,1)}for(let[e,t]of this.heartDrops)r.has(e)||(this.scene.remove(t),$m(t),this.heartDrops.delete(e))}let y=new Set;for(let n of e.pickups??[]){y.add(n.id);let e=this.pickups.get(n.id);if(!e){e=new hi;let t=Jm(this.blob,1.1,1.1,{soft:!0});t.position.y=.02,t.renderOrder=1;let r=Jm(this.halo,1.9,1.9,{soft:!0});r.name=`halo`,r.material.color.set(`#ffe15a`),r.material.blending=2,r.position.y=.03,r.renderOrder=2;let i=Jm(this.tapeTex,.95,.95);i.name=`tape`,this.pull(i),e.add(t,r,i),e.position.set(n.x,0,n.z),this.scene.add(e),this.pickups.set(n.id,e)}{let t=e.getObjectByName(`halo`),r=.5+.5*Math.sin(this.time*4+n.id);t.material.opacity=.4+.3*r,t.scale.setScalar(.9+.2*r)}let r=e.getObjectByName(`tape`);r.rotation.z+=t*1.6,r.position.y=.3+Math.sin(this.time*3+n.id)*.08}for(let[e,t]of this.pickups)y.has(e)||(this.scene.remove(t),$m(t),this.pickups.delete(e));for(let e=this.bubbles.length-1;e>=0;e--){let n=this.bubbles[e];n.life-=t*1.1*(n.slow??1);let r=Math.min(1,(1-n.life)*8);n.s.scale.set(n.s.userData.w*r,n.s.userData.h*r,1),n.s.position.y+=t*.7,n.s.material.opacity=Math.min(1,n.life*3),n.life<=0&&(this.scene.remove(n.s),$m(n.s),this.bubbles.splice(e,1))}for(let e=(this.hits??[]).length-1;e>=0;e--){let n=this.hits[e];n.life+=t/.2;let r=1-(1-Math.min(1,n.life))**3,i=n.size*(.35+.85*r);n.m.scale.set(i,i,1),n.m.material.opacity=1-Math.min(1,n.life)**2,n.life>=1&&(this.scene.remove(n.m),n.m.material.dispose(),this.hits.splice(e,1))}for(let e=this.confetti.length-1;e>=0;e--){let n=this.confetti[e];n.life-=t,n.vy-=14*t,n.m.position.x+=n.vx*t,n.m.position.z+=n.vz*t,n.m.position.y=Math.max(.03,n.m.position.y+n.vy*t),n.m.position.y<=.03?(n.vx*=.85,n.vz*=.85,n.m.rotation.set(-Math.PI/2,0,n.m.rotation.z)):(n.m.rotation.x+=n.spin*t,n.m.rotation.y+=n.spin*.7*t),n.life<=0&&(this.scene.remove(n.m),$m(n.m),this.confetti.splice(e,1))}this.punch=th(this.punch,0,1.6,t);let b=28-this.punch*3.5;Math.abs(b-this.cam.fov)>.01&&(this.cam.fov=b,this.cam.updateProjectionMatrix()),this.shake=Math.max(0,this.shake-t);let x=this.shake*.5;this.calm??=matchMedia(`(prefers-reduced-motion: reduce)`).matches;let S=this.meTrip>0;S&&this.meTrip--,this.drift=th(this.drift??0,S&&!this.calm?Math.sin(this.time*1.3)*.8:0,3,t),this.cam.position.set(this.camBase.x+this.drift+(Math.random()-.5)*x,this.camBase.y,this.camBase.z+(Math.random()-.5)*x),(Math.abs(this.drift)>.001||this.drifted)&&(this.cam.lookAt(this.camTarget),this.drifted=Math.abs(this.drift)>.001),this.pullAll(e),this.r.render(this.scene,this.cam)}},ah=`#3a2c22`,oh=`#b9b0a2`,sh=220,ch=140,lh=2400,uh=e=>e<=0?0:e>=1?1:1-(1-e)**3,dh=(e,t,n)=>Math.max(0,Math.min(1,(e-t)/(n-t)));function fh(e,t,n,r,i={}){if(e.save(),e.translate(t+(i.dizzy?Math.sin(i.dizzy*30)*3:0),n),e.fillStyle=`rgba(58,44,34,.18)`,e.beginPath(),e.ellipse(0,15,13,4,0,0,7),e.fill(),e.fillStyle=r,e.strokeStyle=ah,e.lineWidth=2.5,e.beginPath(),e.arc(0,0,13,0,7),e.fill(),e.stroke(),e.fillStyle=ah,i.dizzy){e.font=`700 11px sans-serif`,e.textAlign=`center`,e.fillText(`x x`,0,3),e.fillStyle=`#e0a800`;for(let t=0;t<3;t++){let n=i.dizzy*9+t*2.1;e.fillText(`✦`,Math.cos(n)*15,-19+Math.sin(n)*4)}}else e.beginPath(),e.arc(-4.5,-2,1.9,0,7),e.arc(4.5,-2,1.9,0,7),e.fill(),i.ouch&&(e.beginPath(),e.arc(0,5,3,0,7),e.fill());e.restore()}var ph=(e,t,n,r,i,a=1,o=4)=>{r<=0||a<=0||(e.save(),e.globalAlpha=a,e.strokeStyle=i,e.lineWidth=o,e.beginPath(),e.ellipse(t,n+8,r,r*.5,0,0,7),e.stroke(),e.restore())},mh=(e,t,n,r=0)=>{e.save(),e.translate(t,n),e.rotate(r),e.fillStyle=`#fff`,e.strokeStyle=ah,e.lineWidth=2,e.beginPath(),e.rect(-6,-6,12,12),e.fill(),e.stroke(),e.restore()},hh={dazzle(e,t,n){let r=uh(dh(t,.15,.45))*92,i=t>.36&&t<.92;ph(e,70,78,r,`#f2c200`,1-dh(t,.3,.55),5),fh(e,70,78,n),fh(e,150,56,oh,{dizzy:i?t:0}),fh(e,166,104,oh,{dizzy:i?t+.3:0})},stomp(e,t,n){let r=t<.25?Math.sin(Math.PI*t/.25)*26:0,i=uh(dh(t,.25,.6));ph(e,70,80,i*96,`#8a5a2b`,1-dh(t,.4,.7),5),mh(e,136,100,i*.5),fh(e,70,80-r,n),fh(e,136+i*62,72,oh,{ouch:i>0&&t<.9})},gust(e,t,n){e.strokeStyle=`#7fb6d9`,e.lineWidth=3,e.lineCap=`round`;for(let n=0;n<3;n++){let r=(t*1.6+n/3)%1,i=86+r*120,a=60+n*18;e.globalAlpha=1-r,e.beginPath(),e.moveTo(i,a),e.quadraticCurveTo(i+9,a-6,i+18,a),e.quadraticCurveTo(i+27,a+6,i+36,a),e.stroke()}e.globalAlpha=1;let r=uh(dh(t,.2,.75));fh(e,56,78,n),fh(e,128+r*68,78,oh,{ouch:r>0&&r<1})},spin(e,t,n){let r=uh(dh(t,.12,.6))*Math.PI*2;t>.12&&t<.75&&(e.save(),e.globalAlpha=.5,e.strokeStyle=`#fff`,e.lineWidth=6,e.beginPath(),e.ellipse(110,86,44,22,0,r-1.6,r),e.stroke(),e.restore()),e.strokeStyle=ah,e.lineWidth=4,e.lineCap=`round`,e.beginPath(),e.moveTo(110,78),e.lineTo(110+Math.cos(r)*42,80+Math.sin(r)*21),e.stroke(),fh(e,110,78,n),fh(e,42,78,oh,{ouch:t>.36&&t<.85}),fh(e,178,78,oh,{ouch:t>.15&&t<.85})},guard(e,t,n){let r=t<.42?208-uh(dh(t,0,.42))*104:104+uh(dh(t,.42,.85))*104;e.strokeStyle=`#fff`,e.lineWidth=7,e.lineCap=`round`,e.beginPath(),e.arc(74,78,26,-1.05,1.05),e.stroke(),e.strokeStyle=n,e.lineWidth=3,e.beginPath(),e.arc(74,78,26,-1.05,1.05),e.stroke(),mh(e,r,78,t*14),fh(e,70,78,n),fh(e,204,50,oh),t>.4&&t<.52&&(e.fillStyle=`#f2c200`,e.font=`700 20px sans-serif`,e.textAlign=`center`,e.fillText(`✦`,104,70))},snack(e,t,n){let r=uh(dh(t,0,.32)),i=dh(t,.32,.9);r<1&&(e.fillStyle=`#e0392f`,e.strokeStyle=ah,e.lineWidth=2,e.beginPath(),e.arc(170-r*62,80,8,0,7),e.fill(),e.stroke()),fh(e,104,80,n),i>0&&(e.globalAlpha=1-i*i,e.fillStyle=`#e0392f`,e.font=`700 26px sans-serif`,e.textAlign=`center`,e.fillText(`♥`,104,52-i*22),e.fillStyle=ah,e.font=`700 15px sans-serif`,e.fillText(`+1`,128,48-i*22),e.globalAlpha=1)},zoom(e,t,n){let r=uh(dh(t,.2,.55)),i=34+r*152;if(r>0&&r<1){e.strokeStyle=ah,e.lineWidth=3,e.lineCap=`round`,e.globalAlpha=.5;for(let t=0;t<3;t++)e.beginPath(),e.moveTo(i-22-t*4,68+t*10),e.lineTo(i-50-t*8,68+t*10),e.stroke();e.globalAlpha=1}fh(e,196,46,oh),fh(e,i,80,n)},trap(e,t,n){let r=dh(t,.1,.3),i=dh(t,.62,1);t>.1&&(e.fillStyle=`#ffd92e`,e.strokeStyle=`#c79a00`,e.lineWidth=2,e.beginPath(),e.ellipse(62+uh(r)*84,94-Math.sin(Math.PI*r)*34,8+22*r,3+7*r,0,0,7),e.fill(),e.stroke());let a=214-uh(dh(t,.3,.62))*62-i*54,o=80+i*i*30;fh(e,46,80,n),fh(e,a,o,oh,{ouch:i>0}),i>0&&(e.strokeStyle=ah,e.lineWidth=2,e.globalAlpha=.5,e.beginPath(),e.moveTo(a+16,o-10),e.lineTo(a+30,o-22),e.moveTo(a+20,o),e.lineTo(a+36,o-8),e.stroke(),e.globalAlpha=1)},magnet(e,t,n){let r=uh(dh(t,.22,.62)),i=dh(t,.08,.5);ph(e,84,78,(1-i)*96,`#d8432f`,i<1?.25+i*.75:0,5);for(let[t,n,i]of[[196,44,.4],[188,112,-.7],[16,50,1.1]])r<1&&mh(e,t+(84-t)*r,n+(78-n)*r,i+r*7);fh(e,84,78,n),fh(e,178,78,oh),t>.62&&(e.globalAlpha=1-dh(t,.62,.95),e.fillStyle=`#f2c200`,e.font=`700 22px sans-serif`,e.textAlign=`center`,e.fillText(`✦`,84,52),e.globalAlpha=1)},leap(e,t,n){let r=dh(t,.15,.55),i=36+uh(r)*124,a=Math.sin(Math.PI*r)*52,o=uh(dh(t,.55,.8));e.fillStyle=`#c9a36b`,e.strokeStyle=ah,e.lineWidth=2.5,e.beginPath(),e.rect(86,56,28,44),e.fill(),e.stroke(),ph(e,160,80,o*54,`#fff`,1-dh(t,.6,.9),5),r>0&&r<1&&(e.strokeStyle=`rgba(58,44,34,.35)`,e.lineWidth=2,e.setLineDash([4,5]),e.beginPath(),e.moveTo(36,80),e.quadraticCurveTo(98,-34,160,80),e.stroke(),e.setLineDash([])),fh(e,190+o*20,80,oh,{ouch:o>0&&t<.92}),fh(e,i,80-a,n)}};function gh(e,t,n=`#e8543f`){let r=e.getContext(`2d`),i=hh[t],a=0,o=performance.now();e.width=sh,e.height=ch;let s=e=>{r.clearRect(0,0,sh,ch),r.fillStyle=`#5fa58f`,r.fillRect(0,0,sh,ch),i&&i(r,(e-o)%lh/lh,n),a=requestAnimationFrame(s)};return a=requestAnimationFrame(s),()=>cancelAnimationFrame(a)}var q=e=>document.getElementById(e),_h={get:e=>{try{return localStorage.getItem(e)}catch{return null}},set:(e,t)=>{try{localStorage.setItem(e,t)}catch{}}},vh=typeof matchMedia==`function`&&matchMedia(`(hover: hover) and (pointer: fine)`).matches?`🖼 Choose a picture`:`📷 Take a photo`,yh=class{constructor({onCreate:t,onJoin:n,onStart:r,onBotMatch:i,onAddBot:a,onRemoveBot:o,onLeave:s,onPick:c}){this.myBody=null,this.onRemoveBot=o,q(`name`).value=_h.get(`efc-name`)||``;let l=new URLSearchParams(location.search).get(`room`);l&&(q(`code`).value=l.toUpperCase().slice(0,4));let u=()=>{let e=q(`name`).value.trim()||`Player`;return _h.set(`efc-name`,e),e};q(`create`).onclick=()=>t(u()),q(`join`).onclick=()=>{let e=q(`code`).value.trim().toUpperCase();if(e.length!==4)return this.error(`Enter the 4-letter room code.`);n(e,u())},q(`code`).addEventListener(`keydown`,e=>{e.key===`Enter`&&q(`join`).click()}),q(`start`).onclick=r,q(`introMore`).onclick=()=>q(`introText`).classList.toggle(`hidden`),q(`helpBtn`).onclick=()=>q(`help`).classList.remove(`hidden`),q(`helpClose`).onclick=()=>q(`help`).classList.add(`hidden`),q(`leave`).onclick=s;for(let e of document.querySelectorAll(`.style`))e.onclick=()=>c({style:e.dataset.style});for(let e of document.querySelectorAll(`.botplay`))e.onclick=()=>i(Number(e.dataset.level),u());for(let e of document.querySelectorAll(`.addbot`))e.onclick=()=>a(Number(e.dataset.level));q(`share`).onclick=async()=>{let t=`${e||location.origin+location.pathname}?room=${this.code}`;try{navigator.share&&matchMedia(`(pointer: coarse)`).matches?await navigator.share({title:`Everything Fight Club`,text:`Fight me. Room code ${this.code}`,url:t}):(await navigator.clipboard.writeText(t),q(`share`).textContent=`Link copied`,setTimeout(()=>q(`share`).textContent=`Copy invite link`,1500))}catch{}},q(`roomcode`).onclick=async()=>{try{await navigator.clipboard.writeText(this.code),q(`roomcode`).classList.add(`copied`),setTimeout(()=>q(`roomcode`).classList.remove(`copied`),1400)}catch{}},this.code=``,this.scoreKey=``}show(e){{let t=q(`shareWin`);e===`lobby`?q(`fighter`).append(t):t.parentNode!==document.body&&document.body.append(t)}for(let t of[`home`,`lobby`,`photos`,`hud`])q(t).classList.toggle(`hidden`,t!==e);document.body.classList.toggle(`in-game`,e===`hud`)}error(e){q(`err`).textContent=e||``}lobby(e,t){this.code=e.code,q(`roomcode`).textContent=e.code;let n=q(`players`);n.textContent=``;for(let r of e.players){let i=document.createElement(`li`),a=document.createElement(`span`);a.className=`dot`,a.style.background=Rm[r.slot];let o=document.createElement(`span`);o.textContent=r.name;let s=document.createElement(`span`);if(s.className=`tag`,s.textContent=[r.id===t?`you`:``,r.id===e.host?`host`:``,r.gone?`reconnecting`:``].filter(Boolean).join(` · `),i.append(a,o,s),r.bot!==null&&e.host===t){let e=document.createElement(`button`);e.className=`btn x`,e.textContent=`Remove`,e.onclick=()=>this.onRemoveBot(r.id),i.append(e)}n.append(i)}let r=e.players.find(e=>e.id===t);if(r&&ve[r.body]){this.myBody=r.body;for(let e of document.querySelectorAll(`.style`))e.classList.toggle(`on`,e.dataset.style===r.style)}let i=e.host===t;q(`addbots`).classList.toggle(`hidden`,!i||e.players.length>=e.max),q(`start`).classList.toggle(`hidden`,!i),q(`waiting`).classList.toggle(`hidden`,i),history.replaceState&&!document.body.classList.contains(`solo`)&&history.replaceState(null,``,`${location.pathname}?room=${e.code}`)}scores(e,t){let n=JSON.stringify(e)+t;if(n===this.scoreKey)return;this.scoreKey=n;let r=q(`scores`);r.textContent=``;for(let n of e){let e=document.createElement(`div`);e.className=`score`+(n.id===t?` me`:``)+(n.alive?``:` out`),e.style.background=Rm[n.slot];let i=document.createElement(`b`);i.textContent=n.score;let a=document.createElement(`span`);if(a.className=`nm`,a.textContent=(n.crown?`👑 `:``)+n.name,e.append(a,i),n.maxHp>1){let t=document.createElement(`span`);t.className=`hearts`;let r=`♥`.repeat(Math.max(0,n.hp))+`♡`.repeat(Math.max(0,n.maxHp-n.hp));if(t.textContent=` `+(n.bonus?r.slice(0,-1):r),n.bonus){let e=document.createElement(`i`);e.className=`plus`,e.textContent=r.slice(-1),t.append(e)}e.append(t)}r.append(e)}}photos(e,t,n){let r=e.players.find(e=>e.id===t);{let t=q(`dare`),n=e.dare?`Dare: `+e.dare:``;t.textContent!==n&&(t.textContent=n),t.classList.toggle(`hidden`,!e.dare)}for(let[e,t,i]of[[`body`,`tileBody`,vh],[`weapon`,`tileWeapon`,vh]]){let a=q(t),o=a.querySelector(`img`),s=a.querySelector(`b`),c=a.querySelector(`span`),l=n[e]??{},u=r?.photo?.[e]?ve[r.photo[e]]:null,d=e===`body`?`Your fighter`:`Your weapon`,f=``,p=d,m=i,h=l.preview??(u?Ce(u):null);l.busy?(f=`busy`,m=l.busy):l.error?(f=`bad`,m=l.error+` Tap to try again.`):r?.swapped?.[e]?(f=`bad`,p=`Rubber Duck`,m=`Not usable, so you get a duck. Tap to retake.`,h=Ce(ve.duck)):u?.pending?(f=`busy`,m=`Having a look at it…`):u&&(f=`done`,p=u.title,m=null);let g=a.querySelector(`.egg`),_=f===`done`?this.special(e,u):``;this.revealed??={},this.revealUntil??={},f===`done`&&this.revealed[e]!==u.id&&(this.revealed[e]=u.id,this.revealUntil[e]=performance.now()+1800),f!==`done`&&(this.revealed[e]=null),g.textContent=_,g.classList.toggle(`hidden`,!_),a.className=`tile `+f+(f===`done`&&performance.now()<this.revealUntil[e]?` reveal`:``),s.textContent=p,m===null?c.dataset.for!==u.id&&(c.dataset.for=u.id,c.className=`gauges`,e===`body`?this.bodyGauges(c,u,r):this.gauges(c,ge(u.size,u.kind,u.material))):(c.textContent=m,c.className=m===i?`shoot`:``,c.dataset.for=``,e===`body`&&(this.stopTileDemo?.(),this.stopTileDemo=null)),h?(o.getAttribute(`src`)!==h&&(o.src=h),o.classList.remove(`empty`)):(o.src=`data:image/gif;base64,R0lGODlhAQABAAAAACH5BAEKAAEALAAAAAABAAEAAAICTAEAOw==`,o.classList.add(`empty`))}{let e=!r?.photo?.body&&!n.body?.busy,t=!r?.photo?.weapon&&!n.weapon?.busy;q(`tileBody`).classList.toggle(`next`,e),q(`tileWeapon`).classList.toggle(`next`,!e&&!!r?.photo?.body&&t)}let i=q(`photoWho`);i.textContent=``;for(let n of e.players){let r=document.createElement(`li`),i=n.bot!==null||(e.ask?n.pready:n.photo?.body&&n.photo?.weapon);r.className=i?`in`:``,r.textContent=n.id===t?i?`You ✓`:`You are choosing…`:i?`${n.name} ✓`:`${n.name} is choosing…`}}photoClock(e){let t=q(`photoClock`),n=String(Math.max(0,e));t.textContent!==n&&(t.textContent=n),t.classList.toggle(`low`,e<=10)}count(e){let t=q(`count`);(e||``)!==(this.countWas||``)&&(this.countWas=e||``,t.textContent=e||``,t.classList.toggle(`hidden`,!e),t.classList.toggle(`go`,e===`GO!`),e&&(t.classList.remove(`pop`),t.offsetWidth,t.classList.add(`pop`)))}intro(e){let t=e&&ve[e.weapon];if(q(`intro`).classList.toggle(`hidden`,!t),document.body.classList.toggle(`carding`,!!t),!t){this.stopDemo?.(),this.stopDemo=null,this.introFor=null;return}let n=t.id+`|`+e.body;if(this.introFor===n)return;this.introFor=n;let r=ge(t.size,t.kind,t.material),i=he[ve[e.body]?.move];q(`introImg`).src=Ce(t),q(`introTitle`).textContent=t.title??t.name,this.gauges(q(`introGauges`),r,q(`introQuirk`)),q(`introPowerName`).textContent=i?.label??``,this.chips(q(`introPowerWords`),[[i?.short,`power`]]),this.stopDemo?.(),this.stopDemo=i?gh(q(`introDemo`),ve[e.body].move,Rm[e.slot%Rm.length]):null,q(`introText`).textContent=[t.by&&t.by!==e.name?`Photographed by ${t.by}.`:``,pe[r.kind].how,me[r.mat]?.how,i?`${i.label}: ${i.how}`:``].filter(Boolean).join(` `),q(`introText`).classList.add(`hidden`)}gauges(e,t,n=null){let r=Math.acos(Math.max(-1,Math.min(1,t.cos??.4))),i=r>3,a=Math.max(0,Math.min(1,(t.range-1.2)/1.15)),o=i?6.5+6.5*a:Math.min(12+11*a,13/Math.max(.2,Math.sin(Math.min(r,Math.PI/2)))),s=i?15:Math.min(15,5+Math.max(0,-o*Math.cos(r))),c=e=>e.toFixed(1),l=i?`<circle class="hit" cx="15" cy="15" r="${c(o)}"/>`:`<path class="hit" d="M${s} 15 L${c(s+o*Math.cos(r))} ${c(15-o*Math.sin(r))} A${c(o)} ${c(o)} 0 0 1 ${c(s+o*Math.cos(r))} ${c(15+o*Math.sin(r))} Z"/>`,u=t.cd<16?3:t.cd<23?2:1,d=me[t.mat]?.short,f=(e,t,n,r)=>`<span class="g"><span class="tok ${e}" role="img" aria-label="${t}">${n}</span><small>${r}</small></span>`;e.innerHTML=f(`swing`,i?`hits all round you`:a>.6?`long reach`:`short reach`,`<svg viewBox="0 0 30 30">${l}<circle class="me" cx="${s}" cy="15" r="3.2"/></svg>`,`swing`)+f(`speed`,[`slow`,`steady`,`quick`][u-1],[1,2,3].map(e=>`<i class="${e<=u?`on`:``}">›</i>`).join(``),`speed`)+f(`dmg`,`takes ${t.dmg} heart${t.dmg>1?`s`:``}`,`♥`.repeat(t.dmg),`damage`)+((t.ammo??1)>1?f(`ammo`,`you carry ${t.ammo}`,`×`+t.ammo,`carry`):``)+(t.boom?f(`ammo`,`thrown, it comes back to you`,`↺`,`returns`):t.roll?f(`ammo`,`thrown, it keeps rolling`,`●»`,`rolls`):``),n&&(n.textContent=d||``,n.classList.toggle(`hidden`,!d))}special(e,t){if(e===`body`){let e=fe(t.size),n=he[t.move];return e.hp>=4?`Huge! 4 hearts`:e.spd>7?`Small and fast!`:n?`★ `+n.label+`!`:``}let n=ge(t.size,t.kind,t.material);return{glass:`Glass! Hits extra hard, once`,living:`Alive! It walks back to you`,food:`Food! A splat slows them`,soft:`Bouncy! Off every wall`}[n.mat]??{star:`Tiny! You get 3`,hammer:`Heavy! 2 hearts a hit`,pole:`Long! It sticks in walls`,boomerang:`Curved! It comes back`,roller:`Round! It keeps rolling`}[n.kind]??``}chips(e,t){e.textContent=``;for(let[n,r]of t){if(!n)continue;let t=document.createElement(`span`);t.className=`chip`+(r?` `+r:``),t.textContent=n,e.append(t)}}bodyGauges(e,t,n){let r=fe(t.size),i=he[t.move],a=r.spd>7?3:r.spd>6?2:1,o=(e,t,n,r)=>`<span class="g"><span class="tok ${e}" role="img" aria-label="${t}">${n}</span><small>${r}</small></span>`;e.innerHTML=o(`dmg`,`${r.hp} hearts`,`♥`.repeat(r.hp),`hearts`)+o(`speed`,[`slow`,`steady`,`fast`][a-1],[1,2,3].map(e=>`<i class="${e<=a?`on`:``}">›</i>`).join(``),`speed`)+(i?`<span class="g"><canvas class="mini" width="220" height="140" aria-label="${i.short}"></canvas><small class="pw">★ ${i.label}</small></span>`:``),this.stopTileDemo?.(),this.stopTileDemo=i?gh(e.querySelector(`canvas`),t.move,Rm[(n?.slot??0)%Rm.length]):null}bodyChips(e,t){let n=fe(t.size),r=he[t.move];this.chips(e,[[`♥`.repeat(n.hp),`hearts`],[n.spd>7?`››› fast`:n.spd>6?`›› steady`:`› slow`],[r?`★ `+r.label:``,`power`]])}readyRow(e,t=!1,n=`Ready`,r=1){{let i=q(`readyBtn`);i.classList.toggle(`hidden`,!e),i.classList.toggle(`done`,!t),i.textContent!==n&&(i.textContent=n),i.style.setProperty(`--left`,Math.max(0,Math.min(1,r)).toFixed(3))}let i=JSON.stringify(e);if(i===this.readyKey)return;this.readyKey=i;let a=q(`readyRow`);a.textContent=``;for(let t of e??[]){let e=document.createElement(`span`);e.className=`rd`+(t.ok?` ok`:t.turn?` turn`:``);let n=document.createElement(`i`);n.style.background=Rm[t.slot%Rm.length],e.append(n,t.name),a.append(e)}}reveal(e,t=4e3,{onCard:n,onVs:r}={}){let i=q(`reveal`),a=()=>{for(let e of this.revealTimers??[])clearTimeout(e);this.revealTimers=[]};if(!e?.length){this.revealing&&(a(),this.revealing=!1,i.classList.add(`hidden`),document.body.classList.remove(`revealing`));return}a(),this.revealing=!0,document.body.classList.add(`revealing`);let o=q(`vsRow`);o.textContent=``,o.dataset.n=e.length;let s=(e,t)=>{let n=document.createElement(`img`);return n.alt=``,n.className=t,n.src=Ce(e),n};e.forEach((t,r)=>{if(r){let t=document.createElement(`b`);t.className=`vs`,t.textContent=`VS`,t.style.animationDelay=`${e.length*350+100}ms`,o.append(t)}let i=document.createElement(`figure`);i.className=`vsc `+(r<e.length/2?`l`:`r`)+(t.me?` me`:``),i.style.setProperty(`--c`,Rm[t.slot%Rm.length]),i.style.animationDelay=`${r*350}ms`;let a=document.createElement(`span`);a.className=`vs-who`,a.textContent=t.me?`YOU`:t.name;let c=document.createElement(`div`);c.className=`vs-pic`,t.body&&c.append(s(t.body,``)),t.weapon&&c.append(s(t.weapon,`vs-wp`));let l=document.createElement(`figcaption`);l.textContent=t.body?.title??t.body?.name??t.name;let u=document.createElement(`small`);u.textContent=t.weapon?`with ${t.weapon.title??t.weapon.name}`:``,i.append(a,c,l,u),o.append(i),this.revealTimers.push(setTimeout(()=>n?.(r),r*350+120))}),this.revealTimers.push(setTimeout(()=>r?.(),e.length*350+220),setTimeout(()=>this.reveal(null),t)),i.classList.remove(`hidden`)}power(e,t){let n=q(`btnS`),r=!!he[e];if(n.classList.toggle(`hidden`,!r),!r)return;let i=Math.max(0,Math.min(1,t));n.style.setProperty(`--fill`,i.toFixed(2)),n.classList.toggle(`ready`,i>=1),q(`btnSLabel`).textContent!==he[e].label&&(q(`btnSLabel`).textContent=he[e].label)}toast(e){q(`toast`).textContent=e||``,q(`toast`).classList.toggle(`hidden`,!e)}banner(e,t=``){q(`banner`).classList.toggle(`hidden`,!e),q(`banner-main`).textContent!==e&&(q(`banner-main`).textContent=e||``),q(`banner-sub`).textContent!==t&&(q(`banner-sub`).textContent=t)}},bh=`/efc/audio/`,xh=null,Sh=!1,Ch=!1,wh=!1;try{let e=localStorage.getItem(`efc-muted`)===`1`?`1`:`0`;Sh=(localStorage.getItem(`efc-sfx-off`)??e)===`1`,Ch=(localStorage.getItem(`efc-music-off`)??e)===`1`,wh=(localStorage.getItem(`efc-voice-off`)??e)===`1`}catch{}var Th=()=>{try{localStorage.setItem(`efc-sfx-off`,Sh?`1`:`0`),localStorage.setItem(`efc-music-off`,Ch?`1`:`0`),localStorage.setItem(`efc-voice-off`,wh?`1`:`0`)}catch{}},Eh={},Dh={},Oh=[],kh=null,Ah=!1,jh=null,Mh=!1;function Nh(){if(!xh)try{xh=new(window.AudioContext||window.webkitAudioContext)}catch{return null}return xh.state===`suspended`&&xh.resume(),xh}var Ph=()=>{let e=Nh();e&&e.resume().then(Uh,()=>{})};addEventListener(`pointerdown`,Ph,{passive:!0}),addEventListener(`keydown`,Ph);async function Fh(){try{let e=await fetch(bh+`manifest.json`);if(!e.ok)return;let t=await e.json(),n=Nh();if(!n)return;t.music?.length&&fetch(bh+t.music[0]).then(e=>e.arrayBuffer()).then(e=>n.decodeAudioData(e)).then(e=>{kh=e,Uh()}).catch(()=>{});let r=Object.entries(t.sfx??{}),i=[];for(let e=0;r.some(([,t])=>e<t.length);e++)for(let[t,n]of r)e<n.length&&i.push([t,n[e]]);let a=0,o=async()=>{for(;a<i.length;){let[e,t]=i[a++];try{let r=await n.decodeAudioData(await(await fetch(bh+t)).arrayBuffer());(Eh[e]??=[]).push(r)}catch{}}};await Promise.all([o(),o()]),Uh(),Oh=Object.keys(t.voices??{});let s=[];for(let e of Oh)for(let[n,r]of Object.entries(t.voices[e]))for(let t of r)s.push([e,n,t]);let c=0,l=async()=>{for(;c<s.length;){let[e,r,i]=s[c++];try{let a=await n.decodeAudioData(await(await fetch(bh+i)).arrayBuffer());a.noise=(t.noises??[]).includes(i),((Dh[e]??={})[r]??=[]).push(a)}catch{}}};await Promise.all([l(),l()])}catch{}}Fh();var Ih=null;function Lh(e){if(Ih)return Ih;let t=e.createGain(),n=e.createBiquadFilter(),r=e.createDynamicsCompressor();return t.gain.value=.85,n.type=`lowpass`,n.frequency.value=9500,r.threshold.value=-20,r.ratio.value=4,r.attack.value=.004,r.release.value=.2,t.connect(n).connect(r).connect(e.destination),Ih=t}var Rh=new Set([`swing`,`dash`,`bounce`,`land`,`throw`]),zh={},Bh={};function Vh(e,t=.7,n=1){let r=Eh[e],i=Nh();if(!r?.length||!i||i.state!==`running`)return!1;let a=i.currentTime,o=a-(Bh[e]??-9);if(o<.05)return!0;Bh[e]=a;let s=Math.floor(Math.random()*r.length);r.length>1&&s===zh[e]&&(s=(s+1)%r.length),zh[e]=s;let c=i.createBufferSource(),l=i.createGain();return c.buffer=r[s],c.playbackRate.value=n*(.93+Math.random()*.14),l.gain.value=t*(Rh.has(e)&&o<1.2?.7:1)*(.88+Math.random()*.24),c.connect(l).connect(Lh(i)),c.start(),!0}function Hh(e,t,n,r,i=.15){let a=Nh();if(!a||a.state!==`running`)return;let o=a.createOscillator(),s=a.createGain(),c=a.currentTime;o.type=e,o.frequency.setValueAtTime(t,c),o.frequency.exponentialRampToValueAtTime(Math.max(20,n),c+r),s.gain.setValueAtTime(i,c),s.gain.exponentialRampToValueAtTime(.001,c+r),o.connect(s).connect(Lh(a)),o.start(c),o.stop(c+r)}function Uh(){let e=xh,t=Mh&&!Ch&&!!kh&&e?.state===`running`;if(t&&!jh){let t=e.createGain();t.gain.value=.15,jh=e.createBufferSource(),jh.buffer=kh,jh.loop=!0,jh.connect(t).connect(Lh(e)),jh.start()}else if(!t&&jh){try{jh.stop()}catch{}jh=null}jh&&jh.playbackRate.setTargetAtTime(Ah?1.1:1,e.currentTime,.4)}var Wh={swing:[.38,()=>Hh(`sawtooth`,900,250,.09,.07)],throw:[.6,()=>Hh(`triangle`,300,900,.16)],hurt:[.7,()=>Hh(`sawtooth`,320,140,.16,.14)],kill:[.75,()=>{Hh(`sawtooth`,420,60,.35,.18),Hh(`square`,900,200,.15,.08)}],clash:[.6,()=>{Hh(`square`,1400,700,.12,.12),Hh(`triangle`,300,200,.12,.1)}],deflect:[.5,()=>Hh(`square`,1e3,1600,.1,.12)],dodge:[.5,()=>Hh(`sine`,600,1300,.12,.07)],block:[.6,()=>Hh(`square`,300,520,.1,.1)],tape:[.7,()=>Hh(`triangle`,500,900,.14,.09)],pickup:[.5,()=>Hh(`square`,500,800,.07,.08)],catch:[.5,()=>Hh(`square`,700,1100,.07,.08)],land:[.4,()=>Hh(`sine`,160,90,.08,.06)],bounce:[.35,()=>Hh(`sine`,220,140,.06,.08)],dash:[.38,()=>Hh(`sawtooth`,500,150,.1,.06)],count:[.5,()=>Hh(`square`,440,440,.1,.08)],go:[.8,()=>Hh(`square`,880,880,.25,.1)],win:[.8,()=>Hh(`triangle`,520,1040,.3,.14)]},Gh={catch:`pickup`,shove:`clash`,stick:`land`,pin:`hurt`,burn:`hurt`};for(let e of[`shove`,`stick`])Wh[e]=[.6,()=>Hh(`sine`,200,120,.08,.08)];var J=Object.fromEntries(Object.entries(Wh).map(([e,[t,n]])=>[e,()=>{Sh||!Vh(e,t)&&!(Gh[e]&&Vh(Gh[e],t))&&n()}]));J.go=()=>{!Sh&&!Vh(`count`,.75,1.7)&&Wh.go[1]()},J.tense=e=>{Ah=!!e,Uh()};var Kh=0,qh=[],Jh={},Yh={},Xh=null;function Zh(e){if(Xh)return Xh;let t=e.createGain(),n=e.createBiquadFilter(),r=e.createBiquadFilter(),i=e.createBiquadFilter(),a=e.createWaveShaper(),o=e.createGain();n.type=`highpass`,n.frequency.value=380,r.type=`peaking`,r.frequency.value=1700,r.Q.value=.9,r.gain.value=7,i.type=`lowpass`,i.frequency.value=4300;let s=new Float32Array(257);for(let e=0;e<257;e++){let t=e/128-1;s[e]=Math.tanh(2.2*t)/Math.tanh(2.2)}a.curve=s,o.gain.value=.8,t.connect(n).connect(r).connect(i).connect(a).connect(o).connect(Lh(e));let c=e.createDelay(.5),l=e.createGain(),u=e.createGain();c.delayTime.value=.14,l.gain.value=.2,u.gain.value=.21,a.connect(c),c.connect(l).connect(c),c.connect(u).connect(Lh(e));let d=Math.floor(e.sampleRate*.9),f=e.createBuffer(2,d,e.sampleRate);for(let e=0;e<2;e++){let t=f.getChannelData(e);for(let e=0;e<d;e++)t[e]=(Math.random()*2-1)*(1-e/d)**3}let p=e.createConvolver(),m=e.createGain();return p.buffer=f,m.gain.value=.154,a.connect(p).connect(m).connect(Lh(e)),Xh=t}J.say=(e,t,{must:n=!1,delay:r=0,vol:i=.95,loud:a=!1}={})=>{let o=Dh[e]?.[t],s=Nh();if(wh||!o?.length||!s||s.state!==`running`)return!1;let c=s.currentTime+r;if(!n&&(c<Kh||c-(Jh[e]??-9)<1.5))return!1;let l=e+t,u=Math.floor(Math.random()*o.length);o.length>1&&u===Yh[l]&&(u=(u+1)%o.length),Yh[l]=u;let d=s.createBufferSource(),f=s.createGain();d.buffer=o[u],d.playbackRate.value=a?.96:.97+Math.random()*.06,f.gain.value=i,d.connect(f).connect(a?Zh(s):Lh(s)),d.start(c);let p=c+o[u].duration;qh=qh.filter(e=>e.end>s.currentTime);for(let e of qh)e.noise&&e.end>c+.05&&e.t<p&&(e.g.gain.setTargetAtTime(e.vol*.3,Math.max(s.currentTime,c),.09),e.g.gain.setTargetAtTime(e.vol,p,.15));return qh.push({g:f,vol:i,t:c,end:p,noise:!!o[u].noise}),Jh[e]=c,Kh=Math.max(Kh,c+Math.min(o[u].duration,n?2.5:1)*.85),!0},J.has=(e,t)=>!!Dh[e]?.[t]?.length,J.kids=()=>Oh,J.announce=(e,t=0,n={})=>{let r=Oh.filter(t=>J.has(t,e));return r.length?J.say(r[Math.abs(t)%r.length],e,{must:!0,loud:!0,...n}):!1},J.voiceOn=()=>!wh,J.setVoice=e=>{wh=!e,Th()},J.debug=()=>({voices:Object.fromEntries(Object.entries(Dh).map(([e,t])=>[e,Object.fromEntries(Object.entries(t).map(([e,t])=>[e,t.length]))])),events:Object.fromEntries(Object.entries(Eh).map(([e,t])=>[e,t.length])),music:!!kh,playing:!!jh,state:xh?.state}),J.music=e=>{Mh=e,Uh()},J.muted=()=>Sh&&Ch&&wh,J.setMuted=e=>{Sh=Ch=wh=e,Th(),Uh()},J.sfxOn=()=>!Sh,J.musicOn=()=>!Ch,J.setSfx=e=>{Sh=!e,Th()},J.setMusic=e=>{Ch=!e,Th(),Uh()};var Qh=`"Marker Felt","Bradley Hand","Comic Sans MS",cursive`,$h=`system-ui,-apple-system,"Segoe UI",sans-serif`,eg=e=>new Promise(t=>{if(!e)return t(null);let n=new Image;/^https?:/.test(e)&&!e.startsWith(location.origin)&&(n.crossOrigin=`anonymous`),n.onload=()=>t(n),n.onerror=()=>t(null),n.src=e});function tg(e,t,n,r,i,a=``){let o=r;do e.font=`${a} ${o}px ${i}`,o-=2;while(e.measureText(t).width>n&&o>12)}function ng(e,t,n,r,i,a,o){e.save(),e.translate(n,r),e.rotate(a);let s=i*.06,c=i*.2,l=i+s*2,u=i+s+c;if(e.shadowColor=`rgba(40,25,10,.45)`,e.shadowBlur=i*.06,e.shadowOffsetY=i*.03,e.fillStyle=`#fffdf8`,e.fillRect(-l/2,-u/2,l,u),e.shadowColor=`transparent`,e.fillStyle=`#efe9dc`,e.fillRect(-i/2,-u/2+s,i,i),t){let n=Math.min(i/t.width,i/t.height);e.drawImage(t,-(t.width*n)/2,-u/2+s+(i-t.height*n)/2,t.width*n,t.height*n)}e.fillStyle=`#3a2c22`,e.textAlign=`center`,e.textBaseline=`middle`,tg(e,o,i*.96,i*.12,Qh),e.fillText(o,0,u/2-c/2),e.restore()}async function rg({winner:e,losers:t,where:n}){try{let r=1080,i=1350,a=document.createElement(`canvas`);a.width=r,a.height=i;let o=a.getContext(`2d`),s=[e,...t],c=await Promise.all(s.flatMap(e=>[eg(e.body?.src),eg(e.weapon?.src)]));o.fillStyle=`#e9d5b3`,o.fillRect(0,0,r,i);for(let e=0;e<900;e++)o.fillStyle=`rgba(${e%2?`255,255,255`:`90,60,30`},${.03+e%7*.006})`,o.fillRect(e*7919%r,e*104729%i,2+e%3,2+e%2);o.fillStyle=`#3a2c22`,o.textAlign=`center`,o.textBaseline=`middle`,o.font=`800 34px ${$h}`,o.fillText(`E V E R Y T H I N G   F I G H T   C L U B`,r/2,64),o.save(),o.translate(r/2,150),o.rotate(-.02),o.fillStyle=e.color,o.beginPath(),o.roundRect(-330,-46,660,92,46),o.fill(),o.fillStyle=`#fff`,tg(o,`${e.name} wins`,600,60,$h,`800`),o.fillText(`${e.name} wins`,0,3),o.restore(),ng(o,c[0],r/2-120,520,470,-.05,e.body?.title??``),ng(o,c[1],810,640,270,.09,e.weapon?.title??``),o.fillStyle=`#3a2c22`,o.font=`44px ${Qh}`,o.fillText(t.length?`and it beat`:``,r/2,905);let l=Math.max(1,t.length),u=Math.min(230,760/l),d=960/l;return t.forEach((e,t)=>{let n=60+d*(t+.5),r=t%2?.05:-.06;o.globalAlpha=.92,ng(o,c[2+t*2],n-u*.24,1070,u,r,e.body?.title??``),ng(o,c[3+t*2],n+u*.6,1050,u*.55,-r*1.4,e.weapon?.title??``),o.fillStyle=e.color,o.font=`800 30px ${$h}`,o.fillText(`${e.name}  ${e.score}`,n,1258)}),o.fillStyle=`rgba(58,44,34,.7)`,o.font=`600 26px ${$h}`,o.fillText(`Photograph anything. Then fight with it.   ${n}`,r/2,1316),await new Promise(e=>a.toBlob(t=>e(t),`image/png`))}catch{return null}}var ig;(function(e){e.Unimplemented=`UNIMPLEMENTED`,e.Unavailable=`UNAVAILABLE`})(ig||={});var ag=class extends Error{constructor(e,t,n){super(e),this.message=e,this.code=t,this.data=n}},og=e=>e?.androidBridge?`android`:e?.webkit?.messageHandlers?.bridge?`ios`:`web`,sg=e=>{let t=e.CapacitorCustomPlatform||null,n=e.Capacitor||{},r=n.Plugins=n.Plugins||{},i=()=>t===null?og(e):t.name,a=()=>i()!==`web`,o=e=>!!(l.get(e)?.platforms.has(i())||s(e)),s=e=>n.PluginHeaders?.find(t=>t.name===e),c=t=>e.console.error(t),l=new Map;return n.convertFileSrc||=e=>e,n.getPlatform=i,n.handleError=c,n.isNativePlatform=a,n.isPluginAvailable=o,n.registerPlugin=(e,a={})=>{let o=l.get(e);if(o)return console.warn(`Capacitor plugin "${e}" already registered. Cannot register plugins twice.`),o.proxy;let c=i(),u=s(e),d,f=async()=>(!d&&c in a?d=d=typeof a[c]==`function`?await a[c]():a[c]:t!==null&&!d&&`web`in a&&(d=d=typeof a.web==`function`?await a.web():a.web),d),p=(t,r)=>{if(u){let i=u?.methods.find(e=>r===e.name);if(i)return i.rtype===`promise`?t=>n.nativePromise(e,r.toString(),t):(t,i)=>n.nativeCallback(e,r.toString(),t,i);if(t)return t[r]?.bind(t)}else if(t)return t[r]?.bind(t);else throw new ag(`"${e}" plugin is not implemented on ${c}`,ig.Unimplemented)},m=t=>{let n,r=(...r)=>{let i=f().then(i=>{let a=p(i,t);if(a){let e=a(...r);return n=e?.remove,e}throw new ag(`"${e}.${t}()" is not implemented on ${c}`,ig.Unimplemented)});return t===`addListener`&&(i.remove=async()=>n()),i};return r.toString=()=>`${t.toString()}() { [capacitor code] }`,Object.defineProperty(r,"name",{value:t,writable:!1,configurable:!1}),r},h=m(`addListener`),g=m(`removeListener`),_=(e,t)=>{let n=h({eventName:e},t).then(e=>e),r=async()=>{let t=await n;await g({eventName:e,callbackId:t})},i=new Promise(e=>n.then(()=>e({remove:r})));return i.remove=async()=>{console.warn(`Using addListener() without 'await' is deprecated.`),await r()},i},v=new Proxy({},{get(e,t){switch(t){case`$$typeof`:return;case`toJSON`:return()=>({});case`addListener`:return u?_:h;case`removeListener`:return g;default:return m(t)}}});return r[e]=v,l.set(e,{name:e,proxy:v,platforms:new Set([...Object.keys(a),...u?[c]:[]])}),v},n.Exception=ag,n.DEBUG=!!n.DEBUG,n.isLoggingEnabled=!!n.isLoggingEnabled,n},cg=(e=>e.Capacitor=sg(e))(typeof globalThis<`u`?globalThis:typeof self<`u`?self:typeof window<`u`?window:typeof global<`u`?global:{}),lg=cg.registerPlugin,ug=class{constructor(){this.listeners={},this.retainedEventArguments={},this.windowListeners={}}addListener(e,t){let n=!1;this.listeners[e]||(this.listeners[e]=[],n=!0),this.listeners[e].push(t);let r=this.windowListeners[e];return r&&!r.registered&&this.addWindowListener(r),n&&this.sendRetainedArgumentsForEvent(e),Promise.resolve({remove:async()=>this.removeListener(e,t)})}async removeAllListeners(){this.listeners={};for(let e in this.windowListeners)this.removeWindowListener(this.windowListeners[e]);this.windowListeners={}}notifyListeners(e,t,n){let r=this.listeners[e];if(r)r.forEach(e=>e(t));else if(n){let n=this.retainedEventArguments[e];n||=[],n.push(t),this.retainedEventArguments[e]=n}}hasListeners(e){return!!this.listeners[e]?.length}registerWindowListener(e,t){this.windowListeners[t]={registered:!1,windowEventName:e,pluginEventName:t,handler:e=>{this.notifyListeners(t,e)}}}unimplemented(e=`not implemented`){return new cg.Exception(e,ig.Unimplemented)}unavailable(e=`not available`){return new cg.Exception(e,ig.Unavailable)}async removeListener(e,t){let n=this.listeners[e];if(!n)return;let r=n.indexOf(t);r!==-1&&this.listeners[e].splice(r,1),this.listeners[e].length||this.removeWindowListener(this.windowListeners[e])}addWindowListener(e){window.addEventListener(e.windowEventName,e.handler),e.registered=!0}removeWindowListener(e){e&&(window.removeEventListener(e.windowEventName,e.handler),e.registered=!1)}sendRetainedArgumentsForEvent(e){let t=this.retainedEventArguments[e];t&&(delete this.retainedEventArguments[e],t.forEach(t=>{this.notifyListeners(e,t)}))}},dg=e=>encodeURIComponent(e).replace(/%(2[346B]|5E|60|7C)/g,decodeURIComponent).replace(/[()]/g,escape),fg=e=>e.replace(/(%[\dA-F]{2})+/gi,decodeURIComponent),pg=class extends ug{async getCookies(){let e=document.cookie,t={};return e.split(`;`).forEach(e=>{if(e.length<=0)return;let[n,r]=e.replace(/=/,`CAP_COOKIE`).split(`CAP_COOKIE`);n=fg(n).trim(),r=fg(r).trim(),t[n]=r}),t}async setCookie(e){try{let t=dg(e.key),n=dg(e.value),r=e.expires?`; expires=${e.expires.replace(`expires=`,``)}`:``,i=(e.path||`/`).replace(`path=`,``),a=e.url!=null&&e.url.length>0?`domain=${e.url}`:``;document.cookie=`${t}=${n||``}${r}; path=${i}; ${a};`}catch(e){return Promise.reject(e)}}async deleteCookie(e){try{document.cookie=`${e.key}=; Max-Age=0`}catch(e){return Promise.reject(e)}}async clearCookies(){try{let e=document.cookie.split(`;`)||[];for(let t of e)document.cookie=t.replace(/^ +/,``).replace(/=.*/,`=;expires=${new Date().toUTCString()};path=/`)}catch(e){return Promise.reject(e)}}async clearAllCookies(){try{await this.clearCookies()}catch(e){return Promise.reject(e)}}};lg(`CapacitorCookies`,{web:()=>new pg});var mg=async e=>new Promise((t,n)=>{let r=new FileReader;r.onload=()=>{let e=r.result;t(e.indexOf(`,`)>=0?e.split(`,`)[1]:e)},r.onerror=e=>n(e),r.readAsDataURL(e)}),hg=(e={})=>{let t=Object.keys(e);return Object.keys(e).map(e=>e.toLocaleLowerCase()).reduce((n,r,i)=>(n[r]=e[t[i]],n),{})},gg=(e,t=!0)=>e?Object.entries(e).reduce((e,n)=>{let[r,i]=n,a,o;return Array.isArray(i)?(o=``,i.forEach(e=>{a=t?encodeURIComponent(e):e,o+=`${r}=${a}&`}),o.slice(0,-1)):(a=t?encodeURIComponent(i):i,o=`${r}=${a}`),`${e}&${o}`},``).substr(1):null,_g=(e,t={})=>{let n=Object.assign({method:e.method||`GET`,headers:e.headers},t),r=hg(e.headers)[`content-type`]||``;if(typeof e.data==`string`)n.body=e.data;else if(r.includes(`application/x-www-form-urlencoded`)){let t=new URLSearchParams;for(let[n,r]of Object.entries(e.data||{}))t.set(n,r);n.body=t.toString()}else if(r.includes(`multipart/form-data`)||e.data instanceof FormData){let t=new FormData;if(e.data instanceof FormData)e.data.forEach((e,n)=>{t.append(n,e)});else for(let n of Object.keys(e.data))t.append(n,e.data[n]);n.body=t;let r=new Headers(n.headers);r.delete(`content-type`),n.headers=r}else(r.includes(`application/json`)||typeof e.data==`object`)&&(n.body=JSON.stringify(e.data));return n},vg=class extends ug{async request(e){let t=_g(e,e.webFetchExtra),n=gg(e.params,e.shouldEncodeUrlParams),r=n?`${e.url}?${n}`:e.url,i=await fetch(r,t),a=i.headers.get(`content-type`)||``,{responseType:o=`text`}=i.ok?e:{};a.includes(`application/json`)&&(o=`json`);let s,c;switch(o){case`arraybuffer`:case`blob`:c=await i.blob(),s=await mg(c);break;case`json`:s=await i.json();break;default:s=await i.text()}let l={};return i.headers.forEach((e,t)=>{l[t]=e}),{data:s,headers:l,status:i.status,url:i.url}}async get(e){return this.request(Object.assign(Object.assign({},e),{method:`GET`}))}async post(e){return this.request(Object.assign(Object.assign({},e),{method:`POST`}))}async put(e){return this.request(Object.assign(Object.assign({},e),{method:`PUT`}))}async patch(e){return this.request(Object.assign(Object.assign({},e),{method:`PATCH`}))}async delete(e){return this.request(Object.assign(Object.assign({},e),{method:`DELETE`}))}};lg(`CapacitorHttp`,{web:()=>new vg});var yg;(function(e){e.Dark=`DARK`,e.Light=`LIGHT`,e.Default=`DEFAULT`})(yg||={});var bg;(function(e){e.StatusBar=`StatusBar`,e.NavigationBar=`NavigationBar`})(bg||={});var xg=class extends ug{async setStyle(){this.unavailable(`not available for web`)}async setAnimation(){this.unavailable(`not available for web`)}async show(){this.unavailable(`not available for web`)}async hide(){this.unavailable(`not available for web`)}};lg(`SystemBars`,{web:()=>new xg});var Sg;(function(e){e.Heavy=`HEAVY`,e.Medium=`MEDIUM`,e.Light=`LIGHT`})(Sg||={});var Cg;(function(e){e.Success=`SUCCESS`,e.Warning=`WARNING`,e.Error=`ERROR`})(Cg||={});var wg=`modulepreload`,Tg=function(e){return`/efc/`+e},Eg={},Dg={},Og=function(e){return e.pathname.endsWith(`.css`)},kg=function(e,t,n){if(t in e)return e[t];let r=n();if(!r){e[t]=void 0;return}let i=r.then(()=>{e[t]=void 0},n=>{throw delete e[t],n});return e[t]=i,i},Ag=function(e,t,n){let r=Promise.resolve();if(t&&t.length>0){let e,i=document.querySelector(`meta[property=csp-nonce]`),a=i?.nonce||i?.getAttribute(`nonce`);function o(e){return Promise.all(e.map(e=>Promise.resolve(e).then(e=>({status:`fulfilled`,value:e}),e=>({status:`rejected`,reason:e}))))}function s(e){return import.meta.resolve?new URL(import.meta.resolve(e)):new URL(e,import.meta.url)}r=o(t.map(t=>{t=Tg(t,n);let r=s(t),i=Og(r);return kg(Eg,r.href,()=>{if(e===void 0){e={all:new Set,styles:new Set};let t=document.getElementsByTagName(`link`);for(let n=t.length-1;n>=0;n--){let r=t[n];e.all.add(r.href),r.rel===`stylesheet`&&e.styles.add(r.href)}}let t=i?e.styles:e.all,n=i?Dg[r.href]:void 0;if(!n&&t.has(r.href))return;let o=document.createElement(`link`);if(o.rel=i?`stylesheet`:wg,i||(o.as=`script`),o.crossOrigin=``,o.href=r.href,a&&o.setAttribute(`nonce`,a),n&&delete Dg[r.href],n?.isConnected?n.replaceWith(o):document.head.appendChild(o),i)return new Promise((e,t)=>{let n=i=>{o.removeEventListener(`load`,n),o.removeEventListener(`error`,n),i.type===`error`?(Dg[r.href]=o,t(Error(`Unable to preload CSS for ${r}`))):e(i)};o.addEventListener(`load`,n),o.addEventListener(`error`,n)})})}).filter(e=>e!==void 0))}function i(e){let t=new Event(`vite:preloadError`,{cancelable:!0});if(t.payload=e,window.dispatchEvent(t),!t.defaultPrevented)throw e}return r.then(t=>{for(let e of t||[])e.status===`rejected`&&i(e.reason);return e().catch(i)})},jg=lg(`Haptics`,{web:()=>Ag(()=>import(`./web-CxL_PQGN.js`).then(e=>new e.HapticsWeb),[])}),Mg={light:[Sg.Light,25],medium:[Sg.Medium,55],heavy:[Sg.Heavy,120]};function Ng(e=`medium`){let[t,n]=Mg[e]??Mg.medium;try{cg.isNativePlatform()?jg.impact({style:t}).catch(()=>{}):navigator.vibrate?.(n)}catch{}}var Pg={hurt:[`ow!`,`rude`,`hey!`,`my corner!`,`rip`],kill:[`RIPPED`,`crumpled`,`recycled`,`shredded`],dodge:[`whoosh`,`nope`,`too slow`,`missed me`],burn:[`hot hot hot`,`ow!`],stun:[`dizzy`,`seeing stars`],splat:[`splat!`,`eww`],guard:[`blocked!`,`not today`],shove:[`oof`,`hey!`,`back off`],burn:[`too bright!`,`hot hot hot`],pin:[`sharp!`,`yowch`],trip:[`whoa`,`so many colours`,`far out`,`is the floor moving?`],heal:[`better!`,`yum`,`good as new`],mend:[`fixed it!`,`good as new`,`tape fixes everything`],steal:[`yoink!`,`mine now`,`thank you!`],block:[`taped!`,`still good`],tape:[`sticky!`,`patched up`],retape:[`fresh tape`,`mine now`,`all mine`],deflect:[`no thanks`,`back to you`]},Fg=e=>Pg[e][Math.floor(Math.random()*Pg[e].length)],Ig={trap:`tape`,dazzle:`deflect`,gust:`throw`,spin:`swing`,guard:`block`,snack:`pickup`,zoom:`dodge`,stomp:`clash`,magnet:`pickup`,leap:`dodge`};xe(`/efc/`),document.body.classList.add(`solo`),document.getElementById(`create`).textContent=`Play`,window.Capacitor&&document.body.classList.add(`native`);{let e=document.getElementById(`goOnline`);e&&(e.href=`https://everything-fight-club-3d.onrender.com`,e.classList.remove(`hidden`))}var Lg=1e3/30,Rg={ds:[],min:0,off:null,delay:70,want:70};function zg(e){let t=e.rt-e.ts;(!Zg.length||Rg.ds.length&&Math.abs(t-Rg.ds.at(-1))>1e3)&&(Rg.ds=[],Rg.off=null),Rg.ds.push(t),Rg.ds.length>90&&Rg.ds.shift(),Rg.min=Math.min(...Rg.ds);let n=Rg.ds.map(e=>e-Rg.min).sort((e,t)=>t-e);Rg.want=Math.max(50,Math.min(250,Lg+n[Math.min(2,n.length-1)]+12))}var Bg=6e4,Vg=new Set([`play`,`roundEnd`]),Hg=6e5,Ug={get(){try{let e=JSON.parse(sessionStorage.getItem(`efc-seat`));if(e)return e}catch{}try{let e=JSON.parse(localStorage.getItem(`efc-seat`)),t=Date.now()-(e?.beat??0);if(e&&t>5e3&&t<Hg)return{code:e.code,token:e.token,orphan:!0}}catch{}return null},set(e){try{if(e)sessionStorage.setItem(`efc-seat`,JSON.stringify({code:e.code,token:e.token}));else{let e=JSON.parse(sessionStorage.getItem(`efc-seat`)),t=JSON.parse(localStorage.getItem(`efc-seat`));sessionStorage.removeItem(`efc-seat`),e&&t?.token!==e.token||localStorage.removeItem(`efc-seat`)}}catch{}this.beat(e)},beat(e){if(e)try{localStorage.setItem(`efc-seat`,JSON.stringify({code:e.code,token:e.token,beat:Date.now()}))}catch{}}},Wg=new _t,Gg=new yt,Kg=new ih(document.getElementById(`c`)),Y=new yh({onCreate:e=>S_({t:`create`,name:e}),onJoin:(e,t)=>S_({t:`join`,code:e,name:t}),onBotMatch:(e,t)=>S_({t:`create`,name:t,bot:e}),onStart:()=>Wg.send({t:`start`}),onAddBot:e=>Wg.send({t:`addbot`,level:e}),onRemoveBot:e=>Wg.send({t:`rmbot`,id:e}),onPick:e=>Wg.send({t:`pick`,...e}),onLeave:()=>{Wg.send({t:`leave`}),v_(``)}}),X=0,qg=null,Jg=!1,Z=new Map,Yg=new Map,Xg=null,Zg=[],Q=x(0,0),Qg=[],$g=0,e_=!0,t_=null,n_=[],r_=new Set,i_=()=>{n_=[],r_.clear()},a_=null,o_=(e,t)=>(e.w===t?e.am:0)+(e.w2===t?e.am2:0),s_=0,c_={x:0,z:0},l_={x:0,z:0},u_=!1,d_=!1,f_=`lobby`,p_=0,m_=0,h_=15,g_=null;function __(){let e=document.getElementById(`backRoom`);e.textContent=g_?`Back to room ${g_}`:``,e.classList.toggle(`hidden`,!g_)}function v_(e,t=!1){t?g_=null:qg?.code,__(),x_++,qg=null,Ug.set(null),X=0,Zg=[],i_(),Jg=!1,f_=`lobby`,p1=!1,_1.stop(),Y.toast(``),Y.count(null),Y.show(`home`),Y.error(e),J.music(!1),document.getElementById(`menu`).classList.add(`hidden`),history.replaceState&&history.replaceState(null,``,location.pathname+(new URLSearchParams(location.search).has(`solo`)?`?solo`:``))}var y_=`https://everything-fight-club-3d.onrender.com`;function b_(){document.hidden||fetch(y_.replace(/\/$/,``)+`/healthz`,{mode:`no-cors`,cache:`no-store`}).catch(()=>{})}b_(),document.addEventListener(`visibilitychange`,b_),setInterval(b_,48e4);var x_=0;async function S_(e){let t=++x_,n=Date.now();Y.error(``);let r=setTimeout(()=>{t===x_&&Y.error(`Waking the server up. This can take a minute.`)},2500);for(;;)try{if(await Wg.connect(),clearTimeout(r),t!==x_)return;Y.error(``),Wg.send(e);return}catch{if(t!==x_){clearTimeout(r);return}if(Date.now()-n>8e4){clearTimeout(r),Y.error(`The server is not answering. Try again in a minute.`);return}Y.error(`Waking the server up. This can take a minute. (${Math.round((Date.now()-n)/1e3)} s)`),await new Promise(e=>setTimeout(e,3e3))}}async function C_(){if(Jg||!qg)return;Jg=!0,Y.toast(`Reconnecting…`);let e=Bg;for(;Jg&&qg&&e>0;){try{await Wg.connect(),Wg.send({t:`rejoin`,code:qg.code,token:qg.token})}catch{}await new Promise(e=>setTimeout(e,1200)),document.hidden||(e-=1200)}Jg&&v_(`Connection lost.`)}var w_=!1;document.addEventListener(`visibilitychange`,()=>{document.hidden}),addEventListener(`online`,()=>{}),addEventListener(`pageshow`,e=>{e.persisted}),setInterval(()=>{},2e3);var T_=()=>innerWidth>=innerHeight,E_=null;function D_(e){let t=T_();(e||t!==E_)&&(E_=t,Wg.send({t:`ready`,ok:t}))}addEventListener(`resize`,()=>D_(!1)),document.getElementById(`photoReady`).onclick=()=>Wg.send({t:`pready`}),document.getElementById(`photoBack`).onclick=()=>Wg.send({t:`back`}),document.getElementById(`readyBtn`).onclick=()=>Wg.send({t:`go`}),document.getElementById(`shareWin`).onclick=async()=>{if(!t_)return;let e=new File([t_],`everything-fight-club.png`,{type:`image/png`});try{if(navigator.canShare?.({files:[e]})){await navigator.share({files:[e],title:`Everything Fight Club`});return}}catch{return}let t=document.createElement(`a`);t.href=URL.createObjectURL(e),t.download=e.name,t.click(),setTimeout(()=>URL.revokeObjectURL(t.href),4e3)},addEventListener(`keydown`,e=>{e.code===`Enter`&&f_===`ready`&&Wg.send({t:`go`})});for(let[e,t]of[[`body`,`diceBody`],[`weapon`,`diceWeapon`]])document.getElementById(t).onclick=()=>{r1[e]={},Wg.send({t:`dice`,slot:e})};addEventListener(`orientationchange`,()=>setTimeout(()=>D_(!1),300));var O_=0;document.addEventListener(`touchend`,e=>{let t=Date.now();t-O_<350&&document.body.classList.contains(`in-game`)&&e.preventDefault(),O_=t},{passive:!1});for(let e of[`gesturestart`,`gesturechange`,`dblclick`])document.addEventListener(e,e=>e.preventDefault(),{passive:!1});Wg.on(`joined`,e=>{E_=null,setTimeout(()=>D_(!0),0),X=e.id,$g=e.seq||0,Zg=[],Qg=[],i_(),Jg=!1,qg={code:e.code,token:e.token},Ug.set(qg),w_=!1,g_=null,__(),Y.toast(``)}),Wg.on(`err`,e=>{e.rejoin?v_(w_?``:f_===`lobby`?`That room has closed.`:`That match has ended.`,!0):(Y.error(e.msg),/No room/.test(e.msg||``)&&(g_=null,__())),w_=!1}),Wg.on(`close`,()=>{qg&&C_()});var $=e=>document.getElementById(e),k_=$(`mute`),A_=()=>{k_.textContent=J.muted()?`Sound off`:`Sound on`,$(`menuSfx`).textContent=`Sound effects: ${J.sfxOn()?`on`:`off`}`,$(`menuMusic`).textContent=`Music: ${J.musicOn()?`on`:`off`}`,$(`menuVoice`).textContent=`Voices: ${J.voiceOn()?`on`:`off`}`},j_=[{id:`stage`,name:`Matches the stage`},...Cp],M_=()=>n[r.stage]?.cut??`ripsticker`,N_=0;try{N_=Math.max(0,j_.findIndex(e=>e.id===localStorage.getItem(`efc-look3`)))}catch{}var P_=0;function F_(e,t){N_=(e+j_.length)%j_.length;let n=j_[N_];Kg.setLook(n.id===`stage`?M_():n.id);try{localStorage.setItem(`efc-look3`,n.id)}catch{}$(`menuLook`).textContent=`Look: ${n.name} (${N_+1} of ${j_.length})`,t&&!Jg&&(Y.toast(`Look: ${n.name}`),clearTimeout(P_),P_=setTimeout(()=>{Jg||Y.toast(``)},1400))}F_(N_,!1);function I_(){document.body.dataset.theme=n[r.stage]?.theme??`classroom`;{let e=document.body.dataset.theme===`plate`;$(`helpGlue`).textContent=e?`Dizzy cactus and ink`:`Pins and glue`,$(`helpGlueHow`).textContent=e?`the cactus makes you dizzy, ink slows`:`pins hurt, glue slows`}j_[N_].id===`stage`&&Kg.setLook(M_())}I_();try{let e=document.createElement(`canvas`).getContext(`2d`);e.font=`700 100px ${getComputedStyle($(`create`)).fontFamily}`;let t=e.measureText(`H`),n=e.measureText(`x`),r=((t.fontBoundingBoxAscent-t.fontBoundingBoxDescent)/2-(t.actualBoundingBoxAscent+n.actualBoundingBoxAscent)/4)/100;r>0&&r<.3&&document.documentElement.style.setProperty(`--lift`,`${r.toFixed(3)}em`)}catch{}for(let e of document.querySelectorAll(`.stagebtn`))e.onclick=()=>Wg.send({t:`stage`,stage:e.dataset.stage});document.body.classList.toggle(`dev`,new URLSearchParams(location.search).has(`dev`)),document.body.classList.toggle(`touchy`,matchMedia(`(pointer: coarse)`).matches||location.search.includes(`touch`));for(let e of[`tileBody`,`tileWeapon`])document.getElementById(e).addEventListener(`pointerdown`,()=>{Ag(()=>import(`./cutout-FdrjwY3J.js`).then(e=>e.preloadCutout()),[]).catch(()=>{})},{passive:!0});(function e(){if(!Kg.ready){setTimeout(e,400);return}let t=[...document.querySelectorAll(`.stagebtn`)],r=()=>!document.body.classList.contains(`in-game`),i=e=>{let t=JSON.stringify(n[e]??``),r=7;for(let e=0;e<t.length;e++)r=r*31+t.charCodeAt(e)|0;return`efc-stage-shot-3-${e}-${r}`},a=(e,n)=>{let r=t.find(t=>t.dataset.stage===e);r&&(r.querySelector(`.thumb`).style.backgroundImage=`url(${n})`)},o=[];for(let e of t){let t=null;try{t=localStorage.getItem(i(e.dataset.stage))}catch{}t?a(e.dataset.stage,t):o.push(e.dataset.stage)}o.length&&(r()?Kg.stageShots(o,(e,t)=>{a(e,t);try{localStorage.setItem(i(e),t)}catch{}},r):setTimeout(e,2e3))})(),$(`tossBtn`).onclick=()=>Wg.send({t:`toss`,on:!d_});var L_=[`😂`,`😡`,`😱`,`👍`,`💀`,`❤️`,`🙏`,`👋`];{let e=$(`emotes`);L_.forEach((t,n)=>{let r=document.createElement(`button`),i=n/L_.length*Math.PI*2-Math.PI/2;r.type=`button`,r.className=`emote`,r.textContent=t,r.style.left=`${50+Math.cos(i)*36}%`,r.style.top=`${50+Math.sin(i)*36}%`,r.onclick=()=>{Wg.send({t:`emote`,e:n}),e.classList.add(`hidden`)},e.append(r)}),$(`emoteBtn`).onclick=()=>e.classList.toggle(`hidden`)}var R_=[{id:`photo`,name:`The photo is the body`},{id:`head`,name:`A head on a paper body`}],z_=[{id:`white`,name:`White paper`},{id:`kraft`,name:`Kraft paper`},{id:`photo`,name:`Colour of the photo`}];function B_(e,t,n,r,i){let a=0;try{a=Math.max(0,t.findIndex(t=>t.id===localStorage.getItem(e)))}catch{}let o=(o,s)=>{a=(o+t.length)%t.length,i(t[a].id);try{localStorage.setItem(e,t[a].id)}catch{}$(n).textContent=`${r}: ${t[a].name} (${a+1} of ${t.length})`,s&&!Jg&&(Y.toast(`${r}: ${t[a].name}`),clearTimeout(P_),P_=setTimeout(()=>{Jg||Y.toast(``)},1400))};return o(a,!1),$(n).onclick=()=>o(a+1,!0),()=>o(a+1,!0)}var V_=B_(`efc-build`,R_,`menuBuild`,`Fighter`,e=>Kg.setBuild(e)),H_=B_(`efc-tint`,z_,`menuTint`,`Paper`,e=>Kg.setTint(e));B_(`efc-art`,yp,`menuArt`,`Stage art`,e=>Kg.setArt(e));var U_=!!document.documentElement.requestFullscreen,W_=navigator.standalone===!0||matchMedia(`(display-mode: fullscreen), (display-mode: standalone)`).matches,G_=/iPhone|iPad|iPod/.test(navigator.userAgent);$(`menuFull`).classList.toggle(`hidden`,W_),$(`installHint`).classList.toggle(`hidden`,!(G_&&!W_)),$(`menuFull`).onclick=async()=>{if(!U_)$(`fullHint`).classList.remove(`hidden`);else try{document.fullscreenElement?await document.exitFullscreen():(await document.documentElement.requestFullscreen({navigationUI:`hide`}),await screen.orientation?.lock?.(`landscape`).catch(()=>{}))}catch{$(`fullHint`).classList.remove(`hidden`)}},document.addEventListener(`fullscreenchange`,()=>{$(`menuFull`).textContent=document.fullscreenElement?`Leave full screen`:`Full screen`});var K_=()=>!$(`menu`).classList.contains(`hidden`),q_=e=>$(`menu`).classList.toggle(`hidden`,!e||!X);$(`menuBtn`).onclick=()=>q_(!0),$(`menuResume`).onclick=()=>q_(!1),$(`menuSfx`).onclick=()=>{J.setSfx(!J.sfxOn()),A_()},$(`menuMusic`).onclick=()=>{J.setMusic(!J.musicOn()),A_()},$(`menuVoice`).onclick=()=>{J.setVoice(!J.voiceOn()),A_()};var J_=!0;try{J_=localStorage.getItem(`efc-aim`)!==`0`}catch{}var Y_=()=>{$(`menuAim`).textContent=`Aim help: ${J_?`on`:`off`}`};$(`menuAim`).onclick=()=>{J_=!J_;try{localStorage.setItem(`efc-aim`,J_?`1`:`0`)}catch{}Y_()},Y_();var X_=!1,Z_=0,Q_=performance.now(),$_=null,e1=0;try{X_=localStorage.getItem(`efc-meter`)===`1`}catch{}var t1=()=>{$(`menuMeter`).textContent=`Speed meter: ${X_?`on`:`off`}`,$(`meter`).classList.toggle(`hidden`,!X_)};$(`menuMeter`).onclick=()=>{X_=!X_;try{localStorage.setItem(`efc-meter`,X_?`1`:`0`)}catch{}t1()},t1(),Wg.on(`pong`,e=>{$_=Math.round(performance.now()-e.n)}),setInterval(()=>{X_&&Wg.send({t:`ping`,n:performance.now()})},2e3);function n1(e,t){X_&&(Z_++,e1=Math.max(e1,t*1e3),e-Q_<1e3||($(`meter`).textContent=`${Math.round(Z_*1e3/(e-Q_))} pictures a second · slowest ${Math.round(e1)} ms · ${$_==null?`on this device`:`server `+$_+` ms`}`,Z_=0,e1=0,Q_=e))}$(`menuLook`).onclick=()=>F_(N_+1,!0),$(`menuLeave`).onclick=()=>{q_(!1),Wg.send({t:`leave`}),v_(``)},$(`menuEnd`).onclick=()=>{q_(!1),Wg.send({t:`end`})},$(`backRoom`).onclick=()=>{g_&&($(`code`).value=g_,$(`join`).click())},addEventListener(`keydown`,e=>{e.target instanceof HTMLInputElement||e.repeat||(e.code===`Escape`&&X?q_(!K_()):e.code===`KeyV`?F_(N_+1,!0):e.code===`KeyB`?V_():e.code===`KeyN`&&H_())}),k_.onclick=()=>{J.setMuted(!J.muted()),A_()},A_();var r1={body:{},weapon:{}},i1=null,a1=()=>{if(i1?.phase!==`photos`)return;Y.photos(i1,X,r1);let e=i1.players.find(e=>e.id===X);$(`lastBody`).classList.toggle(`hidden`,!l1()||!!e?.photo?.body||!!r1.body.busy);let t=!!e?.photo?.body&&!!e?.photo?.weapon&&!r1.body.busy&&!r1.weapon.busy,n=$(`photoReady`);n.classList.toggle(`hidden`,!i1.ask),n.disabled=!t||!!e?.pready,n.textContent=e?.pready?`Ready ✓ waiting for the others`:t?`Ready`:`Ready (choose both first)`},o1=null;function s1(e,t){let n=$(`pickCanvas`),r=n.getContext(`2d`);n.width=e.width,n.height=e.height;let i=t,a=!1,o=async t=>{let a=new Image;a.src=i.mask,await a.decode().catch(()=>{}),r.globalCompositeOperation=`source-over`,r.globalAlpha=1,r.drawImage(e.preview,0,0),r.globalCompositeOperation=`multiply`,r.globalAlpha=.72,r.drawImage(a,0,0,n.width,n.height),r.globalCompositeOperation=`source-over`,r.globalAlpha=1,t&&(r.fillStyle=`#fff`,r.strokeStyle=`#3a2c22`,r.lineWidth=3,r.beginPath(),r.arc(t.x*n.width,t.y*n.height,9,0,Math.PI*2),r.fill(),r.stroke()),$(`pickHint`).textContent=i.how===`model`?`If not, tap the thing in the photo.`:`Could not find a clear thing. Tap it in the photo, or use it as it is.`};return o(),$(`pick`).classList.remove(`hidden`),new Promise(t=>{let r=e=>{o1=null,n.onpointerdown=null,$(`pick`).classList.add(`hidden`),t(e)};o1=()=>r(null),n.onpointerdown=async t=>{if(a)return;a=!0;let r=n.getBoundingClientRect(),s={x:(t.clientX-r.left)/r.width,y:(t.clientY-r.top)/r.height};$(`pickHint`).textContent=`Cutting…`;try{i=await e.cut(s)}catch{}await o(s),a=!1},$(`pickUse`).onclick=()=>r(i),$(`pickRetake`).onclick=()=>r(`retake`)})}async function c1(t,n){if(r1[t]={busy:`Sending…`,preview:n.img},a1(),Wg.submitPhoto)await Wg.submitPhoto(t,n);else{let r=await fetch(e+`/api/photo`,{method:`POST`,headers:{"content-type":`application/json`},body:JSON.stringify({code:qg.code,token:qg.token,slot:t,img:n.img,mask:n.mask,elong:n.elong})});if(!r.ok)throw Error((await r.json().catch(()=>({}))).error||`That did not send.`)}if(r1[t]={},t===`body`)try{localStorage.setItem(`efc-last-body`,JSON.stringify({img:n.img,mask:n.mask,elong:n.elong}))}catch{}}function l1(){try{return JSON.parse(localStorage.getItem(`efc-last-body`))}catch{return null}}$(`lastBody`).onclick=async()=>{let e=l1();if(e&&qg&&!r1.body.busy){try{await c1(`body`,e)}catch(e){r1.body={error:e.message||`Something went wrong.`}}a1()}};async function u1(e,t,n=!1){if(!t||!qg||r1[e].busy)return;r1[e]={busy:`Cutting it out…`},a1();let r=null;try{let{openPhoto:i}=await Ag(async()=>{let{openPhoto:e}=await import(`./cutout-FdrjwY3J.js`);return{openPhoto:e}},[]);r=await i(t);let a=await r.cut();return n||(a=await s1(r,a)),!a||a===`retake`?(r1[e]={},a===`retake`&&$(e===`body`?`fileBody`:`fileWeapon`).click(),null):(await c1(e,a),a)}catch(t){r1[e]={error:t.message||`Something went wrong.`}}finally{r?.close?.(),a1()}}for(let[e,t,n]of[[`body`,`tileBody`,`fileBody`],[`weapon`,`tileWeapon`,`fileWeapon`]])$(t).onclick=()=>$(n).click(),$(n).onchange=t=>{let n=t.target.files?.[0];t.target.value=``,u1(e,n)};var d1=matchMedia(`(hover: hover) and (pointer: fine)`).matches,f1=[[`move`,`Push the stick to walk`,`Press W A S D to walk`],[`swing`,`Tap Swing`,`Press J to swing`],[`throw`,`Hold Throw, then let go`,`Hold K, then let go to throw`],[`pickup`,`Walk over it to pick it back up`],[`dash`,`Tap Dash. It goes straight through attacks`,`Press L to dash. A dash goes straight through attacks`],[`cast`,`Your star is glowing. Tap it!`,`Your star is glowing. Press I!`]],p1=!1,m1=0,h1=0,g1=(e,t=``,n=!1)=>{$(`coach`).classList.toggle(`hidden`,!e),$(`coach`).classList.toggle(`done`,n),$(`coachText`).textContent=e||``,$(`coachDots`).textContent=t},_1={i:-1,moved:0,get active(){return this.i>=0},show(){let[,e,t]=f1[this.i];g1(d1&&t?t:e,f1.map((e,t)=>t<this.i?`●`:t===this.i?`◉`:`○`).join(``))},start(){clearTimeout(h1),this.i=0,this.moved=0,this.show()},stop(){this.i=-1,g1(``)},note(e){if(this.active){if(e===`moveTick`){if(f1[this.i][0]!==`move`||++this.moved<14)return;e=`move`}if(f1[this.i][0]===e){if(J.pickup?.(),++this.i>=f1.length){this.i=-1,g1(`That is everything. Now win the round!`,``,!0),Wg.send({t:`tutor`,step:`go`});try{localStorage.setItem(`efc-tutor-done`,`1`)}catch{}h1=setTimeout(()=>g1(``),2600)}else f1[this.i][0]===`cast`&&Wg.send({t:`tutor`,step:`charge`}),f1[this.i][0]===`pickup`&&setTimeout(()=>{Q.w&&this.note(`pickup`)},900),this.show()}}}};$(`learn`).onclick=()=>{p1=!0,S_({t:`create`,name:$(`name`).value.trim()||`Player`,bot:0,tutor:!0})};var v1=!1;function y1(e,t){v1=!t&&d1&&!document.body.classList.contains(`touchy`)&&(e.rn??1)<=2,$(`keysCard`).classList.toggle(`hidden`,!v1)}function b1(e,t){if(_1.active||!$(`coach`).classList.contains(`hidden`))return;let n=``;try{if(n=localStorage.getItem(`efc-hints`)||``,n.split(`,`).includes(e))return;localStorage.setItem(`efc-hints`,n?n+`,`+e:e)}catch{return}g1(t),clearTimeout(h1),h1=setTimeout(()=>g1(``),4200)}Wg.on(`lobby`,t=>{if(e)for(let n of t.items??[])for(let t of[`img`,`mask`])n[t]?.startsWith(`/api/`)&&(n[t]=e+n[t]);ye(t.items),i1=t,t.stage&&t.stage!==r.stage&&(l(t.stage),Kg.setStage(),I_());for(let e of document.querySelectorAll(`.stagebtn`))e.classList.toggle(`on`,e.dataset.stage===t.stage),e.disabled=t.host!==X;d_=!!t.toss,$(`tossBtn`).textContent=d_?`Throw: by weight`:`Throw: classic (every tap flies far)`,$(`tossBtn`).classList.toggle(`on`,d_),$(`tossBtn`).disabled=t.host!==X,$(`stageNote`).textContent=t.host===X?``:`· the host chooses`,$(`photoBack`).classList.toggle(`hidden`,t.host!==X),$(`menuEnd`).classList.toggle(`hidden`,t.host!==X||t.phase===`lobby`||t.phase===`photos`),Xg={glue:t.hazards?o:[],slick:Xg?.slick??[],spills:t.hazards&&s.spills.length?h(.35):[],ice:!1,wind:null},Z.has(X)&&(Q.move=Z.get(X).move),t.phase!==`photos`&&o1?.(),t.phase===`photos`?(a1(),Y.show(`photos`),J.music(!1)):t.phase===`lobby`&&(r1.body={},r1.weapon={}),Z=new Map(t.players.map(e=>[e.id,{...e,bs:fe(ve[e.body]?.size),ws:ge(ve[e.weapon]?.size,ve[e.weapon]?.kind,ve[e.weapon]?.material),move:ve[e.body]?.move??null}])),Yg=new Map([...Z].map(([e,t])=>[e,t.ws])),Z.has(X)&&S(Q,Z.get(X).bs),(t.phase===`lobby`||t.phase===`photos`)&&(e_=!0),t.phase===`photos`&&(t_=null,$(`shareWin`).classList.add(`hidden`)),t.phase===`lobby`&&(Zg=[],i_(),f_=`lobby`,Y.lobby(t,X),Y.show(`lobby`),J.music(!1))});var x1=e=>{let t=J.kids();return t.length?t[(Z.get(e)?.slot??0)%t.length]:null},S1=e=>Math.random()<e,C1=0,w1=new Set,T1=new Map,E1=new Map;function D1(e,t){let n=x1(e.id);if(n){if(e.k===`kill`){J.say(n,`ko`,{must:!0});let t=Z.has(e.by)&&e.by!==e.id?x1(e.by):null;t&&S1(.5)&&J.say(t,`laugh`,{must:!0,delay:.8})}else if(e.k===`hurt`){let r=t.ps.find(t=>t.id===e.id),i=Z.has(e.by)&&e.by!==e.id?x1(e.by):null,a=t.ev.some(t=>t.k===`burn`&&t.id===e.id);r?.alive&&r.hp===1&&(Z.get(e.id)?.bs.hp??1)>1&&!w1.has(e.id)&&J.has(n,`low`)?(w1.add(e.id),J.say(n,`low`,{must:!0,delay:.25})):a&&S1(.6)&&J.say(n,`burn`)||(S1(.3)?J.say(n,`hurt`):i&&S1(.3)&&J.say(i,`hit`))}else e.k===`stun`&&S1(.6)?J.say(n,`stuck`,{delay:.2}):e.k===`cast`&&e.move===`zoom`&&S1(.7)&&J.say(n,`zoom`)}}function O1(e){let t=(e,t,n)=>t?.some(t=>(n||t.o!==e.id)&&(e.x-t.x)**2+(e.z-t.z)**2<t.r*t.r);for(let n of e.ps){n.id!==X&&n.alive&&n.dashT>0&&!T1.get(n.id)&&S1(.2)&&J.say(x1(n.id),`dash`,{vol:.7}),T1.set(n.id,n.dashT>0);let r=n.alive&&e.ph===`play`&&(t(n,Xg?.slick,!1)||t(n,Xg?.spills,!0));r&&!E1.get(n.id)&&S1(.5)&&J.say(x1(n.id),`slip`),E1.set(n.id,!!r)}}function k1(e,t){if(!e.win)return;let n={must:!0,delay:t},r=x1(e.win),i=[...Z.keys()].filter(t=>t!==e.win).map(x1).filter(e=>e&&J.has(e,`lose`));i.length&&(S1(.3)||!J.has(r,`tease`))?J.say(i[Math.floor(Math.random()*i.length)],`lose`,n):J.say(r,`tease`,n)||J.say(r,`laugh`,n)}var A1=!1;Wg.on(`s`,e=>{if(!X)return;if(e.ph===`photos`){Y.photoClock(Math.ceil(e.tm/30));return}if(e.rt=performance.now(),e.ts=e.n*Lg,zg(e),Zg.push(e),Zg.length>30&&Zg.shift(),f_===`lobby`&&(Y.show(`hud`),J.music(!0)),e.ph===`play`){let t=e.ps.find(e=>e.id===X);p1&&(p1=!1,m1=t?.w??0,_1.start()),_1.active?t&&(t.w&&!m1&&_1.note(`pickup`),m1=t.w):t?.alive&&(b1(`basics`,d1?`WASD to move · J swing · K throw · L dash`:`Stick to move. Swing, throw and dash are under your right thumb`),t.w?t.sg>=u.SG_MAX&&b1(`star`,d1?`Your ★ is ready. Press I`:`Your ★ is ready. Tap it`):b1(`empty`,`No weapon! Walk over one to grab it. ${d1?`J`:`Swing`} still punches, and knocks theirs loose`),e.cr?.length&&b1(`beetle`,`A beetle! Hit it and it drops a heart`),e.ig>0&&b1(`edge`,`Stay inside the burning edge`),Q.charge>=u.MAX_CHARGE&&b1(`cancel`,d1?`Changed your mind? Press J to call a throw off`:`Changed your mind? Slide your thumb off Throw`),e.ps.find(e=>e.id===X)?.w2&&b1(`spare`,`A spare rides on your back. Get hit and it falls off`))}for(let t of e.bs)t.id>s_&&(s_=t.id);Xg&&(Xg.slick=e.tr??[],Xg.wind=e.wd?{x:e.wd*u.FAN_PUSH,z:0}:null,Xg.spills.length&&(Xg.spills=h(e.fr??.35),Xg.ice=(e.fr??0)>.6)),!!e.ww!==A1&&(A1=!!e.ww,A1&&(Y.toast(e.ww>0?`The cooler is kicking in!`:`The heater is kicking in!`),clearTimeout(P_),P_=setTimeout(()=>{Jg||Y.toast(``)},1700)));let t=e.ps.find(e=>e.id===X);if(t){let n=Q.x,r=Q.z;for(let e of w)Q[e]=t[e];t.mh&&(Q.maxHp=t.mh),Q.id=X,Qg=Vg.has(e.ph)?Qg.filter(e=>e.seq>t.seq):[];for(let e of Qg)O(Q,e,Yg,Xg);let i=Q.x-n,a=Q.z-r;Math.hypot(i,a)>2.5?(c_.x=Q.x,c_.z=Q.z,l_.x=l_.z=0):(i||a)&&(c_.x+=i,c_.z+=a,l_.x-=i,l_.z-=a)}Vg.has(e.ph)&&O1(e);for(let t of e.ev){let n=t.x!=null&&Math.hypot(t.x-Q.x,t.z-Q.z)<2.5;!Vg.has(e.ph)||t.id===X||t.by===X||t.from===X||t.o===X||t.id==null&&(n||t.x==null)?N1(t,e):P1.push({e:t,s:e})}let n=e=>Z.get(e)?.name??`Someone`,r=null;if(e.ph===`ready`){f_!==`ready`&&Y.toast(``);let t=p1;if(f_!==`ready`&&e_&&t&&(e_=!1),f_!==`ready`&&e_){e_=!1,t_=null,$(`shareWin`).classList.add(`hidden`);let e=[...Z.keys()].sort((e,t)=>(Z.get(e).slot??0)-(Z.get(t).slot??0));Y.reveal(e.map(e=>{let t=Z.get(e);return{name:t.name,slot:t.slot,me:e===X,body:ve[t.body],weapon:ve[t.weapon]}}),le(e.length)/30*1e3,{onCard:()=>J.count?.(),onVs:()=>J.clash?.()})}D_(f_!==`ready`);let r=e.ps.filter(e=>!e.rd).length,i=e.ps.find(e=>e.id===X),a=Math.ceil((e.rl??0)/30);Y.banner(e.rn?`Round ${e.rn}`:`Get ready`,r?`Turn your phone sideways`:`First to 5 wins`),Y.intro(t?null:Z.get(X)),y1(e,t),t?Y.readyRow(null):Y.readyRow(e.ps.map(e=>({name:n(e.id),slot:Z.get(e.id)?.slot??0,ok:e.go&&e.rd,turn:!e.rd})),!!i&&!i.go,r?`Ready`:i?.go?`✓ ${a}`:`Ready · ${a}`,r?1:(e.rl??0)/(h_*30))}else if(e.ph===`countdown`){let t=Math.ceil(e.tm/30),i=p1;i?Y.readyRow(null):Y.readyRow(e.ps.map(e=>({name:n(e.id),slot:Z.get(e.id)?.slot??0,ok:!0,turn:!1})),!1,`✓`,0),f_!==`countdown`&&(C1++,w1.clear()),t!==p_&&(p_=t,J.count(),J.announce([``,`one`,`two`,`three`][t]??``,C1)),r=String(t),Y.banner(e.rn?`Round ${e.rn}`:`Get ready`,`First to 5 wins`),Y.intro(i?null:Z.get(X)),y1(e,i)}else if(e.ph===`play`){if(f_===`countdown`&&v1&&e.rn===1&&(document.body.classList.add(`keys-go`),setTimeout(()=>document.body.classList.remove(`keys-go`),2800)),f_===`countdown`){K1=e.rt+2800,m_=e.rt+700,J.go(),p_=0;let t=C1%2?[`go`,`fight`]:[`fight`,`go`];J.announce(t[0],C1)||J.announce(t[1],C1)}e.rt<m_?(r=`GO!`,Y.banner(``)):t&&!t.alive?Y.banner(`Knocked out`,`Back next round`):Y.banner(``)}else if(e.ph===`roundEnd`)f_!==`roundEnd`&&(J.win(),k1(e,1.1),e.win&&(Kg.finish(),Kg.cheer(e.win))),Y.banner(e.win?`${n(e.win)} takes it`:`Nobody wins`,e.win===X?`Nice one`:``);else if(e.ph===`matchEnd`){if(f_!==`matchEnd`){J.win(),k1(e,1.5),Kg.finish(),Kg.cheer(e.win);let t=t=>{let n=Z.get(t),r=ve[n?.body],i=ve[n?.weapon];return{name:n?.name??`Someone`,color:Rm[(n?.slot??0)%Rm.length],score:e.ps.find(e=>e.id===t)?.sc??0,body:r?{src:Ce(r),title:r.title??r.name}:null,weapon:i?{src:Ce(i),title:i.title??i.name}:null}};Z.has(e.win)&&rg({winner:t(e.win),losers:[...Z.keys()].filter(t=>t!==e.win).map(t),where:location.host+location.pathname.replace(/\/$/,``)}).then(e=>{t_=e,$(`shareWin`).classList.toggle(`hidden`,!e)})}Y.banner(`${n(e.win)} wins the match`,`Back to the lobby in a moment`)}Y.count(r),e.ph!==`countdown`&&e.ph!==`ready`&&(Y.intro(null),Y.reveal(null)),e.ph!==f_&&!Vg.has(e.ph)&&i_(),f_=e.ph,t&&Y.power(Z.get(X)?.move,t.alive?t.sg/u.SG_MAX:0),Y.scores(e.ps.map(t=>({id:t.id,name:n(t.id),slot:Z.get(t.id)?.slot??0,score:t.sc,alive:t.alive,hp:t.hp,maxHp:t.mh??Z.get(t.id)?.bs.hp??1,bonus:(t.mh??0)>(Z.get(t.id)?.bs.hp??99),crown:!!e.cw&&e.cw===t.id})),X)});var j1=Math.cos(Math.PI/8);function M1(e,t){if(!J_||!Gg.keyUser||e.c||Q.sw>0||!(e.a||e.b||Q.charge>0))return;let n=Math.hypot(e.mx,e.mz),r=n>.15?e.mx/n:Q.fx,i=n>.15?e.mz/n:Q.fz,a=j1,o=0,s=0;for(let e of t.ps){if(e.id===X||!e.alive)continue;let t=e.x-Q.x,n=e.z-Q.z,c=Math.hypot(t,n);if(c<.3||c>12)continue;let l=(t*r+n*i)/c;l>a&&(a=l,o=t/c,s=n/c)}if(!o&&!s)return;let c=n>.15?n:o*Q.fx+s*Q.fz>.9985?0:.2;c&&(e.mx=Math.round(o*c*100)/100,e.mz=Math.round(s*c*100)/100)}function N1(e,t){if(D1(e,t),e.k===`cast`&&e.id===X&&_1.note(`cast`),Pg[e.k]&&e.id&&!(e.k===`hurt`&&t.ev.some(t=>(t.k===`pin`||t.k===`burn`)&&t.id===e.id))&&Kg.say(e.id,Fg(e.k)),e.k===`kill`){let n=t.ps.find(t=>t.id===e.by);Kg.knock(e.id,n?.x,n?.z),Kg.burst(e.x,e.z,Z.get(e.id)?.slot??0),Kg.hit(e.id,n?.x,n?.z,e.d??1,!0),J.kill(),e.id===X?Ng(`heavy`):e.by===X&&Ng(`medium`)}else if(e.k===`cast`)Kg.cast(e,Z.get(e.id)?.slot??0),Kg.say(e.id,he[e.move]?.label??``),J[Ig[e.move]]?.();else if(e.k===`emote`)Kg.emote(e.id,L_[e.e]??`👋`),J.pickup?.();else if(e.k===`shatter`)Kg.spark(e.x,e.z),J.clash(),e.o===X&&b1(`mend`,`It broke! Wear tape and walk over the pieces to mend it`);else if(e.k===`mend`)Kg.pop(e.id,`tape`),Kg.spark(e.x,e.z),Kg.mend(e.id,e.x,e.z,Z.get(e.w)?.weapon??null),J.tape?.();else if(e.k===`retape`)Kg.retape(e.id),J.block(),setTimeout(()=>J.tape(),160);else if(e.k===`trip`)Kg.pop(e.id,`tape`),J.pickup?.();else if(e.k===`steal`)Kg.pop(e.id,`tape`),J.pickup?.(),e.from===X&&b1(`stolen`,`They dashed into your throw and caught it!`);else if(e.k===`leap`)Kg.leap(e,Z.get(e.id)?.slot??0);else if(e.k===`singe`||e.k===`spit`)Kg.spark(e.x,e.z);else if(e.k===`squash`)Kg.spark(e.x,e.z),J.clash();else if(e.k===`heal`)Kg.pop(e.id,`tape`),J.pickup?.();else if(e.k===`shove`)Kg.pop(e.id,`hurt`),J.shove();else if(e.k===`hurt`){let n=t.ps.find(t=>t.id===e.by);Kg.hit(e.id,n?.x,n?.z,e.d??1),J.hurt(),e.id===X?Ng(e.d>1?`heavy`:`medium`):e.by===X&&Ng(`light`)}else[`clash`,`deflect`,`dodge`,`block`,`tape`].includes(e.k)?(e.k!==`dodge`&&e.k!==`tape`&&Kg.spark(e.x,e.z),Kg.pop(e.id,e.k),J[e.k](),e.k===`block`&&e.id===X&&Ng(`light`)):e.k===`throw`||e.k===`swing`?e.id!==X&&J[e.k]():J[e.k]?.()}var P1=[],F1=new Map,I1=null;function L1(e){let t=e.b;if(!(e.hit||t.g||Math.hypot(t.vx,t.vz)<u.KILL_SPEED))for(let n of G1?.players??[]){if(n.id===X||!n.alive||n.hurt||n.dashing)continue;let r=t.x-e.px,i=t.z-e.pz,a=r*r+i*i,o=a?Math.max(0,Math.min(1,((n.x-e.px)*r+(n.z-e.pz)*i)/a)):0,s=e.px+r*o,c=e.pz+i*o;if(!(Math.hypot(n.x-s,n.z-c)>=n.r+t.r)){e.hit=!0,(n.sh||n.hp>(t.dmg||1))&&(t.x=s,t.z=c,t.vx*=-.4,t.vz*=-.4,t.t=Math.max(t.t,t.out));return}}}function R1(){let e=Zg.at(-1);for(let e of n_)e.px=e.b.x,e.pz=e.b.z,oe(e.world),L1(e),e.trail.push({x:e.b.x,z:e.b.z}),e.trail.length>150&&e.trail.shift();if(!e||!Vg.has(e.ph)||!Q.alive||Jg){Gg.sample(),document.body.classList.remove(`trip`);return}let t=Gg.sample();Gg.btn.b.off&&Q.charge>0&&(t.a=!0),M1(t,e),t.seq=++$g,Wg.send(I1==null?{t:`in`,...t}:{t:`in`,...t,v:Math.round(I1*100)/100});let n=Q.dashT,r=Q.sw;c_.x=Q.x,c_.z=Q.z;let i=O(Q,t,Yg,Xg);if(document.body.classList.toggle(`trip`,Q.tr>0),_1.active&&(Math.hypot(t.mx,t.mz)>.5&&_1.note(`moveTick`),Q.sw>r&&_1.note(`swing`),i&&_1.note(`throw`),Q.dashT>n&&_1.note(`dash`)),i){J.throw();let t=k(-1,Q,i,Yg,d_),n=Math.max(s_,0,...e.bs.map(e=>e.id)),r=performance.now();n_.push({b:t,after:n,sid:0,born:r,matched:0,seen:0,blend:0,px:t.x,pz:t.z,trail:[{x:t.x,z:t.z}],world:{players:new Map,bs:[t],nextBid:1,weapons:Yg}}),n_.length>5&&n_.shift(),a_={w:i.w,have:o_(Q,i.w),after:n,born:r}}Q.dashT>n&&(J.dash(),S1(.2)&&J.say(x1(X),`dash`,{vol:.7})),Q.sw>r&&J.swing(),Qg.push(t),Qg.length>90&&Qg.shift()}var z1=(e,t,n)=>e+(t-e)*n;function B1(e,i){let a={meId:X,players:[],weapons:[],pickups:[]},o=Zg.at(-1);if(!o)return a;a.pickups=o.tp??[],a.pins=o.pn??[],a.critters=o.cr??[],a.hearts=o.ht??[],a.shards=o.gl??[],a.traps=o.tr??[],a.embers=o.em??[],a.wind=o.wd||0,a.warn=o.ww||0,a.spills=Xg?.spills??[],a.frost=o.fr??0,a.zone=o.zn>0?{...f(o.zn),f:o.zn}:null,a.glue=Xg?.glue??[],a.ignite=o.ig||0,a.ignite>0!==u_&&(u_=a.ignite>0,J.tense(u_),u_&&(J.announce(`fire`,C1+1,{delay:.3}),Y.toast({campfire:`The fire is spreading!`,office:`The heater is sparking!`}[n[r.stage]?.theme]??`A sunbeam is scorching the paper!`),J.go(),clearTimeout(P_),P_=setTimeout(()=>{Jg||Y.toast(``)},2200))),Rg.off=Rg.off==null?Rg.min:Rg.off+(Rg.min-Rg.off)*Math.min(1,i*4),Rg.delay+=(Rg.want-Rg.delay)*Math.min(1,i*(Rg.want>Rg.delay?6:.5));let s=e-Rg.off-Rg.delay;for(I1=Math.min(o.n+.5,s/Lg);P1.length&&(P1[0].s.ts<=s||e-P1[0].s.rt>300);){let e=P1.shift();N1(e.e,e.s)}let c=o,l=o;for(let e=Zg.length-1;e>0;e--)if(Zg[e-1].ts<=s){c=Zg[e-1],l=Zg[e];break}let d=l.ts>c.ts?Math.min(1.5,Math.max(0,(s-c.ts)/(l.ts-c.ts))):1;for(let n of l.ps){let r=Z.get(n.id);if(!r)continue;let s=c.ps.find(e=>e.id===n.id)??n,f=Math.hypot(n.x-s.x,n.z-s.z)>3,p={id:n.id,slot:r.slot,name:r.name,x:f?n.x:z1(s.x,n.x,d),z:f?n.z:z1(s.z,n.z,d),fx:n.fx,fz:n.fz,alive:n.alive,w:n.w,charge:n.charge,swing:b(n,n.w?Z.get(n.w)?.ws:y(null,0)),dash:1-n.dashCd/r.bs.dcd,dashing:n.dashT>0,r:r.bs.r,hp:n.hp,maxHp:n.mh??r.bs.hp,bonus:+((n.mh??0)>r.bs.hp),crown:!!l.cw&&l.cw===n.id,hurt:n.inv>0,body:r.body,style:r.style,held:Z.get(n.w)?.weapon??null,spare:Z.get(n.w2)?.weapon??null,reach:(n.w?Z.get(n.w)?.ws:y(null,0))?.range??u.SWING_RANGE,cos:(n.w?Z.get(n.w)?.ws:y(null,0))?.cos??u.SWING_COS,am:n.am,sh:n.sh,ch:n.ch,pw:n.sg>=u.SG_MAX,stun:n.st>0,trip:n.tr>0,guard:n.gt>0,zoom:n.zt>0,slow:n.sl>0};if(n.gone&&e-(F1.get(n.id)??0)>1700&&(F1.set(n.id,e),Kg.say(n.id,`…`)),n.id===X){let e=o.ps.find(e=>e.id===X)??n;if(Q.alive&&Vg.has(o.ph)){let e=Math.min(1,H1/t),n=Math.exp(-14*i);l_.x*=n,l_.z*=n,Object.assign(p,{x:c_.x+(Q.x-c_.x)*e+l_.x,z:c_.z+(Q.z-c_.z)*e+l_.z,fx:Q.fx,fz:Q.fz,w:Q.w,charge:Q.charge,swing:b(Q,Q.w?Z.get(Q.w)?.ws:y(null,0)),dash:1-Q.dashCd/Q.dcd,dashing:Q.dashT>0,held:Z.get(Q.w)?.weapon??null,spare:Z.get(Q.w2)?.weapon??null,reach:(Q.w?Z.get(Q.w)?.ws:y(null,0))?.range??u.SWING_RANGE,cos:(Q.w?Z.get(Q.w)?.ws:y(null,0))?.cos??u.SWING_COS,am:Q.am})}else c_.x=e.x,c_.z=e.z,l_.x=l_.z=0,Object.assign(p,{x:e.x,z:e.z,alive:e.alive})}a.players.push(p)}let p=!!a_&&e-a_.born<900&&Q.alive&&o_(Q,a_.w)>a_.have;p&&(n_=n_.filter(e=>e.born!==a_.born));for(let e of n_)e.here=!1;let m=Math.min(1,H1/t),h=e=>({x:e.px+(e.b.x-e.px)*m,z:e.pz+(e.b.z-e.pz)*m}),g=e=>!e.b.g&&Math.hypot(e.b.vx,e.b.vz)>=u.KILL_SPEED;for(let t of l.bs){if(p&&t.o===X&&t.w===a_.w&&t.id>a_.after)continue;let n=c.bs.find(e=>e.id===t.id)??t,r={id:t.id,w:t.w,item:Z.get(t.w)?.weapon??null,g:t.g,x:z1(n.x,t.x,d),z:z1(n.z,t.z,d),hot:!t.g&&Math.hypot(t.vx,t.vz)>=u.KILL_SPEED},i=t.o===X?n_.find(e=>e.sid===t.id)??(r_.has(t.id)?null:n_.find(e=>!e.sid&&t.id>e.after)):null;if(i){i.sid=t.id,r_.add(t.id),i.matched||=e,i.here=!0,i.seen=e;let n=h(i);if(!i.blend){let t=Math.hypot(r.x-n.x,r.z-n.z)<.6,a=t||i.trail.some(e=>Math.hypot(r.x-e.x,r.z-e.z)<.6);(t||!a||e-i.matched>1500)&&(i.blend=e)}let a=i.blend?Math.min(1,(e-i.blend)/200):0;a<1&&(r.x=z1(n.x,r.x,a),r.z=z1(n.z,r.z,a),i.blend||(r.g=i.b.g,r.hot=g(i))),r.from=`mine`+i.born,a>=1&&(i.done=!0)}a.weapons.push(r)}for(let t of n_)t.here||t.done||((t.matched?e-t.seen>150:e-t.born>1e3)?t.done=!0:a.weapons.push({id:t.sid||`mine`+t.born,from:`mine`+t.born,w:t.b.w,item:Z.get(t.b.w)?.weapon??null,g:t.b.g,...h(t),hot:g(t)}));return n_.some(e=>e.done)&&(n_=n_.filter(e=>!e.done)),a}var V1=performance.now(),H1=0,U1=0,W1=0,G1=null,K1=0,q1=0,J1=!1,Y1=!1;function X1(e){let t=$(`you`),n=Zg.at(-1),r=G1?.players.find(e=>e.id===X);if(!n||!r||!r.alive||!document.body.classList.contains(`in-game`)||Jg){t.classList.add(`hidden`),document.body.classList.remove(`under-l`,`under-r`);return}let i=Kg.screenOf(r.x,0,r.z),a=Kg.screenOf(r.x,1.5+r.r*1.6,r.z),o=Kg.screenOf(r.x,2.25+r.r*1.6,r.z);if(q1++%5==0){let e=e=>e.some(e=>{let t=$(e);if(!t||!t.offsetParent||getComputedStyle(t).visibility===`hidden`)return!1;let n=t.getBoundingClientRect();return[i,{x:(i.x+a.x)/2,y:(i.y+a.y)/2}].some(e=>e.x>n.left-16&&e.x<n.right+16&&e.y>n.top-16&&e.y<n.bottom+16)}),t=n.ph===`play`;Y1=t&&e([`btnA`,`btnB`,`btnC`,`btnS`]),J1=t&&e([`stick`,`stickGhost`]),document.body.classList.toggle(`under-r`,Y1),document.body.classList.toggle(`under-l`,J1)}let s=n.ph===`ready`||n.ph===`countdown`||n.ph===`play`&&(e<K1||J1||Y1);if(t.classList.toggle(`hidden`,!s),s){let e=Kg.signAt(X)??o;t.style.transform=`translate(${e.x.toFixed(1)}px, ${Math.max(46,e.y).toFixed(1)}px) translate(-50%, -100%)`,t.style.setProperty(`--me`,Rm[(Z.get(X)?.slot??0)%Rm.length])}}function Z1(e){let n=Math.min(.1,(e-V1)/1e3);V1=e,H1+=n;let r=0;for(;H1>=.03333333333333333&&r++<5;)H1-=t,R1();H1>.03333333333333333&&(H1=0),W1+=n,n1(e,n),(document.body.classList.contains(`in-game`)||e-U1>120)&&(G1=B1(e,W1),Kg.draw(G1,Math.min(.1,W1)),U1=e,W1=0,X1(e)),requestAnimationFrame(Z1)}requestAnimationFrame(Z1),new URLSearchParams(location.search).get(`room`)?.toUpperCase(),window.__efc={net:Wg,C:u,sfx:J,photo:(e,t)=>u1(e,t,!0),photoReview:(e,t)=>u1(e,t,!1),get snaps(){return Zg},get pred(){return Q},get myId(){return X},get ghosts(){return n_},get view(){return G1}};export{ug as i,Sg as n,Cg as r,Ag as t};