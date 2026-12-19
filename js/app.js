(()=>{function Kr(r){if(r===void 0)throw new ReferenceError("this hasn't been initialised - super() hasn't been called");return r}function _g(r,e){r.prototype=Object.create(e.prototype),r.prototype.constructor=r,r.__proto__=e}var Cn={autoSleep:120,force3D:"auto",nullTargetWarn:1,units:{lineHeight:""}},wl={duration:.5,overwrite:!1,delay:0},Dp,Gi,Yt,or=1e8,Ot=1/or,Tp=Math.PI*2,Jy=Tp/4,Ky=0,xg=Math.sqrt,jy=Math.cos,Qy=Math.sin,wi=function(e){return typeof e=="string"},ai=function(e){return typeof e=="function"},Qr=function(e){return typeof e=="number"},Xu=function(e){return typeof e>"u"},Or=function(e){return typeof e=="object"},Rn=function(e){return e!==!1},Lp=function(){return typeof window<"u"},Nu=function(e){return ai(e)||wi(e)},vg=typeof ArrayBuffer=="function"&&ArrayBuffer.isView||function(){},ji=Array.isArray,e1=/random\([^)]+\)/g,t1=/,\s*/g,cg=/(?:-?\.?\d|\.)+/gi,Np=/[-+=.]*\d+[.e\-+]*\d*[e\-+]*\d*/g,da=/[-+=.]*\d+[.e-]*\d*[a-z%]*/g,_p=/[-+=.]*\d+\.?\d*(?:e-|e\+)?\d*/gi,Fp=/[+-]=-?[.\d]+/,i1=/[^,'"\[\]\s]+/gi,n1=/^[+\-=e\s\d]*\d+[.\d]*([a-z]*|%)\s*$/i,jt,Fr,Ep,Up,Hn={},Bu={},yg,Mg=function(e){return(Bu=Qa(e,Hn))&&Qi},qu=function(e,t){return console.warn("Invalid property",e,"set to",t,"Missing plugin? gsap.registerPlugin()")},Al=function(e,t){return!t&&console.warn(e)},Sg=function(e,t){return e&&(Hn[e]=t)&&Bu&&(Bu[e]=t)||Hn},Rl=function(){return 0},r1={suppressEvents:!0,isStart:!0,kill:!1},Fu={suppressEvents:!0,kill:!1},s1={suppressEvents:!0},Op={},Ds=[],wp={},bg,wn={},xp={},ug=30,Uu=[],Bp="",zp=function(e){var t=e[0],i,n;if(Or(t)||ai(t)||(e=[e]),!(i=(t._gsap||{}).harness)){for(n=Uu.length;n--&&!Uu[n].targetTest(t););i=Uu[n]}for(n=e.length;n--;)e[n]&&(e[n]._gsap||(e[n]._gsap=new Vp(e[n],i)))||e.splice(n,1);return e},Ls=function(e){return e._gsap||zp(lr(e))[0]._gsap},kp=function(e,t,i){return(i=e[t])&&ai(i)?e[t]():Xu(i)&&e.getAttribute&&e.getAttribute(t)||i},dn=function(e,t){return(e=e.split(",")).forEach(t)||e},oi=function(e){return Math.round(e*1e5)/1e5||0},Kt=function(e){return Math.round(e*1e7)/1e7||0},fa=function(e,t){var i=t.charAt(0),n=parseFloat(t.substr(2));return e=parseFloat(e),i==="+"?e+n:i==="-"?e-n:i==="*"?e*n:e/n},a1=function(e,t){for(var i=t.length,n=0;e.indexOf(t[n])<0&&++n<i;);return n<i},zu=function(){var e=Ds.length,t=Ds.slice(0),i,n;for(wp={},Ds.length=0,i=0;i<e;i++)n=t[i],n&&n._lazy&&(n.render(n._lazy[0],n._lazy[1],!0)._lazy=0)},Hp=function(e){return!!(e._initted||e._startAt||e.add)},Tg=function(e,t,i,n){Ds.length&&!Gi&&zu(),e.render(t,i,n||!!(Gi&&t<0&&Hp(e))),Ds.length&&!Gi&&zu()},Eg=function(e){var t=parseFloat(e);return(t||t===0)&&(e+"").match(i1).length<2?t:wi(e)?e.trim():e},wg=function(e){return e},Gn=function(e,t){for(var i in t)i in e||(e[i]=t[i]);return e},o1=function(e){return function(t,i){for(var n in i)n in t||n==="duration"&&e||n==="ease"||(t[n]=i[n])}},Qa=function(e,t){for(var i in t)e[i]=t[i];return e},hg=function r(e,t){for(var i in t)i!=="__proto__"&&i!=="constructor"&&i!=="prototype"&&(e[i]=Or(t[i])?r(e[i]||(e[i]={}),t[i]):t[i]);return e},ku=function(e,t){var i={},n;for(n in e)n in t||(i[n]=e[n]);return i},bl=function(e){var t=e.parent||jt,i=e.keyframes?o1(ji(e.keyframes)):Gn;if(Rn(e.inherit))for(;t;)i(e,t.vars.defaults),t=t.parent||t._dp;return e},l1=function(e,t){for(var i=e.length,n=i===t.length;n&&i--&&e[i]===t[i];);return i<0},Ag=function(e,t,i,n,s){i===void 0&&(i="_first"),n===void 0&&(n="_last");var a=e[n],o;if(s)for(o=t[s];a&&a[s]>o;)a=a._prev;return a?(t._next=a._next,a._next=t):(t._next=e[i],e[i]=t),t._next?t._next._prev=t:e[n]=t,t._prev=a,t.parent=t._dp=e,t},Yu=function(e,t,i,n){i===void 0&&(i="_first"),n===void 0&&(n="_last");var s=t._prev,a=t._next;s?s._next=a:e[i]===t&&(e[i]=a),a?a._prev=s:e[n]===t&&(e[n]=s),t._next=t._prev=t.parent=null},Ns=function(e,t){e.parent&&(!t||e.parent.autoRemoveChildren)&&e.parent.remove&&e.parent.remove(e),e._act=0},ca=function(e,t){if(e&&(!t||t._end>e._dur||t._start<0))for(var i=e;i;)i._dirty=1,i=i.parent;return e},c1=function(e){for(var t=e.parent;t&&t.parent;)t._dirty=1,t.totalDuration(),t=t.parent;return e},Ap=function(e,t,i,n){return e._startAt&&(Gi?e._startAt.revert(Fu):e.vars.immediateRender&&!e.vars.autoRevert||e._startAt.render(t,!0,n))},u1=function r(e){return!e||e._ts&&r(e.parent)},dg=function(e){return e._repeat?eo(e._tTime,e=e.duration()+e._rDelay)*e:0},eo=function(e,t){var i=Math.floor(e=Kt(e/t));return e&&i===e?i-1:i},Hu=function(e,t){return(e-t._start)*t._ts+(t._ts>=0?0:t._dirty?t.totalDuration():t._tDur)},Zu=function(e){return e._end=Kt(e._start+(e._tDur/Math.abs(e._ts||e._rts||Ot)||0))},$u=function(e,t){var i=e._dp;return i&&i.smoothChildTiming&&e._ts&&(e._start=Kt(i._time-(e._ts>0?t/e._ts:((e._dirty?e.totalDuration():e._tDur)-t)/-e._ts)),Zu(e),i._dirty||ca(i,e)),e},Rg=function(e,t){var i;if((t._time||!t._dur&&t._initted||t._start<e._time&&(t._dur||!t.add))&&(i=Hu(e.rawTime(),t),(!t._dur||Dl(0,t.totalDuration(),i)-t._tTime>Ot)&&t.render(i,!0)),ca(e,t)._dp&&e._initted&&e._time>=e._dur&&e._ts){if(e._dur<e.duration())for(i=e;i._dp;)i.rawTime()>=0&&i.totalTime(i._tTime),i=i._dp;e._zTime=-Ot}},Ur=function(e,t,i,n){return t.parent&&Ns(t),t._start=Kt((Qr(i)?i:!i&&Gu(t)&&(!e._last||e._last._start>=e._time)?e._last?e._last._start:e._time:i||e!==jt?ar(e,i,t):e._time)+t._delay),t._end=Kt(t._start+(t.totalDuration()/Math.abs(t.timeScale())||0)),Ag(e,t,"_first","_last",e._sort?"_start":0),Gu(t)||(e._recent=t),n||Rg(e,t),e._ts<0&&$u(e,e._tTime),e},Cg=function(e,t){return(Hn.ScrollTrigger||qu("scrollTrigger",t))&&Hn.ScrollTrigger.create(t,e)},Pg=function(e,t,i,n,s){if(qp(e,t,s),!e._initted)return 1;if(!i&&e._pt&&!Gi&&(e._dur&&e.vars.lazy!==!1||!e._dur&&e.vars.lazy)&&bg!==An.frame)return Ds.push(e),e._lazy=[s,n],1},h1=function r(e){var t=e.parent;return t&&t._ts&&t._initted&&!t._lock&&(t.rawTime()<0||r(t))},Gu=function(e){var t=e.data;return t==="isFromStart"||t==="isStart"},d1=function(e,t,i,n){var s=e.ratio,a=t<0||!t&&(!e._start&&h1(e)&&!(!e._initted&&Gu(e))||(e._ts<0||e._dp._ts<0)&&!Gu(e))?0:1,o=e._rDelay,l=0,c,u,h;if(o&&e._repeat&&(l=Dl(0,e._tDur,t),u=eo(l,o),e._yoyo&&u&1&&(a=1-a),u!==eo(e._tTime,o)&&(s=1-a,e.vars.repeatRefresh&&e._initted&&e.invalidate())),a!==s||Gi||n||e._zTime===Ot||!t&&e._zTime){if(!e._initted&&Pg(e,t,n,i,l))return;for(h=e._zTime,e._zTime=t||(i?Ot:0),i||(i=t&&!h),e.ratio=a,e._from&&(a=1-a),e._time=0,e._tTime=l,c=e._pt;c;)c.r(a,c.d),c=c._next;t<0&&Ap(e,t,i,!0),e._onUpdate&&!i&&kn(e,"onUpdate"),l&&e._repeat&&!i&&e.parent&&kn(e,"onRepeat"),(t>=e._tDur||t<0)&&e.ratio===a&&(a&&Ns(e,1),!i&&!Gi&&(kn(e,a?"onComplete":"onReverseComplete",!0),e._prom&&e._prom()))}else e._zTime||(e._zTime=t)},f1=function(e,t,i){var n;if(i>t)for(n=e._first;n&&n._start<=i;){if(n.data==="isPause"&&n._start>t)return n;n=n._next}else for(n=e._last;n&&n._start>=i;){if(n.data==="isPause"&&n._start<t)return n;n=n._prev}},to=function(e,t,i,n){var s=e._repeat,a=Kt(t)||0,o=e._tTime/e._tDur;return o&&!n&&(e._time*=a/e._dur),e._dur=a,e._tDur=s?s<0?1e10:Kt(a*(s+1)+e._rDelay*s):a,o>0&&!n&&$u(e,e._tTime=e._tDur*o),e.parent&&Zu(e),i||ca(e.parent,e),e},fg=function(e){return e instanceof Ki?ca(e):to(e,e._dur)},p1={_start:0,endTime:Rl,totalDuration:Rl},ar=function r(e,t,i){var n=e.labels,s=e._recent||p1,a=e.duration()>=or?s.endTime(!1):e._dur,o,l,c;return wi(t)&&(isNaN(t)||t in n)?(l=t.charAt(0),c=t.substr(-1)==="%",o=t.indexOf("="),l==="<"||l===">"?(o>=0&&(t=t.replace(/=/,"")),(l==="<"?s._start:s.endTime(s._repeat>=0))+(parseFloat(t.substr(1))||0)*(c?(o<0?s:i).totalDuration()/100:1)):o<0?(t in n||(n[t]=a),n[t]):(l=parseFloat(t.charAt(o-1)+t.substr(o+1)),c&&i&&(l=l/100*(ji(i)?i[0]:i).totalDuration()),o>1?r(e,t.substr(0,o-1),i)+l:a+l)):t==null?a:+t},Tl=function(e,t,i){var n=Qr(t[1]),s=(n?2:1)+(e<2?0:1),a=t[s],o,l;if(n&&(a.duration=t[1]),a.parent=i,e){for(o=a,l=i;l&&!("immediateRender"in o);)o=l.vars.defaults||{},l=Rn(l.vars.inherit)&&l.parent;a.immediateRender=Rn(o.immediateRender),e<2?a.runBackwards=1:a.startAt=t[s-1]}return new hi(t[0],a,t[s+1])},Fs=function(e,t){return e||e===0?t(e):t},Dl=function(e,t,i){return i<e?e:i>t?t:i},Vi=function(e,t){return!wi(e)||!(t=n1.exec(e))?"":t[1]},m1=function(e,t,i){return Fs(i,function(n){return Dl(e,t,n)})},Rp=[].slice,Ig=function(e,t){return e&&Or(e)&&"length"in e&&(!t&&!e.length||e.length-1 in e&&Or(e[0]))&&!e.nodeType&&e!==Fr},g1=function(e,t,i){return i===void 0&&(i=[]),e.forEach(function(n){var s;return wi(n)&&!t||Ig(n,1)?(s=i).push.apply(s,lr(n)):i.push(n)})||i},lr=function(e,t,i){return Yt&&!t&&Yt.selector?Yt.selector(e):wi(e)&&!i&&(Ep||!io())?Rp.call((t||Up).querySelectorAll(e),0):ji(e)?g1(e,i):Ig(e)?Rp.call(e,0):e?[e]:[]},Cp=function(e){return e=lr(e)[0]||Al("Invalid scope")||{},function(t){var i=e.current||e.nativeElement||e;return lr(t,i.querySelectorAll?i:i===e?Al("Invalid scope")||Up.createElement("div"):e)}},Dg=function(e){return e.sort(function(){return .5-Math.random()})},Lg=function(e){if(ai(e))return e;var t=Or(e)?e:{each:e},i=ua(t.ease),n=t.from||0,s=parseFloat(t.base)||0,a={},o=n>0&&n<1,l=isNaN(n)||o,c=t.axis,u=n,h=n;return wi(n)?u=h={center:.5,edges:.5,end:1}[n]||0:!o&&l&&(u=n[0],h=n[1]),function(f,d,p){var g=(p||t).length,m=a[g],_,v,M,y,b,T,x,S,I;if(!m){if(I=t.grid==="auto"?0:(t.grid||[1,or])[1],!I){for(x=-or;x<(x=p[I++].getBoundingClientRect().left)&&I<g;);I<g&&I--}for(m=a[g]=[],_=l?Math.min(I,g)*u-.5:n%I,v=I===or?0:l?g*h/I-.5:n/I|0,x=0,S=or,T=0;T<g;T++)M=T%I-_,y=v-(T/I|0),m[T]=b=c?Math.abs(c==="y"?y:M):xg(M*M+y*y),b>x&&(x=b),b<S&&(S=b);n==="random"&&Dg(m),m.max=x-S,m.min=S,m.v=g=(parseFloat(t.amount)||parseFloat(t.each)*(I>g?g-1:c?c==="y"?g/I:I:Math.max(I,g/I))||0)*(n==="edges"?-1:1),m.b=g<0?s-g:s,m.u=Vi(t.amount||t.each)||0,i=i&&g<0?C1(i):i}return g=(m[f]-m.min)/m.max||0,Kt(m.b+(i?i(g):g)*m.v)+m.u}},Pp=function(e){var t=Math.pow(10,((e+"").split(".")[1]||"").length);return function(i){var n=Kt(Math.round(parseFloat(i)/e)*e*t);return(n-n%1)/t+(Qr(i)?0:Vi(i))}},Ng=function(e,t){var i=ji(e),n,s;return!i&&Or(e)&&(n=i=e.radius||or,e.values?(e=lr(e.values),(s=!Qr(e[0]))&&(n*=n)):e=Pp(e.increment)),Fs(t,i?ai(e)?function(a){return s=e(a),Math.abs(s-a)<=n?s:a}:function(a){for(var o=parseFloat(s?a.x:a),l=parseFloat(s?a.y:0),c=or,u=0,h=e.length,f,d;h--;)s?(f=e[h].x-o,d=e[h].y-l,f=f*f+d*d):f=Math.abs(e[h]-o),f<c&&(c=f,u=h);return u=!n||c<=n?e[u]:a,s||u===a||Qr(a)?u:u+Vi(a)}:Pp(e))},Fg=function(e,t,i,n){return Fs(ji(e)?!t:i===!0?!!(i=0):!n,function(){return ji(e)?e[~~(Math.random()*e.length)]:(i=i||1e-5)&&(n=i<1?Math.pow(10,(i+"").length-2):1)&&Math.floor(Math.round((e-i/2+Math.random()*(t-e+i*.99))/i)*i*n)/n})},_1=function(){for(var e=arguments.length,t=new Array(e),i=0;i<e;i++)t[i]=arguments[i];return function(n){return t.reduce(function(s,a){return a(s)},n)}},x1=function(e,t){return function(i){return e(parseFloat(i))+(t||Vi(i))}},v1=function(e,t,i){return Og(e,t,0,1,i)},Ug=function(e,t,i){return Fs(i,function(n){return e[~~t(n)]})},y1=function r(e,t,i){var n=t-e;return ji(e)?Ug(e,r(0,e.length),t):Fs(i,function(s){return(n+(s-e)%n)%n+e})},M1=function r(e,t,i){var n=t-e,s=n*2;return ji(e)?Ug(e,r(0,e.length-1),t):Fs(i,function(a){return a=(s+(a-e)%s)%s||0,e+(a>n?s-a:a)})},no=function(e){return e.replace(e1,function(t){var i=t.indexOf("[")+1,n=t.substring(i||7,i?t.indexOf("]"):t.length-1).split(t1);return Fg(i?n:+n[0],i?0:+n[1],+n[2]||1e-5)})},Og=function(e,t,i,n,s){var a=t-e,o=n-i;return Fs(s,function(l){return i+((l-e)/a*o||0)})},S1=function r(e,t,i,n){var s=isNaN(e+t)?0:function(d){return(1-d)*e+d*t};if(!s){var a=wi(e),o={},l,c,u,h,f;if(i===!0&&(n=1)&&(i=null),a)e={p:e},t={p:t};else if(ji(e)&&!ji(t)){for(u=[],h=e.length,f=h-2,c=1;c<h;c++)u.push(r(e[c-1],e[c]));h--,s=function(p){p*=h;var g=Math.min(f,~~p);return u[g](p-g)},i=t}else n||(e=Qa(ji(e)?[]:{},e));if(!u){for(l in t)Wp.call(o,e,l,"get",t[l]);s=function(p){return $p(p,o)||(a?e.p:e)}}}return Fs(i,s)},pg=function(e,t,i){var n=e.labels,s=or,a,o,l;for(a in n)o=n[a]-t,o<0==!!i&&o&&s>(o=Math.abs(o))&&(l=a,s=o);return l},kn=function(e,t,i){var n=e.vars,s=n[t],a=Yt,o=e._ctx,l,c,u;if(s)return l=n[t+"Params"],c=n.callbackScope||e,i&&Ds.length&&zu(),o&&(Yt=o),u=l?s.apply(c,l):s.call(c),Yt=a,u},Ml=function(e){return Ns(e),e.scrollTrigger&&e.scrollTrigger.kill(!!Gi),e.progress()<1&&kn(e,"onInterrupt"),e},ja,Bg=[],zg=function(e){if(e)if(e=!e.name&&e.default||e,Lp()||e.headless){var t=e.name,i=ai(e),n=t&&!i&&e.init?function(){this._props=[]}:e,s={init:Rl,render:$p,add:Wp,kill:z1,modifier:B1,rawVars:0},a={targetTest:0,get:0,getSetter:Ju,aliases:{},register:0};if(io(),e!==n){if(wn[t])return;Gn(n,Gn(ku(e,s),a)),Qa(n.prototype,Qa(s,ku(e,a))),wn[n.prop=t]=n,e.targetTest&&(Uu.push(n),Op[t]=1),t=(t==="css"?"CSS":t.charAt(0).toUpperCase()+t.substr(1))+"Plugin"}Sg(t,n),e.register&&e.register(Qi,n,fn)}else Bg.push(e)},Ht=255,Sl={aqua:[0,Ht,Ht],lime:[0,Ht,0],silver:[192,192,192],black:[0,0,0],maroon:[128,0,0],teal:[0,128,128],blue:[0,0,Ht],navy:[0,0,128],white:[Ht,Ht,Ht],olive:[128,128,0],yellow:[Ht,Ht,0],orange:[Ht,165,0],gray:[128,128,128],purple:[128,0,128],green:[0,128,0],red:[Ht,0,0],pink:[Ht,192,203],cyan:[0,Ht,Ht],transparent:[Ht,Ht,Ht,0]},vp=function(e,t,i){return e+=e<0?1:e>1?-1:0,(e*6<1?t+(i-t)*e*6:e<.5?i:e*3<2?t+(i-t)*(2/3-e)*6:t)*Ht+.5|0},kg=function(e,t,i){var n=e?Qr(e)?[e>>16,e>>8&Ht,e&Ht]:0:Sl.black,s,a,o,l,c,u,h,f,d,p;if(!n){if(e.substr(-1)===","&&(e=e.substr(0,e.length-1)),Sl[e])n=Sl[e];else if(e.charAt(0)==="#"){if(e.length<6&&(s=e.charAt(1),a=e.charAt(2),o=e.charAt(3),e="#"+s+s+a+a+o+o+(e.length===5?e.charAt(4)+e.charAt(4):"")),e.length===9)return n=parseInt(e.substr(1,6),16),[n>>16,n>>8&Ht,n&Ht,parseInt(e.substr(7),16)/255];e=parseInt(e.substr(1),16),n=[e>>16,e>>8&Ht,e&Ht]}else if(e.substr(0,3)==="hsl"){if(n=p=e.match(cg),!t)l=+n[0]%360/360,c=+n[1]/100,u=+n[2]/100,a=u<=.5?u*(c+1):u+c-u*c,s=u*2-a,n.length>3&&(n[3]*=1),n[0]=vp(l+1/3,s,a),n[1]=vp(l,s,a),n[2]=vp(l-1/3,s,a);else if(~e.indexOf("="))return n=e.match(Np),i&&n.length<4&&(n[3]=1),n}else n=e.match(cg)||Sl.transparent;n=n.map(Number)}return t&&!p&&(s=n[0]/Ht,a=n[1]/Ht,o=n[2]/Ht,h=Math.max(s,a,o),f=Math.min(s,a,o),u=(h+f)/2,h===f?l=c=0:(d=h-f,c=u>.5?d/(2-h-f):d/(h+f),l=h===s?(a-o)/d+(a<o?6:0):h===a?(o-s)/d+2:(s-a)/d+4,l*=60),n[0]=~~(l+.5),n[1]=~~(c*100+.5),n[2]=~~(u*100+.5)),i&&n.length<4&&(n[3]=1),n},Hg=function(e){var t=[],i=[],n=-1;return e.split(jr).forEach(function(s){var a=s.match(da)||[];t.push.apply(t,a),i.push(n+=a.length+1)}),t.c=i,t},mg=function(e,t,i){var n="",s=(e+n).match(jr),a=t?"hsla(":"rgba(",o=0,l,c,u,h;if(!s)return e;if(s=s.map(function(f){return(f=kg(f,t,1))&&a+(t?f[0]+","+f[1]+"%,"+f[2]+"%,"+f[3]:f.join(","))+")"}),i&&(u=Hg(e),l=i.c,l.join(n)!==u.c.join(n)))for(c=e.replace(jr,"1").split(da),h=c.length-1;o<h;o++)n+=c[o]+(~l.indexOf(o)?s.shift()||a+"0,0,0,0)":(u.length?u:s.length?s:i).shift());if(!c)for(c=e.split(jr),h=c.length-1;o<h;o++)n+=c[o]+s[o];return n+c[h]},jr=(function(){var r="(?:\\b(?:(?:rgb|rgba|hsl|hsla)\\(.+?\\))|\\B#(?:[0-9a-f]{3,4}){1,2}\\b",e;for(e in Sl)r+="|"+e+"\\b";return new RegExp(r+")","gi")})(),b1=/hsl[a]?\(/,Gp=function(e){var t=e.join(" "),i;if(jr.lastIndex=0,jr.test(t))return i=b1.test(t),e[1]=mg(e[1],i),e[0]=mg(e[0],i,Hg(e[1])),!0},Cl,An=(function(){var r=Date.now,e=500,t=33,i=r(),n=i,s=1e3/240,a=s,o=[],l,c,u,h,f,d,p=function g(m){var _=r()-n,v=m===!0,M,y,b,T;if((_>e||_<0)&&(i+=_-t),n+=_,b=n-i,M=b-a,(M>0||v)&&(T=++h.frame,f=b-h.time*1e3,h.time=b=b/1e3,a+=M+(M>=s?0:s-M),y=1),v||(l=c(g)),y)for(d=0;d<o.length;d++)o[d](b,f,T,m)};return h={time:0,frame:0,tick:function(){p(!0)},deltaRatio:function(m){return f/(1e3/(m||60))},wake:function(){yg&&(!Ep&&Lp()&&(Fr=Ep=window,Up=Fr.document||{},Hn.gsap=Qi,(Fr.gsapVersions||(Fr.gsapVersions=[])).push(Qi.version),Mg(Bu||Fr.GreenSockGlobals||!Fr.gsap&&Fr||{}),Bg.forEach(zg)),u=typeof requestAnimationFrame<"u"&&requestAnimationFrame,l&&h.sleep(),c=u||function(m){return setTimeout(m,a-h.time*1e3+1|0)},Cl=1,p(2))},sleep:function(){(u?cancelAnimationFrame:clearTimeout)(l),Cl=0,c=Rl},lagSmoothing:function(m,_){e=m||1/0,t=Math.min(_||33,e)},fps:function(m){s=1e3/(m||240),a=h.time*1e3+s},add:function(m,_,v){var M=_?function(y,b,T,x){m(y,b,T,x),h.remove(M)}:m;return h.remove(m),o[v?"unshift":"push"](M),io(),M},remove:function(m,_){~(_=o.indexOf(m))&&o.splice(_,1)&&d>=_&&d--},_listeners:o},h})(),io=function(){return!Cl&&An.wake()},At={},T1=/^[\d.\-M][\d.\-,\s]/,E1=/["']/g,w1=function(e){for(var t={},i=e.substr(1,e.length-3).split(":"),n=i[0],s=1,a=i.length,o,l,c;s<a;s++)l=i[s],o=s!==a-1?l.lastIndexOf(","):l.length,c=l.substr(0,o),t[n]=isNaN(c)?c.replace(E1,"").trim():+c,n=l.substr(o+1).trim();return t},A1=function(e){var t=e.indexOf("(")+1,i=e.indexOf(")"),n=e.indexOf("(",t);return e.substring(t,~n&&n<i?e.indexOf(")",i+1):i)},R1=function(e){var t=(e+"").split("("),i=At[t[0]];return i&&t.length>1&&i.config?i.config.apply(null,~e.indexOf("{")?[w1(t[1])]:A1(e).split(",").map(Eg)):At._CE&&T1.test(e)?At._CE("",e):i},C1=function(e){return function(t){return 1-e(1-t)}},ua=function(e,t){return e&&(ai(e)?e:At[e]||R1(e))||t},pa=function(e,t,i,n){i===void 0&&(i=function(l){return 1-t(1-l)}),n===void 0&&(n=function(l){return l<.5?t(l*2)/2:1-t((1-l)*2)/2});var s={easeIn:t,easeOut:i,easeInOut:n},a;return dn(e,function(o){At[o]=Hn[o]=s,At[a=o.toLowerCase()]=i;for(var l in s)At[a+(l==="easeIn"?".in":l==="easeOut"?".out":".inOut")]=At[o+"."+l]=s[l]}),s},Gg=function(e){return function(t){return t<.5?(1-e(1-t*2))/2:.5+e((t-.5)*2)/2}},yp=function r(e,t,i){var n=t>=1?t:1,s=(i||(e?.3:.45))/(t<1?t:1),a=s/Tp*(Math.asin(1/n)||0),o=function(u){return u===1?1:n*Math.pow(2,-10*u)*Qy((u-a)*s)+1},l=e==="out"?o:e==="in"?function(c){return 1-o(1-c)}:Gg(o);return s=Tp/s,l.config=function(c,u){return r(e,c,u)},l},Mp=function r(e,t){t===void 0&&(t=1.70158);var i=function(a){return a?--a*a*((t+1)*a+t)+1:0},n=e==="out"?i:e==="in"?function(s){return 1-i(1-s)}:Gg(i);return n.config=function(s){return r(e,s)},n};dn("Linear,Quad,Cubic,Quart,Quint,Strong",function(r,e){var t=e<5?e+1:e;pa(r+",Power"+(t-1),e?function(i){return Math.pow(i,t)}:function(i){return i},function(i){return 1-Math.pow(1-i,t)},function(i){return i<.5?Math.pow(i*2,t)/2:1-Math.pow((1-i)*2,t)/2})});At.Linear.easeNone=At.none=At.Linear.easeIn;pa("Elastic",yp("in"),yp("out"),yp());(function(r,e){var t=1/e,i=2*t,n=2.5*t,s=function(o){return o<t?r*o*o:o<i?r*Math.pow(o-1.5/e,2)+.75:o<n?r*(o-=2.25/e)*o+.9375:r*Math.pow(o-2.625/e,2)+.984375};pa("Bounce",function(a){return 1-s(1-a)},s)})(7.5625,2.75);pa("Expo",function(r){return Math.pow(2,10*(r-1))*r+r*r*r*r*r*r*(1-r)});pa("Circ",function(r){return-(xg(1-r*r)-1)});pa("Sine",function(r){return r===1?1:-jy(r*Jy)+1});pa("Back",Mp("in"),Mp("out"),Mp());At.SteppedEase=At.steps=Hn.SteppedEase={config:function(e,t){e===void 0&&(e=1);var i=1/e,n=e+(t?0:1),s=t?1:0,a=1-Ot;return function(o){return((n*Dl(0,a,o)|0)+s)*i}}};wl.ease=At["quad.out"];dn("onComplete,onUpdate,onStart,onRepeat,onReverseComplete,onInterrupt",function(r){return Bp+=r+","+r+"Params,"});var Vp=function(e,t){this.id=Ky++,e._gsap=this,this.target=e,this.harness=t,this.get=t?t.get:kp,this.set=t?t.getSetter:Ju},Pl=(function(){function r(t){this.vars=t,this._delay=+t.delay||0,(this._repeat=t.repeat===1/0?-2:t.repeat||0)&&(this._rDelay=t.repeatDelay||0,this._yoyo=!!t.yoyo||!!t.yoyoEase),this._ts=1,to(this,+t.duration,1,1),this.data=t.data,Yt&&(this._ctx=Yt,Yt.data.push(this)),Cl||An.wake()}var e=r.prototype;return e.delay=function(i){return i||i===0?(this.parent&&this.parent.smoothChildTiming&&this.startTime(this._start+i-this._delay),this._delay=i,this):this._delay},e.duration=function(i){return arguments.length?this.totalDuration(this._repeat>0?i+(i+this._rDelay)*this._repeat:i):this.totalDuration()&&this._dur},e.totalDuration=function(i){return arguments.length?(this._dirty=0,to(this,this._repeat<0?i:(i-this._repeat*this._rDelay)/(this._repeat+1))):this._tDur},e.totalTime=function(i,n){if(io(),!arguments.length)return this._tTime;var s=this._dp;if(s&&s.smoothChildTiming&&this._ts){for($u(this,i),!s._dp||s.parent||Rg(s,this);s&&s.parent;)s.parent._time!==s._start+(s._ts>=0?s._tTime/s._ts:(s.totalDuration()-s._tTime)/-s._ts)&&s.totalTime(s._tTime,!0),s=s.parent;!this.parent&&this._dp.autoRemoveChildren&&(this._ts>0&&i<this._tDur||this._ts<0&&i>0||!this._tDur&&!i)&&Ur(this._dp,this,this._start-this._delay)}return(this._tTime!==i||!this._dur&&!n||this._initted&&Math.abs(this._zTime)===Ot||!this._initted&&this._dur&&i||!i&&!this._initted&&(this.add||this._ptLookup))&&(this._ts||(this._pTime=i),Tg(this,i,n)),this},e.time=function(i,n){return arguments.length?this.totalTime(Math.min(this.totalDuration(),i+dg(this))%(this._dur+this._rDelay)||(i?this._dur:0),n):this._time},e.totalProgress=function(i,n){return arguments.length?this.totalTime(this.totalDuration()*i,n):this.totalDuration()?Math.min(1,this._tTime/this._tDur):this.rawTime()>=0&&this._initted?1:0},e.progress=function(i,n){return arguments.length?this.totalTime(this.duration()*(this._yoyo&&!(this.iteration()&1)?1-i:i)+dg(this),n):this.duration()?Math.min(1,this._time/this._dur):this.rawTime()>0?1:0},e.iteration=function(i,n){var s=this.duration()+this._rDelay;return arguments.length?this.totalTime(this._time+(i-1)*s,n):this._repeat?eo(this._tTime,s)+1:1},e.timeScale=function(i,n){if(!arguments.length)return this._rts===-Ot?0:this._rts;if(this._rts===i)return this;var s=this.parent&&this._ts?Hu(this.parent._time,this):this._tTime,a=this._rts<0;this._rts=+i||0,this._ts=this._ps||i===-Ot?0:this._rts;var o=this.totalDuration();return(a!==this._rts<0||s>0&&s<o)&&this.totalTime(Dl(-Math.abs(this._delay),o,s),n!==!1),Zu(this),c1(this)},e.paused=function(i){if(!arguments.length)return this._ps;if(this._ps!==i)if(this._ps=i,i)this._pTime=this._tTime||Math.max(-this._delay,this.rawTime()),this._ts=this._act=0;else{io(),this._ts=this._rts;var n=this.parent&&!this.parent.smoothChildTiming?this.rawTime():this._tTime||this._pTime,s=this.progress()===1&&Math.abs(this._zTime)!==Ot,a;if(s)for(this._tTime-=Ot,a=this._first;a;){if(!a._dur&&a._zTime<0&&a._ts&&a._start<=n+Ot){s=!1;break}a=a._next}this.totalTime(n,s)}return this},e.startTime=function(i){if(arguments.length){this._start=Kt(i);var n=this.parent||this._dp;return n&&(n._sort||!this.parent)&&Ur(n,this,this._start-this._delay),this}return this._start},e.endTime=function(i){return this._start+(Rn(i)?this.totalDuration():this.duration())/Math.abs(this._ts||1)},e.rawTime=function(i){var n=this.parent||this._dp;return n?i&&(!this._ts||this._repeat&&this._time&&this.totalProgress()<1)?this._tTime%(this._dur+this._rDelay):this._ts?Hu(n.rawTime(i),this):this._tTime:this._tTime},e.revert=function(i){i===void 0&&(i=s1);var n=Gi;return Gi=i,Hp(this)&&(this.timeline&&this.timeline.revert(i),this.totalTime(-.01,i.suppressEvents)),this.data!=="nested"&&i.kill!==!1&&this.kill(),Gi=n,this},e.globalTime=function(i){for(var n=this,s=arguments.length?i:n.rawTime();n;)s=n._start+s/(Math.abs(n._ts)||1),n=n._dp;return!this.parent&&this._sat?this._sat.globalTime(i):s},e.repeat=function(i){return arguments.length?(this._repeat=i===1/0?-2:i,fg(this)):this._repeat===-2?1/0:this._repeat},e.repeatDelay=function(i){if(arguments.length){var n=this._time;return this._rDelay=i,fg(this),n?this.time(n):this}return this._rDelay},e.yoyo=function(i){return arguments.length?(this._yoyo=i,this):this._yoyo},e.seek=function(i,n){return this.totalTime(ar(this,i),Rn(n))},e.restart=function(i,n){return this.play().totalTime(i?-this._delay:0,Rn(n)),this._dur||(this._zTime=-Ot),this},e.play=function(i,n){return i!=null&&this.seek(i,n),this.reversed(!1).paused(!1)},e.reverse=function(i,n){return i!=null&&this.seek(i||this.totalDuration(),n),this.reversed(!0).paused(!1)},e.pause=function(i,n){return i!=null&&this.seek(i,n),this.paused(!0)},e.resume=function(){return this.paused(!1)},e.reversed=function(i){return arguments.length?(!!i!==this.reversed()&&this.timeScale(-this._rts||(i?-Ot:0)),this):this._rts<0},e.invalidate=function(){return this._initted=this._act=0,this._zTime=-Ot,this},e.isActive=function(){var i=this.parent||this._dp,n=this._start,s;return!!(!i||this._ts&&this._initted&&i.isActive()&&(s=i.rawTime(!0))>=n&&s<this.endTime(!0)-Ot)},e.eventCallback=function(i,n,s){var a=this.vars;return arguments.length>1?(n?(a[i]=n,s&&(a[i+"Params"]=s),i==="onUpdate"&&(this._onUpdate=n)):delete a[i],this):a[i]},e.then=function(i){var n=this,s=n._prom;return new Promise(function(a){var o=ai(i)?i:wg,l=function(){var u=n.then;n.then=null,s&&s(),ai(o)&&(o=o(n))&&(o.then||o===n)&&(n.then=u),a(o),n.then=u};n._initted&&n.totalProgress()===1&&n._ts>=0||!n._tTime&&n._ts<0?l():n._prom=l})},e.kill=function(){Ml(this)},r})();Gn(Pl.prototype,{_time:0,_start:0,_end:0,_tTime:0,_tDur:0,_dirty:0,_repeat:0,_yoyo:!1,parent:null,_initted:!1,_rDelay:0,_ts:1,_dp:0,ratio:0,_zTime:-Ot,_prom:0,_ps:!1,_rts:1});var Ki=(function(r){_g(e,r);function e(i,n){var s;return i===void 0&&(i={}),s=r.call(this,i)||this,s.labels={},s.smoothChildTiming=!!i.smoothChildTiming,s.autoRemoveChildren=!!i.autoRemoveChildren,s._sort=Rn(i.sortChildren),jt&&Ur(i.parent||jt,Kr(s),n),i.reversed&&s.reverse(),i.paused&&s.paused(!0),i.scrollTrigger&&Cg(Kr(s),i.scrollTrigger),s}var t=e.prototype;return t.to=function(n,s,a){return Tl(0,arguments,this),this},t.from=function(n,s,a){return Tl(1,arguments,this),this},t.fromTo=function(n,s,a,o){return Tl(2,arguments,this),this},t.set=function(n,s,a){return s.duration=0,s.parent=this,bl(s).repeatDelay||(s.repeat=0),s.immediateRender=!!s.immediateRender,new hi(n,s,ar(this,a),1),this},t.call=function(n,s,a){return Ur(this,hi.delayedCall(0,n,s),a)},t.staggerTo=function(n,s,a,o,l,c,u){return a.duration=s,a.stagger=a.stagger||o,a.onComplete=c,a.onCompleteParams=u,a.parent=this,new hi(n,a,ar(this,l)),this},t.staggerFrom=function(n,s,a,o,l,c,u){return a.runBackwards=1,bl(a).immediateRender=Rn(a.immediateRender),this.staggerTo(n,s,a,o,l,c,u)},t.staggerFromTo=function(n,s,a,o,l,c,u,h){return o.startAt=a,bl(o).immediateRender=Rn(o.immediateRender),this.staggerTo(n,s,o,l,c,u,h)},t.render=function(n,s,a){var o=this._time,l=this._dirty?this.totalDuration():this._tDur,c=this._dur,u=n<=0?0:Kt(n),h=this._zTime<0!=n<0&&(this._initted||!c),f,d,p,g,m,_,v,M,y,b,T,x;if(this!==jt&&u>l&&n>=0&&(u=l),u!==this._tTime||a||h){if(o!==this._time&&c&&(u+=this._time-o,n+=this._time-o),f=u,y=this._start,M=this._ts,_=!M,h&&(c||(o=this._zTime),(n||!s)&&(this._zTime=n)),this._repeat){if(T=this._yoyo,m=c+this._rDelay,this._repeat<-1&&n<0)return this.totalTime(m*100+n,s,a);if(f=Kt(u%m),u===l?(g=this._repeat,f=c):(b=Kt(u/m),g=~~b,g&&g===b&&(f=c,g--),f>c&&(f=c)),b=eo(this._tTime,m),!o&&this._tTime&&b!==g&&this._tTime-b*m-this._dur<=0&&(b=g),T&&g&1&&(f=c-f,x=1),g!==b&&!this._lock){var S=T&&b&1,I=S===(T&&g&1);if(g<b&&(S=!S),o=S?0:u%c?c:u,this._lock=1,this.render(o||(x?0:Kt(g*m)),s,!c)._lock=0,this._tTime=u,!s&&this.parent&&kn(this,"onRepeat"),this.vars.repeatRefresh&&!x&&(this.invalidate()._lock=1,b=g),o&&o!==this._time||_!==!this._ts||this.vars.onRepeat&&!this.parent&&!this._act)return this;if(c=this._dur,l=this._tDur,I&&(this._lock=2,o=S?c:-1e-4,this.render(o,!0),this.vars.repeatRefresh&&!x&&this.invalidate()),this._lock=0,!this._ts&&!_)return this}}if(this._hasPause&&!this._forcing&&this._lock<2&&(v=f1(this,Kt(o),Kt(f)),v&&(u-=f-(f=v._start))),this._tTime=u,this._time=f,this._act=!!M,this._initted||(this._onUpdate=this.vars.onUpdate,this._initted=1,this._zTime=n,o=0),!o&&u&&c&&!s&&!b&&(kn(this,"onStart"),this._tTime!==u))return this;if(f>=o&&n>=0)for(d=this._first;d;){if(p=d._next,(d._act||f>=d._start)&&d._ts&&v!==d){if(d.parent!==this)return this.render(n,s,a);if(d.render(d._ts>0?(f-d._start)*d._ts:(d._dirty?d.totalDuration():d._tDur)+(f-d._start)*d._ts,s,a),f!==this._time||!this._ts&&!_){v=0,p&&(u+=this._zTime=-Ot);break}}d=p}else{d=this._last;for(var A=n<0?n:f;d;){if(p=d._prev,(d._act||A<=d._end)&&d._ts&&v!==d){if(d.parent!==this)return this.render(n,s,a);if(d.render(d._ts>0?(A-d._start)*d._ts:(d._dirty?d.totalDuration():d._tDur)+(A-d._start)*d._ts,s,a||Gi&&Hp(d)),f!==this._time||!this._ts&&!_){v=0,p&&(u+=this._zTime=A?-Ot:Ot);break}}d=p}}if(v&&!s&&(this.pause(),v.render(f>=o?0:-Ot)._zTime=f>=o?1:-1,this._ts))return this._start=y,Zu(this),this.render(n,s,a);this._onUpdate&&!s&&kn(this,"onUpdate",!0),(u===l&&this._tTime>=this.totalDuration()||!u&&o)&&(y===this._start||Math.abs(M)!==Math.abs(this._ts))&&(this._lock||((n||!c)&&(u===l&&this._ts>0||!u&&this._ts<0)&&Ns(this,1),!s&&!(n<0&&!o)&&(u||o||!l)&&(kn(this,u===l&&n>=0?"onComplete":"onReverseComplete",!0),this._prom&&!(u<l&&this.timeScale()>0)&&this._prom())))}return this},t.add=function(n,s){var a=this;if(Qr(s)||(s=ar(this,s,n)),!(n instanceof Pl)){if(ji(n))return n.forEach(function(o){return a.add(o,s)}),this;if(wi(n))return this.addLabel(n,s);if(ai(n))n=hi.delayedCall(0,n);else return this}return this!==n?Ur(this,n,s):this},t.getChildren=function(n,s,a,o){n===void 0&&(n=!0),s===void 0&&(s=!0),a===void 0&&(a=!0),o===void 0&&(o=-or);for(var l=[],c=this._first;c;)c._start>=o&&(c instanceof hi?s&&l.push(c):(a&&l.push(c),n&&l.push.apply(l,c.getChildren(!0,s,a)))),c=c._next;return l},t.getById=function(n){for(var s=this.getChildren(1,1,1),a=s.length;a--;)if(s[a].vars.id===n)return s[a]},t.remove=function(n){return wi(n)?this.removeLabel(n):ai(n)?this.killTweensOf(n):(n.parent===this&&Yu(this,n),n===this._recent&&(this._recent=this._last),ca(this))},t.totalTime=function(n,s){return arguments.length?(this._forcing=1,!this._dp&&this._ts&&(this._start=Kt(An.time-(this._ts>0?n/this._ts:(this.totalDuration()-n)/-this._ts))),r.prototype.totalTime.call(this,n,s),this._forcing=0,this):this._tTime},t.addLabel=function(n,s){return this.labels[n]=ar(this,s),this},t.removeLabel=function(n){return delete this.labels[n],this},t.addPause=function(n,s,a){var o=hi.delayedCall(0,s||Rl,a);return o.data="isPause",this._hasPause=1,Ur(this,o,ar(this,n))},t.removePause=function(n){var s=this._first;for(n=ar(this,n);s;)s._start===n&&s.data==="isPause"&&Ns(s),s=s._next},t.killTweensOf=function(n,s,a){for(var o=this.getTweensOf(n,a),l=o.length;l--;)Is!==o[l]&&o[l].kill(n,s);return this},t.getTweensOf=function(n,s){for(var a=[],o=lr(n),l=this._first,c=Qr(s),u;l;)l instanceof hi?a1(l._targets,o)&&(c?(!Is||l._initted&&l._ts)&&l.globalTime(0)<=s&&l.globalTime(l.totalDuration())>s:!s||l.isActive())&&a.push(l):(u=l.getTweensOf(o,s)).length&&a.push.apply(a,u),l=l._next;return a},t.tweenTo=function(n,s){s=s||{};var a=this,o=ar(a,n),l=s,c=l.startAt,u=l.onStart,h=l.onStartParams,f=l.immediateRender,d,p=hi.to(a,Gn({ease:s.ease||"none",lazy:!1,immediateRender:!1,time:o,overwrite:"auto",duration:s.duration||Math.abs((o-(c&&"time"in c?c.time:a._time))/a.timeScale())||Ot,onStart:function(){if(a.pause(),!d){var m=s.duration||Math.abs((o-(c&&"time"in c?c.time:a._time))/a.timeScale());p._dur!==m&&to(p,m,0,1).render(p._time,!0,!0),d=1}u&&u.apply(p,h||[])}},s));return f?p.render(0):p},t.tweenFromTo=function(n,s,a){return this.tweenTo(s,Gn({startAt:{time:ar(this,n)}},a))},t.recent=function(){return this._recent},t.nextLabel=function(n){return n===void 0&&(n=this._time),pg(this,ar(this,n))},t.previousLabel=function(n){return n===void 0&&(n=this._time),pg(this,ar(this,n),1)},t.currentLabel=function(n){return arguments.length?this.seek(n,!0):this.previousLabel(this._time+Ot)},t.shiftChildren=function(n,s,a){a===void 0&&(a=0);var o=this._first,l=this.labels,c;for(n=Kt(n);o;)o._start>=a&&(o._start+=n,o._end+=n),o=o._next;if(s)for(c in l)l[c]>=a&&(l[c]+=n);return ca(this)},t.invalidate=function(n){var s=this._first;for(this._lock=0;s;)s.invalidate(n),s=s._next;return r.prototype.invalidate.call(this,n)},t.clear=function(n){n===void 0&&(n=!0);for(var s=this._first,a;s;)a=s._next,this.remove(s),s=a;return this._dp&&(this._time=this._tTime=this._pTime=0),n&&(this.labels={}),ca(this)},t.totalDuration=function(n){var s=0,a=this,o=a._last,l=or,c,u,h;if(arguments.length)return a.timeScale((a._repeat<0?a.duration():a.totalDuration())/(a.reversed()?-n:n));if(a._dirty){for(h=a.parent;o;)c=o._prev,o._dirty&&o.totalDuration(),u=o._start,u>l&&a._sort&&o._ts&&!a._lock?(a._lock=1,Ur(a,o,u-o._delay,1)._lock=0):l=u,u<0&&o._ts&&(s-=u,(!h&&!a._dp||h&&h.smoothChildTiming)&&(a._start+=Kt(u/a._ts),a._time-=u,a._tTime-=u),a.shiftChildren(-u,!1,-1/0),l=0),o._end>s&&o._ts&&(s=o._end),o=c;to(a,a===jt&&a._time>s?a._time:s,1,1),a._dirty=0}return a._tDur},e.updateRoot=function(n){if(jt._ts&&(Tg(jt,Hu(n,jt)),bg=An.frame),An.frame>=ug){ug+=Cn.autoSleep||120;var s=jt._first;if((!s||!s._ts)&&Cn.autoSleep&&An._listeners.length<2){for(;s&&!s._ts;)s=s._next;s||An.sleep()}}},e})(Pl);Gn(Ki.prototype,{_lock:0,_hasPause:0,_forcing:0});var P1=function(e,t,i,n,s,a,o){var l=new fn(this._pt,e,t,0,1,Zp,null,s),c=0,u=0,h,f,d,p,g,m,_,v;for(l.b=i,l.e=n,i+="",n+="",(_=~n.indexOf("random("))&&(n=no(n)),a&&(v=[i,n],a(v,e,t),i=v[0],n=v[1]),f=i.match(_p)||[];h=_p.exec(n);)p=h[0],g=n.substring(c,h.index),d?d=(d+1)%5:g.substr(-5)==="rgba("&&(d=1),p!==f[u++]&&(m=parseFloat(f[u-1])||0,l._pt={_next:l._pt,p:g||u===1?g:",",s:m,c:p.charAt(1)==="="?fa(m,p)-m:parseFloat(p)-m,m:d&&d<4?Math.round:0},c=_p.lastIndex);return l.c=c<n.length?n.substring(c,n.length):"",l.fp=o,(Fp.test(n)||_)&&(l.e=0),this._pt=l,l},Wp=function(e,t,i,n,s,a,o,l,c,u){ai(n)&&(n=n(s||0,e,a));var h=e[t],f=i!=="get"?i:ai(h)?c?e[t.indexOf("set")||!ai(e["get"+t.substr(3)])?t:"get"+t.substr(3)](c):e[t]():h,d=ai(h)?c?F1:Wg:Yp,p;if(wi(n)&&(~n.indexOf("random(")&&(n=no(n)),n.charAt(1)==="="&&(p=fa(f,n)+(Vi(f)||0),(p||p===0)&&(n=p))),!u||f!==n||Ip)return!isNaN(f*n)&&n!==""?(p=new fn(this._pt,e,t,+f||0,n-(f||0),typeof h=="boolean"?O1:Xg,0,d),c&&(p.fp=c),o&&p.modifier(o,this,e),this._pt=p):(!h&&!(t in e)&&qu(t,n),P1.call(this,e,t,f,n,d,l||Cn.stringFilter,c))},I1=function(e,t,i,n,s){if(ai(e)&&(e=El(e,s,t,i,n)),!Or(e)||e.style&&e.nodeType||ji(e)||vg(e))return wi(e)?El(e,s,t,i,n):e;var a={},o;for(o in e)a[o]=El(e[o],s,t,i,n);return a},Xp=function(e,t,i,n,s,a){var o,l,c,u;if(wn[e]&&(o=new wn[e]).init(s,o.rawVars?t[e]:I1(t[e],n,s,a,i),i,n,a)!==!1&&(i._pt=l=new fn(i._pt,s,e,0,1,o.render,o,0,o.priority),i!==ja))for(c=i._ptLookup[i._targets.indexOf(s)],u=o._props.length;u--;)c[o._props[u]]=l;return o},Is,Ip,qp=function r(e,t,i){var n=e.vars,s=n.ease,a=n.startAt,o=n.immediateRender,l=n.lazy,c=n.onUpdate,u=n.runBackwards,h=n.yoyoEase,f=n.keyframes,d=n.autoRevert,p=e._dur,g=e._startAt,m=e._targets,_=e.parent,v=_&&_.data==="nested"?_.vars.targets:m,M=e._overwrite==="auto"&&!Dp,y=e.timeline,b=n.easeReverse||h,T,x,S,I,A,D,L,O,P,B,G,U,K;if(y&&(!f||!s)&&(s="none"),e._ease=ua(s,wl.ease),e._rEase=b&&(ua(b)||e._ease),e._from=!y&&!!n.runBackwards,e._from&&(e.ratio=1),!y||f&&!n.stagger){if(O=m[0]?Ls(m[0]).harness:0,U=O&&n[O.prop],T=ku(n,Op),g&&(g._zTime<0&&g.progress(1),t<0&&u&&o&&!d?g.render(-1,!0):g.revert(u&&p?Fu:r1),g._lazy=0),a){if(Ns(e._startAt=hi.set(m,Gn({data:"isStart",overwrite:!1,parent:_,immediateRender:!0,lazy:!g&&Rn(l),startAt:null,delay:0,onUpdate:c&&function(){return kn(e,"onUpdate")},stagger:0},a))),e._startAt._dp=0,e._startAt._sat=e,t<0&&(Gi||!o&&!d)&&e._startAt.revert(Fu),o&&p&&t<=0&&i<=0){t&&(e._zTime=t);return}}else if(u&&p&&!g){if(t&&(o=!1),S=Gn({overwrite:!1,data:"isFromStart",lazy:o&&!g&&Rn(l),immediateRender:o,stagger:0,parent:_},T),U&&(S[O.prop]=U),Ns(e._startAt=hi.set(m,S)),e._startAt._dp=0,e._startAt._sat=e,t<0&&(Gi?e._startAt.revert(Fu):e._startAt.render(-1,!0)),e._zTime=t,!o)r(e._startAt,Ot,Ot);else if(!t)return}for(e._pt=e._ptCache=0,l=p&&Rn(l)||l&&!p,x=0;x<m.length;x++){if(A=m[x],L=A._gsap||zp(m)[x]._gsap,e._ptLookup[x]=B={},wp[L.id]&&Ds.length&&zu(),G=v===m?x:v.indexOf(A),O&&(P=new O).init(A,U||T,e,G,v)!==!1&&(e._pt=I=new fn(e._pt,A,P.name,0,1,P.render,P,0,P.priority),P._props.forEach(function(k){B[k]=I}),P.priority&&(D=1)),!O||U)for(S in T)wn[S]&&(P=Xp(S,T,e,G,A,v))?P.priority&&(D=1):B[S]=I=Wp.call(e,A,S,"get",T[S],G,v,0,n.stringFilter);e._op&&e._op[x]&&e.kill(A,e._op[x]),M&&e._pt&&(Is=e,jt.killTweensOf(A,B,e.globalTime(t)),K=!e.parent,Is=0),e._pt&&l&&(wp[L.id]=1)}D&&Jp(e),e._onInit&&e._onInit(e)}e._onUpdate=c,e._initted=(!e._op||e._pt)&&!K,f&&t<=0&&y.render(or,!0,!0)},D1=function(e,t,i,n,s,a,o,l){var c=(e._pt&&e._ptCache||(e._ptCache={}))[t],u,h,f,d;if(!c)for(c=e._ptCache[t]=[],f=e._ptLookup,d=e._targets.length;d--;){if(u=f[d][t],u&&u.d&&u.d._pt)for(u=u.d._pt;u&&u.p!==t&&u.fp!==t;)u=u._next;if(!u)return Ip=1,e.vars[t]="+=0",qp(e,o),Ip=0,l?Al(t+" not eligible for reset. Try splitting into individual properties"):1;c.push(u)}for(d=c.length;d--;)h=c[d],u=h._pt||h,u.s=(n||n===0)&&!s?n:u.s+(n||0)+a*u.c,u.c=i-u.s,h.e&&(h.e=oi(i)+Vi(h.e)),h.b&&(h.b=u.s+Vi(h.b))},L1=function(e,t){var i=e[0]?Ls(e[0]).harness:0,n=i&&i.aliases,s,a,o,l;if(!n)return t;s=Qa({},t);for(a in n)if(a in s)for(l=n[a].split(","),o=l.length;o--;)s[l[o]]=s[a];return s},N1=function(e,t,i,n){var s=t.ease||n||"power1.inOut",a,o;if(ji(t))o=i[e]||(i[e]=[]),t.forEach(function(l,c){return o.push({t:c/(t.length-1)*100,v:l,e:s})});else for(a in t)o=i[a]||(i[a]=[]),a==="ease"||o.push({t:parseFloat(e),v:t[a],e:s})},El=function(e,t,i,n,s){return ai(e)?e.call(t,i,n,s):wi(e)&&~e.indexOf("random(")?no(e):e},Vu=Bp+"repeat,repeatDelay,yoyo,repeatRefresh,yoyoEase,easeReverse,autoRevert",Vg={};dn(Vu+",id,stagger,delay,duration,paused,scrollTrigger",function(r){return Vg[r]=1});Vu=Vu.split(",");var hi=(function(r){_g(e,r);function e(i,n,s,a){var o;typeof n=="number"&&(s.duration=n,n=s,s=null),o=r.call(this,a?n:bl(n))||this;var l=o.vars,c=l.duration,u=l.delay,h=l.immediateRender,f=l.stagger,d=l.overwrite,p=l.keyframes,g=l.defaults,m=l.scrollTrigger,_=n.parent||jt,v=(ji(i)||vg(i)?Qr(i[0]):"length"in n)?[i]:lr(i),M,y,b,T,x,S,I,A;if(o._targets=v.length?zp(v):Al("GSAP target "+i+" not found. https://gsap.com",!Cn.nullTargetWarn)||[],o._ptLookup=[],o._overwrite=d,p||f||Nu(c)||Nu(u)){n=o.vars;var D=n.easeReverse||n.yoyoEase;if(M=o.timeline=new Ki({data:"nested",defaults:g||{},targets:_&&_.data==="nested"?_.vars.targets:v}),M.kill(),M.parent=M._dp=Kr(o),M._start=0,f||Nu(c)||Nu(u)){if(T=v.length,I=f&&Lg(f),Or(f))for(x in f)~Vu.indexOf(x)&&(A||(A={}),A[x]=f[x]);for(y=0;y<T;y++)b=ku(n,Vg),b.stagger=0,D&&(b.easeReverse=D),A&&Qa(b,A),S=v[y],b.duration=+El(c,Kr(o),y,S,v),b.delay=(+El(u,Kr(o),y,S,v)||0)-o._delay,!f&&T===1&&b.delay&&(o._delay=u=b.delay,o._start+=u,b.delay=0),M.to(S,b,I?I(y,S,v):0),M._ease=At.none;M.duration()?c=u=0:o.timeline=0}else if(p){bl(Gn(M.vars.defaults,{ease:"none"})),M._ease=ua(p.ease||n.ease||"none");var L=0,O,P,B;if(ji(p))p.forEach(function(G){return M.to(v,G,">")}),M.duration();else{b={};for(x in p)x==="ease"||x==="easeEach"||N1(x,p[x],b,p.easeEach);for(x in b)for(O=b[x].sort(function(G,U){return G.t-U.t}),L=0,y=0;y<O.length;y++)P=O[y],B={ease:P.e,duration:(P.t-(y?O[y-1].t:0))/100*c},B[x]=P.v,M.to(v,B,L),L+=B.duration;M.duration()<c&&M.to({},{duration:c-M.duration()})}}c||o.duration(c=M.duration())}else o.timeline=0;return d===!0&&!Dp&&(Is=Kr(o),jt.killTweensOf(v),Is=0),Ur(_,Kr(o),s),n.reversed&&o.reverse(),n.paused&&o.paused(!0),(h||!c&&!p&&o._start===Kt(_._time)&&Rn(h)&&u1(Kr(o))&&_.data!=="nested")&&(o._tTime=-Ot,o.render(Math.max(0,-u)||0)),m&&Cg(Kr(o),m),o}var t=e.prototype;return t.render=function(n,s,a){var o=this._time,l=this._tDur,c=this._dur,u=n<0,h=n>l-Ot&&!u?l:n<Ot?0:n,f,d,p,g,m,_,v,M;if(!c)d1(this,n,s,a);else if(h!==this._tTime||!n||a||!this._initted&&this._tTime||this._startAt&&this._zTime<0!==u||this._lazy){if(f=h,M=this.timeline,this._repeat){if(g=c+this._rDelay,this._repeat<-1&&u)return this.totalTime(g*100+n,s,a);if(f=Kt(h%g),h===l?(p=this._repeat,f=c):(m=Kt(h/g),p=~~m,p&&p===m?(f=c,p--):f>c&&(f=c)),_=this._yoyo&&p&1,_&&(f=c-f),m=eo(this._tTime,g),f===o&&!a&&this._initted&&p===m)return this._tTime=h,this;p!==m&&this.vars.repeatRefresh&&!_&&!this._lock&&f!==g&&this._initted&&(this._lock=a=1,this.render(Kt(g*p),!0).invalidate()._lock=0)}if(!this._initted){if(Pg(this,u?n:f,a,s,h))return this._tTime=0,this;if(o!==this._time&&!(a&&this.vars.repeatRefresh&&p!==m))return this;if(c!==this._dur)return this.render(n,s,a)}if(this._rEase){var y=f<o;if(y!==this._inv){var b=y?o:c-o;this._inv=y,this._from&&(this.ratio=1-this.ratio),this._invRatio=this.ratio,this._invTime=o,this._invRecip=b?(y?-1:1)/b:0,this._invScale=y?-this.ratio:1-this.ratio,this._invEase=y?this._rEase:this._ease}this.ratio=v=this._invRatio+this._invScale*this._invEase((f-this._invTime)*this._invRecip)}else this.ratio=v=this._ease(f/c);if(this._from&&(this.ratio=v=1-v),this._tTime=h,this._time=f,!this._act&&this._ts&&(this._act=1,this._lazy=0),!o&&h&&!s&&!m&&(kn(this,"onStart"),this._tTime!==h))return this;for(d=this._pt;d;)d.r(v,d.d),d=d._next;M&&M.render(n<0?n:M._dur*M._ease(f/this._dur),s,a)||this._startAt&&(this._zTime=n),this._onUpdate&&!s&&(u&&Ap(this,n,s,a),kn(this,"onUpdate")),this._repeat&&p!==m&&this.vars.onRepeat&&!s&&this.parent&&kn(this,"onRepeat"),(h===this._tDur||!h)&&this._tTime===h&&(u&&!this._onUpdate&&Ap(this,n,!0,!0),(n||!c)&&(h===this._tDur&&this._ts>0||!h&&this._ts<0)&&Ns(this,1),!s&&!(u&&!o)&&(h||o||_)&&(kn(this,h===l?"onComplete":"onReverseComplete",!0),this._prom&&!(h<l&&this.timeScale()>0)&&this._prom()))}return this},t.targets=function(){return this._targets},t.invalidate=function(n){return(!n||!this.vars.runBackwards)&&(this._startAt=0),this._pt=this._op=this._onUpdate=this._lazy=this.ratio=0,this._ptLookup=[],this.timeline&&this.timeline.invalidate(n),r.prototype.invalidate.call(this,n)},t.resetTo=function(n,s,a,o,l){Cl||An.wake(),this._ts||this.play();var c=Math.min(this._dur,(this._dp._time-this._start)*this._ts),u;return this._initted||qp(this,c),u=this._ease(c/this._dur),D1(this,n,s,a,o,u,c,l)?this.resetTo(n,s,a,o,1):($u(this,0),this.parent||Ag(this._dp,this,"_first","_last",this._dp._sort?"_start":0),this.render(0))},t.kill=function(n,s){if(s===void 0&&(s="all"),!n&&(!s||s==="all"))return this._lazy=this._pt=0,this.parent?Ml(this):this.scrollTrigger&&this.scrollTrigger.kill(!!Gi),this;if(this.timeline){var a=this.timeline.totalDuration();return this.timeline.killTweensOf(n,s,Is&&Is.vars.overwrite!==!0)._first||Ml(this),this.parent&&a!==this.timeline.totalDuration()&&to(this,this._dur*this.timeline._tDur/a,0,1),this}var o=this._targets,l=n?lr(n):o,c=this._ptLookup,u=this._pt,h,f,d,p,g,m,_;if((!s||s==="all")&&l1(o,l))return s==="all"&&(this._pt=0),Ml(this);for(h=this._op=this._op||[],s!=="all"&&(wi(s)&&(g={},dn(s,function(v){return g[v]=1}),s=g),s=L1(o,s)),_=o.length;_--;)if(~l.indexOf(o[_])){f=c[_],s==="all"?(h[_]=s,p=f,d={}):(d=h[_]=h[_]||{},p=s);for(g in p)m=f&&f[g],m&&((!("kill"in m.d)||m.d.kill(g)===!0)&&Yu(this,m,"_pt"),delete f[g]),d!=="all"&&(d[g]=1)}return this._initted&&!this._pt&&u&&Ml(this),this},e.to=function(n,s){return new e(n,s,arguments[2])},e.from=function(n,s){return Tl(1,arguments)},e.delayedCall=function(n,s,a,o){return new e(s,0,{immediateRender:!1,lazy:!1,overwrite:!1,delay:n,onComplete:s,onReverseComplete:s,onCompleteParams:a,onReverseCompleteParams:a,callbackScope:o})},e.fromTo=function(n,s,a){return Tl(2,arguments)},e.set=function(n,s){return s.duration=0,s.repeatDelay||(s.repeat=0),new e(n,s)},e.killTweensOf=function(n,s,a){return jt.killTweensOf(n,s,a)},e})(Pl);Gn(hi.prototype,{_targets:[],_lazy:0,_startAt:0,_op:0,_onInit:0});dn("staggerTo,staggerFrom,staggerFromTo",function(r){hi[r]=function(){var e=new Ki,t=Rp.call(arguments,0);return t.splice(r==="staggerFromTo"?5:4,0,0),e[r].apply(e,t)}});var Yp=function(e,t,i){return e[t]=i},Wg=function(e,t,i){return e[t](i)},F1=function(e,t,i,n){return e[t](n.fp,i)},U1=function(e,t,i){return e.setAttribute(t,i)},Ju=function(e,t){return ai(e[t])?Wg:Xu(e[t])&&e.setAttribute?U1:Yp},Xg=function(e,t){return t.set(t.t,t.p,Math.round((t.s+t.c*e)*1e6)/1e6,t)},O1=function(e,t){return t.set(t.t,t.p,!!(t.s+t.c*e),t)},Zp=function(e,t){var i=t._pt,n="";if(!e&&t.b)n=t.b;else if(e===1&&t.e)n=t.e;else{for(;i;)n=i.p+(i.m?i.m(i.s+i.c*e):Math.round((i.s+i.c*e)*1e4)/1e4)+n,i=i._next;n+=t.c}t.set(t.t,t.p,n,t)},$p=function(e,t){for(var i=t._pt;i;)i.r(e,i.d),i=i._next},B1=function(e,t,i,n){for(var s=this._pt,a;s;)a=s._next,s.p===n&&s.modifier(e,t,i),s=a},z1=function(e){for(var t=this._pt,i,n;t;)n=t._next,t.p===e&&!t.op||t.op===e?Yu(this,t,"_pt"):t.dep||(i=1),t=n;return!i},k1=function(e,t,i,n){n.mSet(e,t,n.m.call(n.tween,i,n.mt),n)},Jp=function(e){for(var t=e._pt,i,n,s,a;t;){for(i=t._next,n=s;n&&n.pr>t.pr;)n=n._next;(t._prev=n?n._prev:a)?t._prev._next=t:s=t,(t._next=n)?n._prev=t:a=t,t=i}e._pt=s},fn=(function(){function r(t,i,n,s,a,o,l,c,u){this.t=i,this.s=s,this.c=a,this.p=n,this.r=o||Xg,this.d=l||this,this.set=c||Yp,this.pr=u||0,this._next=t,t&&(t._prev=this)}var e=r.prototype;return e.modifier=function(i,n,s){this.mSet=this.mSet||this.set,this.set=k1,this.m=i,this.mt=s,this.tween=n},r})();dn(Bp+"parent,duration,ease,delay,overwrite,runBackwards,startAt,yoyo,immediateRender,repeat,repeatDelay,data,paused,reversed,lazy,callbackScope,stringFilter,id,yoyoEase,stagger,inherit,repeatRefresh,keyframes,autoRevert,scrollTrigger,easeReverse",function(r){return Op[r]=1});Hn.TweenMax=Hn.TweenLite=hi;Hn.TimelineLite=Hn.TimelineMax=Ki;jt=new Ki({sortChildren:!1,defaults:wl,autoRemoveChildren:!0,id:"root",smoothChildTiming:!0});Cn.stringFilter=Gp;var ha=[],Ou={},H1=[],gg=0,G1=0,Sp=function(e){return(Ou[e]||H1).map(function(t){return t()})},Il=function(){var e=Date.now(),t=[];e-gg>2&&(Sp("matchMediaInit"),ha.forEach(function(i){var n=i.queries,s=i.conditions,a,o,l,c;for(o in n)a=Fr.matchMedia(n[o]).matches,a&&(l=1),a!==s[o]&&(s[o]=a,c=1);c&&(i.revert(),l&&t.push(i))}),Sp("matchMediaRevert"),t.forEach(function(i){return i.onMatch(i,function(n){return i.add(null,n)})}),gg=e,Sp("matchMedia"))},qg=(function(){function r(t,i){this.selector=i&&Cp(i),this.data=[],this._r=[],this.isReverted=!1,this.id=G1++,t&&this.add(t)}var e=r.prototype;return e.add=function(i,n,s){ai(i)&&(s=n,n=i,i=ai);var a=this,o=function(){var c=Yt,u=a.selector,h;return c&&c!==a&&c.data.push(a),s&&(a.selector=Cp(s)),Yt=a,h=n.apply(a,arguments),ai(h)&&a._r.push(h),Yt=c,a.selector=u,a.isReverted=!1,h};return a.last=o,i===ai?o(a,function(l){return a.add(null,l)}):i?a[i]=o:o},e.ignore=function(i){var n=Yt;Yt=null,i(this),Yt=n},e.getTweens=function(){var i=[];return this.data.forEach(function(n){return n instanceof r?i.push.apply(i,n.getTweens()):n instanceof hi&&!(n.parent&&n.parent.data==="nested")&&i.push(n)}),i},e.clear=function(){this._r.length=this.data.length=0},e.kill=function(i,n){var s=this;if(i?(function(){for(var o=s.getTweens(),l=s.data.length,c;l--;)c=s.data[l],c.data==="isFlip"&&(c.revert(),c.getChildren(!0,!0,!1).forEach(function(u){return o.splice(o.indexOf(u),1)}));for(o.map(function(u){return{g:u._dur||u._delay||u._sat&&!u._sat.vars.immediateRender?u.globalTime(0):-1/0,t:u}}).sort(function(u,h){return h.g-u.g||-1/0}).forEach(function(u){return u.t.revert(i)}),l=s.data.length;l--;)c=s.data[l],c instanceof Ki?c.data!=="nested"&&(c.scrollTrigger&&c.scrollTrigger.revert(),c.kill()):!(c instanceof hi)&&c.revert&&c.revert(i);s._r.forEach(function(u){return u(i,s)}),s.isReverted=!0})():this.data.forEach(function(o){return o.kill&&o.kill()}),this.clear(),n){for(var a=ha.length;a--;)ha[a].id===this.id&&ha.splice(a,1);this._mqs&&this._mqs.forEach(function(o){return o.removeListener?o.removeListener(Il):o.removeEventListener("change",Il)}),this._mqs=null}},e.revert=function(i){this.kill(i||{})},r})(),V1=(function(){function r(t){this.contexts=[],this.scope=t,Yt&&Yt.data.push(this)}var e=r.prototype;return e.add=function(i,n,s){Or(i)||(i={matches:i});var a=new qg(0,s||this.scope),o=a.conditions={},l,c,u;Yt&&!a.selector&&(a.selector=Yt.selector),this.contexts.push(a),n=a.add("onMatch",n),a.queries=i;for(c in i)c==="all"?u=1:(l=Fr.matchMedia(i[c]),l&&(ha.indexOf(a)<0&&ha.push(a),(o[c]=l.matches)&&(u=1),l.addListener?l.addListener(Il):l.addEventListener("change",Il),(a._mqs||(a._mqs=[])).push(l)));return u&&n(a,function(h){return a.add(null,h)}),this},e.revert=function(i){this.kill(i||{})},e.kill=function(i){this.contexts.forEach(function(n){return n.kill(i,!0)})},r})(),Wu={registerPlugin:function(){for(var e=arguments.length,t=new Array(e),i=0;i<e;i++)t[i]=arguments[i];t.forEach(function(n){return zg(n)})},timeline:function(e){return new Ki(e)},getTweensOf:function(e,t){return jt.getTweensOf(e,t)},getProperty:function(e,t,i,n){wi(e)&&(e=lr(e)[0]);var s=Ls(e||{}).get,a=i?wg:Eg;return i==="native"&&(i=""),e&&(t?a((wn[t]&&wn[t].get||s)(e,t,i,n)):function(o,l,c){return a((wn[o]&&wn[o].get||s)(e,o,l,c))})},quickSetter:function(e,t,i){if(e=lr(e),e.length>1){var n=e.map(function(u){return Qi.quickSetter(u,t,i)}),s=n.length;return function(u){for(var h=s;h--;)n[h](u)}}e=e[0]||{};var a=wn[t],o=Ls(e),l=o.harness&&(o.harness.aliases||{})[t]||t,c=a?function(u){var h=new a;ja._pt=0,h.init(e,i?u+i:u,ja,0,[e]),h.render(1,h),ja._pt&&$p(1,ja)}:o.set(e,l);return a?c:function(u){return c(e,l,i?u+i:u,o,1)}},quickTo:function(e,t,i){var n,s=Qi.to(e,Gn((n={},n[t]="+=0.1",n.paused=!0,n.stagger=0,n),i||{})),a=function(l,c,u){return s.resetTo(t,l,c,u)};return a.tween=s,a},isTweening:function(e){return jt.getTweensOf(e,!0).length>0},defaults:function(e){return e&&e.ease&&(e.ease=ua(e.ease,wl.ease)),hg(wl,e||{})},config:function(e){return hg(Cn,e||{})},registerEffect:function(e){var t=e.name,i=e.effect,n=e.plugins,s=e.defaults,a=e.extendTimeline;(n||"").split(",").forEach(function(o){return o&&!wn[o]&&!Hn[o]&&Al(t+" effect requires "+o+" plugin.")}),xp[t]=function(o,l,c){return i(lr(o),Gn(l||{},s),c)},a&&(Ki.prototype[t]=function(o,l,c){return this.add(xp[t](o,Or(l)?l:(c=l)&&{},this),c)})},registerEase:function(e,t){At[e]=ua(t)},parseEase:function(e,t){return arguments.length?ua(e,t):At},getById:function(e){return jt.getById(e)},exportRoot:function(e,t){e===void 0&&(e={});var i=new Ki(e),n,s;for(i.smoothChildTiming=Rn(e.smoothChildTiming),jt.remove(i),i._dp=0,i._time=i._tTime=jt._time,n=jt._first;n;)s=n._next,(t||!(!n._dur&&n instanceof hi&&n.vars.onComplete===n._targets[0]))&&Ur(i,n,n._start-n._delay),n=s;return Ur(jt,i,0),i},context:function(e,t){return e?new qg(e,t):Yt},matchMedia:function(e){return new V1(e)},matchMediaRefresh:function(){return ha.forEach(function(e){var t=e.conditions,i,n;for(n in t)t[n]&&(t[n]=!1,i=1);i&&e.revert()})||Il()},addEventListener:function(e,t){var i=Ou[e]||(Ou[e]=[]);~i.indexOf(t)||i.push(t)},removeEventListener:function(e,t){var i=Ou[e],n=i&&i.indexOf(t);n>=0&&i.splice(n,1)},utils:{wrap:y1,wrapYoyo:M1,distribute:Lg,random:Fg,snap:Ng,normalize:v1,getUnit:Vi,clamp:m1,splitColor:kg,toArray:lr,selector:Cp,mapRange:Og,pipe:_1,unitize:x1,interpolate:S1,shuffle:Dg},install:Mg,effects:xp,ticker:An,updateRoot:Ki.updateRoot,plugins:wn,globalTimeline:jt,core:{PropTween:fn,globals:Sg,Tween:hi,Timeline:Ki,Animation:Pl,getCache:Ls,_removeLinkedListItem:Yu,reverting:function(){return Gi},context:function(e){return e&&Yt&&(Yt.data.push(e),e._ctx=Yt),Yt},suppressOverwrites:function(e){return Dp=e}}};dn("to,from,fromTo,delayedCall,set,killTweensOf",function(r){return Wu[r]=hi[r]});An.add(Ki.updateRoot);ja=Wu.to({},{duration:0});var W1=function(e,t){for(var i=e._pt;i&&i.p!==t&&i.op!==t&&i.fp!==t;)i=i._next;return i},X1=function(e,t){var i=e._targets,n,s,a;for(n in t)for(s=i.length;s--;)a=e._ptLookup[s][n],a&&(a=a.d)&&(a._pt&&(a=W1(a,n)),a&&a.modifier&&a.modifier(t[n],e,i[s],n))},bp=function(e,t){return{name:e,headless:1,rawVars:1,init:function(n,s,a){a._onInit=function(o){var l,c;if(wi(s)&&(l={},dn(s,function(u){return l[u]=1}),s=l),t){l={};for(c in s)l[c]=t(s[c]);s=l}X1(o,s)}}}},Qi=Wu.registerPlugin({name:"attr",init:function(e,t,i,n,s){var a,o,l;this.tween=i;for(a in t)l=e.getAttribute(a)||"",o=this.add(e,"setAttribute",(l||0)+"",t[a],n,s,0,0,a),o.op=a,o.b=l,this._props.push(a)},render:function(e,t){for(var i=t._pt;i;)Gi?i.set(i.t,i.p,i.b,i):i.r(e,i.d),i=i._next}},{name:"endArray",headless:1,init:function(e,t){for(var i=t.length;i--;)this.add(e,i,e[i]||0,t[i],0,0,0,0,0,1)}},bp("roundProps",Pp),bp("modifiers"),bp("snap",Ng))||Wu;hi.version=Ki.version=Qi.version="3.15.1";yg=1;Lp()&&io();var q1=At.Power0,Y1=At.Power1,Z1=At.Power2,$1=At.Power3,J1=At.Power4,K1=At.Linear,j1=At.Quad,Q1=At.Cubic,eM=At.Quart,tM=At.Quint,iM=At.Strong,nM=At.Elastic,rM=At.Back,sM=At.SteppedEase,aM=At.Bounce,oM=At.Sine,lM=At.Expo,cM=At.Circ;var Yg,Us,so,im,xa,uM,Zg,nm,hM=function(){return typeof window<"u"},ts={},_a=180/Math.PI,ao=Math.PI/180,ro=Math.atan2,$g=1e8,rm=/([A-Z])/g,dM=/(left|right|width|margin|padding|x)/i,fM=/[\s,\(]\S/,Br={autoAlpha:"opacity,visibility",scale:"scaleX,scaleY",alpha:"opacity"},jp=function(e,t){return t.set(t.t,t.p,Math.round((t.s+t.c*e)*1e4)/1e4+t.u,t)},pM=function(e,t){return t.set(t.t,t.p,e===1?t.e:Math.round((t.s+t.c*e)*1e4)/1e4+t.u,t)},mM=function(e,t){return t.set(t.t,t.p,e?Math.round((t.s+t.c*e)*1e4)/1e4+t.u:t.b,t)},gM=function(e,t){return t.set(t.t,t.p,e===1?t.e:e?Math.round((t.s+t.c*e)*1e4)/1e4+t.u:t.b,t)},_M=function(e,t){var i=t.s+t.c*e;t.set(t.t,t.p,~~(i+(i<0?-.5:.5))+t.u,t)},n_=function(e,t){return t.set(t.t,t.p,e?t.e:t.b,t)},r_=function(e,t){return t.set(t.t,t.p,e!==1?t.b:t.e,t)},xM=function(e,t,i){return e.style[t]=i},vM=function(e,t,i){return e.style.setProperty(t,i)},yM=function(e,t,i){return e._gsap[t]=i},MM=function(e,t,i){return e._gsap.scaleX=e._gsap.scaleY=i},SM=function(e,t,i,n,s){var a=e._gsap;a.scaleX=a.scaleY=i,a.renderTransform(s,a)},bM=function(e,t,i,n,s){var a=e._gsap;a[t]=i,a.renderTransform(s,a)},Qt="transform",Pn=Qt+"Origin",TM=function r(e,t){var i=this,n=this.target,s=n.style,a=n._gsap;if(e in ts&&s){if(this.tfm=this.tfm||{},e!=="transform")e=Br[e]||e,~e.indexOf(",")?e.split(",").forEach(function(o){return i.tfm[o]=es(n,o)}):this.tfm[e]=a.x?a[e]:es(n,e),e===Pn&&(this.tfm.zOrigin=a.zOrigin);else return Br.transform.split(",").forEach(function(o){return r.call(i,o,t)});if(this.props.indexOf(Qt)>=0)return;a.svg&&(this.svgo=n.getAttribute("data-svg-origin"),this.props.push(Pn,t,"")),e=Qt}(s||t)&&this.props.push(e,t,s[e])},s_=function(e){e.translate&&(e.removeProperty("translate"),e.removeProperty("scale"),e.removeProperty("rotate"))},EM=function(){var e=this.props,t=this.target,i=t.style,n=t._gsap,s,a;for(s=0;s<e.length;s+=3)e[s+1]?e[s+1]===2?t[e[s]](e[s+2]):t[e[s]]=e[s+2]:e[s+2]?i[e[s]]=e[s+2]:i.removeProperty(e[s].substr(0,2)==="--"?e[s]:e[s].replace(rm,"-$1").toLowerCase());if(this.tfm){for(a in this.tfm)n[a]=this.tfm[a];n.svg&&(n.renderTransform(),t.setAttribute("data-svg-origin",this.svgo||"")),s=nm(),(!s||!s.isStart)&&!i[Qt]&&(s_(i),n.zOrigin&&i[Pn]&&(i[Pn]+=" "+n.zOrigin+"px",n.zOrigin=0,n.renderTransform()),n.uncache=1)}},a_=function(e,t){var i={target:e,props:[],revert:EM,save:TM};return e._gsap||Qi.core.getCache(e),t&&e.style&&e.nodeType&&t.split(",").forEach(function(n){return i.save(n)}),i},o_,Qp=function(e,t){var i=Us.createElementNS?Us.createElementNS((t||"http://www.w3.org/1999/xhtml").replace(/^https/,"http"),e):Us.createElement(e);return i&&i.style?i:Us.createElement(e)},Vn=function r(e,t,i){var n=getComputedStyle(e);return n[t]||n.getPropertyValue(t.replace(rm,"-$1").toLowerCase())||n.getPropertyValue(t)||!i&&r(e,oo(t)||t,1)||""},Jg="O,Moz,ms,Ms,Webkit".split(","),oo=function(e,t,i){var n=t||xa,s=n.style,a=5;if(e in s&&!i)return e;for(e=e.charAt(0).toUpperCase()+e.substr(1);a--&&!(Jg[a]+e in s););return a<0?null:(a===3?"ms":a>=0?Jg[a]:"")+e},em=function(){hM()&&window.document&&(Yg=window,Us=Yg.document,so=Us.documentElement,xa=Qp("div")||{style:{}},uM=Qp("div"),Qt=oo(Qt),Pn=Qt+"Origin",xa.style.cssText="border-width:0;line-height:0;position:absolute;padding:0",o_=!!oo("perspective"),nm=Qi.core.reverting,im=1)},Kg=function(e){var t=e.ownerSVGElement,i=Qp("svg",t&&t.getAttribute("xmlns")||"http://www.w3.org/2000/svg"),n=e.cloneNode(!0),s;n.style.display="block",i.appendChild(n),so.appendChild(i);try{s=n.getBBox()}catch{}return i.removeChild(n),so.removeChild(i),s},jg=function(e,t){for(var i=t.length;i--;)if(e.hasAttribute(t[i]))return e.getAttribute(t[i])},l_=function(e){var t,i;try{t=e.getBBox()}catch{t=Kg(e),i=1}return t&&(t.width||t.height)||i||(t=Kg(e)),t&&!t.width&&!t.x&&!t.y?{x:+jg(e,["x","cx","x1"])||0,y:+jg(e,["y","cy","y1"])||0,width:0,height:0}:t},c_=function(e){return!!(e.getCTM&&(!e.parentNode||e.ownerSVGElement)&&l_(e))},Bs=function(e,t){if(t){var i=e.style,n;t in ts&&t!==Pn&&(t=Qt),i.removeProperty?(n=t.substr(0,2),(n==="ms"||t.substr(0,6)==="webkit")&&(t="-"+t),i.removeProperty(n==="--"?t:t.replace(rm,"-$1").toLowerCase())):i.removeAttribute(t)}},Os=function(e,t,i,n,s,a){var o=new fn(e._pt,t,i,0,1,a?r_:n_);return e._pt=o,o.b=n,o.e=s,e._props.push(i),o},Qg={deg:1,rad:1,turn:1},wM={grid:1,flex:1},zs=function r(e,t,i,n){var s=parseFloat(i)||0,a=(i+"").trim().substr((s+"").length)||"px",o=xa.style,l=dM.test(t),c=e.tagName.toLowerCase()==="svg",u=(c?"client":"offset")+(l?"Width":"Height"),h=100,f=n==="px",d=n==="%",p,g,m,_;if(n===a||!s||Qg[n]||Qg[a])return s;if(a!=="px"&&!f&&(s=r(e,t,i,"px")),_=e.getCTM&&c_(e),(d||a==="%")&&(ts[t]||~t.indexOf("adius")))return p=_?e.getBBox()[l?"width":"height"]:e[u],oi(d?s/p*h:s/100*p);if(o[l?"width":"height"]=h+(f?a:n),g=n!=="rem"&&~t.indexOf("adius")||n==="em"&&e.appendChild&&!c?e:e.parentNode,_&&(g=(e.ownerSVGElement||{}).parentNode),(!g||g===Us||!g.appendChild)&&(g=Us.body),m=g._gsap,m&&d&&m.width&&l&&m.time===An.time&&!m.uncache)return oi(s/m.width*h);if(d&&(t==="height"||t==="width")){var v=e.style[t];e.style[t]=h+n,p=e[u],v?e.style[t]=v:Bs(e,t)}else(d||a==="%")&&!wM[Vn(g,"display")]&&(o.position=Vn(e,"position")),g===e&&(o.position="static"),g.appendChild(xa),p=xa[u],g.removeChild(xa),o.position="absolute";return l&&d&&(m=Ls(g),m.time=An.time,m.width=g[u]),oi(f?p*s/h:p&&s?h/p*s:0)},es=function(e,t,i,n){var s;return im||em(),t in Br&&t!=="transform"&&(t=Br[t],~t.indexOf(",")&&(t=t.split(",")[0])),ts[t]&&t!=="transform"?(s=Fl(e,n),s=t!=="transformOrigin"?s[t]:s.svg?s.origin:ju(Vn(e,Pn))+" "+s.zOrigin+"px"):(s=e.style[t],(!s||s==="auto"||n||~(s+"").indexOf("calc("))&&(s=Ku[t]&&Ku[t](e,t,i)||Vn(e,t)||kp(e,t)||(t==="opacity"?1:0))),i&&!~(s+"").trim().indexOf(" ")?zs(e,t,s,i)+i:s},AM=function(e,t,i,n){if(!i||i==="none"){var s=oo(t,e,1),a=s&&Vn(e,s,1);a&&a!==i?(t=s,i=a):t==="borderColor"&&(i=Vn(e,"borderTopColor"))}var o=new fn(this._pt,e.style,t,0,1,Zp),l=0,c=0,u,h,f,d,p,g,m,_,v,M,y,b;if(o.b=i,o.e=n,i+="",n+="",n.substring(0,6)==="var(--"&&(n=Vn(e,n.substring(4,n.indexOf(")")))),n==="auto"&&(g=e.style[t],e.style[t]=n,n=Vn(e,t)||n,g?e.style[t]=g:Bs(e,t)),u=[i,n],Gp(u),i=u[0],n=u[1],f=i.match(da)||[],b=n.match(da)||[],b.length){for(;h=da.exec(n);)m=h[0],v=n.substring(l,h.index),p?p=(p+1)%5:(v.substr(-5)==="rgba("||v.substr(-5)==="hsla(")&&(p=1),m!==(g=f[c++]||"")&&(d=parseFloat(g)||0,y=g.substr((d+"").length),m.charAt(1)==="="&&(m=fa(d,m)+y),_=parseFloat(m),M=m.substr((_+"").length),l=da.lastIndex-M.length,M||(M=M||Cn.units[t]||y,l===n.length&&(n+=M,o.e+=M)),y!==M&&(d=zs(e,t,g,M)||0),o._pt={_next:o._pt,p:v||c===1?v:",",s:d,c:_-d,m:p&&p<4||t==="zIndex"?Math.round:0});o.c=l<n.length?n.substring(l,n.length):""}else o.r=t==="display"&&n==="none"?r_:n_;return Fp.test(n)&&(o.e=0),this._pt=o,o},e_={top:"0%",bottom:"100%",left:"0%",right:"100%",center:"50%"},RM=function(e){var t=e.split(" "),i=t[0],n=t[1]||"50%";return(i==="top"||i==="bottom"||n==="left"||n==="right")&&(e=i,i=n,n=e),t[0]=e_[i]||i,t[1]=e_[n]||n,t.join(" ")},CM=function(e,t){if(t.tween&&t.tween._time===t.tween._dur){var i=t.t,n=i.style,s=t.u,a=i._gsap,o,l,c;if(s==="all"||s===!0)n.cssText="",l=1;else for(s=s.split(","),c=s.length;--c>-1;)o=s[c],ts[o]&&(l=1,o=o==="transformOrigin"?Pn:Qt),Bs(i,o);l&&(Bs(i,Qt),a&&(a.svg&&i.removeAttribute("transform"),n.scale=n.rotate=n.translate="none",Fl(i,1),a.uncache=1,s_(n)))}},Ku={clearProps:function(e,t,i,n,s){if(s.data!=="isFromStart"){var a=e._pt=new fn(e._pt,t,i,0,0,CM);return a.u=n,a.pr=-10,a.tween=s,e._props.push(i),1}}},Nl=[1,0,0,1,0,0],u_={},h_=function(e){return e==="matrix(1, 0, 0, 1, 0, 0)"||e==="none"||!e},t_=function(e){var t=Vn(e,Qt);return h_(t)?Nl:t.substr(7).match(Np).map(oi)},sm=function(e,t){var i=e._gsap||Ls(e),n=e.style,s=t_(e),a,o,l,c;return i.svg&&e.getAttribute("transform")?(l=e.transform.baseVal.consolidate().matrix,s=[l.a,l.b,l.c,l.d,l.e,l.f],s.join(",")==="1,0,0,1,0,0"?Nl:s):(s===Nl&&!e.offsetParent&&e!==so&&!i.svg&&(l=n.display,n.display="block",a=e.parentNode,(!a||!e.offsetParent&&!e.getBoundingClientRect().width)&&(c=1,o=e.nextElementSibling,so.appendChild(e)),s=t_(e),l?n.display=l:Bs(e,"display"),c&&(o?a.insertBefore(e,o):a?a.appendChild(e):so.removeChild(e))),t&&s.length>6?[s[0],s[1],s[4],s[5],s[12],s[13]]:s)},tm=function(e,t,i,n,s,a){var o=e._gsap,l=s||sm(e,!0),c=o.xOrigin||0,u=o.yOrigin||0,h=o.xOffset||0,f=o.yOffset||0,d=l[0],p=l[1],g=l[2],m=l[3],_=l[4],v=l[5],M=t.split(" "),y=parseFloat(M[0])||0,b=parseFloat(M[1])||0,T,x,S,I;i?l!==Nl&&(x=d*m-p*g)&&(S=y*(m/x)+b*(-g/x)+(g*v-m*_)/x,I=y*(-p/x)+b*(d/x)-(d*v-p*_)/x,y=S,b=I):(T=l_(e),y=T.x+(~M[0].indexOf("%")?y/100*T.width:y),b=T.y+(~(M[1]||M[0]).indexOf("%")?b/100*T.height:b)),n||n!==!1&&o.smooth?(_=y-c,v=b-u,o.xOffset=h+(_*d+v*g)-_,o.yOffset=f+(_*p+v*m)-v):o.xOffset=o.yOffset=0,o.xOrigin=y,o.yOrigin=b,o.smooth=!!n,o.origin=t,o.originIsAbsolute=!!i,e.style[Pn]="0px 0px",a&&(Os(a,o,"xOrigin",c,y),Os(a,o,"yOrigin",u,b),Os(a,o,"xOffset",h,o.xOffset),Os(a,o,"yOffset",f,o.yOffset)),e.setAttribute("data-svg-origin",y+" "+b)},Fl=function(e,t){var i=e._gsap||new Vp(e);if("x"in i&&!t&&!i.uncache)return i;var n=e.style,s=i.scaleX<0,a="px",o="deg",l=getComputedStyle(e),c=Vn(e,Pn)||"0",u,h,f,d,p,g,m,_,v,M,y,b,T,x,S,I,A,D,L,O,P,B,G,U,K,k,C,W,ie,xe,X,de;return u=h=f=g=m=_=v=M=y=0,d=p=1,i.svg=!!(e.getCTM&&c_(e)),l.translate&&((l.translate!=="none"||l.scale!=="none"||l.rotate!=="none")&&(n[Qt]=(l.translate!=="none"?"translate3d("+(l.translate+" 0 0").split(" ").slice(0,3).join(", ")+") ":"")+(l.rotate!=="none"?"rotate("+l.rotate+") ":"")+(l.scale!=="none"?"scale("+l.scale.split(" ").join(",")+") ":"")+(l[Qt]!=="none"?l[Qt]:"")),n.scale=n.rotate=n.translate="none"),x=sm(e,i.svg),i.svg&&(i.uncache?(K=e.getBBox(),c=i.xOrigin-K.x+"px "+(i.yOrigin-K.y)+"px",U=""):U=!t&&e.getAttribute("data-svg-origin"),tm(e,U||c,!!U||i.originIsAbsolute,i.smooth!==!1,x)),b=i.xOrigin||0,T=i.yOrigin||0,x!==Nl&&(D=x[0],L=x[1],O=x[2],P=x[3],u=B=x[4],h=G=x[5],x.length===6?(d=Math.sqrt(D*D+L*L),p=Math.sqrt(P*P+O*O),g=D||L?ro(L,D)*_a:0,v=O||P?ro(O,P)*_a+g:0,v&&(p*=Math.abs(Math.cos(v*ao))),i.svg&&(u-=b-(b*D+T*O),h-=T-(b*L+T*P))):(de=x[6],xe=x[7],C=x[8],W=x[9],ie=x[10],X=x[11],u=x[12],h=x[13],f=x[14],S=ro(de,ie),m=S*_a,S&&(I=Math.cos(-S),A=Math.sin(-S),U=B*I+C*A,K=G*I+W*A,k=de*I+ie*A,C=B*-A+C*I,W=G*-A+W*I,ie=de*-A+ie*I,X=xe*-A+X*I,B=U,G=K,de=k),S=ro(-O,ie),_=S*_a,S&&(I=Math.cos(-S),A=Math.sin(-S),U=D*I-C*A,K=L*I-W*A,k=O*I-ie*A,X=P*A+X*I,D=U,L=K,O=k),S=ro(L,D),g=S*_a,S&&(I=Math.cos(S),A=Math.sin(S),U=D*I+L*A,K=B*I+G*A,L=L*I-D*A,G=G*I-B*A,D=U,B=K),m&&Math.abs(m)+Math.abs(g)>359.9&&(m=g=0,_=180-_),d=oi(Math.sqrt(D*D+L*L+O*O)),p=oi(Math.sqrt(G*G+de*de)),S=ro(B,G),v=Math.abs(S)>2e-4?S*_a:0,y=X?1/(X<0?-X:X):0),i.svg&&(U=e.getAttribute("transform"),i.forceCSS=e.setAttribute("transform","")||!h_(Vn(e,Qt)),U&&e.setAttribute("transform",U))),Math.abs(v)>90&&Math.abs(v)<270&&(s?(d*=-1,v+=g<=0?180:-180,g+=g<=0?180:-180):(p*=-1,v+=v<=0?180:-180)),t=t||i.uncache,i.x=u-((i.xPercent=u&&(!t&&i.xPercent||(Math.round(e.offsetWidth/2)===Math.round(-u)?-50:0)))?e.offsetWidth*i.xPercent/100:0)+a,i.y=h-((i.yPercent=h&&(!t&&i.yPercent||(Math.round(e.offsetHeight/2)===Math.round(-h)?-50:0)))?e.offsetHeight*i.yPercent/100:0)+a,i.z=f+a,i.scaleX=oi(d),i.scaleY=oi(p),i.rotation=oi(g)+o,i.rotationX=oi(m)+o,i.rotationY=oi(_)+o,i.skewX=v+o,i.skewY=M+o,i.transformPerspective=y+a,(i.zOrigin=parseFloat(c.split(" ")[2])||!t&&i.zOrigin||0)&&(n[Pn]=ju(c)),i.xOffset=i.yOffset=0,i.force3D=Cn.force3D,i.renderTransform=i.svg?IM:o_?d_:PM,i.uncache=0,i},ju=function(e){return(e=e.split(" "))[0]+" "+e[1]},Kp=function(e,t,i){var n=Vi(t);return oi(parseFloat(t)+parseFloat(zs(e,"x",i+"px",n)))+n},PM=function(e,t){t.z="0px",t.rotationY=t.rotationX="0deg",t.force3D=0,d_(e,t)},ma="0deg",Ll="0px",ga=") ",d_=function(e,t){var i=t||this,n=i.xPercent,s=i.yPercent,a=i.x,o=i.y,l=i.z,c=i.rotation,u=i.rotationY,h=i.rotationX,f=i.skewX,d=i.skewY,p=i.scaleX,g=i.scaleY,m=i.transformPerspective,_=i.force3D,v=i.target,M=i.zOrigin,y="",b=_==="auto"&&e&&e!==1||_===!0;if(M&&(h!==ma||u!==ma)){var T=parseFloat(u)*ao,x=Math.sin(T),S=Math.cos(T),I;T=parseFloat(h)*ao,I=Math.cos(T),a=Kp(v,a,x*I*-M),o=Kp(v,o,-Math.sin(T)*-M),l=Kp(v,l,S*I*-M+M)}m!==Ll&&(y+="perspective("+m+ga),(n||s)&&(y+="translate("+n+"%, "+s+"%) "),(b||a!==Ll||o!==Ll||l!==Ll)&&(y+=l!==Ll||b?"translate3d("+a+", "+o+", "+l+") ":"translate("+a+", "+o+ga),c!==ma&&(y+="rotate("+c+ga),u!==ma&&(y+="rotateY("+u+ga),h!==ma&&(y+="rotateX("+h+ga),(f!==ma||d!==ma)&&(y+="skew("+f+", "+d+ga),(p!==1||g!==1)&&(y+="scale("+p+", "+g+ga),v.style[Qt]=y||"translate(0, 0)"},IM=function(e,t){var i=t||this,n=i.xPercent,s=i.yPercent,a=i.x,o=i.y,l=i.rotation,c=i.skewX,u=i.skewY,h=i.scaleX,f=i.scaleY,d=i.target,p=i.xOrigin,g=i.yOrigin,m=i.xOffset,_=i.yOffset,v=i.forceCSS,M=parseFloat(a),y=parseFloat(o),b,T,x,S,I;l=parseFloat(l),c=parseFloat(c),u=parseFloat(u),u&&(u=parseFloat(u),c+=u,l+=u),l||c?(l*=ao,c*=ao,b=Math.cos(l)*h,T=Math.sin(l)*h,x=Math.sin(l-c)*-f,S=Math.cos(l-c)*f,c&&(u*=ao,I=Math.tan(c-u),I=Math.sqrt(1+I*I),x*=I,S*=I,u&&(I=Math.tan(u),I=Math.sqrt(1+I*I),b*=I,T*=I)),b=oi(b),T=oi(T),x=oi(x),S=oi(S)):(b=h,S=f,T=x=0),(M&&!~(a+"").indexOf("px")||y&&!~(o+"").indexOf("px"))&&(M=zs(d,"x",a,"px"),y=zs(d,"y",o,"px")),(p||g||m||_)&&(M=oi(M+p-(p*b+g*x)+m),y=oi(y+g-(p*T+g*S)+_)),(n||s)&&(I=d.getBBox(),M=oi(M+n/100*I.width),y=oi(y+s/100*I.height)),I="matrix("+b+","+T+","+x+","+S+","+M+","+y+")",d.setAttribute("transform",I),v&&(d.style[Qt]=I)},DM=function(e,t,i,n,s){var a=360,o=wi(s),l=parseFloat(s)*(o&&~s.indexOf("rad")?_a:1),c=l-n,u=n+c+"deg",h,f;return o&&(h=s.split("_")[1],h==="short"&&(c%=a,c!==c%(a/2)&&(c+=c<0?a:-a)),h==="cw"&&c<0?c=(c+a*$g)%a-~~(c/a)*a:h==="ccw"&&c>0&&(c=(c-a*$g)%a-~~(c/a)*a)),e._pt=f=new fn(e._pt,t,i,n,c,pM),f.e=u,f.u="deg",e._props.push(i),f},i_=function(e,t){for(var i in t)e[i]=t[i];return e},LM=function(e,t,i){var n=i_({},i._gsap),s="perspective,force3D,transformOrigin,svgOrigin",a=i.style,o,l,c,u,h,f,d,p;n.svg?(c=i.getAttribute("transform"),i.setAttribute("transform",""),a[Qt]=t,o=Fl(i,1),Bs(i,Qt),i.setAttribute("transform",c)):(c=getComputedStyle(i)[Qt],a[Qt]=t,o=Fl(i,1),a[Qt]=c);for(l in ts)c=n[l],u=o[l],c!==u&&s.indexOf(l)<0&&(d=Vi(c),p=Vi(u),h=d!==p?zs(i,l,c,p):parseFloat(c),f=parseFloat(u),e._pt=new fn(e._pt,o,l,h,f-h,jp),e._pt.u=p||0,e._props.push(l));i_(o,n)};dn("padding,margin,Width,Radius",function(r,e){var t="Top",i="Right",n="Bottom",s="Left",a=(e<3?[t,i,n,s]:[t+s,t+i,n+i,n+s]).map(function(o){return e<2?r+o:"border"+o+r});Ku[e>1?"border"+r:r]=function(o,l,c,u,h){var f,d;if(arguments.length<4)return f=a.map(function(p){return es(o,p,c)}),d=f.join(" "),d.split(f[0]).length===5?f[0]:d;f=(u+"").split(" "),d={},a.forEach(function(p,g){return d[p]=f[g]=f[g]||f[(g-1)/2|0]}),o.init(l,d,h)}});var am={name:"css",register:em,targetTest:function(e){return e.style&&e.nodeType},init:function(e,t,i,n,s){var a=this._props,o=e.style,l=i.vars.startAt,c,u,h,f,d,p,g,m,_,v,M,y,b,T,x,S,I;im||em(),this.styles=this.styles||a_(e),S=this.styles.props,this.tween=i;for(g in t)if(g!=="autoRound"&&(u=t[g],!(wn[g]&&Xp(g,t,i,n,e,s)))){if(d=typeof u,p=Ku[g],d==="function"&&(u=u.call(i,n,e,s),d=typeof u),d==="string"&&~u.indexOf("random(")&&(u=no(u)),p)p(this,e,g,u,i)&&(x=1);else if(g.substr(0,2)==="--")c=(getComputedStyle(e).getPropertyValue(g)+"").trim(),u+="",jr.lastIndex=0,jr.test(c)||(m=Vi(c),_=Vi(u),_?m!==_&&(c=zs(e,g,c,_)+_):m&&(u+=m)),this.add(o,"setProperty",c,u,n,s,0,0,g),a.push(g),S.push(g,0,o[g]);else if(d!=="undefined"){if(l&&g in l?(c=typeof l[g]=="function"?l[g].call(i,n,e,s):l[g],wi(c)&&~c.indexOf("random(")&&(c=no(c)),Vi(c+"")||c==="auto"||(c+=Cn.units[g]||Vi(es(e,g))||""),(c+"").charAt(1)==="="&&(c=es(e,g))):c=es(e,g),f=parseFloat(c),v=d==="string"&&u.charAt(1)==="="&&u.substr(0,2),v&&(u=u.substr(2)),h=parseFloat(u),g in Br&&(g==="autoAlpha"&&(f===1&&es(e,"visibility")==="hidden"&&h&&(f=0),S.push("visibility",0,o.visibility),Os(this,o,"visibility",f?"inherit":"hidden",h?"inherit":"hidden",!h)),g!=="scale"&&g!=="transform"&&(g=Br[g],~g.indexOf(",")&&(g=g.split(",")[0]))),M=g in ts,M){if(this.styles.save(g),I=u,d==="string"&&u.substring(0,6)==="var(--"){if(u=Vn(e,u.substring(4,u.indexOf(")"))),u.substring(0,5)==="calc("){var A=e.style.perspective;e.style.perspective=u,u=Vn(e,"perspective"),A?e.style.perspective=A:Bs(e,"perspective")}h=parseFloat(u)}if(y||(b=e._gsap,b.renderTransform&&!t.parseTransform||Fl(e,t.parseTransform),T=t.smoothOrigin!==!1&&b.smooth,y=this._pt=new fn(this._pt,o,Qt,0,1,b.renderTransform,b,0,-1),y.dep=1),g==="scale")this._pt=new fn(this._pt,b,"scaleY",b.scaleY,(v?fa(b.scaleY,v+h):h)-b.scaleY||0,jp),this._pt.u=0,a.push("scaleY",g),g+="X";else if(g==="transformOrigin"){S.push(Pn,0,o[Pn]),u=RM(u),b.svg?tm(e,u,0,T,0,this):(_=parseFloat(u.split(" ")[2])||0,_!==b.zOrigin&&Os(this,b,"zOrigin",b.zOrigin,_),Os(this,o,g,ju(c),ju(u)));continue}else if(g==="svgOrigin"){tm(e,u,1,T,0,this);continue}else if(g in u_){DM(this,b,g,f,v?fa(f,v+u):u);continue}else if(g==="smoothOrigin"){Os(this,b,"smooth",b.smooth,u);continue}else if(g==="force3D"){b[g]=u;continue}else if(g==="transform"){LM(this,u,e);continue}}else g in o||(g=oo(g)||g);if(M||(h||h===0)&&(f||f===0)&&!fM.test(u)&&g in o)m=(c+"").substr((f+"").length),h||(h=0),_=Vi(u)||(g in Cn.units?Cn.units[g]:m),m!==_&&(f=zs(e,g,c,_)),this._pt=new fn(this._pt,M?b:o,g,f,(v?fa(f,v+h):h)-f,!M&&(_==="px"||g==="zIndex")&&t.autoRound!==!1?_M:jp),this._pt.u=_||0,M&&I!==u?(this._pt.b=c,this._pt.e=I,this._pt.r=gM):m!==_&&_!=="%"&&(this._pt.b=c,this._pt.r=mM);else if(g in o)AM.call(this,e,g,c,v?v+u:u);else if(g in e)this.add(e,g,c||e[g],v?v+u:u,n,s);else if(g!=="parseTransform"){qu(g,u);continue}M||(g in o?S.push(g,0,o[g]):typeof e[g]=="function"?S.push(g,2,e[g]()):S.push(g,1,c||e[g])),a.push(g)}}x&&Jp(this)},render:function(e,t){if(t.tween._time||!nm())for(var i=t._pt;i;)i.r(e,i.d),i=i._next;else t.styles.revert()},get:es,aliases:Br,getSetter:function(e,t,i){var n=Br[t];return n&&n.indexOf(",")<0&&(t=n),t in ts&&t!==Pn&&(e._gsap.x||es(e,"x"))?i&&Zg===i?t==="scale"?MM:yM:(Zg=i||{})&&(t==="scale"?SM:bM):e.style&&!Xu(e.style[t])?xM:~t.indexOf("-")?vM:Ju(e,t)},core:{_removeProperty:Bs,_getMatrix:sm}};Qi.utils.checkPrefix=oo;Qi.core.getStyleSaver=a_;(function(r,e,t,i){var n=dn(r+","+e+","+t,function(s){ts[s]=1});dn(e,function(s){Cn.units[s]="deg",u_[s]=1}),Br[n[13]]=r+","+e,dn(i,function(s){var a=s.split(":");Br[a[1]]=n[a[0]]})})("x,y,z,scale,scaleX,scaleY,xPercent,yPercent","rotation,rotationX,rotationY,skewX,skewY","transform,transformOrigin,svgOrigin,force3D,smoothOrigin,transformPerspective","0:translateX,1:translateY,2:translateZ,8:rotate,8:rotationZ,8:rotateZ,9:rotateX,10:rotateY");dn("x,y,z,top,right,bottom,left,width,height,fontSize,padding,margin,perspective",function(r){Cn.units[r]="px"});Qi.registerPlugin(am);var Qu=Qi.registerPlugin(am)||Qi,X2=Qu.core.Tween;function f_(r,e){for(var t=0;t<e.length;t++){var i=e[t];i.enumerable=i.enumerable||!1,i.configurable=!0,"value"in i&&(i.writable=!0),Object.defineProperty(r,i.key,i)}}function NM(r,e,t){return e&&f_(r.prototype,e),t&&f_(r,t),r}var Wi,ih,FM,In,ks,Hs,co,m_,va,uo,g_,is,yr,__,x_=function(){return Wi||typeof window<"u"&&(Wi=window.gsap)&&Wi.registerPlugin&&Wi},v_=1,lo=[],ft=[],Mr=[],Ol=Date.now,om=function(e,t){return t},UM=function(){var e=uo.core,t=e.bridge||{},i=e._scrollers,n=e._proxies;i.push.apply(i,ft),n.push.apply(n,Mr),ft=i,Mr=n,om=function(a,o){return t[a](o)}},rs=function(e,t){return~Mr.indexOf(e)&&Mr[Mr.indexOf(e)+1][t]},Bl=function(e){return!!~g_.indexOf(e)},mn=function(e,t,i,n,s){return e.addEventListener(t,i,{passive:n!==!1,capture:!!s})},pn=function(e,t,i,n){return e.removeEventListener(t,i,!!n)},eh="scrollLeft",th="scrollTop",lm=function(){return is&&is.isPressed||ft.cache++},nh=function(e,t){var i=function n(s){if(s||s===0){v_&&In.history.scrollRestoration!=="manual"&&(In.history.scrollRestoration="manual");var a=is&&is.isPressed;s=n.v=Math.round(s)||(is&&is.iOS?1:0),e(s),n.cacheID=ft.cache,a&&om("ss",s)}else(t||ft.cache!==n.cacheID||om("ref"))&&(n.cacheID=ft.cache,n.v=e());return n.v+n.offset};return i.offset=0,e&&i},en={s:eh,p:"left",p2:"Left",os:"right",os2:"Right",d:"width",d2:"Width",a:"x",sc:nh(function(r){return arguments.length?In.scrollTo(r,xi.sc()):In.pageXOffset||ks[eh]||Hs[eh]||co[eh]||0})},xi={s:th,p:"top",p2:"Top",os:"bottom",os2:"Bottom",d:"height",d2:"Height",a:"y",op:en,sc:nh(function(r){return arguments.length?In.scrollTo(en.sc(),r):In.pageYOffset||ks[th]||Hs[th]||co[th]||0})},gn=function(e,t){return(t&&t._ctx&&t._ctx.selector||Wi.utils.toArray)(e)[0]||(typeof e=="string"&&Wi.config().nullTargetWarn!==!1?console.warn("Element not found:",e):null)},OM=function(e,t){for(var i=t.length;i--;)if(t[i]===e||t[i].contains(e))return!0;return!1},ns=function(e,t){var i=t.s,n=t.sc;Bl(e)&&(e=ks.scrollingElement||Hs);var s=ft.indexOf(e),a=n===xi.sc?1:2;!~s&&(s=ft.push(e)-1),ft[s+a]||mn(e,"scroll",lm);var o=ft[s+a],l=o||(ft[s+a]=nh(rs(e,i),!0)||(Bl(e)?n:nh(function(c){return arguments.length?e[i]=c:e[i]})));return l.target=e,o||(l.smooth=Wi.getProperty(e,"scrollBehavior")==="smooth"),l},rh=function(e,t,i){var n=e,s=e,a=Ol(),o=a,l=t||50,c=Math.max(500,l*3),u=function(p,g){var m=Ol();g||m-a>l?(s=n,n=p,o=a,a=m):i?n+=p:n=s+(p-s)/(m-o)*(a-o)},h=function(){s=n=i?0:n,o=a=0},f=function(p){var g=o,m=s,_=Ol();return(p||p===0)&&p!==n&&u(p),a===o||_-o>c?0:(n+(i?m:-m))/((i?_:a)-g)*1e3};return{update:u,reset:h,getVelocity:f}},Ul=function(e,t){return t&&!e._gsapAllow&&e.cancelable!==!1&&e.preventDefault(),e.changedTouches?e.changedTouches[0]:e},p_=function(e){var t=Math.max.apply(Math,e),i=Math.min.apply(Math,e);return Math.abs(t)>=Math.abs(i)?t:i},y_=function(){uo=Wi.core.globals().ScrollTrigger,uo&&uo.core&&UM()},M_=function(e){return Wi=e||x_(),!ih&&Wi&&typeof document<"u"&&document.body&&(In=window,ks=document,Hs=ks.documentElement,co=ks.body,g_=[In,ks,Hs,co],FM=Wi.utils.clamp,__=Wi.core.context||function(){},va="onpointerenter"in co?"pointer":"mouse",m_=li.isTouch=In.matchMedia&&In.matchMedia("(hover: none), (pointer: coarse)").matches?1:"ontouchstart"in In||navigator.maxTouchPoints>0||navigator.msMaxTouchPoints>0?2:0,yr=li.eventTypes=("ontouchstart"in Hs?"touchstart,touchmove,touchcancel,touchend":"onpointerdown"in Hs?"pointerdown,pointermove,pointercancel,pointerup":"mousedown,mousemove,mouseup,mouseup").split(","),setTimeout(function(){return v_=0},500),ih=1),uo||y_(),ih};en.op=xi;ft.cache=0;var li=(function(){function r(t){this.init(t)}var e=r.prototype;return e.init=function(i){ih||M_(Wi)||console.warn("Please gsap.registerPlugin(Observer)"),uo||y_();var n=i.tolerance,s=i.dragMinimum,a=i.type,o=i.target,l=i.lineHeight,c=i.debounce,u=i.preventDefault,h=i.onStop,f=i.onStopDelay,d=i.ignore,p=i.wheelSpeed,g=i.event,m=i.onDragStart,_=i.onDragEnd,v=i.onDrag,M=i.onPress,y=i.onRelease,b=i.onRight,T=i.onLeft,x=i.onUp,S=i.onDown,I=i.onChangeX,A=i.onChangeY,D=i.onChange,L=i.onToggleX,O=i.onToggleY,P=i.onHover,B=i.onHoverEnd,G=i.onMove,U=i.ignoreCheck,K=i.isNormalizer,k=i.onGestureStart,C=i.onGestureEnd,W=i.onWheel,ie=i.onEnable,xe=i.onDisable,X=i.onClick,de=i.scrollSpeed,_e=i.capture,me=i.allowClicks,he=i.lockAxis,Te=i.onLockAxis;this.target=o=gn(o)||Hs,this.vars=i,d&&(d=Wi.utils.toArray(d)),n=n||1e-9,s=s||0,p=p||1,de=de||1,a=a||"wheel,touch,pointer",c=c!==!1,l||(l=parseFloat(In.getComputedStyle(co).lineHeight)||22);var it,Fe,Ve,Oe,Q,$,te,z=this,pe=0,qe=0,De=i.passive||!u&&i.passive!==!1,Ge=ns(o,en),Qe=ns(o,xi),tt=Ge(),H=Qe(),at=~a.indexOf("touch")&&!~a.indexOf("pointer")&&yr[0]==="pointerdown",Ke=Bl(o),Je=o.ownerDocument||ks,j=[0,0,0],we=[0,0,0],fe=0,Le=function(){return fe=Ol()},R=function(Ce,ce){return(z.event=Ce)&&d&&OM(Ce.target,d)||ce&&at&&Ce.pointerType!=="touch"||U&&U(Ce,ce)},E=function(){z._vx.reset(),z._vy.reset(),Fe.pause(),h&&h(z)},q=function(){var Ce=z.deltaX=p_(j),ce=z.deltaY=p_(we),ae=Math.abs(Ce)>=n,Ie=Math.abs(ce)>=n;D&&(ae||Ie)&&D(z,Ce,ce,j,we),ae&&(b&&z.deltaX>0&&b(z),T&&z.deltaX<0&&T(z),I&&I(z),L&&z.deltaX<0!=pe<0&&L(z),pe=z.deltaX,j[0]=j[1]=j[2]=0),Ie&&(S&&z.deltaY>0&&S(z),x&&z.deltaY<0&&x(z),A&&A(z),O&&z.deltaY<0!=qe<0&&O(z),qe=z.deltaY,we[0]=we[1]=we[2]=0),(Oe||Ve)&&(G&&G(z),Ve&&(m&&Ve===1&&m(z),v&&v(z),Ve=0),Oe=!1),$&&!($=!1)&&Te&&Te(z),Q&&(W(z),Q=!1),it=0},ge=function(Ce,ce,ae){j[ae]+=Ce,we[ae]+=ce,z._vx.update(Ce),z._vy.update(ce),c?it||(it=requestAnimationFrame(q)):q()},le=function(Ce,ce){he&&!te&&(z.axis=te=Math.abs(Ce)>Math.abs(ce)?"x":"y",$=!0),te!=="y"&&(j[2]+=Ce,z._vx.update(Ce,!0)),te!=="x"&&(we[2]+=ce,z._vy.update(ce,!0)),c?it||(it=requestAnimationFrame(q)):q()},Me=function(Ce){if(!R(Ce,1)){Ce=Ul(Ce,u);var ce=Ce.clientX,ae=Ce.clientY,Ie=ce-z.x,oe=ae-z.y,ke=z.isDragging;z.x=ce,z.y=ae,(ke||(Ie||oe)&&(Math.abs(z.startX-ce)>=s||Math.abs(z.startY-ae)>=s))&&(Ve||(Ve=ke?2:1),ke||(z.isDragging=!0),le(Ie,oe))}},Ee=z.onPress=function(ye){R(ye,1)||ye&&ye.button||(z.axis=te=null,Fe.pause(),z.isPressed=!0,ye=Ul(ye),pe=qe=0,z.startX=z.x=ye.clientX,z.startY=z.y=ye.clientY,z._vx.reset(),z._vy.reset(),mn(K?o:Je,yr[1],Me,De,!0),z.deltaX=z.deltaY=0,M&&M(z))},Z=z.onRelease=function(ye){if(!R(ye,1)){pn(K?o:Je,yr[1],Me,!0);var Ce=!isNaN(z.y-z.startY),ce=z.isDragging,ae=ce&&(Math.abs(z.x-z.startX)>3||Math.abs(z.y-z.startY)>3),Ie=Ul(ye);!ae&&Ce&&(z._vx.reset(),z._vy.reset(),u&&me&&Wi.delayedCall(.08,function(){if(Ol()-fe>300&&!ye.defaultPrevented){if(ye.target.click)ye.target.click();else if(Je.createEvent){var oe=Je.createEvent("MouseEvents");oe.initMouseEvent("click",!0,!0,In,1,Ie.screenX,Ie.screenY,Ie.clientX,Ie.clientY,!1,!1,!1,!1,0,null),ye.target.dispatchEvent(oe)}}})),z.isDragging=z.isGesturing=z.isPressed=!1,h&&ce&&!K&&Fe.restart(!0),Ve&&q(),_&&ce&&_(z),y&&y(z,ae)}},re=function(Ce){return Ce.touches&&Ce.touches.length>1&&(z.isGesturing=!0)&&k(Ce,z.isDragging)},ve=function(){return(z.isGesturing=!1)||C(z)},F=function(Ce){if(!R(Ce)){var ce=Ge(),ae=Qe();ge((ce-tt)*de,(ae-H)*de,1),tt=ce,H=ae,h&&Fe.restart(!0)}},se=function(Ce){if(!R(Ce)){Ce=Ul(Ce,u),W&&(Q=!0);var ce=(Ce.deltaMode===1?l:Ce.deltaMode===2?In.innerHeight:1)*p;ge(Ce.deltaX*ce,Ce.deltaY*ce,0),h&&!K&&Fe.restart(!0)}},ne=function(Ce){if(!R(Ce)){var ce=Ce.clientX,ae=Ce.clientY,Ie=ce-z.x,oe=ae-z.y;z.x=ce,z.y=ae,Oe=!0,h&&Fe.restart(!0),(Ie||oe)&&le(Ie,oe)}},Ae=function(Ce){z.event=Ce,P(z)},Se=function(Ce){z.event=Ce,B(z)},Re=function(Ce){return R(Ce)||Ul(Ce,u)&&X(z)};Fe=z._dc=Wi.delayedCall(f||.25,E).pause(),z.deltaX=z.deltaY=0,z._vx=rh(0,50,!0),z._vy=rh(0,50,!0),z.scrollX=Ge,z.scrollY=Qe,z.isDragging=z.isGesturing=z.isPressed=!1,__(this),z.enable=function(ye){return z.isEnabled||(mn(Ke?Je:o,"scroll",lm),a.indexOf("scroll")>=0&&mn(Ke?Je:o,"scroll",F,De,_e),a.indexOf("wheel")>=0&&mn(o,"wheel",se,De,_e),(a.indexOf("touch")>=0&&m_||a.indexOf("pointer")>=0)&&(mn(o,yr[0],Ee,De,_e),mn(Je,yr[2],Z),mn(Je,yr[3],Z),me&&mn(o,"click",Le,!0,!0),X&&mn(o,"click",Re),k&&mn(Je,"gesturestart",re),C&&mn(Je,"gestureend",ve),P&&mn(o,va+"enter",Ae),B&&mn(o,va+"leave",Se),G&&mn(o,va+"move",ne)),z.isEnabled=!0,z.isDragging=z.isGesturing=z.isPressed=Oe=Ve=!1,z._vx.reset(),z._vy.reset(),tt=Ge(),H=Qe(),ye&&ye.type&&Ee(ye),ie&&ie(z)),z},z.disable=function(){z.isEnabled&&(lo.filter(function(ye){return ye!==z&&Bl(ye.target)}).length||pn(Ke?Je:o,"scroll",lm),z.isPressed&&(z._vx.reset(),z._vy.reset(),pn(K?o:Je,yr[1],Me,!0)),pn(Ke?Je:o,"scroll",F,_e),pn(o,"wheel",se,_e),pn(o,yr[0],Ee,_e),pn(Je,yr[2],Z),pn(Je,yr[3],Z),pn(o,"click",Le,!0),pn(o,"click",Re),pn(Je,"gesturestart",re),pn(Je,"gestureend",ve),pn(o,va+"enter",Ae),pn(o,va+"leave",Se),pn(o,va+"move",ne),z.isEnabled=z.isPressed=z.isDragging=!1,xe&&xe(z))},z.kill=z.revert=function(){z.disable();var ye=lo.indexOf(z);ye>=0&&lo.splice(ye,1),is===z&&(is=0)},lo.push(z),K&&Bl(o)&&(is=z),z.enable(g)},NM(r,[{key:"velocityX",get:function(){return this._vx.getVelocity()}},{key:"velocityY",get:function(){return this._vy.getVelocity()}}]),r})();li.version="3.15.1";li.create=function(r){return new li(r)};li.register=M_;li.getAll=function(){return lo.slice()};li.getById=function(r){return lo.filter(function(e){return e.vars.id===r})[0]};x_()&&Wi.registerPlugin(li);var We,mo,_t,Ut,qn,Lt,Sm,yh,Kl,Xl,kl,sh,tn,bh,mm,xn,S_,b_,go,z_,cm,k_,_n,gm,H_,G_,Gs,_m,bm,_o,Tm,Vs,xm,um,ah=1,nn=Date.now,hm=nn(),hr=0,Hl=0,T_=function(e,t,i){var n=Xn(e)&&(e.substr(0,6)==="clamp("||e.indexOf("max")>-1);return i["_"+t+"Clamp"]=n,n?e.substr(6,e.length-7):e},E_=function(e,t){return t&&(!Xn(e)||e.substr(0,6)!=="clamp(")?"clamp("+e+")":e},BM=function r(){return Hl&&requestAnimationFrame(r)},w_=function(){return bh=1},A_=function(){return bh=0},zr=function(e){return e},Gl=function(e){return Math.round(e*1e5)/1e5||0},V_=function(){return typeof window<"u"},W_=function(){return We||V_()&&(We=window.gsap)&&We.registerPlugin&&We},Ea=function(e){return!!~Sm.indexOf(e)},X_=function(e){return(e==="Height"?Tm:_t["inner"+e])||qn["client"+e]||Lt["client"+e]},q_=function(e){return rs(e,"getBoundingClientRect")||(Ea(e)?function(){return vh.width=_t.innerWidth,vh.height=Tm,vh}:function(){return ss(e)})},zM=function(e,t,i){var n=i.d,s=i.d2,a=i.a;return(a=rs(e,"getBoundingClientRect"))?function(){return a()[n]}:function(){return(t?X_(s):e["client"+s])||0}},kM=function(e,t){return!t||~Mr.indexOf(e)?q_(e):function(){return vh}},kr=function(e,t){var i=t.s,n=t.d2,s=t.d,a=t.a;return Math.max(0,(i="scroll"+n)&&(a=rs(e,i))?a()-q_(e)()[s]:Ea(e)?(qn[i]||Lt[i])-X_(n):e[i]-e["offset"+n])},oh=function(e,t){for(var i=0;i<go.length;i+=3)(!t||~t.indexOf(go[i+1]))&&e(go[i],go[i+1],go[i+2])},Xn=function(e){return typeof e=="string"},rn=function(e){return typeof e=="function"},Vl=function(e){return typeof e=="number"},ya=function(e){return typeof e=="object"},zl=function(e,t,i){return e&&e.progress(t?0:1)&&i&&e.pause()},ho=function(e,t,i){if(e.enabled){var n=e._ctx?e._ctx.add(function(){return t(e,i)}):t(e,i);n&&n.totalTime&&(e.callbackAnimation=n)}},fo=Math.abs,Y_="left",Z_="top",Em="right",wm="bottom",Sa="width",ba="height",ql="Right",Yl="Left",Zl="Top",$l="Bottom",vi="padding",cr="margin",vo="Width",Am="Height",Ai="px",ur=function(e){return _t.getComputedStyle(e.nodeType===Node.DOCUMENT_NODE?e.scrollingElement:e)},HM=function(e){var t=ur(e).position;e.style.position=t==="absolute"||t==="fixed"?t:"relative"},R_=function(e,t){for(var i in t)i in e||(e[i]=t[i]);return e},ss=function(e,t){var i=t&&ur(e)[mm]!=="matrix(1, 0, 0, 1, 0, 0)"&&We.to(e,{x:0,y:0,xPercent:0,yPercent:0,rotation:0,rotationX:0,rotationY:0,scale:1,skewX:0,skewY:0}).progress(1),n=e.getBoundingClientRect?e.getBoundingClientRect():e.scrollingElement.getBoundingClientRect();return i&&i.progress(0).kill(),n},Mh=function(e,t){var i=t.d2;return e["offset"+i]||e["client"+i]||0},$_=function(e){var t=[],i=e.labels,n=e.duration(),s;for(s in i)t.push(i[s]/n);return t},GM=function(e){return function(t){return We.utils.snap($_(e),t)}},Rm=function(e){var t=We.utils.snap(e),i=Array.isArray(e)&&e.slice(0).sort(function(n,s){return n-s});return i?function(n,s,a){a===void 0&&(a=.001);var o;if(!s)return t(n);if(s>0){for(n-=a,o=0;o<i.length;o++)if(i[o]>=n)return i[o];return i[o-1]}else for(o=i.length,n+=a;o--;)if(i[o]<=n)return i[o];return i[0]}:function(n,s,a){a===void 0&&(a=.001);var o=t(n);return!s||Math.abs(o-n)<a||o-n<0==s<0?o:t(s<0?n-e:n+e)}},VM=function(e){return function(t,i){return Rm($_(e))(t,i.direction)}},lh=function(e,t,i,n){return i.split(",").forEach(function(s){return e(t,s,n)})},Fi=function(e,t,i,n,s){return e.addEventListener(t,i,{passive:!n,capture:!!s})},Ni=function(e,t,i,n){return e.removeEventListener(t,i,!!n)},ch=function(e,t,i){i=i&&i.wheelHandler,i&&(e(t,"wheel",i),e(t,"touchmove",i))},C_={startColor:"green",endColor:"red",indent:0,fontSize:"16px",fontWeight:"normal"},uh={toggleActions:"play",anticipatePin:0},Sh={top:0,left:0,center:.5,bottom:1,right:1},mh=function(e,t){if(Xn(e)){var i=e.indexOf("="),n=~i?+(e.charAt(i-1)+1)*parseFloat(e.substr(i+1)):0;~i&&(e.indexOf("%")>i&&(n*=t/100),e=e.substr(0,i-1)),e=n+(e in Sh?Sh[e]*t:~e.indexOf("%")?parseFloat(e)*t/100:parseFloat(e)||0)}return e},hh=function(e,t,i,n,s,a,o,l){var c=s.startColor,u=s.endColor,h=s.fontSize,f=s.indent,d=s.fontWeight,p=Ut.createElement("div"),g=Ea(i)||rs(i,"pinType")==="fixed",m=e.indexOf("scroller")!==-1,_=g?Lt:i.tagName==="IFRAME"?i.contentDocument.body:i,v=e.indexOf("start")!==-1,M=v?c:u,y="border-color:"+M+";font-size:"+h+";color:"+M+";font-weight:"+d+";pointer-events:none;white-space:nowrap;font-family:sans-serif,Arial;z-index:1000;padding:4px 8px;border-width:0;border-style:solid;";return y+="position:"+((m||l)&&g?"fixed;":"absolute;"),(m||l||!g)&&(y+=(n===xi?Em:wm)+":"+(a+parseFloat(f))+"px;"),o&&(y+="box-sizing:border-box;text-align:left;width:"+o.offsetWidth+"px;"),p._isStart=v,p.setAttribute("class","gsap-marker-"+e+(t?" marker-"+t:"")),p.style.cssText=y,p.innerText=t||t===0?e+"-"+t:e,_.children[0]?_.insertBefore(p,_.children[0]):_.appendChild(p),p._offset=p["offset"+n.op.d2],gh(p,0,n,v),p},gh=function(e,t,i,n){var s={display:"block"},a=i[n?"os2":"p2"],o=i[n?"p2":"os2"];e._isFlipped=n,s[i.a+"Percent"]=n?-100:0,s[i.a]=n?"1px":0,s["border"+a+vo]=1,s["border"+o+vo]=0,s[i.p]=t+"px",We.set(e,s)},gt=[],vm={},jl,P_=function(){return nn()-hr>34&&(jl||(jl=requestAnimationFrame(as)))},po=function(){(!_n||!_n.isPressed||_n.startX>Lt.clientWidth)&&(ft.cache++,_n?jl||(jl=requestAnimationFrame(as)):as(),hr||Aa("scrollStart"),hr=nn())},dm=function(){G_=_t.innerWidth,H_=_t.innerHeight},Wl=function(e){ft.cache++,(e===!0||!tn&&!k_&&!Ut.fullscreenElement&&!Ut.webkitFullscreenElement&&(!gm||G_!==_t.innerWidth||Math.abs(_t.innerHeight-H_)>_t.innerHeight*.25))&&yh.restart(!0)},wa={},WM=[],J_=function r(){return Ni(pt,"scrollEnd",r)||Ma(!0)},Aa=function(e){return wa[e]&&wa[e].map(function(t){return t()})||WM},Wn=[],K_=function(e){for(var t=0;t<Wn.length;t+=5)(!e||Wn[t+4]&&Wn[t+4].query===e)&&(Wn[t].style.cssText=Wn[t+1],Wn[t].getBBox&&Wn[t].setAttribute("transform",Wn[t+2]||""),Wn[t+3].uncache=1)},j_=function(){ft.cache++,ft.forEach(function(e){return rn(e)&&(e.rec=e())})},Cm=function(e,t){var i;for(xn=0;xn<gt.length;xn++)i=gt[xn],i&&(!t||i._ctx===t)&&(e?i.kill(1):i.revert(!0,!0));Vs=!0,t&&K_(t),t||Aa("revert")},Q_=function(e,t){ft.cache++,(t||!vn)&&ft.forEach(function(i){return rn(i)&&i.cacheID++&&(i.rec=0)}),Xn(e)&&(bm=e,_t.history.scrollRestoration!==e&&(_t.history.scrollRestoration=e))},vn,Ta=0,I_,XM=function(){if(I_!==Ta){var e=I_=Ta;requestAnimationFrame(function(){return e===Ta&&Ma(!0)})}},ex=function(){Lt.appendChild(_o),Tm=!_n&&_o.offsetHeight||_t.innerHeight,Lt.removeChild(_o)},D_=function(e){return Kl(".gsap-marker-start, .gsap-marker-end, .gsap-marker-scroller-start, .gsap-marker-scroller-end").forEach(function(t){return t.style.display=e?"none":"block"})},Ma=function(e,t){if(qn=Ut.documentElement,Lt=Ut.body,Sm=[_t,Ut,qn,Lt],hr&&!e&&!Vs){Fi(pt,"scrollEnd",J_);return}ex(),vn=pt.isRefreshing=!0,Vs||j_();var i=Aa("refreshInit");z_&&pt.sort(),t||Cm(),ft.forEach(function(n){rn(n)&&(n.smooth&&(n.target.style.scrollBehavior="auto"),n(0))}),gt.slice(0).forEach(function(n){return n.refresh()}),Vs=!1,gt.forEach(function(n){if(n._subPinOffset&&n.pin){var s=n.vars.horizontal?"offsetWidth":"offsetHeight",a=n.pin[s];n.revert(!0,1),n.adjustPinSpacing(n.pin[s]-a),n.refresh()}}),xm=1,D_(!0),gt.forEach(function(n){var s=kr(n.scroller,n._dir),a=n.vars.end==="max"||n._endClamp&&n.end>s,o=n._startClamp&&n.start>=s;(a||o)&&n.setPositions(o?s-1:n.start,a?Math.max(o?s:n.start+1,s):n.end,!0)}),D_(!1),xm=0,i.forEach(function(n){return n&&n.render&&n.render(-1)}),ft.forEach(function(n){rn(n)&&(n.smooth&&requestAnimationFrame(function(){return n.target.style.scrollBehavior="smooth"}),n.rec&&n(n.rec))}),Q_(bm,1),yh.pause(),Ta++,vn=2,as(2),gt.forEach(function(n){return rn(n.vars.onRefresh)&&n.vars.onRefresh(n)}),vn=pt.isRefreshing=!1,Aa("refresh")},ym=0,_h=1,Jl,as=function(e){if(e===2||!vn&&!Vs){pt.isUpdating=!0,Jl&&Jl.update(0);var t=gt.length,i=nn(),n=i-hm>=50,s=t&&gt[0].scroll();if(_h=ym>s?-1:1,vn||(ym=s),n&&(hr&&!bh&&i-hr>200&&(hr=0,Aa("scrollEnd")),kl=hm,hm=i),_h<0){for(xn=t;xn-- >0;)gt[xn]&&gt[xn].update(0,n);_h=1}else for(xn=0;xn<t;xn++)gt[xn]&&gt[xn].update(0,n);pt.isUpdating=!1}jl=0},Mm=[Y_,Z_,wm,Em,cr+$l,cr+ql,cr+Zl,cr+Yl,"display","flexShrink","float","zIndex","gridColumnStart","gridColumnEnd","gridRowStart","gridRowEnd","gridArea","justifySelf","alignSelf","placeSelf","order"],xh=Mm.concat([Sa,ba,"boxSizing","max"+vo,"max"+Am,"position",cr,vi,vi+Zl,vi+ql,vi+$l,vi+Yl]),qM=function(e,t,i){xo(i);var n=e._gsap;if(n.spacerIsNative)xo(n.spacerState);else if(e._gsap.swappedIn){var s=t.parentNode;s&&(s.insertBefore(e,t),s.removeChild(t))}e._gsap.swappedIn=!1},fm=function(e,t,i,n){if(!e._gsap.swappedIn){for(var s=Mm.length,a=t.style,o=e.style,l;s--;)l=Mm[s],a[l]=i[l];a.position=i.position==="absolute"?"absolute":"relative",i.display==="inline"&&(a.display="inline-block"),o[wm]=o[Em]="auto",a.flexBasis=i.flexBasis||"auto",a.overflow="visible",a.boxSizing="border-box",a[Sa]=Mh(e,en)+Ai,a[ba]=Mh(e,xi)+Ai,a[vi]=o[cr]=o[Z_]=o[Y_]="0",xo(n),o[Sa]=o["max"+vo]=i[Sa],o[ba]=o["max"+Am]=i[ba],o[vi]=i[vi],e.parentNode!==t&&(e.parentNode.insertBefore(t,e),t.appendChild(e)),e._gsap.swappedIn=!0}},YM=/([A-Z])/g,xo=function(e){if(e){var t=e.t.style,i=e.length,n=0,s,a;for((e.t._gsap||We.core.getCache(e.t)).uncache=1;n<i;n+=2)a=e[n+1],s=e[n],a?t[s]=a:t[s]&&t.removeProperty(s.replace(YM,"-$1").toLowerCase())}},dh=function(e){for(var t=xh.length,i=e.style,n=[],s=0;s<t;s++)n.push(xh[s],i[xh[s]]);return n.t=e,n},ZM=function(e,t,i){for(var n=[],s=e.length,a=i?8:0,o;a<s;a+=2)o=e[a],n.push(o,o in t?t[o]:e[a+1]);return n.t=e.t,n},vh={left:0,top:0},L_=function(e,t,i,n,s,a,o,l,c,u,h,f,d,p){rn(e)&&(e=e(l)),Xn(e)&&e.substr(0,3)==="max"&&(e=f+(e.charAt(4)==="="?mh("0"+e.substr(3),i):0));var g=d?d.time():0,m,_,v;if(d&&d.seek(0),isNaN(e)||(e=+e),Vl(e))d&&(e=We.utils.mapRange(d.scrollTrigger.start,d.scrollTrigger.end,0,f,e)),o&&gh(o,i,n,!0);else{rn(t)&&(t=t(l));var M=(e||"0").split(" "),y,b,T,x;v=gn(t,l)||Lt,y=ss(v)||{},(!y||!y.left&&!y.top)&&ur(v).display==="none"&&(x=v.style.display,v.style.display="block",y=ss(v),x?v.style.display=x:v.style.removeProperty("display")),b=mh(M[0],y[n.d]),T=mh(M[1]||"0",i),e=y[n.p]-c[n.p]-u+b+s-T,o&&gh(o,T,n,i-T<20||o._isStart&&T>20),i-=i-T}if(p&&(l[p]=e||-.001,e<0&&(e=0)),a){var S=e+i,I=a._isStart;m="scroll"+n.d2,gh(a,S,n,I&&S>20||!I&&(h?Math.max(Lt[m],qn[m]):a.parentNode[m])<=S+1),h&&(c=ss(o),h&&(a.style[n.op.p]=c[n.op.p]-n.op.m-a._offset+Ai))}return d&&v&&(m=ss(v),d.seek(f),_=ss(v),d._caScrollDist=m[n.p]-_[n.p],e=e/d._caScrollDist*f),d&&d.seek(g),d?e:Math.round(e)},$M=/(webkit|moz|length|cssText|inset)/i,N_=function(e,t,i,n){if(e.parentNode!==t){var s=e.style,a,o;if(t===Lt){e._stOrig=s.cssText,o=ur(e);for(a in o)!+a&&!$M.test(a)&&o[a]&&typeof s[a]=="string"&&a!=="0"&&(s[a]=o[a]);s.top=i,s.left=n}else s.cssText=e._stOrig;We.core.getCache(e).uncache=1,t.appendChild(e)}},tx=function(e,t,i){var n=t,s=n;return function(a){var o=Math.round(e());return o!==n&&o!==s&&Math.abs(o-n)>3&&Math.abs(o-s)>3&&(a=o,i&&i()),s=n,n=Math.round(a),n}},fh=function(e,t,i){var n={};n[t.p]="+="+i,We.set(e,n)},F_=function(e,t){var i=ns(e,t),n="_scroll"+t.p2,s=function a(o,l,c,u,h){var f=a.tween,d=l.onComplete,p={};c=c||i();var g=tx(i,c,function(){f.kill(),a.tween=0});return h=u&&h||0,u=u||o-c,f&&f.kill(),l[n]=o,l.inherit=!1,l.modifiers=p,p[n]=function(){return g(c+u*f.ratio+h*f.ratio*f.ratio)},l.onUpdate=function(){ft.cache++,a.tween&&as()},l.onComplete=function(){a.tween=0,d&&d.call(f)},f=a.tween=We.to(e,l),f};return e[n]=i,i.wheelHandler=function(){return s.tween&&s.tween.kill()&&(s.tween=0)},Fi(e,"wheel",i.wheelHandler),pt.isTouch&&Fi(e,"touchmove",i.wheelHandler),s},pt=(function(){function r(t,i){mo||r.register(We)||console.warn("Please gsap.registerPlugin(ScrollTrigger)"),_m(this),this.init(t,i)}var e=r.prototype;return e.init=function(i,n){if(this.progress=this.start=0,this.vars&&this.kill(!0,!0),!Hl){this.update=this.refresh=this.kill=zr;return}i=R_(Xn(i)||Vl(i)||i.nodeType?{trigger:i}:i,uh);var s=i,a=s.onUpdate,o=s.toggleClass,l=s.id,c=s.onToggle,u=s.onRefresh,h=s.scrub,f=s.trigger,d=s.pin,p=s.pinSpacing,g=s.invalidateOnRefresh,m=s.anticipatePin,_=s.onScrubComplete,v=s.onSnapComplete,M=s.once,y=s.snap,b=s.pinReparent,T=s.pinSpacer,x=s.containerAnimation,S=s.fastScrollEnd,I=s.preventOverlaps,A=i.horizontal||i.containerAnimation&&i.horizontal!==!1?en:xi,D=!h&&h!==0,L=gn(i.scroller||_t),O=We.core.getCache(L),P=Ea(L),B=("pinType"in i?i.pinType:rs(L,"pinType")||P&&"fixed")==="fixed",G=[i.onEnter,i.onLeave,i.onEnterBack,i.onLeaveBack],U=D&&i.toggleActions.split(" "),K="markers"in i?i.markers:uh.markers,k=P?0:parseFloat(ur(L)["border"+A.p2+vo])||0,C=this,W=i.onRefreshInit&&function(){return i.onRefreshInit(C)},ie=zM(L,P,A),xe=kM(L,P),X=0,de=0,_e=0,me=ns(L,A),he,Te,it,Fe,Ve,Oe,Q,$,te,z,pe,qe,De,Ge,Qe,tt,H,at,Ke,Je,j,we,fe,Le,R,E,q,ge,le,Me,Ee,Z,re,ve,F,se,ne,Ae,Se;if(C._startClamp=C._endClamp=!1,C._dir=A,m*=45,C.scroller=L,C.scroll=x?x.time.bind(x):me,Fe=me(),Vs&&me.rec==null&&(me.rec=Fe),C.vars=i,n=n||i.animation,"refreshPriority"in i&&(z_=1,i.refreshPriority===-9999&&(Jl=C)),O.tweenScroll=O.tweenScroll||{top:F_(L,xi),left:F_(L,en)},C.tweenTo=he=O.tweenScroll[A.p],C.scrubDuration=function(ae){re=Vl(ae)&&ae,re?Z?Z.duration(ae):Z=We.to(n,{ease:"expo",totalProgress:"+=0",inherit:!1,duration:re,paused:!0,onComplete:function(){return _&&_(C)}}):(Z&&Z.progress(1).kill(),Z=0)},n&&(n.vars.lazy=!1,n._initted&&!C.isReverted||n.vars.immediateRender!==!1&&i.immediateRender!==!1&&n.duration()&&n.render(0,!0,!0),C.animation=n.pause(),n.scrollTrigger=C,C.scrubDuration(h),Me=0,l||(l=n.vars.id)),y&&((!ya(y)||y.push)&&(y={snapTo:y}),"scrollBehavior"in Lt.style&&We.set(P?[Lt,qn]:L,{scrollBehavior:"auto"}),ft.forEach(function(ae){return rn(ae)&&ae.target===(P?Ut.scrollingElement||qn:L)&&(ae.smooth=!1)}),it=rn(y.snapTo)?y.snapTo:y.snapTo==="labels"?GM(n):y.snapTo==="labelsDirectional"?VM(n):y.directional!==!1?function(ae,Ie){return Rm(y.snapTo)(ae,nn()-de<500?0:Ie.direction)}:We.utils.snap(y.snapTo),ve=y.duration||{min:.1,max:2},ve=ya(ve)?Xl(ve.min,ve.max):Xl(ve,ve),F=We.delayedCall(y.delay||re/2||.1,function(){var ae=me(),Ie=nn()-de<500,oe=he.tween;if((Ie||Math.abs(C.getVelocity())<10)&&!oe&&!bh&&X!==ae){var ke=(ae-Oe)/Ge,Tt=n&&!D?n.totalProgress():ke,lt=Ie?0:(Tt-Ee)/(nn()-kl)*1e3||0,Xt=We.utils.clamp(-ke,1-ke,fo(lt/2)*lt/.185),mi=ke+(y.inertia===!1?0:Xt),qt,Bt,Dt=y,bi=Dt.onStart,zt=Dt.onInterrupt,Zi=Dt.onComplete;if(qt=it(mi,C),Vl(qt)||(qt=mi),Bt=Math.max(0,Math.round(Oe+qt*Ge)),ae<=Q&&ae>=Oe&&Bt!==ae){if(oe&&!oe._initted&&oe.data<=fo(Bt-ae))return;y.inertia===!1&&(Xt=qt-ke),he(Bt,{duration:ve(fo(Math.max(fo(mi-Tt),fo(qt-Tt))*.185/lt/.05||0)),ease:y.ease||"power3",data:fo(Bt-ae),onInterrupt:function(){return F.restart(!0)&&zt&&ho(C,zt)},onComplete:function(){C.update(),X=me(),n&&!D&&(Z?Z.resetTo("totalProgress",qt,n._tTime/n._tDur):n.progress(qt)),Me=Ee=n&&!D?n.totalProgress():C.progress,v&&v(C),Zi&&ho(C,Zi)}},ae,Xt*Ge,Bt-ae-Xt*Ge),bi&&ho(C,bi,he.tween)}}else C.isActive&&X!==ae&&F.restart(!0)}).pause()),l&&(vm[l]=C),f=C.trigger=gn(f||d!==!0&&d),Se=f&&f._gsap&&f._gsap.stRevert,Se&&(Se=Se(C)),d=d===!0?f:gn(d),Xn(o)&&(o={targets:f,className:o}),d&&(p===!1||p===cr||(p=!p&&d.parentNode&&d.parentNode.style&&ur(d.parentNode).display==="flex"?!1:vi),C.pin=d,Te=We.core.getCache(d),Te.spacer?Qe=Te.pinState:(T&&(T=gn(T),T&&!T.nodeType&&(T=T.current||T.nativeElement),Te.spacerIsNative=!!T,T&&(Te.spacerState=dh(T))),Te.spacer=at=T||Ut.createElement("div"),at.classList.add("pin-spacer"),l&&at.classList.add("pin-spacer-"+l),Te.pinState=Qe=dh(d)),i.force3D!==!1&&We.set(d,{force3D:!0}),C.spacer=at=Te.spacer,le=ur(d),Le=le[p+A.os2],Je=We.getProperty(d),j=We.quickSetter(d,A.a,Ai),fm(d,at,le),H=dh(d)),K){qe=ya(K)?R_(K,C_):C_,z=hh("scroller-start",l,L,A,qe,0),pe=hh("scroller-end",l,L,A,qe,0,z),Ke=z["offset"+A.op.d2];var Re=gn(rs(L,"content")||L);$=this.markerStart=hh("start",l,Re,A,qe,Ke,0,x),te=this.markerEnd=hh("end",l,Re,A,qe,Ke,0,x),x&&(Ae=We.quickSetter([$,te],A.a,Ai)),!B&&!(Mr.length&&rs(L,"fixedMarkers")===!0)&&(HM(P?Lt:L),We.set([z,pe],{force3D:!0}),E=We.quickSetter(z,A.a,Ai),ge=We.quickSetter(pe,A.a,Ai))}if(x){var ye=x.vars.onUpdate,Ce=x.vars.onUpdateParams;x.eventCallback("onUpdate",function(){C.update(0,0,1),ye&&ye.apply(x,Ce||[])})}if(C.previous=function(){return gt[gt.indexOf(C)-1]},C.next=function(){return gt[gt.indexOf(C)+1]},C.revert=function(ae,Ie){if(!Ie)return C.kill(!0);var oe=ae!==!1||!C.enabled,ke=tn;oe!==C.isReverted&&(oe&&(se=Math.max(me(),C.scroll.rec||0),_e=C.progress,ne=n&&n.progress()),$&&[$,te,z,pe].forEach(function(Tt){return Tt.style.display=oe?"none":"block"}),oe&&(tn=C,C.update(oe)),d&&(!b||!C.isActive)&&(oe?qM(d,at,Qe):fm(d,at,ur(d),R)),oe||C.update(oe),tn=ke,C.isReverted=oe)},C.refresh=function(ae,Ie,oe,ke){if(!((tn||!C.enabled)&&!Ie)){if(d&&ae&&hr){Fi(r,"scrollEnd",J_);return}!vn&&W&&W(C),tn=C,he.tween&&!oe&&(he.tween.kill(),he.tween=0),Z&&Z.pause(),g&&n&&(n.revert({kill:!1}).invalidate(),n.getChildren?n.getChildren(!0,!0,!1).forEach(function(Y){return Y.vars.immediateRender&&Y.render(0,!0,!0)}):n.vars.immediateRender&&n.render(0,!0,!0)),C.isReverted||C.revert(!0,!0),C._subPinOffset=!1;var Tt=ie(),lt=xe(),Xt=x?x.duration():kr(L,A),mi=Ge<=.01||!Ge,qt=0,Bt=ke||0,Dt=ya(oe)?oe.end:i.end,bi=i.endTrigger||f,zt=ya(oe)?oe.start:i.start||(i.start===0||!f?0:d?"0 0":"0 100%"),Zi=C.pinnedContainer=i.pinnedContainer&&gn(i.pinnedContainer,C),Bn=f&&Math.max(0,gt.indexOf(C))||0,ri=Bn,gi,Ti,zn,Ka,Ei,si,sr,yl,Du,Cs,w,V,ee;for(K&&ya(oe)&&(V=We.getProperty(z,A.p),ee=We.getProperty(pe,A.p));ri-- >0;)si=gt[ri],si.end||si.refresh(0,1)||(tn=C),sr=si.pin,sr&&(sr===f||sr===d||sr===Zi)&&!si.isReverted&&(Cs||(Cs=[]),Cs.unshift(si),si.revert(!0,!0)),si!==gt[ri]&&(Bn--,ri--);for(rn(zt)&&(zt=zt(C)),zt=T_(zt,"start",C),Oe=L_(zt,f,Tt,A,me(),$,z,C,lt,k,B,Xt,x,C._startClamp&&"_startClamp")||(d?-.001:0),rn(Dt)&&(Dt=Dt(C)),Xn(Dt)&&!Dt.indexOf("+=")&&(~Dt.indexOf(" ")?Dt=(Xn(zt)?zt.split(" ")[0]:"")+Dt:(qt=mh(Dt.substr(2),Tt),Dt=Xn(zt)?zt:(x?We.utils.mapRange(0,x.duration(),x.scrollTrigger.start,x.scrollTrigger.end,Oe):Oe)+qt,bi=f)),Dt=T_(Dt,"end",C),Q=Math.max(Oe,L_(Dt||(bi?"100% 0":Xt),bi,Tt,A,me()+qt,te,pe,C,lt,k,B,Xt,x,C._endClamp&&"_endClamp"))||-.001,qt=0,ri=Bn;ri--;)si=gt[ri]||{},sr=si.pin,sr&&si.start-si._pinPush<=Oe&&!x&&si.end>0&&(gi=si.end-(C._startClamp?Math.max(0,si.start):si.start),(sr===f&&si.start-si._pinPush<Oe||sr===Zi)&&isNaN(zt)&&(qt+=gi*(1-si.progress)),sr===d&&(Bt+=gi));if(Oe+=qt,Q+=qt,C._startClamp&&(C._startClamp+=qt),C._endClamp&&!vn&&(C._endClamp=Q||-.001,Q=Math.min(Q,kr(L,A))),Ge=Q-Oe||(Oe-=.01)&&.001,mi&&(_e=We.utils.clamp(0,1,We.utils.normalize(Oe,Q,se))),C._pinPush=Bt,$&&qt&&(gi={},gi[A.a]="+="+qt,Zi&&(gi[A.p]="-="+me()),We.set([$,te],gi)),d&&!(xm&&C.end>=kr(L,A)))gi=ur(d),Ka=A===xi,zn=me(),we=parseFloat(Je(A.a))+Bt,!Xt&&Q>1&&(w=(P?Ut.scrollingElement||qn:L).style,w={style:w,value:w["overflow"+A.a.toUpperCase()]},P&&ur(Lt)["overflow"+A.a.toUpperCase()]!=="scroll"&&(w.style["overflow"+A.a.toUpperCase()]="scroll")),fm(d,at,gi),H=dh(d),Ti=ss(d,!0),yl=B&&ns(L,Ka?en:xi)(),p?(R=[p+A.os2,Ge+Bt+Ai],R.t=at,ri=p===vi?Mh(d,A)+Ge+Bt:0,ri&&(R.push(A.d,ri+Ai),at.style.flexBasis!=="auto"&&(at.style.flexBasis=ri+Ai)),xo(R),Zi&&gt.forEach(function(Y){Y.pin===Zi&&Y.vars.pinSpacing!==!1&&(Y._subPinOffset=!0)}),B&&me(se)):(ri=Mh(d,A),ri&&at.style.flexBasis!=="auto"&&(at.style.flexBasis=ri+Ai)),B&&(Ei={top:Ti.top+(Ka?zn-Oe:yl)+Ai,left:Ti.left+(Ka?yl:zn-Oe)+Ai,boxSizing:"border-box",position:"fixed"},Ei[Sa]=Ei["max"+vo]=Math.ceil(Ti.width)+Ai,Ei[ba]=Ei["max"+Am]=Math.ceil(Ti.height)+Ai,Ei[cr]=Ei[cr+Zl]=Ei[cr+ql]=Ei[cr+$l]=Ei[cr+Yl]="0",Ei[vi]=gi[vi],Ei[vi+Zl]=gi[vi+Zl],Ei[vi+ql]=gi[vi+ql],Ei[vi+$l]=gi[vi+$l],Ei[vi+Yl]=gi[vi+Yl],tt=ZM(Qe,Ei,b),vn&&me(0)),n?(Du=n._initted,cm(1),n.render(n.duration(),!0,!0),fe=Je(A.a)-we+Ge+Bt,q=Math.abs(Ge-fe)>1,B&&q&&tt.splice(tt.length-2,2),n.render(0,!0,!0),Du||n.invalidate(!0),n.parent||n.totalTime(n.totalTime()),cm(0)):fe=Ge,w&&(w.value?w.style["overflow"+A.a.toUpperCase()]=w.value:w.style.removeProperty("overflow-"+A.a));else if(f&&me()&&!x)for(Ti=f.parentNode;Ti&&Ti!==Lt;)Ti._pinOffset&&(Oe-=Ti._pinOffset,Q-=Ti._pinOffset),Ti=Ti.parentNode;Cs&&Cs.forEach(function(Y){return Y.revert(!1,!0)}),C.start=Oe,C.end=Q,Fe=Ve=vn?se:me(),!x&&!vn&&!Vs&&(Fe<se&&me(se),C.scroll.rec=0),C.revert(!1,!0),de=nn(),F&&(X=-1,F.restart(!0)),tn=0,n&&D&&(n._initted||ne)&&n.progress()!==ne&&n.progress(ne||0,!0).render(n.time(),!0,!0),(mi||_e!==C.progress||x||g||n&&!n._initted)&&(n&&!D&&(n._initted||_e||n.vars.immediateRender!==!1)&&n.totalProgress(x&&Oe<-.001&&!_e?We.utils.normalize(Oe,Q,0):_e,!0),C.progress=mi||(Fe-Oe)/Ge===_e?0:_e),d&&p&&(at._pinOffset=Math.round(C.progress*fe)),Z&&Z.invalidate(),isNaN(V)||(V-=We.getProperty(z,A.p),ee-=We.getProperty(pe,A.p),fh(z,A,V),fh($,A,V-(ke||0)),fh(pe,A,ee),fh(te,A,ee-(ke||0))),mi&&!vn&&C.update(),u&&!vn&&!De&&(De=!0,u(C),De=!1)}},C.getVelocity=function(){return(me()-Ve)/(nn()-kl)*1e3||0},C.endAnimation=function(){zl(C.callbackAnimation),n&&(Z?Z.progress(1):n.paused()?D||zl(n,C.direction<0,1):zl(n,n.reversed()))},C.labelToScroll=function(ae){return n&&n.labels&&(Oe||C.refresh()||Oe)+n.labels[ae]/n.duration()*Ge||0},C.getTrailing=function(ae){var Ie=gt.indexOf(C),oe=C.direction>0?gt.slice(0,Ie).reverse():gt.slice(Ie+1);return(Xn(ae)?oe.filter(function(ke){return ke.vars.preventOverlaps===ae}):oe).filter(function(ke){return C.direction>0?ke.end<=Oe:ke.start>=Q})},C.update=function(ae,Ie,oe){if(!(x&&!oe&&!ae)){var ke=vn===!0?se:C.scroll(),Tt=ae?0:(ke-Oe)/Ge,lt=Tt<0?0:Tt>1?1:Tt||0,Xt=C.progress,mi,qt,Bt,Dt,bi,zt,Zi,Bn;if(Ie&&(Ve=Fe,Fe=x?me():ke,y&&(Ee=Me,Me=n&&!D?n.totalProgress():lt)),m&&d&&!tn&&!ah&&hr&&(!lt&&Oe<ke+(ke-Ve)/(nn()-kl)*m?lt=1e-4:lt===1&&Q>ke+(ke-Ve)/(nn()-kl)*m&&(lt=.9999)),lt!==Xt&&C.enabled){if(mi=C.isActive=!!lt&&lt<1,qt=!!Xt&&Xt<1,zt=mi!==qt,bi=zt||!!lt!=!!Xt,C.direction=lt>Xt?1:-1,C.progress=lt,bi&&!tn&&(Bt=lt&&!Xt?0:lt===1?1:Xt===1?2:3,D&&(Dt=!zt&&U[Bt+1]!=="none"&&U[Bt+1]||U[Bt],Bn=n&&(Dt==="complete"||Dt==="reset"||Dt in n))),I&&(zt||Bn)&&(Bn||h||!n)&&(rn(I)?I(C):C.getTrailing(I).forEach(function(zn){return zn.endAnimation()})),D||(Z&&!tn&&!ah?(Z._dp._time-Z._start!==Z._time&&Z.render(Z._dp._time-Z._start),Z.resetTo?Z.resetTo("totalProgress",lt,n._tTime/n._tDur):(Z.vars.totalProgress=lt,Z.invalidate().restart())):n&&n.totalProgress(lt,!!(tn&&(de||ae)))),d){if(ae&&p&&(at.style[p+A.os2]=Le),!B)j(Gl(we+fe*lt));else if(bi){if(Zi=!ae&&lt>Xt&&Q+1>ke&&ke+1>=kr(L,A),b)if(!ae&&(mi||Zi)){var ri=ss(d,!0),gi=ke-Oe;N_(d,Lt,ri.top+(A===xi?gi:0)+Ai,ri.left+(A===xi?0:gi)+Ai)}else N_(d,at);xo(mi||Zi?tt:H),q&&lt<1&&mi||j(we+(lt===1&&!Zi?fe:0))}}y&&!he.tween&&!tn&&!ah&&F.restart(!0),o&&(zt||M&&lt&&(lt<1||!um))&&Kl(o.targets).forEach(function(zn){return zn.classList[mi||M?"add":"remove"](o.className)}),a&&!D&&!ae&&a(C),bi&&!tn?(D&&(Bn&&(Dt==="complete"?n.pause().totalProgress(1):Dt==="reset"?n.restart(!0).pause():Dt==="restart"?n.restart(!0):n[Dt]()),a&&a(C)),(zt||!um)&&(c&&zt&&ho(C,c),G[Bt]&&ho(C,G[Bt]),M&&(lt===1?C.kill(!1,1):G[Bt]=0),zt||(Bt=lt===1?1:3,G[Bt]&&ho(C,G[Bt]))),S&&!mi&&Math.abs(C.getVelocity())>(Vl(S)?S:2500)&&(zl(C.callbackAnimation),Z?Z.progress(1):zl(n,Dt==="reverse"?1:!lt,1))):D&&a&&!tn&&a(C)}if(ge){var Ti=x?ke/x.duration()*(x._caScrollDist||0):ke;E(Ti+(z._isFlipped?1:0)),ge(Ti)}Ae&&Ae(-ke/x.duration()*(x._caScrollDist||0))}},C.enable=function(ae,Ie){C.enabled||(C.enabled=!0,Fi(L,"resize",Wl),P||Fi(L,"scroll",po),W&&Fi(r,"refreshInit",W),ae!==!1&&(C.progress=_e=0,Fe=Ve=X=me()),Ie!==!1&&C.refresh())},C.getTween=function(ae){return ae&&he?he.tween:Z},C.setPositions=function(ae,Ie,oe,ke){if(x){var Tt=x.scrollTrigger,lt=x.duration(),Xt=Tt.end-Tt.start;ae=Tt.start+Xt*ae/lt,Ie=Tt.start+Xt*Ie/lt}C.refresh(!1,!1,{start:E_(ae,oe&&!!C._startClamp),end:E_(Ie,oe&&!!C._endClamp)},ke),C.update()},C.adjustPinSpacing=function(ae){if(R&&ae){var Ie=R.indexOf(A.d)+1;R[Ie]=parseFloat(R[Ie])+ae+Ai,R[1]=parseFloat(R[1])+ae+Ai,xo(R)}},C.disable=function(ae,Ie){if(ae!==!1&&C.revert(!0,!0),C.enabled&&(C.enabled=C.isActive=!1,Ie||Z&&Z.pause(),se=0,Te&&(Te.uncache=1),W&&Ni(r,"refreshInit",W),F&&(F.pause(),he.tween&&he.tween.kill()&&(he.tween=0)),!P)){for(var oe=gt.length;oe--;)if(gt[oe].scroller===L&&gt[oe]!==C)return;Ni(L,"resize",Wl),P||Ni(L,"scroll",po)}},C.kill=function(ae,Ie){C.disable(ae,Ie),Z&&!Ie&&Z.kill(),l&&delete vm[l];var oe=gt.indexOf(C);oe>=0&&gt.splice(oe,1),oe===xn&&_h>0&&xn--,oe=0,gt.forEach(function(ke){return ke.scroller===C.scroller&&(oe=1)}),oe||vn||Vs||(C.scroll.rec=0),n&&(n.scrollTrigger=null,ae&&n.revert({kill:!1}),Ie||n.kill()),$&&[$,te,z,pe].forEach(function(ke){return ke.parentNode&&ke.parentNode.removeChild(ke)}),Jl===C&&(Jl=0),d&&(Te&&(Te.uncache=1),oe=0,gt.forEach(function(ke){return ke.pin===d&&oe++}),oe||(Te.spacer=0)),i.onKill&&i.onKill(C)},gt.push(C),C.enable(!1,!1),Se&&Se(C),n&&n.add&&!Ge){var ce=C.update;C.update=function(){C.update=ce,ft.cache++,Oe||Q||C.refresh()},We.delayedCall(.01,C.update),Ge=.01,Oe=Q=0}else C.refresh();d&&XM()},r.register=function(i){return mo||(We=i||W_(),V_()&&window.document&&r.enable(),mo=Hl),mo},r.defaults=function(i){if(i)for(var n in i)uh[n]=i[n];return uh},r.disable=function(i,n){Hl=0,gt.forEach(function(a){return a[n?"kill":"disable"](i)}),Ni(_t,"wheel",po),Ni(Ut,"scroll",po),clearInterval(sh),Ni(Ut,"touchcancel",zr),Ni(Lt,"touchstart",zr),lh(Ni,Ut,"pointerdown,touchstart,mousedown",w_),lh(Ni,Ut,"pointerup,touchend,mouseup",A_),yh.kill(),oh(Ni);for(var s=0;s<ft.length;s+=3)ch(Ni,ft[s],ft[s+1]),ch(Ni,ft[s],ft[s+2])},r.enable=function(){if(_t=window,Ut=document,qn=Ut.documentElement,Lt=Ut.body,We){if(Kl=We.utils.toArray,Xl=We.utils.clamp,_m=We.core.context||zr,cm=We.core.suppressOverwrites||zr,bm=_t.history.scrollRestoration||"auto",ym=_t.pageYOffset||0,We.core.globals("ScrollTrigger",r),Lt){Hl=1,_o=document.createElement("div"),_o.style.height="100vh",_o.style.position="absolute",ex(),BM(),li.register(We),r.isTouch=li.isTouch,Gs=li.isTouch&&/(iPad|iPhone|iPod|Mac)/g.test(navigator.userAgent),gm=li.isTouch===1,Fi(_t,"wheel",po),Sm=[_t,Ut,qn,Lt],We.matchMedia?(r.matchMedia=function(u){var h=We.matchMedia(),f;for(f in u)h.add(f,u[f]);return h},We.addEventListener("matchMediaInit",function(){j_(),Cm()}),We.addEventListener("matchMediaRevert",function(){return K_()}),We.addEventListener("matchMedia",function(){Ma(0,1),Aa("matchMedia")}),We.matchMedia().add("(orientation: portrait)",function(){return dm(),dm})):console.warn("Requires GSAP 3.11.0 or later"),dm(),Fi(Ut,"scroll",po);var i=Lt.hasAttribute("style"),n=Lt.style,s=n.borderTopStyle,a=We.core.Animation.prototype,o,l;for(a.revert||Object.defineProperty(a,"revert",{value:function(){return this.time(-.01,!0)}}),n.borderTopStyle="solid",o=ss(Lt),xi.m=Math.round(o.top+xi.sc())||0,en.m=Math.round(o.left+en.sc())||0,s?n.borderTopStyle=s:n.removeProperty("border-top-style"),i||(Lt.setAttribute("style",""),Lt.removeAttribute("style")),sh=setInterval(P_,250),We.delayedCall(.5,function(){return ah=0}),Fi(Ut,"touchcancel",zr),Fi(Lt,"touchstart",zr),lh(Fi,Ut,"pointerdown,touchstart,mousedown",w_),lh(Fi,Ut,"pointerup,touchend,mouseup",A_),mm=We.utils.checkPrefix("transform"),xh.push(mm),mo=nn(),yh=We.delayedCall(.2,Ma).pause(),go=[Ut,"visibilitychange",function(){var u=_t.innerWidth,h=_t.innerHeight;Ut.hidden?(S_=u,b_=h):(S_!==u||b_!==h)&&Wl()},Ut,"DOMContentLoaded",Ma,_t,"load",Ma,_t,"resize",Wl],oh(Fi),gt.forEach(function(u){return u.enable(0,1)}),l=0;l<ft.length;l+=3)ch(Ni,ft[l],ft[l+1]),ch(Ni,ft[l],ft[l+2])}else if(Ut){var c=function u(){r.enable(),Ut.removeEventListener("DOMContentLoaded",u)};Ut.addEventListener("DOMContentLoaded",c)}}},r.config=function(i){"limitCallbacks"in i&&(um=!!i.limitCallbacks);var n=i.syncInterval;n&&clearInterval(sh)||(sh=n)&&setInterval(P_,n),"ignoreMobileResize"in i&&(gm=r.isTouch===1&&i.ignoreMobileResize),"autoRefreshEvents"in i&&(oh(Ni)||oh(Fi,i.autoRefreshEvents||"none"),k_=(i.autoRefreshEvents+"").indexOf("resize")===-1)},r.scrollerProxy=function(i,n){var s=gn(i),a=ft.indexOf(s),o=Ea(s);~a&&ft.splice(a,o?6:2),n&&(o?Mr.unshift(_t,n,Lt,n,qn,n):Mr.unshift(s,n))},r.clearMatchMedia=function(i){gt.forEach(function(n){return n._ctx&&n._ctx.query===i&&n._ctx.kill(!0,!0)})},r.isInViewport=function(i,n,s){var a=(Xn(i)?gn(i):i).getBoundingClientRect(),o=a[s?Sa:ba]*n||0;return s?a.right-o>0&&a.left+o<_t.innerWidth:a.bottom-o>0&&a.top+o<_t.innerHeight},r.positionInViewport=function(i,n,s){Xn(i)&&(i=gn(i));var a=i.getBoundingClientRect(),o=a[s?Sa:ba],l=n==null?o/2:n in Sh?Sh[n]*o:~n.indexOf("%")?parseFloat(n)*o/100:parseFloat(n)||0;return s?(a.left+l)/_t.innerWidth:(a.top+l)/_t.innerHeight},r.killAll=function(i){if(gt.slice(0).forEach(function(s){return s.vars.id!=="ScrollSmoother"&&s.kill()}),i!==!0){var n=wa.killAll||[];wa={},n.forEach(function(s){return s()})}},r})();pt.version="3.15.1";pt.saveStyles=function(r){return r?Kl(r).forEach(function(e){if(e&&e.style){var t=Wn.indexOf(e);t>=0&&Wn.splice(t,5),Wn.push(e,e.style.cssText,e.getBBox&&e.getAttribute("transform"),We.core.getCache(e),_m())}}):Wn};pt.revert=function(r,e){return Cm(!r,e)};pt.create=function(r,e){return new pt(r,e)};pt.refresh=function(r){return r?Wl(!0):(mo||pt.register())&&Ma(!0)};pt.update=function(r){return++ft.cache&&as(r===!0?2:0)};pt.clearScrollMemory=Q_;pt.maxScroll=function(r,e){return kr(r,e?en:xi)};pt.getScrollFunc=function(r,e){return ns(gn(r),e?en:xi)};pt.getById=function(r){return vm[r]};pt.getAll=function(){return gt.filter(function(r){return r.vars.id!=="ScrollSmoother"})};pt.isScrolling=function(){return!!hr};pt.snapDirectional=Rm;pt.addEventListener=function(r,e){var t=wa[r]||(wa[r]=[]);~t.indexOf(e)||t.push(e)};pt.removeEventListener=function(r,e){var t=wa[r],i=t&&t.indexOf(e);i>=0&&t.splice(i,1)};pt.batch=function(r,e){var t=[],i={},n=e.interval||.016,s=e.batchMax||1e9,a=function(c,u){var h=[],f=[],d=We.delayedCall(n,function(){u(h,f),h=[],f=[]}).pause();return function(p){h.length||d.restart(!0),h.push(p.trigger),f.push(p),s<=h.length&&d.progress(1)}},o;for(o in e)i[o]=o.substr(0,2)==="on"&&rn(e[o])&&o!=="onRefreshInit"?a(o,e[o]):e[o];return rn(s)&&(s=s(),Fi(pt,"refresh",function(){return s=e.batchMax()})),Kl(r).forEach(function(l){var c={};for(o in i)c[o]=i[o];c.trigger=l,t.push(pt.create(c))}),t};var U_=function(e,t,i,n){return t>n?e(n):t<0&&e(0),i>n?(n-t)/(i-t):i<0?t/(t-i):1},pm=function r(e,t){t===!0?e.style.removeProperty("touch-action"):e.style.touchAction=t===!0?"auto":t?"pan-"+t+(li.isTouch?" pinch-zoom":""):"none",e===qn&&r(Lt,t)},ph={auto:1,scroll:1},JM=function(e){var t=e.event,i=e.target,n=e.axis,s=(t.changedTouches?t.changedTouches[0]:t).target,a=s._gsap||We.core.getCache(s),o=nn(),l;if(!a._isScrollT||o-a._isScrollT>2e3){for(;s&&s!==Lt&&(s.scrollHeight<=s.clientHeight&&s.scrollWidth<=s.clientWidth||!(ph[(l=ur(s)).overflowY]||ph[l.overflowX]));)s=s.parentNode;a._isScroll=s&&s!==i&&!Ea(s)&&(ph[(l=ur(s)).overflowY]||ph[l.overflowX]),a._isScrollT=o}(a._isScroll||n==="x")&&(t.stopPropagation(),t._gsapAllow=!0)},ix=function(e,t,i,n){return li.create({target:e,capture:!0,debounce:!1,lockAxis:!0,type:t,onWheel:n=n&&JM,onPress:n,onDrag:n,onScroll:n,onEnable:function(){return i&&Fi(Ut,li.eventTypes[0],B_,!1,!0)},onDisable:function(){return Ni(Ut,li.eventTypes[0],B_,!0)}})},KM=/(input|label|select|textarea)/i,O_,B_=function(e){var t=KM.test(e.target.tagName);(t||O_)&&(e._gsapAllow=!0,O_=t)},jM=function(e){ya(e)||(e={}),e.preventDefault=e.isNormalizer=e.allowClicks=!0,e.type||(e.type="wheel,touch"),e.debounce=!!e.debounce,e.id=e.id||"normalizer";var t=e,i=t.normalizeScrollX,n=t.momentum,s=t.allowNestedScroll,a=t.onRelease,o,l,c=gn(e.target)||qn,u=We.core.globals().ScrollSmoother,h=u&&u.get(),f=Gs&&(e.content&&gn(e.content)||h&&e.content!==!1&&!h.smooth()&&h.content()),d=ns(c,xi),p=ns(c,en),g=1,m=(li.isTouch&&_t.visualViewport?_t.visualViewport.scale*_t.visualViewport.width:_t.outerWidth)/_t.innerWidth,_=0,v=rn(n)?function(){return n(o)}:function(){return n||2.8},M,y,b=ix(c,e.type,!0,s),T=function(){return y=!1},x=zr,S=zr,I=function(){l=kr(c,xi),S=Xl(Gs?1:0,l),i&&(x=Xl(0,kr(c,en))),M=Ta},A=function(){f._gsap.y=Gl(parseFloat(f._gsap.y)+d.offset)+"px",f.style.transform="matrix3d(1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, "+parseFloat(f._gsap.y)+", 0, 1)",d.offset=d.cacheID=0},D=function(){if(y){requestAnimationFrame(T);var K=Gl(o.deltaY/2),k=S(d.v-K);if(f&&k!==d.v+d.offset){d.offset=k-d.v;var C=Gl((parseFloat(f&&f._gsap.y)||0)-d.offset);f.style.transform="matrix3d(1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, "+C+", 0, 1)",f._gsap.y=C+"px",d.cacheID=ft.cache,as()}return!0}d.offset&&A(),y=!0},L,O,P,B,G=function(){I(),L.isActive()&&L.vars.scrollY>l&&(d()>l?L.progress(1)&&d(l):L.resetTo("scrollY",l))};return f&&We.set(f,{y:"+=0"}),e.ignoreCheck=function(U){return Gs&&U.type==="touchmove"&&D(U)||g>1.05&&U.type!=="touchstart"||o.isGesturing||U.touches&&U.touches.length>1},e.onPress=function(){y=!1;var U=g;g=Gl((_t.visualViewport&&_t.visualViewport.scale||1)/m),L.pause(),U!==g&&pm(c,g>1.01?!0:i?!1:"x"),O=p(),P=d(),I(),M=Ta},e.onRelease=e.onGestureStart=function(U,K){if(d.offset&&A(),!K)B.restart(!0);else{ft.cache++;var k=v(),C,W;i&&(C=p(),W=C+k*.05*-U.velocityX/.227,k*=U_(p,C,W,kr(c,en)),L.vars.scrollX=x(W)),C=d(),W=C+k*.05*-U.velocityY/.227,k*=U_(d,C,W,kr(c,xi)),L.vars.scrollY=S(W),L.invalidate().duration(k).play(.01),(Gs&&L.vars.scrollY>=l||C>=l-1)&&We.to({},{onUpdate:G,duration:k})}a&&a(U)},e.onWheel=function(){L._ts&&L.pause(),nn()-_>1e3&&(M=0,_=nn())},e.onChange=function(U,K,k,C,W){if(Ta!==M&&I(),K&&i&&p(x(C[2]===K?O+(U.startX-U.x):p()+K-C[1])),k){d.offset&&A();var ie=W[2]===k,xe=ie?P+U.startY-U.y:d()+k-W[1],X=S(xe);ie&&xe!==X&&(P+=X-xe),d(X)}(k||K)&&as()},e.onEnable=function(){pm(c,i?!1:"x"),pt.addEventListener("refresh",G),Fi(_t,"resize",G),d.smooth&&(d.target.style.scrollBehavior="auto",d.smooth=p.smooth=!1),b.enable()},e.onDisable=function(){pm(c,!0),Ni(_t,"resize",G),pt.removeEventListener("refresh",G),b.kill()},e.lockAxis=e.lockAxis!==!1,o=new li(e),o.iOS=Gs,Gs&&!d()&&d(1),Gs&&We.ticker.add(zr),B=o._dc,L=We.to(o,{ease:"power4",paused:!0,inherit:!1,scrollX:i?"+=0.1":"+=0",scrollY:"+=0.1",modifiers:{scrollY:tx(d,d(),function(){return L.pause()})},onUpdate:as,onComplete:B.vars.onComplete}),o};pt.sort=function(r){if(rn(r))return gt.sort(r);var e=_t.pageYOffset||0;return pt.getAll().forEach(function(t){return t._sortY=t.trigger?e+t.trigger.getBoundingClientRect().top:t.start+_t.innerHeight}),gt.sort(r||function(t,i){return(t.vars.refreshPriority||0)*-1e6+(t.vars.containerAnimation?1e6:t._sortY)-((i.vars.containerAnimation?1e6:i._sortY)+(i.vars.refreshPriority||0)*-1e6)})};pt.observe=function(r){return new li(r)};pt.normalizeScroll=function(r){if(typeof r>"u")return _n;if(r===!0&&_n)return _n.enable();if(r===!1){_n&&_n.kill(),_n=r;return}var e=r instanceof li?r:jM(r);return _n&&_n.target===e.target&&_n.kill(),Ea(e.target)&&(_n=e),e};pt.core={_getVelocityProp:rh,_inputObserver:ix,_scrollers:ft,_proxies:Mr,bridge:{ss:function(){hr||Aa("scrollStart"),hr=nn()},ref:function(){return tn}}};W_()&&We.registerPlugin(pt);var Ql=[{id:"hero",vh:170,theme:"night",title:[["Dacia contra "],["Roma",!0]],beats:[{at:0,text:["Dou\u0103 r\u0103zboaie. Doi conduc\u0103tori. O lume schimbat\u0103."]}]},{id:"draco",vh:230,theme:"night",title:[["Steagul "],["dacilor",!0]],beats:[{at:0,text:["Se numea draco: un cap de lup din metal, cu o coad\u0103 de p\xE2nz\u0103."]},{at:.55,text:[]}],labels:[{part:"head",title:"Capul de lup",text:"Era din metal, cu gura larg deschis\u0103."},{part:"teeth",title:"Gura",text:"Unii cercet\u0103tori cred c\u0103 v\xE2ntul scotea un \u0219uierat."},{part:"tail",title:"Coada de p\xE2nz\u0103",text:"Se umfla \xEEn v\xE2nt ca un tub."},{part:"pole",title:"Pr\u0103jina",text:"Draco apare de circa 20 de ori pe Columna lui Traian."}]},{id:"dacia",vh:260,theme:"forest",title:[["Lumea "],["dacilor",!0]],beats:[{at:0,text:["\xCEn Mun\u021Bii Or\u0103\u0219tiei, dacii au ridicat cet\u0103\u021Bi cu ziduri de piatr\u0103.","Capitala lui Decebal era Sarmizegetusa Regia, la circa 1\xA0200 m altitudine."]},{at:.36,text:["Burebista a unit dacii \xEEn secolul I \xEE.Hr.; Decebal a devenit rege abia \xEEn 87 d.Hr.","\xCEntre ei sunt circa 130 de ani: nu s-au cunoscut niciodat\u0103."]},{at:.68,text:["Erau agricultori, mineri \u0219i me\u0219teri \xEEn fier \u0219i argint.","Sanctuarele lor de andezit sunt \xEEnc\u0103 un mister: istoricii nu \u0219tiu sigur la ce foloseau."]}]},{id:"causes",vh:260,theme:"marble",title:[["De ce a \xEEnceput "],["r\u0103zboiul?",!0]],beats:[{at:0,cause:0},{at:.2,cause:1},{at:.4,cause:2},{at:.6,cause:3},{at:.8,cause:4}]},{id:"war1",vh:260,theme:"map",title:[["Primul r\u0103zboi, "],["101\u2013102",!0]],beats:[{at:0,stop:0},{at:.25,stop:1},{at:.5,stop:2},{at:.75,stop:3}]},{id:"bridge",vh:230,theme:"river",title:[["Podul "],["imposibil",!0]],beats:[{at:0,text:["\xCEntre r\u0103zboaie, Apolodor din Damasc a construit un pod peste Dun\u0103re, la Drobeta.","20 de pile de piatr\u0103, arce de lemn."]},{at:.5,text:["Lung de circa 1\xA0135 m: cam c\xE2t 11 terenuri de fotbal puse cap la cap.","Armata putea trece fluviul oric\xE2nd, \u0219i vara, \u0219i iarna."]}]},{id:"war2",vh:240,theme:"ember",title:[["Al doilea r\u0103zboi, "],["105\u2013106",!0]],beats:[{at:0,text:["Decebal nu a respectat pacea: s-a re\xEEnarmat \u0219i \u0219i-a ref\u0103cut cet\u0103\u021Bile.","Senatul l-a declarat din nou du\u0219man al Romei."]},{at:.36,text:["\xCEn 106, romanii au asediat Sarmizegetusa Regia \u0219i au cucerit-o."]},{at:.68,text:["Decebal s-a retras \xEEn mun\u021Bi \u0219i, ca s\u0103 nu fie prins, \u0219i-a luat via\u021Ba.","R\u0103zboaiele daco-romane se \xEEncheiaser\u0103."]}]},{id:"column",vh:320,theme:"stone",title:[["Povestea din "],["piatr\u0103",!0]],beats:[{at:0,text:["Columna lui Traian, Roma, anul 113.","O band\u0103 sculptat\u0103 de circa 190 m se \xEEnf\u0103\u0219oar\u0103 \xEEn jurul ei, cu 155 de scene."]},{at:.42,text:["Aten\u021Bie: este povestea spus\u0103 de \xEEnving\u0103tori.","Columna laud\u0103 armata roman\u0103; nu este o cronic\u0103 neutr\u0103."]},{at:.62,frieze:!0}]},{id:"after",vh:260,theme:"dawn",title:[["Ce a r\u0103mas "],["dup\u0103",!0]],beats:[{at:0,text:["Din 106, o parte din Dacia devine provincie roman\u0103, cu capitala la Ulpia Traiana Sarmizegetusa.","Dacii liberi, de exemplu carpii, r\u0103m\xE2n \xEEn afara ei."]},{at:.34,text:["Vin coloni\u0219ti din tot Imperiul; apar drumuri, ora\u0219e \u0219i mine de aur.","\xCEncepe romanizarea: limba latin\u0103, legile \u0219i obiceiurile romane."]},{at:.66,text:["Pe la 271\u2013275, \xEEmp\u0103ratul Aurelian retrage armata \u0219i administra\u021Bia la sud de Dun\u0103re.","Istoricii \xEEnc\u0103 discut\u0103 c\xE2\u021Bi oameni au r\u0103mas \xEEn nord."]}]}],nx=[{tag:"Sigur",title:"\xCEnfr\xE2ngerile de sub Domi\u021Bian",text:"\xCEntre 85/86 \u0219i 88, dacii au \xEEnvins dou\u0103 armate romane. Roma nu uitase."},{tag:"Sigur",title:"Pacea din 89",text:"Decebal devenise rege clientelar \u0219i primea bani de la Roma \xEEn fiecare an. Traian nu voia s\u0103 mai pl\u0103teasc\u0103."},{tag:"Sigur",title:"Siguran\u021Ba Dun\u0103rii",text:"Un regat dac tot mai puternic amenin\u021Ba provinciile romane de la sud de fluviu."},{tag:"Sigur",title:"Prestigiul",text:"Traian voia o victorie mare, care s\u0103 \u0219tearg\u0103 ru\u0219inea trecutului."},{tag:"Dezb\u0103tut",title:"Aurul \u0219i resursele",text:"Dacia avea mine de aur. Istoricii nu sunt siguri c\xE2t de mult a contat aurul \xEEn decizia lui Traian."}],rx=[{title:"Trecerea Dun\u0103rii, 101",text:"Armata roman\u0103 trece fluviul pe poduri de vase, pornind din zona Viminacium.",note:"Traseu aproximativ"},{title:"Tapae, 101",text:"O b\u0103t\u0103lie grea, c\xE2\u0219tigat\u0103 de romani. Cassius Dio scrie c\u0103 Traian \u0219i-a rupt hainele ca s\u0103 fac\u0103 bandaje pentru r\u0103ni\u021Bi."},{title:"Atacul din iarn\u0103, 101\u2013102",text:"Dacii \u0219i alia\u021Bii lor roxolani atac\u0103 Moesia, la sud de Dun\u0103re. Romanii c\xE2\u0219tig\u0103 l\xE2ng\u0103 Adamclisi, unde vor ridica monumentul Tropaeum Traiani."},{title:"Pacea din 102",text:"Decebal r\u0103m\xE2ne rege, dar pred\u0103 armele \u0219i me\u0219terii \u0219i \xEE\u0219i d\u0103r\xE2m\u0103 cet\u0103\u021Bile.",note:"Pacea nu va \u021Bine mult."}],yo={viminacium:[21.21,44.74],lederata:[21.33,44.81],tibiscum:[22.18,45.47],tapae:[22.66,45.5],regia:[23.31,45.62],drobeta:[22.66,44.63],adamclisi:[27.95,44.09],nicopolis:[25.61,43.21],ulpia:[22.79,45.51],apulum:[23.57,46.07],napoca:[23.6,46.77],porolissum:[23.18,47.18],romula:[24.43,44.12],potaissa:[23.76,46.56]};var sx=[{title:"Trecerea Dun\u0103rii",text:"Legiunile trec fluviul pe un pod de vase."},{title:"Lupta de la Tapae",text:"Ploaie, p\u0103dure \u0219i o victorie grea."},{title:"Pacea din 102",text:"Solii lui Decebal cer pace."},{title:"Podul de la Drobeta",text:"Pile de piatr\u0103, arce de lemn."},{title:"Asediul",text:"Scuturi lipite, ziduri de piatr\u0103."},{title:"Plecarea",text:"Familii de daci \xEE\u0219i duc turmele mai departe."}];var ax=[{year:"c. 82\u201344 \xEE.Hr.",x:0,title:"Burebista",text:"Regele Burebista une\u0219te triburile dacilor \xEEntr-un regat mare. Dup\u0103 moartea lui, regatul se \xEEmparte."},{year:"85/86\u201388",x:1,title:"R\u0103zboiul lui Domi\u021Bian",text:"Dacii atac\u0103 Moesia. Guvernatorul Oppius Sabinus \u0219i apoi Cornelius Fuscus sunt \xEEnvin\u0219i. \xCEn 88, romanii c\xE2\u0219tig\u0103 la Tapae."},{year:"87",x:1.4,title:"Decebal devine rege",text:"Decebal conduce dacii din Mun\u021Bii Or\u0103\u0219tiei, cu capitala la Sarmizegetusa Regia."},{year:"89",x:2,title:"Pacea lui Domi\u021Bian",text:"Decebal devine rege clientelar: prime\u0219te bani anual \u0219i me\u0219teri de la Roma."},{year:"98",x:3,title:"Traian, \xEEmp\u0103rat",text:"Traian ajunge \xEEmp\u0103rat. Nu mai vrea s\u0103 pl\u0103teasc\u0103 dacilor."},{year:"101",x:4,title:"\xCEncepe primul r\u0103zboi",text:"Romanii trec Dun\u0103rea pe poduri de vase. Victorie grea la Tapae."},{year:"101\u2013102",x:4.6,title:"Atacul din iarn\u0103",text:"Dacii \u0219i roxolanii atac\u0103 Moesia. Romanii c\xE2\u0219tig\u0103 l\xE2ng\u0103 Adamclisi."},{year:"102",x:5.2,title:"Pacea din 102",text:"Decebal pred\u0103 armele \u0219i me\u0219terii \u0219i \xEE\u0219i d\u0103r\xE2m\u0103 cet\u0103\u021Bile."},{year:"c. 103\u2013105",x:6,title:"Podul de la Drobeta",text:"Apolodor din Damasc construie\u0219te podul peste Dun\u0103re: 20 de pile de piatr\u0103, arce de lemn."},{year:"105",x:6.8,title:"\xCEncepe al doilea r\u0103zboi",text:"Decebal \xEEncalc\u0103 pacea. Senatul \xEEl declar\u0103 du\u0219man, iar Traian porne\u0219te din nou."},{year:"106",x:7.6,title:"C\u0103derea Sarmizegetusei",text:"Romanii cuceresc capitala. Decebal \xEE\u0219i ia via\u021Ba ca s\u0103 nu fie prins. Se formeaz\u0103 provincia Dacia."},{year:"c. 106\u2013110",x:8.3,title:"Ulpia Traiana Sarmizegetusa",text:"Este fondat\u0103 capitala provinciei, un ora\u0219 roman nou, la circa 40 km de vechea capital\u0103 dacic\u0103."},{year:"109",x:8.9,title:"Tropaeum Traiani",text:"La Adamclisi este ridicat un mare monument al victoriei, cu 54 de metope sculptate."},{year:"113",x:9.5,title:"Columna lui Traian",text:"La Roma este inaugurat\u0103 Columna, cu o friz\u0103 de circa 190 m \u0219i 155 de scene."},{year:"c. 271\u2013275",x:11,title:"Retragerea aurelian\u0103",text:"\xCEmp\u0103ratul Aurelian retrage armata \u0219i administra\u021Bia la sud de Dun\u0103re."}];var ec=[{type:"mc",q:"Care \xEEmp\u0103rat roman a cucerit Dacia lui Decebal?",options:["Domi\u021Bian","Traian","Aurelian","Hadrian"],answer:1,why:"Traian a condus ambele r\u0103zboaie, 101\u2013102 \u0219i 105\u2013106."},{type:"tf",q:"Burebista \u0219i Decebal au luptat \xEEmpreun\u0103 \xEEmpotriva romanilor.",answer:!1,why:"Fals. \xCEntre ei sunt circa 130 de ani: Burebista a murit \xEEn jurul anului 44 \xEE.Hr., iar Decebal a devenit rege \xEEn 87 d.Hr."},{type:"year",q:"\xCEn ce ani a avut loc primul r\u0103zboi daco-roman?",options:["86\u201389","101\u2013102","105\u2013106","271\u2013275"],answer:1,why:"Primul r\u0103zboi: 101\u2013102. Al doilea: 105\u2013106."},{type:"mc",q:"Unde se afla capitala lui Decebal?",options:["Ulpia Traiana Sarmizegetusa","Apulum","Sarmizegetusa Regia","Drobeta"],answer:2,why:"Sarmizegetusa Regia, \xEEn Mun\u021Bii Or\u0103\u0219tiei. Ulpia Traiana Sarmizegetusa este ora\u0219ul roman construit dup\u0103 cucerire."},{type:"mc",q:"Ce motiv al r\u0103zboiului \xEEl d\u0103 chiar istoricul antic Cassius Dio?",options:["Aurul din Mun\u021Bii Apuseni","Banii pl\u0103ti\u021Bi anual dacilor \u0219i puterea tot mai mare a lui Decebal","O ceart\u0103 \xEEntre Traian \u0219i Burebista","Construirea podului de la Drobeta"],answer:1,why:"Dio spune c\u0103 Traian era nemul\u021Bumit de banii pl\u0103ti\u021Bi dacilor \u0219i de puterea lui Decebal. Rolul aurului este dezb\u0103tut."},{type:"mc",q:"Ce cerea pacea din 102?",options:["Ca Roma s\u0103 pl\u0103teasc\u0103 dacilor","Ca Dacia s\u0103 devin\u0103 imediat provincie","Ca dacii s\u0103 predea armele \u0219i me\u0219terii \u0219i s\u0103-\u0219i d\u0103r\xE2me cet\u0103\u021Bile","Ca Decebal s\u0103 plece la Roma"],answer:2,why:"Decebal r\u0103m\xE2nea rege, dar preda armele, ma\u0219inile de r\u0103zboi \u0219i me\u0219terii \u0219i \xEE\u0219i d\u0103r\xE2ma cet\u0103\u021Bile."},{type:"mc",q:"Ce a construit Apolodor din Damasc la Drobeta?",options:["Un pod peste Dun\u0103re","Columna lui Traian","Un sanctuar circular","Monumentul de la Adamclisi"],answer:0,why:"Podul de la Drobeta: 20 de pile de piatr\u0103, arce de lemn, circa 1\xA0135 m lungime."},{type:"tf",q:"Columna lui Traian este o cronic\u0103 neutr\u0103 a r\u0103zboaielor.",answer:!1,why:"Fals. Columna a fost f\u0103cut\u0103 de \xEEnving\u0103tori ca s\u0103-l laude pe Traian. Este propagand\u0103 roman\u0103."},{type:"tf",q:"Romanii au cucerit tot teritoriul locuit de daci.",answer:!1,why:"Fals. Provincia cuprindea Banatul, Oltenia \u0219i Transilvania. Dacii liberi, de exemplu carpii, au r\u0103mas \xEEn afara ei."},{type:"mc",q:"Cine a retras armata \u0219i administra\u021Bia roman\u0103 din Dacia, pe la 271\u2013275?",options:["Traian","Decebal","Aurelian","Domi\u021Bian"],answer:2,why:"\xCEmp\u0103ratul Aurelian. C\xE2\u021Bi oameni au r\u0103mas la nord de Dun\u0103re este \xEEnc\u0103 discutat."}];var Vx=0,p0=1,Wx=2;var Ha=1,Xx=2,jo=3,ea=0,Ri=1,ii=2,xs=0,Qo=1,Wr=2,m0=3,g0=4,qx=5;var Ga=100,Yx=101,Zx=102,$x=103,Jx=104,Kx=200,jx=201,Qx=202,ev=203,_0=204,x0=205,tv=206,iv=207,nv=208,rv=209,sv=210,av=211,ov=212,lv=213,cv=214,ed=0,td=1,id=2,ko=3,nd=4,rd=5,sd=6,ad=7,Fd=0,uv=1,hv=2,Xr=0,qc=1,Yc=2,Zc=3,Va=4,$c=5,Jc=6,Kc=7;var v0=300,Wa=301,el=302,Ud=303,Od=304,Ho=1e3,fr=1001,od=1002,Oi=1003,dv=1004;var jc=1005;var Mn=1006,Bd=1007;var vs=1008;var Nn=1009,y0=1010,M0=1011,tl=1012,zd=1013,Pr=1014,mr=1015,Ci=1016,kd=1017,Hd=1018,Xa=1020,S0=35902,b0=35899,T0=1021,E0=1022,Ir=1023,fs=1026,ys=1027,Gd=1028,Vd=1029,ta=1030,Wd=1031;var Xd=1033,Qc=33776,eu=33777,tu=33778,iu=33779,qd=35840,Yd=35841,Zd=35842,$d=35843,Jd=36196,Kd=37492,jd=37496,Qd=37488,ef=37489,nu=37490,tf=37491,nf=37808,rf=37809,sf=37810,af=37811,of=37812,lf=37813,cf=37814,uf=37815,hf=37816,df=37817,ff=37818,pf=37819,mf=37820,gf=37821,_f=36492,xf=36494,vf=36495,yf=36283,Mf=36284,ru=36285,Sf=36286;var fc=2300,ld=2301,jh=2302,i0=2303,n0=2400,r0=2401,s0=2402;var fv=3200;var su=0,pv=1,Ms="",Xi="srgb",pc="srgb-linear",mc="linear",Pt="srgb";var Qh=7680;var mv=519,gv=512,_v=513,xv=514,w0=515,vv=516,yv=517,A0=518,R0=519,C0=35044;var P0="300 es",pr=2e3,Go=2001;function QM(r){for(let e=r.length-1;e>=0;--e)if(r[e]>=65535)return!0;return!1}function eS(r){return ArrayBuffer.isView(r)&&!(r instanceof DataView)}function gc(r){return document.createElementNS("http://www.w3.org/1999/xhtml",r)}function Mv(){let r=gc("canvas");return r.style.display="block",r}var ox={},Vo=null;function _c(...r){let e="THREE."+r.shift();Vo?Vo("log",e,...r):console.log(e,...r)}function Sv(r){let e=r[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=r[1];t&&t.isStackTrace?r[0]+=" "+t.getLocation():r[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return r}function rt(...r){r=Sv(r);let e="THREE."+r.shift();if(Vo)Vo("warn",e,...r);else{let t=r[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...r)}}function st(...r){r=Sv(r);let e="THREE."+r.shift();if(Vo)Vo("error",e,...r);else{let t=r[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...r)}}function La(...r){let e=r.join(" ");e in ox||(ox[e]=!0,rt(...r))}function bv(r,e,t){return new Promise(function(i,n){function s(){switch(r.clientWaitSync(e,r.SYNC_FLUSH_COMMANDS_BIT,0)){case r.WAIT_FAILED:n();break;case r.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:i()}}setTimeout(s,t)})}var Tv={[ed]:ed,[id]:sd,[nd]:nd,[ko]:rd,[td]:td,[sd]:id,[ad]:ad,[rd]:ko},Gr=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let n=i[e];if(n!==void 0){let s=n.indexOf(t);s!==-1&&n.splice(s,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let n=i.slice(0);for(let s=0,a=n.length;s<a;s++)n[s].call(this,e);e.target=null}}},sn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Pm=Math.PI/180,cd=180/Math.PI;function ia(){let r=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(sn[r&255]+sn[r>>8&255]+sn[r>>16&255]+sn[r>>24&255]+"-"+sn[e&255]+sn[e>>8&255]+"-"+sn[e>>16&15|64]+sn[e>>24&255]+"-"+sn[t&63|128]+sn[t>>8&255]+"-"+sn[t>>16&255]+sn[t>>24&255]+sn[i&255]+sn[i>>8&255]+sn[i>>16&255]+sn[i>>24&255]).toLowerCase()}function xt(r,e,t){return Math.max(e,Math.min(t,r))}function tS(r,e){return(r%e+e)%e}function Im(r,e,t){return(1-t)*r+t*e}function Ev(r){return Math.pow(2,Math.floor(Math.log(r)/Math.LN2))}function bf(r){switch(r.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function wv(r,e){if(e.constructor===Float32Array)return r;let t=bf(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(r/t,-1)}function Av(r,e){if(e.constructor===Float32Array)return r;let t=bf(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(r*t)}var U0=class U0{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,n=e.elements;return this.x=n[0]*t+n[3]*i+n[6],this.y=n[1]*t+n[4]*i+n[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=xt(this.x,e.x,t.x),this.y=xt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=xt(this.x,e,t),this.y=xt(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(xt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(xt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),n=Math.sin(t),s=this.x-e.x,a=this.y-e.y;return this.x=s*i-a*n+e.x,this.y=s*n+a*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};U0.prototype.isVector2=!0;var ue=U0,ci=class{constructor(e=0,t=0,i=0,n=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=n}static slerpFlat(e,t,i,n,s,a,o){let l=i[n+0],c=i[n+1],u=i[n+2],h=i[n+3],f=s[a+0],d=s[a+1],p=s[a+2],g=s[a+3];if(h!==g||l!==f||c!==d||u!==p){let m=l*f+c*d+u*p+h*g;m<0&&(f=-f,d=-d,p=-p,g=-g,m=-m);let _=1-o;if(m<.9995){let v=Math.acos(m),M=Math.sin(v);_=Math.sin(_*v)/M,o=Math.sin(o*v)/M,l=l*_+f*o,c=c*_+d*o,u=u*_+p*o,h=h*_+g*o}else{l=l*_+f*o,c=c*_+d*o,u=u*_+p*o,h=h*_+g*o;let v=1/Math.sqrt(l*l+c*c+u*u+h*h);l*=v,c*=v,u*=v,h*=v}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=h}static multiplyQuaternionsFlat(e,t,i,n,s,a){let o=i[n],l=i[n+1],c=i[n+2],u=i[n+3],h=s[a],f=s[a+1],d=s[a+2],p=s[a+3];return e[t]=o*p+u*h+l*d-c*f,e[t+1]=l*p+u*f+c*h-o*d,e[t+2]=c*p+u*d+o*f-l*h,e[t+3]=u*p-o*h-l*f-c*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,n){return this._x=e,this._y=t,this._z=i,this._w=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,n=e._y,s=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(i/2),u=o(n/2),h=o(s/2),f=l(i/2),d=l(n/2),p=l(s/2);switch(a){case"XYZ":this._x=f*u*h+c*d*p,this._y=c*d*h-f*u*p,this._z=c*u*p+f*d*h,this._w=c*u*h-f*d*p;break;case"YXZ":this._x=f*u*h+c*d*p,this._y=c*d*h-f*u*p,this._z=c*u*p-f*d*h,this._w=c*u*h+f*d*p;break;case"ZXY":this._x=f*u*h-c*d*p,this._y=c*d*h+f*u*p,this._z=c*u*p+f*d*h,this._w=c*u*h-f*d*p;break;case"ZYX":this._x=f*u*h-c*d*p,this._y=c*d*h+f*u*p,this._z=c*u*p-f*d*h,this._w=c*u*h+f*d*p;break;case"YZX":this._x=f*u*h+c*d*p,this._y=c*d*h+f*u*p,this._z=c*u*p-f*d*h,this._w=c*u*h-f*d*p;break;case"XZY":this._x=f*u*h-c*d*p,this._y=c*d*h-f*u*p,this._z=c*u*p+f*d*h,this._w=c*u*h+f*d*p;break;default:rt("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,n=Math.sin(i);return this._x=e.x*n,this._y=e.y*n,this._z=e.z*n,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],n=t[4],s=t[8],a=t[1],o=t[5],l=t[9],c=t[2],u=t[6],h=t[10],f=i+o+h;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(u-l)*d,this._y=(s-c)*d,this._z=(a-n)*d}else if(i>o&&i>h){let d=2*Math.sqrt(1+i-o-h);this._w=(u-l)/d,this._x=.25*d,this._y=(n+a)/d,this._z=(s+c)/d}else if(o>h){let d=2*Math.sqrt(1+o-i-h);this._w=(s-c)/d,this._x=(n+a)/d,this._y=.25*d,this._z=(l+u)/d}else{let d=2*Math.sqrt(1+h-i-o);this._w=(a-n)/d,this._x=(s+c)/d,this._y=(l+u)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(xt(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let n=Math.min(1,t/i);return this.slerp(e,n),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,n=e._y,s=e._z,a=e._w,o=t._x,l=t._y,c=t._z,u=t._w;return this._x=i*u+a*o+n*c-s*l,this._y=n*u+a*l+s*o-i*c,this._z=s*u+a*c+i*l-n*o,this._w=a*u-i*o-n*l-s*c,this._onChangeCallback(),this}slerp(e,t){let i=e._x,n=e._y,s=e._z,a=e._w,o=this.dot(e);o<0&&(i=-i,n=-n,s=-s,a=-a,o=-o);let l=1-t;if(o<.9995){let c=Math.acos(o),u=Math.sin(c);l=Math.sin(l*c)/u,t=Math.sin(t*c)/u,this._x=this._x*l+i*t,this._y=this._y*l+n*t,this._z=this._z*l+s*t,this._w=this._w*l+a*t,this._onChangeCallback()}else this._x=this._x*l+i*t,this._y=this._y*l+n*t,this._z=this._z*l+s*t,this._w=this._w*l+a*t,this.normalize();return this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),n=Math.sqrt(1-i),s=Math.sqrt(i);return this.set(n*Math.sin(e),n*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},O0=class O0{constructor(e=0,t=0,i=0){this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(lx.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(lx.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,n=this.z,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6]*n,this.y=s[1]*t+s[4]*i+s[7]*n,this.z=s[2]*t+s[5]*i+s[8]*n,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,n=this.z,s=e.elements,a=1/(s[3]*t+s[7]*i+s[11]*n+s[15]);return this.x=(s[0]*t+s[4]*i+s[8]*n+s[12])*a,this.y=(s[1]*t+s[5]*i+s[9]*n+s[13])*a,this.z=(s[2]*t+s[6]*i+s[10]*n+s[14])*a,this}applyQuaternion(e){let t=this.x,i=this.y,n=this.z,s=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*n-o*i),u=2*(o*t-s*n),h=2*(s*i-a*t);return this.x=t+l*c+a*h-o*u,this.y=i+l*u+o*c-s*h,this.z=n+l*h+s*u-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,n=this.z,s=e.elements;return this.x=s[0]*t+s[4]*i+s[8]*n,this.y=s[1]*t+s[5]*i+s[9]*n,this.z=s[2]*t+s[6]*i+s[10]*n,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=xt(this.x,e.x,t.x),this.y=xt(this.y,e.y,t.y),this.z=xt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=xt(this.x,e,t),this.y=xt(this.y,e,t),this.z=xt(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(xt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,n=e.y,s=e.z,a=t.x,o=t.y,l=t.z;return this.x=n*l-s*o,this.y=s*a-i*l,this.z=i*o-n*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Dm.copy(this).projectOnVector(e),this.sub(Dm)}reflect(e){return this.sub(Dm.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(xt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,n=this.z-e.z;return t*t+i*i+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let n=Math.sin(t)*e;return this.x=n*Math.sin(i),this.y=Math.cos(t)*e,this.z=n*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),n=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=n,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};O0.prototype.isVector3=!0;var N=O0,Dm=new N,lx=new ci,B0=class B0{constructor(e,t,i,n,s,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,n,s,a,o,l,c)}set(e,t,i,n,s,a,o,l,c){let u=this.elements;return u[0]=e,u[1]=n,u[2]=o,u[3]=t,u[4]=s,u[5]=l,u[6]=i,u[7]=a,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,n=t.elements,s=this.elements,a=i[0],o=i[3],l=i[6],c=i[1],u=i[4],h=i[7],f=i[2],d=i[5],p=i[8],g=n[0],m=n[3],_=n[6],v=n[1],M=n[4],y=n[7],b=n[2],T=n[5],x=n[8];return s[0]=a*g+o*v+l*b,s[3]=a*m+o*M+l*T,s[6]=a*_+o*y+l*x,s[1]=c*g+u*v+h*b,s[4]=c*m+u*M+h*T,s[7]=c*_+u*y+h*x,s[2]=f*g+d*v+p*b,s[5]=f*m+d*M+p*T,s[8]=f*_+d*y+p*x,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],n=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8];return t*a*u-t*o*c-i*s*u+i*o*l+n*s*c-n*a*l}invert(){let e=this.elements,t=e[0],i=e[1],n=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8],h=u*a-o*c,f=o*l-u*s,d=c*s-a*l,p=t*h+i*f+n*d;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let g=1/p;return e[0]=h*g,e[1]=(n*c-u*i)*g,e[2]=(o*i-n*a)*g,e[3]=f*g,e[4]=(u*t-n*l)*g,e[5]=(n*s-o*t)*g,e[6]=d*g,e[7]=(i*l-c*t)*g,e[8]=(a*t-i*s)*g,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,n,s,a,o){let l=Math.cos(s),c=Math.sin(s);return this.set(i*l,i*c,-i*(l*a+c*o)+a+e,-n*c,n*l,-n*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return La("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Lm.makeScale(e,t)),this}rotate(e){return La("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Lm.makeRotation(-e)),this}translate(e,t){return La("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Lm.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let n=0;n<9;n++)if(t[n]!==i[n])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}};B0.prototype.isMatrix3=!0;var ot=B0,Lm=new ot,cx=new ot().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),ux=new ot().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function iS(){let r={enabled:!0,workingColorSpace:pc,spaces:{},convert:function(n,s,a){return this.enabled===!1||s===a||!s||!a||(this.spaces[s].transfer===Pt&&(n.r=ds(n.r),n.g=ds(n.g),n.b=ds(n.b)),this.spaces[s].primaries!==this.spaces[a].primaries&&(n.applyMatrix3(this.spaces[s].toXYZ),n.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Pt&&(n.r=zo(n.r),n.g=zo(n.g),n.b=zo(n.b))),n},workingToColorSpace:function(n,s){return this.convert(n,this.workingColorSpace,s)},colorSpaceToWorking:function(n,s){return this.convert(n,s,this.workingColorSpace)},getPrimaries:function(n){return this.spaces[n].primaries},getTransfer:function(n){return n===Ms?mc:this.spaces[n].transfer},getToneMappingMode:function(n){return this.spaces[n].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(n,s=this.workingColorSpace){return n.fromArray(this.spaces[s].luminanceCoefficients)},define:function(n){Object.assign(this.spaces,n)},_getMatrix:function(n,s,a){return n.copy(this.spaces[a].fromXYZ).multiply(this.spaces[s].toXYZ)},_getDrawingBufferColorSpace:function(n){return this.spaces[n].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(n=this.workingColorSpace){return this.spaces[n].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return r.define({[pc]:{primaries:e,whitePoint:i,transfer:mc,toXYZ:cx,fromXYZ:ux,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Xi},outputColorSpaceConfig:{drawingBufferColorSpace:Xi}},[Xi]:{primaries:e,whitePoint:i,transfer:Pt,toXYZ:cx,fromXYZ:ux,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Xi}}}),r}var St=iS();function ds(r){return r<.04045?r*.0773993808:Math.pow(r*.9478672986+.0521327014,2.4)}function zo(r){return r<.0031308?r*12.92:1.055*Math.pow(r,.41666)-.055}var Mo,ud=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{Mo===void 0&&(Mo=gc("canvas")),Mo.width=e.width,Mo.height=e.height;let n=Mo.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),i=Mo}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=gc("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let n=i.getImageData(0,0,e.width,e.height),s=n.data;for(let a=0;a<s.length;a++)s[a]=ds(s[a]/255)*255;return i.putImageData(n,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(ds(t[i]/255)*255):t[i]=ds(t[i]);return{data:t,width:e.width,height:e.height}}else return rt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},nS=0,Wo=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:nS++}),this.uuid=ia(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},n=this.data;if(n!==null){let s;if(Array.isArray(n)){s=[];for(let a=0,o=n.length;a<o;a++)n[a].isDataTexture?s.push(Nm(n[a].image)):s.push(Nm(n[a]))}else s=Nm(n);i.url=s}return t||(e.images[this.uuid]=i),i}};function Nm(r){return typeof HTMLImageElement<"u"&&r instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&r instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&r instanceof ImageBitmap?ud.getDataURL(r):r.data?{data:Array.from(r.data),width:r.width,height:r.height,type:r.data.constructor.name}:(rt("Texture: Unable to serialize Texture."),{})}var rS=0,Fm=new N,Sn=class r extends Gr{constructor(e=r.DEFAULT_IMAGE,t=r.DEFAULT_MAPPING,i=fr,n=fr,s=Mn,a=vs,o=Ir,l=Nn,c=r.DEFAULT_ANISOTROPY,u=Ms){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:rS++}),this.uuid=ia(),this.name="",this.source=new Wo(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=n,this.magFilter=s,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new ue(0,0),this.repeat=new ue(1,1),this.center=new ue(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ot,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Fm).x}get height(){return this.source.getSize(Fm).y}get depth(){return this.source.getSize(Fm).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let i=e[t];if(i===void 0){rt(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let n=this[t];if(n===void 0){rt(`Texture.setValues(): property '${t}' does not exist.`);continue}n&&i&&n.isVector2&&i.isVector2||n&&i&&n.isVector3&&i.isVector3||n&&i&&n.isMatrix3&&i.isMatrix3?n.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==v0)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Ho:e.x=e.x-Math.floor(e.x);break;case fr:e.x=e.x<0?0:1;break;case od:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Ho:e.y=e.y-Math.floor(e.y);break;case fr:e.y=e.y<0?0:1;break;case od:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Sn.DEFAULT_IMAGE=null;Sn.DEFAULT_MAPPING=v0;Sn.DEFAULT_ANISOTROPY=1;var z0=class z0{constructor(e=0,t=0,i=0,n=1){this.x=e,this.y=t,this.z=i,this.w=n}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,n){return this.x=e,this.y=t,this.z=i,this.w=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,n=this.z,s=this.w,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*n+a[12]*s,this.y=a[1]*t+a[5]*i+a[9]*n+a[13]*s,this.z=a[2]*t+a[6]*i+a[10]*n+a[14]*s,this.w=a[3]*t+a[7]*i+a[11]*n+a[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,n,s,l=e.elements,c=l[0],u=l[4],h=l[8],f=l[1],d=l[5],p=l[9],g=l[2],m=l[6],_=l[10];if(Math.abs(u-f)<.01&&Math.abs(h-g)<.01&&Math.abs(p-m)<.01){if(Math.abs(u+f)<.1&&Math.abs(h+g)<.1&&Math.abs(p+m)<.1&&Math.abs(c+d+_-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let M=(c+1)/2,y=(d+1)/2,b=(_+1)/2,T=(u+f)/4,x=(h+g)/4,S=(p+m)/4;return M>y&&M>b?M<.01?(i=0,n=.707106781,s=.707106781):(i=Math.sqrt(M),n=T/i,s=x/i):y>b?y<.01?(i=.707106781,n=0,s=.707106781):(n=Math.sqrt(y),i=T/n,s=S/n):b<.01?(i=.707106781,n=.707106781,s=0):(s=Math.sqrt(b),i=x/s,n=S/s),this.set(i,n,s,t),this}let v=Math.sqrt((m-p)*(m-p)+(h-g)*(h-g)+(f-u)*(f-u));return Math.abs(v)<.001&&(v=1),this.x=(m-p)/v,this.y=(h-g)/v,this.z=(f-u)/v,this.w=Math.acos((c+d+_-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=xt(this.x,e.x,t.x),this.y=xt(this.y,e.y,t.y),this.z=xt(this.z,e.z,t.z),this.w=xt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=xt(this.x,e,t),this.y=xt(this.y,e,t),this.z=xt(this.z,e,t),this.w=xt(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(xt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};z0.prototype.isVector4=!0;var Zt=z0,hd=class extends Gr{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Mn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new Zt(0,0,e,t),this.scissorTest=!1,this.viewport=new Zt(0,0,e,t),this.textures=[];let n=i.count;for(let s=0;s<n;s++)this.textures[s]=new Sn({width:e,height:t,depth:i.depth}),this.textures[s].isRenderTargetTexture=!0,this.textures[s].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:Mn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let n=0,s=this.textures.length;n<s;n++)this.textures[n].image.width=e,this.textures[n].image.height=t,this.textures[n].image.depth=i,this.textures[n].isData3DTexture!==!0&&(this.textures[n].isArrayTexture=this.textures[n].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let n=Object.assign({},e.textures[t].image);this.textures[t].source=new Wo(n)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},di=class extends hd{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},xc=class extends Sn{constructor(e=null,t=1,i=1,n=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:n},this.magFilter=Oi,this.minFilter=Oi,this.wrapR=fr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var dd=class extends Sn{constructor(e=null,t=1,i=1,n=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:n},this.magFilter=Oi,this.minFilter=Oi,this.wrapR=fr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var Nd=class Nd{constructor(e,t,i,n,s,a,o,l,c,u,h,f,d,p,g,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,n,s,a,o,l,c,u,h,f,d,p,g,m)}set(e,t,i,n,s,a,o,l,c,u,h,f,d,p,g,m){let _=this.elements;return _[0]=e,_[4]=t,_[8]=i,_[12]=n,_[1]=s,_[5]=a,_[9]=o,_[13]=l,_[2]=c,_[6]=u,_[10]=h,_[14]=f,_[3]=d,_[7]=p,_[11]=g,_[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Nd().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,i=e.elements,n=1/So.setFromMatrixColumn(e,0).length(),s=1/So.setFromMatrixColumn(e,1).length(),a=1/So.setFromMatrixColumn(e,2).length();return t[0]=i[0]*n,t[1]=i[1]*n,t[2]=i[2]*n,t[3]=0,t[4]=i[4]*s,t[5]=i[5]*s,t[6]=i[6]*s,t[7]=0,t[8]=i[8]*a,t[9]=i[9]*a,t[10]=i[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,n=e.y,s=e.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(n),c=Math.sin(n),u=Math.cos(s),h=Math.sin(s);if(e.order==="XYZ"){let f=a*u,d=a*h,p=o*u,g=o*h;t[0]=l*u,t[4]=-l*h,t[8]=c,t[1]=d+p*c,t[5]=f-g*c,t[9]=-o*l,t[2]=g-f*c,t[6]=p+d*c,t[10]=a*l}else if(e.order==="YXZ"){let f=l*u,d=l*h,p=c*u,g=c*h;t[0]=f+g*o,t[4]=p*o-d,t[8]=a*c,t[1]=a*h,t[5]=a*u,t[9]=-o,t[2]=d*o-p,t[6]=g+f*o,t[10]=a*l}else if(e.order==="ZXY"){let f=l*u,d=l*h,p=c*u,g=c*h;t[0]=f-g*o,t[4]=-a*h,t[8]=p+d*o,t[1]=d+p*o,t[5]=a*u,t[9]=g-f*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let f=a*u,d=a*h,p=o*u,g=o*h;t[0]=l*u,t[4]=p*c-d,t[8]=f*c+g,t[1]=l*h,t[5]=g*c+f,t[9]=d*c-p,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let f=a*l,d=a*c,p=o*l,g=o*c;t[0]=l*u,t[4]=g-f*h,t[8]=p*h+d,t[1]=h,t[5]=a*u,t[9]=-o*u,t[2]=-c*u,t[6]=d*h+p,t[10]=f-g*h}else if(e.order==="XZY"){let f=a*l,d=a*c,p=o*l,g=o*c;t[0]=l*u,t[4]=-h,t[8]=c*u,t[1]=f*h+g,t[5]=a*u,t[9]=d*h-p,t[2]=p*h-d,t[6]=o*u,t[10]=g*h+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(sS,e,aS)}lookAt(e,t,i){let n=this.elements;return Yn.subVectors(e,t),Yn.lengthSq()===0&&(Yn.z=1),Yn.normalize(),Ws.crossVectors(i,Yn),Ws.lengthSq()===0&&(Math.abs(i.z)===1?Yn.x+=1e-4:Yn.z+=1e-4,Yn.normalize(),Ws.crossVectors(i,Yn)),Ws.normalize(),Th.crossVectors(Yn,Ws),n[0]=Ws.x,n[4]=Th.x,n[8]=Yn.x,n[1]=Ws.y,n[5]=Th.y,n[9]=Yn.y,n[2]=Ws.z,n[6]=Th.z,n[10]=Yn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,n=t.elements,s=this.elements,a=i[0],o=i[4],l=i[8],c=i[12],u=i[1],h=i[5],f=i[9],d=i[13],p=i[2],g=i[6],m=i[10],_=i[14],v=i[3],M=i[7],y=i[11],b=i[15],T=n[0],x=n[4],S=n[8],I=n[12],A=n[1],D=n[5],L=n[9],O=n[13],P=n[2],B=n[6],G=n[10],U=n[14],K=n[3],k=n[7],C=n[11],W=n[15];return s[0]=a*T+o*A+l*P+c*K,s[4]=a*x+o*D+l*B+c*k,s[8]=a*S+o*L+l*G+c*C,s[12]=a*I+o*O+l*U+c*W,s[1]=u*T+h*A+f*P+d*K,s[5]=u*x+h*D+f*B+d*k,s[9]=u*S+h*L+f*G+d*C,s[13]=u*I+h*O+f*U+d*W,s[2]=p*T+g*A+m*P+_*K,s[6]=p*x+g*D+m*B+_*k,s[10]=p*S+g*L+m*G+_*C,s[14]=p*I+g*O+m*U+_*W,s[3]=v*T+M*A+y*P+b*K,s[7]=v*x+M*D+y*B+b*k,s[11]=v*S+M*L+y*G+b*C,s[15]=v*I+M*O+y*U+b*W,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],n=e[8],s=e[12],a=e[1],o=e[5],l=e[9],c=e[13],u=e[2],h=e[6],f=e[10],d=e[14],p=e[3],g=e[7],m=e[11],_=e[15],v=l*d-c*f,M=o*d-c*h,y=o*f-l*h,b=a*d-c*u,T=a*f-l*u,x=a*h-o*u;return t*(g*v-m*M+_*y)-i*(p*v-m*b+_*T)+n*(p*M-g*b+_*x)-s*(p*y-g*T+m*x)}determinantAffine(){let e=this.elements,t=e[0],i=e[4],n=e[8],s=e[1],a=e[5],o=e[9],l=e[2],c=e[6],u=e[10];return t*(a*u-o*c)-i*(s*u-o*l)+n*(s*c-a*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let n=this.elements;return e.isVector3?(n[12]=e.x,n[13]=e.y,n[14]=e.z):(n[12]=e,n[13]=t,n[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],n=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8],h=e[9],f=e[10],d=e[11],p=e[12],g=e[13],m=e[14],_=e[15],v=t*o-i*a,M=t*l-n*a,y=t*c-s*a,b=i*l-n*o,T=i*c-s*o,x=n*c-s*l,S=u*g-h*p,I=u*m-f*p,A=u*_-d*p,D=h*m-f*g,L=h*_-d*g,O=f*_-d*m,P=v*O-M*L+y*D+b*A-T*I+x*S;if(P===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let B=1/P;return e[0]=(o*O-l*L+c*D)*B,e[1]=(n*L-i*O-s*D)*B,e[2]=(g*x-m*T+_*b)*B,e[3]=(f*T-h*x-d*b)*B,e[4]=(l*A-a*O-c*I)*B,e[5]=(t*O-n*A+s*I)*B,e[6]=(m*y-p*x-_*M)*B,e[7]=(u*x-f*y+d*M)*B,e[8]=(a*L-o*A+c*S)*B,e[9]=(i*A-t*L-s*S)*B,e[10]=(p*T-g*y+_*v)*B,e[11]=(h*y-u*T-d*v)*B,e[12]=(o*I-a*D-l*S)*B,e[13]=(t*D-i*I+n*S)*B,e[14]=(g*M-p*b-m*v)*B,e[15]=(u*b-h*M+f*v)*B,this}scale(e){let t=this.elements,i=e.x,n=e.y,s=e.z;return t[0]*=i,t[4]*=n,t[8]*=s,t[1]*=i,t[5]*=n,t[9]*=s,t[2]*=i,t[6]*=n,t[10]*=s,t[3]*=i,t[7]*=n,t[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],n=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,n))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),n=Math.sin(t),s=1-i,a=e.x,o=e.y,l=e.z,c=s*a,u=s*o;return this.set(c*a+i,c*o-n*l,c*l+n*o,0,c*o+n*l,u*o+i,u*l-n*a,0,c*l-n*o,u*l+n*a,s*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,n,s,a){return this.set(1,i,s,0,e,1,a,0,t,n,1,0,0,0,0,1),this}compose(e,t,i){let n=this.elements,s=t._x,a=t._y,o=t._z,l=t._w,c=s+s,u=a+a,h=o+o,f=s*c,d=s*u,p=s*h,g=a*u,m=a*h,_=o*h,v=l*c,M=l*u,y=l*h,b=i.x,T=i.y,x=i.z;return n[0]=(1-(g+_))*b,n[1]=(d+y)*b,n[2]=(p-M)*b,n[3]=0,n[4]=(d-y)*T,n[5]=(1-(f+_))*T,n[6]=(m+v)*T,n[7]=0,n[8]=(p+M)*x,n[9]=(m-v)*x,n[10]=(1-(f+g))*x,n[11]=0,n[12]=e.x,n[13]=e.y,n[14]=e.z,n[15]=1,this}decompose(e,t,i){let n=this.elements;e.x=n[12],e.y=n[13],e.z=n[14];let s=this.determinantAffine();if(s===0)return i.set(1,1,1),t.identity(),this;let a=So.set(n[0],n[1],n[2]).length(),o=So.set(n[4],n[5],n[6]).length(),l=So.set(n[8],n[9],n[10]).length();s<0&&(a=-a),Sr.copy(this);let c=1/a,u=1/o,h=1/l;return Sr.elements[0]*=c,Sr.elements[1]*=c,Sr.elements[2]*=c,Sr.elements[4]*=u,Sr.elements[5]*=u,Sr.elements[6]*=u,Sr.elements[8]*=h,Sr.elements[9]*=h,Sr.elements[10]*=h,t.setFromRotationMatrix(Sr),i.x=a,i.y=o,i.z=l,this}makePerspective(e,t,i,n,s,a,o=pr,l=!1){let c=this.elements,u=2*s/(t-e),h=2*s/(i-n),f=(t+e)/(t-e),d=(i+n)/(i-n),p,g;if(l)p=s/(a-s),g=a*s/(a-s);else if(o===pr)p=-(a+s)/(a-s),g=-2*a*s/(a-s);else if(o===Go)p=-a/(a-s),g=-a*s/(a-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=h,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=g,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,i,n,s,a,o=pr,l=!1){let c=this.elements,u=2/(t-e),h=2/(i-n),f=-(t+e)/(t-e),d=-(i+n)/(i-n),p,g;if(l)p=1/(a-s),g=a/(a-s);else if(o===pr)p=-2/(a-s),g=-(a+s)/(a-s);else if(o===Go)p=-1/(a-s),g=-s/(a-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=h,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=p,c[14]=g,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let n=0;n<16;n++)if(t[n]!==i[n])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}};Nd.prototype.isMatrix4=!0;var ut=Nd,So=new N,Sr=new ut,sS=new N(0,0,0),aS=new N(1,1,1),Ws=new N,Th=new N,Yn=new N,hx=new ut,dx=new ci,Mi=class r{constructor(e=0,t=0,i=0,n=r.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=n}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,n=this._order){return this._x=e,this._y=t,this._z=i,this._order=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let n=e.elements,s=n[0],a=n[4],o=n[8],l=n[1],c=n[5],u=n[9],h=n[2],f=n[6],d=n[10];switch(t){case"XYZ":this._y=Math.asin(xt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,d),this._z=Math.atan2(-a,s)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-xt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-h,s),this._z=0);break;case"ZXY":this._x=Math.asin(xt(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-h,d),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-xt(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(xt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-h,s)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-xt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-u,d),this._y=0);break;default:rt("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return hx.makeRotationFromQuaternion(e),this.setFromRotationMatrix(hx,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return dx.setFromEuler(this),this.setFromQuaternion(dx,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Mi.DEFAULT_ORDER="XYZ";var vc=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},oS=0,fx=new N,bo=new ci,os=new ut,Eh=new N,tc=new N,lS=new N,cS=new ci,px=new N(1,0,0),mx=new N(0,1,0),gx=new N(0,0,1),_x={type:"added"},uS={type:"removed"},To={type:"childadded",child:null},Um={type:"childremoved",child:null},Si=class r extends Gr{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:oS++}),this.uuid=ia(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=r.DEFAULT_UP.clone();let e=new N,t=new Mi,i=new ci,n=new N(1,1,1);function s(){i.setFromEuler(t,!1)}function a(){t.setFromQuaternion(i,void 0,!1)}t._onChange(s),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:n},modelViewMatrix:{value:new ut},normalMatrix:{value:new ot}}),this.matrix=new ut,this.matrixWorld=new ut,this.matrixAutoUpdate=r.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=r.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new vc,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return bo.setFromAxisAngle(e,t),this.quaternion.multiply(bo),this}rotateOnWorldAxis(e,t){return bo.setFromAxisAngle(e,t),this.quaternion.premultiply(bo),this}rotateX(e){return this.rotateOnAxis(px,e)}rotateY(e){return this.rotateOnAxis(mx,e)}rotateZ(e){return this.rotateOnAxis(gx,e)}translateOnAxis(e,t){return fx.copy(e).applyQuaternion(this.quaternion),this.position.add(fx.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(px,e)}translateY(e){return this.translateOnAxis(mx,e)}translateZ(e){return this.translateOnAxis(gx,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(os.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?Eh.copy(e):Eh.set(e,t,i);let n=this.parent;this.updateWorldMatrix(!0,!1),tc.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?os.lookAt(tc,Eh,this.up):os.lookAt(Eh,tc,this.up),this.quaternion.setFromRotationMatrix(os),n&&(os.extractRotation(n.matrixWorld),bo.setFromRotationMatrix(os),this.quaternion.premultiply(bo.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(st("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(_x),To.child=e,this.dispatchEvent(To),To.child=null):st("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(uS),Um.child=e,this.dispatchEvent(Um),Um.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),os.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),os.multiply(e.parent.matrixWorld)),e.applyMatrix4(os),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(_x),To.child=e,this.dispatchEvent(To),To.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,n=this.children.length;i<n;i++){let a=this.children[i].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let n=this.children;for(let s=0,a=n.length;s<a;s++)n[s].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(tc,e,lS),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(tc,cS,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let i=0,n=t.length;i<n;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,n=t.length;i<n;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,i=e.y,n=e.z,s=this.matrix.elements;s[12]+=t-s[0]*t-s[4]*i-s[8]*n,s[13]+=i-s[1]*t-s[5]*i-s[9]*n,s[14]+=n-s[2]*t-s[6]*i-s[10]*n}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,n=t.length;i<n;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t,i=!1){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),t===!0){let s=this.children;for(let a=0,o=s.length;a<o;a++)s[a].updateWorldMatrix(!1,!0,i)}}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let n={};n.uuid=this.uuid,n.type=this.type,n.name=this.name,n.castShadow=this.castShadow,n.receiveShadow=this.receiveShadow,n.visible=this.visible,n.frustumCulled=this.frustumCulled,n.renderOrder=this.renderOrder,n.static=this.static,n.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(n.userData=this.userData),n.layers=this.layers.mask,n.matrix=this.matrix.toArray(),n.up=this.up.toArray(),this.pivot!==null&&(n.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(n.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(n.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(n.type="InstancedMesh",n.count=this.count,n.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(n.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(n.type="BatchedMesh",n.perObjectFrustumCulled=this.perObjectFrustumCulled,n.sortObjects=this.sortObjects,n.drawRanges=this._drawRanges,n.reservedRanges=this._reservedRanges,n.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),n.instanceInfo=this._instanceInfo.map(o=>({...o})),n.availableInstanceIds=this._availableInstanceIds.slice(),n.availableGeometryIds=this._availableGeometryIds.slice(),n.nextIndexStart=this._nextIndexStart,n.nextVertexStart=this._nextVertexStart,n.geometryCount=this._geometryCount,n.maxInstanceCount=this._maxInstanceCount,n.maxVertexCount=this._maxVertexCount,n.maxIndexCount=this._maxIndexCount,n.geometryInitialized=this._geometryInitialized,n.matricesTexture=this._matricesTexture.toJSON(e),n.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(n.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(n.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(n.boundingBox=this.boundingBox.toJSON()));function s(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?n.background=this.background.toJSON():this.background.isTexture&&(n.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(n.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){n.geometry=s(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let h=l[c];s(e.shapes,h)}else s(e.shapes,l)}}if(this.isSkinnedMesh&&(n.bindMode=this.bindMode,n.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),n.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(s(e.materials,this.material[l]));n.material=o}else n.material=s(e.materials,this.material);if(this.children.length>0){n.children=[];for(let o=0;o<this.children.length;o++)n.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){n.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];n.animations.push(s(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),u=a(e.images),h=a(e.shapes),f=a(e.skeletons),d=a(e.animations),p=a(e.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),u.length>0&&(i.images=u),h.length>0&&(i.shapes=h),f.length>0&&(i.skeletons=f),d.length>0&&(i.animations=d),p.length>0&&(i.nodes=p)}return i.object=n,i;function a(o){let l=[];for(let c in o){let u=o[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let n=e.children[i];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};Si.DEFAULT_UP=new N(0,1,0);Si.DEFAULT_MATRIX_AUTO_UPDATE=!0;Si.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var dt=class extends Si{constructor(){super(),this.isGroup=!0,this.type="Group"}},hS={type:"move"},Xo=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new dt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new dt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new N,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new N),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new dt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new N,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new N,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let n=null,s=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let g of e.hand.values()){let m=t.getJointPose(g,i),_=this._getHandJoint(c,g);m!==null&&(_.matrix.fromArray(m.transform.matrix),_.matrix.decompose(_.position,_.quaternion,_.scale),_.matrixWorldNeedsUpdate=!0,_.jointRadius=m.radius),_.visible=m!==null}let u=c.joints["index-finger-tip"],h=c.joints["thumb-tip"],f=u.position.distanceTo(h.position),d=.02,p=.005;c.inputState.pinching&&f>d+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&f<=d-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,i),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(n=t.getPose(e.targetRaySpace,i),n===null&&s!==null&&(n=s),n!==null&&(o.matrix.fromArray(n.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,n.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(n.linearVelocity)):o.hasLinearVelocity=!1,n.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(n.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(hS)))}return o!==null&&(o.visible=n!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new dt;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},Rv={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Xs={h:0,s:0,l:0},wh={h:0,s:0,l:0};function Om(r,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?r+(e-r)*6*t:t<1/2?e:t<2/3?r+(e-r)*6*(2/3-t):r}var Pe=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let n=e;n&&n.isColor?this.copy(n):typeof n=="number"?this.setHex(n):typeof n=="string"&&this.setStyle(n)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Xi){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,St.colorSpaceToWorking(this,t),this}setRGB(e,t,i,n=St.workingColorSpace){return this.r=e,this.g=t,this.b=i,St.colorSpaceToWorking(this,n),this}setHSL(e,t,i,n=St.workingColorSpace){if(e=tS(e,1),t=xt(t,0,1),i=xt(i,0,1),t===0)this.r=this.g=this.b=i;else{let s=i<=.5?i*(1+t):i+t-i*t,a=2*i-s;this.r=Om(a,s,e+1/3),this.g=Om(a,s,e),this.b=Om(a,s,e-1/3)}return St.colorSpaceToWorking(this,n),this}setStyle(e,t=Xi){function i(s){s!==void 0&&parseFloat(s)<1&&rt("Color: Alpha component of "+e+" will be ignored.")}let n;if(n=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,a=n[1],o=n[2];switch(a){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(s[4]),this.setRGB(Math.min(100,parseFloat(s[1]))/100,Math.min(100,parseFloat(s[2]))/100,Math.min(100,parseFloat(s[3]))/100,t);break;case"hsl":case"hsla":if(s=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:rt("Color: Unknown color model "+e)}}else if(n=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=n[1],a=s.length;if(a===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(s,16),t);rt("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Xi){let i=Rv[e.toLowerCase()];return i!==void 0?this.setHex(i,t):rt("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ds(e.r),this.g=ds(e.g),this.b=ds(e.b),this}copyLinearToSRGB(e){return this.r=zo(e.r),this.g=zo(e.g),this.b=zo(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Xi){return St.workingToColorSpace(an.copy(this),e),Math.round(xt(an.r*255,0,255))*65536+Math.round(xt(an.g*255,0,255))*256+Math.round(xt(an.b*255,0,255))}getHexString(e=Xi){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=St.workingColorSpace){St.workingToColorSpace(an.copy(this),t);let i=an.r,n=an.g,s=an.b,a=Math.max(i,n,s),o=Math.min(i,n,s),l,c,u=(o+a)/2;if(o===a)l=0,c=0;else{let h=a-o;switch(c=u<=.5?h/(a+o):h/(2-a-o),a){case i:l=(n-s)/h+(n<s?6:0);break;case n:l=(s-i)/h+2;break;case s:l=(i-n)/h+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=St.workingColorSpace){return St.workingToColorSpace(an.copy(this),t),e.r=an.r,e.g=an.g,e.b=an.b,e}getStyle(e=Xi){St.workingToColorSpace(an.copy(this),e);let t=an.r,i=an.g,n=an.b;return e!==Xi?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${n.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(n*255)})`}offsetHSL(e,t,i){return this.getHSL(Xs),this.setHSL(Xs.h+e,Xs.s+t,Xs.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(Xs),e.getHSL(wh);let i=Im(Xs.h,wh.h,t),n=Im(Xs.s,wh.s,t),s=Im(Xs.l,wh.l,t);return this.setHSL(i,n,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,n=this.b,s=e.elements;return this.r=s[0]*t+s[3]*i+s[6]*n,this.g=s[1]*t+s[4]*i+s[7]*n,this.b=s[2]*t+s[5]*i+s[8]*n,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},an=new Pe;Pe.NAMES=Rv;var yc=class r{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new Pe(e),this.density=t}clone(){return new r(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var Na=class extends Si{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Mi,this.environmentIntensity=1,this.environmentRotation=new Mi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},br=new N,ls=new N,Bm=new N,cs=new N,Eo=new N,wo=new N,xx=new N,zm=new N,km=new N,Hm=new N,Gm=new Zt,Vm=new Zt,Wm=new Zt,wr=class r{constructor(e=new N,t=new N,i=new N){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,n){n.subVectors(i,t),br.subVectors(e,t),n.cross(br);let s=n.lengthSq();return s>0?n.multiplyScalar(1/Math.sqrt(s)):n.set(0,0,0)}static getBarycoord(e,t,i,n,s){br.subVectors(n,t),ls.subVectors(i,t),Bm.subVectors(e,t);let a=br.dot(br),o=br.dot(ls),l=br.dot(Bm),c=ls.dot(ls),u=ls.dot(Bm),h=a*c-o*o;if(h===0)return s.set(0,0,0),null;let f=1/h,d=(c*l-o*u)*f,p=(a*u-o*l)*f;return s.set(1-d-p,p,d)}static containsPoint(e,t,i,n){return this.getBarycoord(e,t,i,n,cs)===null?!1:cs.x>=0&&cs.y>=0&&cs.x+cs.y<=1}static getInterpolation(e,t,i,n,s,a,o,l){return this.getBarycoord(e,t,i,n,cs)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,cs.x),l.addScaledVector(a,cs.y),l.addScaledVector(o,cs.z),l)}static getInterpolatedAttribute(e,t,i,n,s,a){return Gm.setScalar(0),Vm.setScalar(0),Wm.setScalar(0),Gm.fromBufferAttribute(e,t),Vm.fromBufferAttribute(e,i),Wm.fromBufferAttribute(e,n),a.setScalar(0),a.addScaledVector(Gm,s.x),a.addScaledVector(Vm,s.y),a.addScaledVector(Wm,s.z),a}static isFrontFacing(e,t,i,n){return br.subVectors(i,t),ls.subVectors(e,t),br.cross(ls).dot(n)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,n){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[n]),this}setFromAttributeAndIndices(e,t,i,n){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,n),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return br.subVectors(this.c,this.b),ls.subVectors(this.a,this.b),br.cross(ls).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return r.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return r.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,n,s){return r.getInterpolation(e,this.a,this.b,this.c,t,i,n,s)}containsPoint(e){return r.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return r.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,n=this.b,s=this.c,a,o;Eo.subVectors(n,i),wo.subVectors(s,i),zm.subVectors(e,i);let l=Eo.dot(zm),c=wo.dot(zm);if(l<=0&&c<=0)return t.copy(i);km.subVectors(e,n);let u=Eo.dot(km),h=wo.dot(km);if(u>=0&&h<=u)return t.copy(n);let f=l*h-u*c;if(f<=0&&l>=0&&u<=0&&l-u>0)return a=l/(l-u),t.copy(i).addScaledVector(Eo,a);Hm.subVectors(e,s);let d=Eo.dot(Hm),p=wo.dot(Hm);if(p>=0&&d<=p)return t.copy(s);let g=d*c-l*p;if(g<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(i).addScaledVector(wo,o);let m=u*p-d*h;if(m<=0&&h-u>=0&&d-p>=0)return xx.subVectors(s,n),o=(h-u)/(h-u+(d-p)),t.copy(n).addScaledVector(xx,o);let _=1/(m+g+f);return a=g*_,o=f*_,t.copy(i).addScaledVector(Eo,a).addScaledVector(wo,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Vr=class{constructor(e=new N(1/0,1/0,1/0),t=new N(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(Tr.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(Tr.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=Tr.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let s=i.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=s.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Tr):Tr.fromBufferAttribute(s,a),Tr.applyMatrix4(e.matrixWorld),this.expandByPoint(Tr);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Ah.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Ah.copy(i.boundingBox)),Ah.applyMatrix4(e.matrixWorld),this.union(Ah)}let n=e.children;for(let s=0,a=n.length;s<a;s++)this.expandByObject(n[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Tr),Tr.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(ic),Rh.subVectors(this.max,ic),Ao.subVectors(e.a,ic),Ro.subVectors(e.b,ic),Co.subVectors(e.c,ic),qs.subVectors(Ro,Ao),Ys.subVectors(Co,Ro),Ra.subVectors(Ao,Co);let t=[0,-qs.z,qs.y,0,-Ys.z,Ys.y,0,-Ra.z,Ra.y,qs.z,0,-qs.x,Ys.z,0,-Ys.x,Ra.z,0,-Ra.x,-qs.y,qs.x,0,-Ys.y,Ys.x,0,-Ra.y,Ra.x,0];return!Xm(t,Ao,Ro,Co,Rh)||(t=[1,0,0,0,1,0,0,0,1],!Xm(t,Ao,Ro,Co,Rh))?!1:(Ch.crossVectors(qs,Ys),t=[Ch.x,Ch.y,Ch.z],Xm(t,Ao,Ro,Co,Rh))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Tr).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Tr).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(us[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),us[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),us[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),us[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),us[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),us[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),us[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),us[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(us),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},us=[new N,new N,new N,new N,new N,new N,new N,new N],Tr=new N,Ah=new Vr,Ao=new N,Ro=new N,Co=new N,qs=new N,Ys=new N,Ra=new N,ic=new N,Rh=new N,Ch=new N,Ca=new N;function Xm(r,e,t,i,n){for(let s=0,a=r.length-3;s<=a;s+=3){Ca.fromArray(r,s);let o=n.x*Math.abs(Ca.x)+n.y*Math.abs(Ca.y)+n.z*Math.abs(Ca.z),l=e.dot(Ca),c=t.dot(Ca),u=i.dot(Ca);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>o)return!1}return!0}var yi=new N,Ph=new ue,dS=0,vt=class extends Gr{constructor(e,t,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:dS++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=C0,this.updateRanges=[],this.gpuType=mr,this.version=0,this._normalizationScale=e!==void 0?bf(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let n=0,s=this.itemSize;n<s;n++)this.array[e+n]=t.array[i+n];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)Ph.fromBufferAttribute(this,t),Ph.applyMatrix3(e),this.setXY(t,Ph.x,Ph.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)yi.fromBufferAttribute(this,t),yi.applyMatrix3(e),this.setXYZ(t,yi.x,yi.y,yi.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)yi.fromBufferAttribute(this,t),yi.applyMatrix4(e),this.setXYZ(t,yi.x,yi.y,yi.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)yi.fromBufferAttribute(this,t),yi.applyNormalMatrix(e),this.setXYZ(t,yi.x,yi.y,yi.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)yi.fromBufferAttribute(this,t),yi.transformDirection(e),this.setXYZ(t,yi.x,yi.y,yi.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=n,this}setXYZW(e,t,i,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=n,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):wv(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Av(e,this.array)}};var Mc=class extends vt{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var Sc=class extends vt{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var bt=class extends vt{constructor(e,t,i){super(new Float32Array(e),t,i)}},fS=new Vr,nc=new N,qm=new N,ps=class{constructor(e=new N,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):fS.setFromPoints(e).getCenter(i);let n=0;for(let s=0,a=e.length;s<a;s++)n=Math.max(n,i.distanceToSquared(e[s]));return this.radius=Math.sqrt(n),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;nc.subVectors(e,this.center);let t=nc.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),n=(i-this.radius)*.5;this.center.addScaledVector(nc,n/i),this.radius+=n}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(qm.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(nc.copy(e.center).add(qm)),this.expandByPoint(nc.copy(e.center).sub(qm))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},pS=0,dr=new ut,Ym=new Si,Po=new N,Zn=new Vr,rc=new Vr,Ui=new N,Ct=class r extends Gr{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:pS++}),this.uuid=ia(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(QM(e)?Sc:Mc)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let s=new ot().getNormalMatrix(e);i.applyNormalMatrix(s),i.needsUpdate=!0}let n=this.attributes.tangent;return n!==void 0&&(n.transformDirection(e),n.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return dr.makeRotationFromQuaternion(e),this.applyMatrix4(dr),this}rotateX(e){return dr.makeRotationX(e),this.applyMatrix4(dr),this}rotateY(e){return dr.makeRotationY(e),this.applyMatrix4(dr),this}rotateZ(e){return dr.makeRotationZ(e),this.applyMatrix4(dr),this}translate(e,t,i){return dr.makeTranslation(e,t,i),this.applyMatrix4(dr),this}scale(e,t,i){return dr.makeScale(e,t,i),this.applyMatrix4(dr),this}lookAt(e){return Ym.lookAt(e),Ym.updateMatrix(),this.applyMatrix4(Ym.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Po).negate(),this.translate(Po.x,Po.y,Po.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let n=0,s=e.length;n<s;n++){let a=e[n];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new bt(i,3))}else{let i=Math.min(e.length,t.count);for(let n=0;n<i;n++){let s=e[n];t.setXYZ(n,s.x,s.y,s.z||0)}e.length>t.count&&rt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Vr);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){st("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new N(-1/0,-1/0,-1/0),new N(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,n=t.length;i<n;i++){let s=t[i];Zn.setFromBufferAttribute(s),this.morphTargetsRelative?(Ui.addVectors(this.boundingBox.min,Zn.min),this.boundingBox.expandByPoint(Ui),Ui.addVectors(this.boundingBox.max,Zn.max),this.boundingBox.expandByPoint(Ui)):(this.boundingBox.expandByPoint(Zn.min),this.boundingBox.expandByPoint(Zn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&st('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ps);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){st("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new N,1/0);return}if(e){let i=this.boundingSphere.center;if(Zn.setFromBufferAttribute(e),t)for(let s=0,a=t.length;s<a;s++){let o=t[s];rc.setFromBufferAttribute(o),this.morphTargetsRelative?(Ui.addVectors(Zn.min,rc.min),Zn.expandByPoint(Ui),Ui.addVectors(Zn.max,rc.max),Zn.expandByPoint(Ui)):(Zn.expandByPoint(rc.min),Zn.expandByPoint(rc.max))}Zn.getCenter(i);let n=0;for(let s=0,a=e.count;s<a;s++)Ui.fromBufferAttribute(e,s),n=Math.max(n,i.distanceToSquared(Ui));if(t)for(let s=0,a=t.length;s<a;s++){let o=t[s],l=this.morphTargetsRelative;for(let c=0,u=o.count;c<u;c++)Ui.fromBufferAttribute(o,c),l&&(Po.fromBufferAttribute(e,c),Ui.add(Po)),n=Math.max(n,i.distanceToSquared(Ui))}this.boundingSphere.radius=Math.sqrt(n),isNaN(this.boundingSphere.radius)&&st('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){st("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,n=t.normal,s=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==i.count)&&(a=new vt(new Float32Array(4*i.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(i.count);for(let I=0;I<i.count;I++)o[I]=new N,l[I]=new N;let u=new N,h=new N,f=new N,d=new ue,p=new ue,g=new ue,m=new N,_=new N;function v(I,A,D){c[I]=c[A]=c[D]=1,u.fromBufferAttribute(i,I),h.fromBufferAttribute(i,A),f.fromBufferAttribute(i,D),d.fromBufferAttribute(s,I),p.fromBufferAttribute(s,A),g.fromBufferAttribute(s,D),h.sub(u),f.sub(u),p.sub(d),g.sub(d);let L=1/(p.x*g.y-g.x*p.y);isFinite(L)&&(m.copy(h).multiplyScalar(g.y).addScaledVector(f,-p.y).multiplyScalar(L),_.copy(f).multiplyScalar(p.x).addScaledVector(h,-g.x).multiplyScalar(L),o[I].add(m),o[A].add(m),o[D].add(m),l[I].add(_),l[A].add(_),l[D].add(_))}let M=this.groups;M.length===0&&(M=[{start:0,count:e.count}]);for(let I=0,A=M.length;I<A;++I){let D=M[I],L=D.start,O=D.count;for(let P=L,B=L+O;P<B;P+=3)v(e.getX(P+0),e.getX(P+1),e.getX(P+2))}let y=new N,b=new N,T=new N,x=new N;function S(I){T.fromBufferAttribute(n,I),x.copy(T);let A=o[I];y.copy(A),y.sub(T.multiplyScalar(T.dot(A))).normalize(),b.crossVectors(x,A);let L=b.dot(l[I])<0?-1:1;a.setXYZW(I,y.x,y.y,y.z,L)}for(let I=0,A=i.count;I<A;++I)c[I]&&S(I);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==t.count)i=new vt(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let f=0,d=i.count;f<d;f++)i.setXYZ(f,0,0,0);let n=new N,s=new N,a=new N,o=new N,l=new N,c=new N,u=new N,h=new N;if(e)for(let f=0,d=e.count;f<d;f+=3){let p=e.getX(f+0),g=e.getX(f+1),m=e.getX(f+2);n.fromBufferAttribute(t,p),s.fromBufferAttribute(t,g),a.fromBufferAttribute(t,m),u.subVectors(a,s),h.subVectors(n,s),u.cross(h),o.fromBufferAttribute(i,p),l.fromBufferAttribute(i,g),c.fromBufferAttribute(i,m),o.add(u),l.add(u),c.add(u),i.setXYZ(p,o.x,o.y,o.z),i.setXYZ(g,l.x,l.y,l.z),i.setXYZ(m,c.x,c.y,c.z)}else for(let f=0,d=t.count;f<d;f+=3)n.fromBufferAttribute(t,f+0),s.fromBufferAttribute(t,f+1),a.fromBufferAttribute(t,f+2),u.subVectors(a,s),h.subVectors(n,s),u.cross(h),i.setXYZ(f+0,u.x,u.y,u.z),i.setXYZ(f+1,u.x,u.y,u.z),i.setXYZ(f+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)Ui.fromBufferAttribute(e,t),Ui.normalize(),e.setXYZ(t,Ui.x,Ui.y,Ui.z)}toNonIndexed(){function e(o,l){let c=o.array,u=o.itemSize,h=o.normalized,f=new c.constructor(l.length*u),d=0,p=0;for(let g=0,m=l.length;g<m;g++){o.isInterleavedBufferAttribute?d=l[g]*o.data.stride+o.offset:d=l[g]*u;for(let _=0;_<u;_++)f[p++]=c[d++]}return new vt(f,u,h)}if(this.index===null)return rt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new r,i=this.index.array,n=this.attributes;for(let o in n){let l=n[o],c=e(l,i);t.setAttribute(o,c)}let s=this.morphAttributes;for(let o in s){let l=[],c=s[o];for(let u=0,h=c.length;u<h;u++){let f=c[u],d=e(f,i);l.push(d)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let l in i){let c=i[l];e.data.attributes[l]=c.toJSON(e.data)}let n={},s=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let h=0,f=c.length;h<f;h++){let d=c[h];u.push(d.toJSON(e.data))}u.length>0&&(n[l]=u,s=!0)}s&&(e.data.morphAttributes=n,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone());let n=e.attributes;for(let c in n){let u=n[c];this.setAttribute(c,u.clone(t))}let s=e.morphAttributes;for(let c in s){let u=[],h=s[c];for(let f=0,d=h.length;f<d;f++)u.push(h[f].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,u=a.length;c<u;c++){let h=a[c];this.addGroup(h.start,h.count,h.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},fd=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=C0,this.updateRanges=[],this.version=0,this.uuid=ia()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,i){e*=this.stride,i*=t.stride;for(let n=0,s=this.stride;n<s;n++)this.array[e+n]=t.array[i+n];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=vx(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let i=new this.array.constructor(e.arrayBuffers[t]),n=new this.constructor(i,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=vx(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let i={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return i.usage=this.usage,i}};function vx(r){return r.buffer._uuid===void 0&&(r.buffer._uuid=ia()),r.byteOffset===0&&r.byteLength===r.buffer.byteLength?r.buffer._uuid:r.buffer._uuid+":"+r.byteOffset+":"+r.byteLength}var yn=new N,bc=class r{constructor(e,t,i,n=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=i,this.normalized=n,this._normalizationScale=e!==void 0?bf(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,i=this.data.count;t<i;t++)yn.fromBufferAttribute(this,t),yn.applyMatrix4(e),this.setXYZ(t,yn.x,yn.y,yn.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)yn.fromBufferAttribute(this,t),yn.applyNormalMatrix(e),this.setXYZ(t,yn.x,yn.y,yn.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)yn.fromBufferAttribute(this,t),yn.transformDirection(e),this.setXYZ(t,yn.x,yn.y,yn.z);return this}getComponent(e,t){let i=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.data.array[e*this.data.stride+this.offset+t]=i,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.data.array[e+0]=t,this.data.array[e+1]=i,this}setXYZ(e,t,i,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=n,this}setXYZW(e,t,i,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i),n=this._normalize(n),s=this._normalize(s)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=n,this.data.array[e+3]=s,this}clone(e){if(e===void 0){_c("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let n=i*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[n+s])}return new vt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new r(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){_c("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let n=i*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[n+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):wv(e,this.data.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Av(e,this.data.array)}},Zm=new N,mS=new N,gS=new ot,Er=class{constructor(e=new N(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,n){return this.normal.set(e,t,i),this.constant=n,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let n=Zm.subVectors(i,t).cross(mS.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(n,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,i=!0){let n=e.delta(Zm),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/s;return i===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(n,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||gS.getNormalMatrix(e),n=this.coplanarPoint(Zm).applyMatrix4(e),s=this.normal.applyMatrix3(i).normalize();return this.constant=-n.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},_S=0,Ar=class extends Gr{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:_S++}),this.uuid=ia(),this.name="",this.type="Material",this.blending=Qo,this.side=ea,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=_0,this.blendDst=x0,this.blendEquation=Ga,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Pe(0,0,0),this.blendAlpha=0,this.depthFunc=ko,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=mv,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Qh,this.stencilZFail=Qh,this.stencilZPass=Qh,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){rt(`Material: parameter '${t}' has value of undefined.`);continue}let n=this[t];if(n===void 0){rt(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}n&&n.isColor?n.set(i):n&&n.isVector2&&i&&i.isVector2||n&&n.isEuler&&i&&i.isEuler||n&&n.isVector3&&i&&i.isVector3?n.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(s=>s.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function n(s){let a=[];for(let o in s){let l=s[o];delete l.metadata,a.push(l)}return a}if(t){let s=n(e.textures),a=n(e.images);s.length>0&&(i.textures=s),a.length>0&&(i.images=a)}return i}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Pe().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new Er().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new ue().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new ue().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let n=t.length;i=new Array(n);for(let s=0;s!==n;++s)i[s]=t[s].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},ms=class extends Ar{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Pe(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Io,sc=new N,Do=new N,Lo=new N,No=new ue,ac=new ue,Cv=new ut,Ih=new N,oc=new N,Dh=new N,yx=new ue,$m=new ue,Mx=new ue,$s=class extends Si{constructor(e=new ms){if(super(),this.isSprite=!0,this.type="Sprite",Io===void 0){Io=new Ct;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new fd(t,5);Io.setIndex([0,1,2,0,2,3]),Io.setAttribute("position",new bc(i,3,0,!1)),Io.setAttribute("uv",new bc(i,2,3,!1))}this.geometry=Io,this.material=e,this.center=new ue(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&st('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Do.setFromMatrixScale(this.matrixWorld),Cv.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Lo.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Do.multiplyScalar(-Lo.z);let i=this.material.rotation,n,s;i!==0&&(s=Math.cos(i),n=Math.sin(i));let a=this.center;Lh(Ih.set(-.5,-.5,0),Lo,a,Do,n,s),Lh(oc.set(.5,-.5,0),Lo,a,Do,n,s),Lh(Dh.set(.5,.5,0),Lo,a,Do,n,s),yx.set(0,0),$m.set(1,0),Mx.set(1,1);let o=e.ray.intersectTriangle(Ih,oc,Dh,!1,sc);if(o===null&&(Lh(oc.set(-.5,.5,0),Lo,a,Do,n,s),$m.set(0,1),o=e.ray.intersectTriangle(Ih,Dh,oc,!1,sc),o===null))return;let l=e.ray.origin.distanceTo(sc);l<e.near||l>e.far||t.push({distance:l,point:sc.clone(),uv:wr.getInterpolation(sc,Ih,oc,Dh,yx,$m,Mx,new ue),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}toJSON(e){let t=super.toJSON(e);return t.object.center=this.center.toArray(),t}};function Lh(r,e,t,i,n,s){No.subVectors(r,t).addScalar(.5).multiply(i),n!==void 0?(ac.x=s*No.x-n*No.y,ac.y=n*No.x+s*No.y):ac.copy(No),r.copy(e),r.x+=ac.x,r.y+=ac.y,r.applyMatrix4(Cv)}var hs=new N,Jm=new N,Nh=new N,Fh=new N,Tc=class{constructor(e=new N,t=new N(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,hs)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=hs.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(hs.copy(this.origin).addScaledVector(this.direction,t),hs.distanceToSquared(e))}distanceSqToSegment(e,t,i,n){Jm.copy(e).add(t).multiplyScalar(.5),Nh.copy(t).sub(e).normalize(),Fh.copy(this.origin).sub(Jm);let s=e.distanceTo(t)*.5,a=-this.direction.dot(Nh),o=Fh.dot(this.direction),l=-Fh.dot(Nh),c=Fh.lengthSq(),u=Math.abs(1-a*a),h,f,d,p;if(u>0)if(h=a*l-o,f=a*o-l,p=s*u,h>=0)if(f>=-p)if(f<=p){let g=1/u;h*=g,f*=g,d=h*(h+a*f+2*o)+f*(a*h+f+2*l)+c}else f=s,h=Math.max(0,-(a*f+o)),d=-h*h+f*(f+2*l)+c;else f=-s,h=Math.max(0,-(a*f+o)),d=-h*h+f*(f+2*l)+c;else f<=-p?(h=Math.max(0,-(-a*s+o)),f=h>0?-s:Math.min(Math.max(-s,-l),s),d=-h*h+f*(f+2*l)+c):f<=p?(h=0,f=Math.min(Math.max(-s,-l),s),d=f*(f+2*l)+c):(h=Math.max(0,-(a*s+o)),f=h>0?s:Math.min(Math.max(-s,-l),s),d=-h*h+f*(f+2*l)+c);else f=a>0?-s:s,h=Math.max(0,-(a*f+o)),d=-h*h+f*(f+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,h),n&&n.copy(Jm).addScaledVector(Nh,f),d}intersectSphere(e,t){if(e.radius<0)return null;hs.subVectors(e.center,this.origin);let i=hs.dot(this.direction),n=hs.dot(hs)-i*i,s=e.radius*e.radius;if(n>s)return null;let a=Math.sqrt(s-n),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,n,s,a,o,l,c=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,f=this.origin;return c>=0?(i=(e.min.x-f.x)*c,n=(e.max.x-f.x)*c):(i=(e.max.x-f.x)*c,n=(e.min.x-f.x)*c),u>=0?(s=(e.min.y-f.y)*u,a=(e.max.y-f.y)*u):(s=(e.max.y-f.y)*u,a=(e.min.y-f.y)*u),i>a||s>n||((s>i||isNaN(i))&&(i=s),(a<n||isNaN(n))&&(n=a),h>=0?(o=(e.min.z-f.z)*h,l=(e.max.z-f.z)*h):(o=(e.max.z-f.z)*h,l=(e.min.z-f.z)*h),i>l||o>n)||((o>i||i!==i)&&(i=o),(l<n||n!==n)&&(n=l),n<0)?null:this.at(i>=0?i:n,t)}intersectsBox(e){return this.intersectBox(e,hs)!==null}intersectTriangle(e,t,i,n,s){let a=this.origin,o=this.direction,l=o.x,c=o.y,u=o.z,h=e.x-a.x,f=e.y-a.y,d=e.z-a.z,p=t.x-a.x,g=t.y-a.y,m=t.z-a.z,_=i.x-a.x,v=i.y-a.y,M=i.z-a.z,y=Math.abs(l),b=Math.abs(c),T=Math.abs(u),x,S,I,A,D,L,O,P,B,G,U,K;if(y>=b&&y>=T?(I=l,L=h,B=p,K=_,l>=0?(x=c,S=u,A=f,D=d,O=g,P=m,G=v,U=M):(x=u,S=c,A=d,D=f,O=m,P=g,G=M,U=v)):b>=T?(I=c,L=f,B=g,K=v,c>=0?(x=u,S=l,A=d,D=h,O=m,P=p,G=M,U=_):(x=l,S=u,A=h,D=d,O=p,P=m,G=_,U=M)):(I=u,L=d,B=m,K=M,u>=0?(x=l,S=c,A=h,D=f,O=p,P=g,G=_,U=v):(x=c,S=l,A=f,D=h,O=g,P=p,G=v,U=_)),I===0)return null;let k=x/I,C=S/I,W=1/I,ie=A-k*L,xe=D-C*L,X=O-k*B,de=P-C*B,_e=G-k*K,me=U-C*K,he=_e*de-me*X,Te=ie*me-xe*_e,it=X*xe-de*ie;if(n){if(he<0||Te<0||it<0)return null}else if((he<0||Te<0||it<0)&&(he>0||Te>0||it>0))return null;let Fe=he+Te+it;if(Fe===0)return null;let Ve=W*(he*L+Te*B+it*K);return(Fe>0?Ve<0:Ve>0)?null:this.at(Ve/Fe,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},bn=class extends Ar{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Pe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Mi,this.combine=Fd,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Sx=new ut,Pa=new Tc,Uh=new ps,bx=new N,Oh=new N,Bh=new N,zh=new N,Km=new N,kh=new N,Tx=new N,Hh=new N,be=class extends Si{constructor(e=new Ct,t=new bn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let n=t[i[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=n.length;s<a;s++){let o=n[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}getVertexPosition(e,t){let i=this.geometry,n=i.attributes.position,s=i.morphAttributes.position,a=i.morphTargetsRelative;t.fromBufferAttribute(n,e);let o=this.morphTargetInfluences;if(s&&o){kh.set(0,0,0);for(let l=0,c=s.length;l<c;l++){let u=o[l],h=s[l];u!==0&&(Km.fromBufferAttribute(h,e),a?kh.addScaledVector(Km,u):kh.addScaledVector(Km.sub(t),u))}t.add(kh)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,n=this.material,s=this.matrixWorld;n!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Uh.copy(i.boundingSphere),Uh.applyMatrix4(s),Pa.copy(e.ray).recast(e.near),!(Uh.containsPoint(Pa.origin)===!1&&(Pa.intersectSphere(Uh,bx)===null||Pa.origin.distanceToSquared(bx)>(e.far-e.near)**2))&&(Sx.copy(s).invert(),Pa.copy(e.ray).applyMatrix4(Sx),!(i.boundingBox!==null&&Pa.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,Pa)))}_computeIntersections(e,t,i){let n,s=this.geometry,a=this.material,o=s.index,l=s.attributes.position,c=s.attributes.uv,u=s.attributes.uv1,h=s.attributes.normal,f=s.groups,d=s.drawRange;if(o!==null)if(Array.isArray(a))for(let p=0,g=f.length;p<g;p++){let m=f[p],_=a[m.materialIndex],v=Math.max(m.start,d.start),M=Math.min(o.count,Math.min(m.start+m.count,d.start+d.count));for(let y=v,b=M;y<b;y+=3){let T=o.getX(y),x=o.getX(y+1),S=o.getX(y+2);n=Gh(this,_,e,i,c,u,h,T,x,S),n&&(n.faceIndex=Math.floor(y/3),n.face.materialIndex=m.materialIndex,t.push(n))}}else{let p=Math.max(0,d.start),g=Math.min(o.count,d.start+d.count);for(let m=p,_=g;m<_;m+=3){let v=o.getX(m),M=o.getX(m+1),y=o.getX(m+2);n=Gh(this,a,e,i,c,u,h,v,M,y),n&&(n.faceIndex=Math.floor(m/3),t.push(n))}}else if(l!==void 0)if(Array.isArray(a))for(let p=0,g=f.length;p<g;p++){let m=f[p],_=a[m.materialIndex],v=Math.max(m.start,d.start),M=Math.min(l.count,Math.min(m.start+m.count,d.start+d.count));for(let y=v,b=M;y<b;y+=3){let T=y,x=y+1,S=y+2;n=Gh(this,_,e,i,c,u,h,T,x,S),n&&(n.faceIndex=Math.floor(y/3),n.face.materialIndex=m.materialIndex,t.push(n))}}else{let p=Math.max(0,d.start),g=Math.min(l.count,d.start+d.count);for(let m=p,_=g;m<_;m+=3){let v=m,M=m+1,y=m+2;n=Gh(this,a,e,i,c,u,h,v,M,y),n&&(n.faceIndex=Math.floor(m/3),t.push(n))}}}};function xS(r,e,t,i,n,s,a,o){let l;if(e.side===Ri?l=i.intersectTriangle(a,s,n,!0,o):l=i.intersectTriangle(n,s,a,e.side===ea,o),l===null)return null;Hh.copy(o),Hh.applyMatrix4(r.matrixWorld);let c=t.ray.origin.distanceTo(Hh);return c<t.near||c>t.far?null:{distance:c,point:Hh.clone(),object:r}}function Gh(r,e,t,i,n,s,a,o,l,c){r.getVertexPosition(o,Oh),r.getVertexPosition(l,Bh),r.getVertexPosition(c,zh);let u=xS(r,e,t,i,Oh,Bh,zh,Tx);if(u){let h=new N;wr.getBarycoord(Tx,Oh,Bh,zh,h),n&&(u.uv=wr.getInterpolatedAttribute(n,o,l,c,h,new ue)),s&&(u.uv1=wr.getInterpolatedAttribute(s,o,l,c,h,new ue)),a&&(u.normal=wr.getInterpolatedAttribute(a,o,l,c,h,new N),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));let f={a:o,b:l,c,normal:new N,materialIndex:0};wr.getNormal(Oh,Bh,zh,f.normal),u.face=f,u.barycoord=h}return u}var Ec=class extends Sn{constructor(e=null,t=1,i=1,n,s,a,o,l,c=Oi,u=Oi,h,f){super(null,a,o,l,c,u,n,s,h,f),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var wc=class extends vt{constructor(e,t,i,n=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=n}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Fo=new ut,Ex=new ut,Vh=[],wx=new Vr,vS=new ut,lc=new be,cc=new ps,Vt=class extends be{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new wc(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let n=0;n<i;n++)this.setMatrixAt(n,vS)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Vr),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Fo),wx.copy(e.boundingBox).applyMatrix4(Fo),this.boundingBox.union(wx)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new ps),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Fo),cc.copy(e.boundingSphere).applyMatrix4(Fo),this.boundingSphere.union(cc)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let i=t.morphTargetInfluences,n=this.morphTexture.source.data.data,s=i.length+1,a=e*s+1;for(let o=0;o<i.length;o++)i[o]=n[a+o]}raycast(e,t){let i=this.matrixWorld,n=this.count;if(lc.geometry=this.geometry,lc.material=this.material,lc.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),cc.copy(this.boundingSphere),cc.applyMatrix4(i),e.ray.intersectsSphere(cc)!==!1))for(let s=0;s<n;s++){this.getMatrixAt(s,Fo),Ex.multiplyMatrices(i,Fo),lc.matrixWorld=Ex,lc.raycast(e,Vh);for(let a=0,o=Vh.length;a<o;a++){let l=Vh[a];l.instanceId=s,l.object=this,t.push(l)}Vh.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new wc(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let i=t.morphTargetInfluences,n=i.length+1;this.morphTexture===null&&(this.morphTexture=new Ec(new Float32Array(n*this.count),n,this.count,Gd,mr));let s=this.morphTexture.source.data.data,a=0;for(let c=0;c<i.length;c++)a+=i[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=n*e;return s[l]=o,s.set(i,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Ia=new ps,yS=new ue(.5,.5),Wh=new N,Js=class{constructor(e=new Er,t=new Er,i=new Er,n=new Er,s=new Er,a=new Er){this.planes=[e,t,i,n,s,a]}set(e,t,i,n,s,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(i),o[3].copy(n),o[4].copy(s),o[5].copy(a),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=pr,i=!1){let n=this.planes,s=e.elements,a=s[0],o=s[1],l=s[2],c=s[3],u=s[4],h=s[5],f=s[6],d=s[7],p=s[8],g=s[9],m=s[10],_=s[11],v=s[12],M=s[13],y=s[14],b=s[15];if(n[0].setComponents(c-a,d-u,_-p,b-v).normalize(),n[1].setComponents(c+a,d+u,_+p,b+v).normalize(),n[2].setComponents(c+o,d+h,_+g,b+M).normalize(),n[3].setComponents(c-o,d-h,_-g,b-M).normalize(),i)n[4].setComponents(l,f,m,y).normalize(),n[5].setComponents(c-l,d-f,_-m,b-y).normalize();else if(n[4].setComponents(c-l,d-f,_-m,b-y).normalize(),t===pr)n[5].setComponents(c+l,d+f,_+m,b+y).normalize();else if(t===Go)n[5].setComponents(l,f,m,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Ia.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Ia.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Ia)}intersectsSprite(e){Ia.center.set(0,0,0);let t=yS.distanceTo(e.center);return Ia.radius=.7071067811865476+t,Ia.applyMatrix4(e.matrixWorld),this.intersectsSphere(Ia)}intersectsSphere(e){let t=this.planes,i=e.center,n=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(i)<n)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let n=t[i];if(Wh.x=n.normal.x>0?e.max.x:e.min.x,Wh.y=n.normal.y>0?e.max.y:e.min.y,Wh.z=n.normal.z>0?e.max.z:e.min.z,n.distanceToPoint(Wh)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Ax=new ut,pd=class r{constructor(){this.coordinateSystem=pr,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,i=this._frustums;for(let n=0;n<t.length;n++){let s=t[n];Ax.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),i[n]===void 0&&(i[n]=new Js),i[n].setFromProjectionMatrix(Ax,s.coordinateSystem,s.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,i=e._frustums;for(let n=0;n<e._count;n++)t[n]===void 0&&(t[n]=new Js),t[n].copy(i[n]);return this._count=e._count,this}clone(){return new r().copy(this)}};var md=class extends Ar{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Pe(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Rx=new ut,a0=new Tc,Xh=new ps,qh=new N,qo=class extends Si{constructor(e=new Ct,t=new md){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,n=this.matrixWorld,s=e.params.Points.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Xh.copy(i.boundingSphere),Xh.applyMatrix4(n),Xh.radius+=s,e.ray.intersectsSphere(Xh)===!1)return;Rx.copy(n).invert(),a0.copy(e.ray).applyMatrix4(Rx);let o=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=i.index,h=i.attributes.position;if(c!==null){let f=Math.max(0,a.start),d=Math.min(c.count,a.start+a.count);for(let p=f,g=d;p<g;p++){let m=c.getX(p);qh.fromBufferAttribute(h,m),Cx(qh,m,l,n,e,t,this)}}else{let f=Math.max(0,a.start),d=Math.min(h.count,a.start+a.count);for(let p=f,g=d;p<g;p++)qh.fromBufferAttribute(h,p),Cx(qh,p,l,n,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let n=t[i[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=n.length;s<a;s++){let o=n[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}};function Cx(r,e,t,i,n,s,a){let o=a0.distanceSqToPoint(r);if(o<t){let l=new N;a0.closestPointToPoint(r,l),l.applyMatrix4(i);let c=n.ray.origin.distanceTo(l);if(c<n.near||c>n.far)return;s.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}var Ac=class extends Sn{constructor(e=[],t=Wa,i,n,s,a,o,l,c,u){super(e,t,i,n,s,a,o,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Rc=class extends Sn{constructor(e,t,i,n,s,a,o,l,c){super(e,t,i,n,s,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var gs=class extends Sn{constructor(e,t,i=Pr,n,s,a,o=Oi,l=Oi,c,u=fs,h=1){if(u!==fs&&u!==ys)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:e,height:t,depth:h};super(f,n,s,a,o,l,u,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Wo(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Cc=class extends gs{constructor(e,t=Pr,i=Wa,n,s,a=Oi,o=Oi,l,c=fs){let u={width:e,height:e,depth:1},h=[u,u,u,u,u,u];super(e,e,t,i,n,s,a,o,l,c),this.image=h,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Pc=class extends Sn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},ui=class r extends Ct{constructor(e=1,t=1,i=1,n=1,s=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:n,heightSegments:s,depthSegments:a};let o=this;n=Math.floor(n),s=Math.floor(s),a=Math.floor(a);let l=[],c=[],u=[],h=[],f=0,d=0;p("z","y","x",-1,-1,i,t,e,a,s,0),p("z","y","x",1,-1,i,t,-e,a,s,1),p("x","z","y",1,1,e,i,t,n,a,2),p("x","z","y",1,-1,e,i,-t,n,a,3),p("x","y","z",1,-1,e,t,i,n,s,4),p("x","y","z",-1,-1,e,t,-i,n,s,5),this.setIndex(l),this.setAttribute("position",new bt(c,3)),this.setAttribute("normal",new bt(u,3)),this.setAttribute("uv",new bt(h,2));function p(g,m,_,v,M,y,b,T,x,S,I){let A=y/x,D=b/S,L=y/2,O=b/2,P=T/2,B=x+1,G=S+1,U=0,K=0,k=new N;for(let C=0;C<G;C++){let W=C*D-O;for(let ie=0;ie<B;ie++){let xe=ie*A-L;k[g]=xe*v,k[m]=W*M,k[_]=P,c.push(k.x,k.y,k.z),k[g]=0,k[m]=0,k[_]=T>0?1:-1,u.push(k.x,k.y,k.z),h.push(ie/x),h.push(1-C/S),U+=1}}for(let C=0;C<S;C++)for(let W=0;W<x;W++){let ie=f+W+B*C,xe=f+W+B*(C+1),X=f+(W+1)+B*(C+1),de=f+(W+1)+B*C;l.push(ie,xe,de),l.push(xe,X,de),K+=6}o.addGroup(d,K,I),d+=K,f+=U}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var Fa=class r extends Ct{constructor(e=1,t=32,i=0,n=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:i,thetaLength:n},t=Math.max(3,t);let s=[],a=[],o=[],l=[],c=new N,u=new ue;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let h=0,f=3;h<=t;h++,f+=3){let d=i+h/t*n;c.x=e*Math.cos(d),c.y=e*Math.sin(d),a.push(c.x,c.y,c.z),o.push(0,0,1),u.x=(a[f]/e+1)/2,u.y=(a[f+1]/e+1)/2,l.push(u.x,u.y)}for(let h=1;h<=t;h++)s.push(h,h+1,0);this.setIndex(s),this.setAttribute("position",new bt(a,3)),this.setAttribute("normal",new bt(o,3)),this.setAttribute("uv",new bt(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.radius,e.segments,e.thetaStart,e.thetaLength)}},Dn=class r extends Ct{constructor(e=1,t=1,i=1,n=32,s=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:n,heightSegments:s,openEnded:a,thetaStart:o,thetaLength:l};let c=this;n=Math.floor(n),s=Math.floor(s);let u=[],h=[],f=[],d=[],p=0,g=[],m=i/2,_=0;v(),a===!1&&(e>0&&M(!0),t>0&&M(!1)),this.setIndex(u),this.setAttribute("position",new bt(h,3)),this.setAttribute("normal",new bt(f,3)),this.setAttribute("uv",new bt(d,2));function v(){let y=new N,b=new N,T=0,x=(t-e)/i;for(let S=0;S<=s;S++){let I=[],A=S/s,D=A*(t-e)+e;for(let L=0;L<=n;L++){let O=L/n,P=O*l+o,B=Math.sin(P),G=Math.cos(P);b.x=D*B,b.y=-A*i+m,b.z=D*G,h.push(b.x,b.y,b.z),y.set(B,x,G).normalize(),f.push(y.x,y.y,y.z),d.push(O,1-A),I.push(p++)}g.push(I)}for(let S=0;S<n;S++)for(let I=0;I<s;I++){let A=g[I][S],D=g[I+1][S],L=g[I+1][S+1],O=g[I][S+1];(e>0||I!==0)&&(u.push(A,D,O),T+=3),(t>0||I!==s-1)&&(u.push(D,L,O),T+=3)}c.addGroup(_,T,0),_+=T}function M(y){let b=p,T=new ue,x=new N,S=0,I=y===!0?e:t,A=y===!0?1:-1;for(let L=1;L<=n;L++)h.push(0,m*A,0),f.push(0,A,0),d.push(.5,.5),p++;let D=p;for(let L=0;L<=n;L++){let P=L/n*l+o,B=Math.cos(P),G=Math.sin(P);x.x=I*G,x.y=m*A,x.z=I*B,h.push(x.x,x.y,x.z),f.push(0,A,0),T.x=B*.5+.5,T.y=G*.5*A+.5,d.push(T.x,T.y),p++}for(let L=0;L<n;L++){let O=b+L,P=D+L;y===!0?u.push(P,P+1,O):u.push(P+1,P,O),S+=3}c.addGroup(_,S,y===!0?1:2),_+=S}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},$n=class r extends Dn{constructor(e=1,t=1,i=32,n=1,s=!1,a=0,o=Math.PI*2){super(0,e,t,i,n,s,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:i,heightSegments:n,openEnded:s,thetaStart:a,thetaLength:o}}static fromJSON(e){return new r(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var Jn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){rt("Curve: .getPoint() not implemented.")}getPointAt(e,t){let i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],i,n=this.getPoint(0),s=0;t.push(0);for(let a=1;a<=e;a++)i=this.getPoint(a/e),s+=i.distanceTo(n),t.push(s),n=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let i=this.getLengths(),n=0,s=i.length,a;t?a=t:a=e*i[s-1];let o=0,l=s-1,c;for(;o<=l;)if(n=Math.floor(o+(l-o)/2),c=i[n]-a,c<0)o=n+1;else if(c>0)l=n-1;else{l=n;break}if(n=l,i[n]===a)return n/(s-1);let u=i[n],f=i[n+1]-u,d=(a-u)/f;return(n+d)/(s-1)}getTangent(e,t){let n=e-1e-4,s=e+1e-4;n<0&&(n=0),s>1&&(s=1);let a=this.getPoint(n),o=this.getPoint(s),l=t||(a.isVector2?new ue:new N);return l.copy(o).sub(a).normalize(),l}getTangentAt(e,t){let i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t=!1){let i=new N,n=[],s=[],a=[],o=new N,l=new ut;for(let d=0;d<=e;d++){let p=d/e;n[d]=this.getTangentAt(p,new N)}s[0]=new N,a[0]=new N;let c=Number.MAX_VALUE,u=Math.abs(n[0].x),h=Math.abs(n[0].y),f=Math.abs(n[0].z);u<=c&&(c=u,i.set(1,0,0)),h<=c&&(c=h,i.set(0,1,0)),f<=c&&i.set(0,0,1),o.crossVectors(n[0],i).normalize(),s[0].crossVectors(n[0],o),a[0].crossVectors(n[0],s[0]);for(let d=1;d<=e;d++){if(s[d]=s[d-1].clone(),a[d]=a[d-1].clone(),o.crossVectors(n[d-1],n[d]),o.length()>Number.EPSILON){o.normalize();let p=Math.acos(xt(n[d-1].dot(n[d]),-1,1));s[d].applyMatrix4(l.makeRotationAxis(o,p))}a[d].crossVectors(n[d],s[d])}if(t===!0){let d=Math.acos(xt(s[0].dot(s[e]),-1,1));d/=e,n[0].dot(o.crossVectors(s[0],s[e]))>0&&(d=-d);for(let p=1;p<=e;p++)s[p].applyMatrix4(l.makeRotationAxis(n[p],d*p)),a[p].crossVectors(n[p],s[p])}return{tangents:n,normals:s,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},Yo=class extends Jn{constructor(e=0,t=0,i=1,n=1,s=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=n,this.aStartAngle=s,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(e,t=new ue){let i=t,n=Math.PI*2,s=this.aEndAngle-this.aStartAngle,a=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=n;for(;s>n;)s-=n;s<Number.EPSILON&&(a?s=0:s=n),this.aClockwise===!0&&!a&&(s===n?s=-n:s=s-n);let o=this.aStartAngle+e*s,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let u=Math.cos(this.aRotation),h=Math.sin(this.aRotation),f=l-this.aX,d=c-this.aY;l=f*u-d*h+this.aX,c=f*h+d*u+this.aY}return i.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},gd=class extends Yo{constructor(e,t,i,n,s,a){super(e,t,i,i,n,s,a),this.isArcCurve=!0,this.type="ArcCurve"}};function I0(){let r=0,e=0,t=0,i=0;function n(s,a,o,l){r=s,e=o,t=-3*s+3*a-2*o-l,i=2*s-2*a+o+l}return{initCatmullRom:function(s,a,o,l,c){n(a,o,c*(o-s),c*(l-a))},initNonuniformCatmullRom:function(s,a,o,l,c,u,h){let f=(a-s)/c-(o-s)/(c+u)+(o-a)/u,d=(o-a)/u-(l-a)/(u+h)+(l-o)/h;f*=u,d*=u,n(a,o,f,d)},calc:function(s){let a=s*s,o=a*s;return r+e*s+t*a+i*o}}}var Px=new N,Ix=new N,jm=new I0,Qm=new I0,e0=new I0,Tn=class extends Jn{constructor(e=[],t=!1,i="centripetal",n=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=n}getPoint(e,t=new N){let i=t,n=this.points,s=n.length,a=(s-(this.closed?0:1))*e,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/s)+1)*s:l===0&&o===s-1&&(o=s-2,l=1);let c,u;this.closed||o>0?c=n[(o-1)%s]:(Ix.subVectors(n[0],n[1]).add(n[0]),c=Ix);let h=n[o%s],f=n[(o+1)%s];if(this.closed||o+2<s?u=n[(o+2)%s]:(Px.subVectors(n[s-1],n[s-2]).add(n[s-1]),u=Px),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,p=Math.pow(c.distanceToSquared(h),d),g=Math.pow(h.distanceToSquared(f),d),m=Math.pow(f.distanceToSquared(u),d);g<1e-4&&(g=1),p<1e-4&&(p=g),m<1e-4&&(m=g),jm.initNonuniformCatmullRom(c.x,h.x,f.x,u.x,p,g,m),Qm.initNonuniformCatmullRom(c.y,h.y,f.y,u.y,p,g,m),e0.initNonuniformCatmullRom(c.z,h.z,f.z,u.z,p,g,m)}else this.curveType==="catmullrom"&&(jm.initCatmullRom(c.x,h.x,f.x,u.x,this.tension),Qm.initCatmullRom(c.y,h.y,f.y,u.y,this.tension),e0.initCatmullRom(c.z,h.z,f.z,u.z,this.tension));return i.set(jm.calc(l),Qm.calc(l),e0.calc(l)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let n=e.points[t];this.points.push(n.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let n=this.points[t];e.points.push(n.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let n=e.points[t];this.points.push(new N().fromArray(n))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Dx(r,e,t,i,n){let s=(i-e)*.5,a=(n-t)*.5,o=r*r,l=r*o;return(2*t-2*i+s+a)*l+(-3*t+3*i-2*s-a)*o+s*r+t}function MS(r,e){let t=1-r;return t*t*e}function SS(r,e){return 2*(1-r)*r*e}function bS(r,e){return r*r*e}function hc(r,e,t,i){return MS(r,e)+SS(r,t)+bS(r,i)}function TS(r,e){let t=1-r;return t*t*t*e}function ES(r,e){let t=1-r;return 3*t*t*r*e}function wS(r,e){return 3*(1-r)*r*r*e}function AS(r,e){return r*r*r*e}function dc(r,e,t,i,n){return TS(r,e)+ES(r,t)+wS(r,i)+AS(r,n)}var Ic=class extends Jn{constructor(e=new ue,t=new ue,i=new ue,n=new ue){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=n}getPoint(e,t=new ue){let i=t,n=this.v0,s=this.v1,a=this.v2,o=this.v3;return i.set(dc(e,n.x,s.x,a.x,o.x),dc(e,n.y,s.y,a.y,o.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},_d=class extends Jn{constructor(e=new N,t=new N,i=new N,n=new N){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=n}getPoint(e,t=new N){let i=t,n=this.v0,s=this.v1,a=this.v2,o=this.v3;return i.set(dc(e,n.x,s.x,a.x,o.x),dc(e,n.y,s.y,a.y,o.y),dc(e,n.z,s.z,a.z,o.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Dc=class extends Jn{constructor(e=new ue,t=new ue){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new ue){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new ue){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},xd=class extends Jn{constructor(e=new N,t=new N){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new N){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new N){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Lc=class extends Jn{constructor(e=new ue,t=new ue,i=new ue){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new ue){let i=t,n=this.v0,s=this.v1,a=this.v2;return i.set(hc(e,n.x,s.x,a.x),hc(e,n.y,s.y,a.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Nc=class extends Jn{constructor(e=new N,t=new N,i=new N){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new N){let i=t,n=this.v0,s=this.v1,a=this.v2;return i.set(hc(e,n.x,s.x,a.x),hc(e,n.y,s.y,a.y),hc(e,n.z,s.z,a.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Fc=class extends Jn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new ue){let i=t,n=this.points,s=(n.length-1)*e,a=Math.floor(s),o=s-a,l=n[a===0?a:a-1],c=n[a],u=n[a>n.length-2?n.length-1:a+1],h=n[a>n.length-3?n.length-1:a+2];return i.set(Dx(o,l.x,c.x,u.x,h.x),Dx(o,l.y,c.y,u.y,h.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let n=e.points[t];this.points.push(n.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let n=this.points[t];e.points.push(n.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let n=e.points[t];this.points.push(new ue().fromArray(n))}return this}},vd=Object.freeze({__proto__:null,ArcCurve:gd,CatmullRomCurve3:Tn,CubicBezierCurve:Ic,CubicBezierCurve3:_d,EllipseCurve:Yo,LineCurve:Dc,LineCurve3:xd,QuadraticBezierCurve:Lc,QuadraticBezierCurve3:Nc,SplineCurve:Fc}),yd=class extends Jn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let i=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new vd[i](t,e))}return this}getPoint(e,t){let i=e*this.getLength(),n=this.getCurveLengths(),s=0;for(;s<n.length;){if(n[s]>=i){let a=n[s]-i,o=this.curves[s],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,t)}s++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let i=0,n=this.curves.length;i<n;i++)t+=this.curves[i].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],i;for(let n=0,s=this.curves;n<s.length;n++){let a=s[n],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,l=a.getPoints(o);for(let c=0;c<l.length;c++){let u=l[c];i&&i.equals(u)||(t.push(u),i=u)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let n=e.curves[t];this.curves.push(n.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,i=this.curves.length;t<i;t++){let n=this.curves[t];e.curves.push(n.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let n=e.curves[t];this.curves.push(new vd[n.type]().fromJSON(n))}return this.cacheLengths=null,this}},Ua=class extends yd{constructor(e){super(),this.type="Path",this.currentPoint=new ue,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,i=e.length;t<i;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let i=new Dc(this.currentPoint.clone(),new ue(e,t));return this.curves.push(i),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,i,n){let s=new Lc(this.currentPoint.clone(),new ue(e,t),new ue(i,n));return this.curves.push(s),this.currentPoint.set(i,n),this}bezierCurveTo(e,t,i,n,s,a){let o=new Ic(this.currentPoint.clone(),new ue(e,t),new ue(i,n),new ue(s,a));return this.curves.push(o),this.currentPoint.set(s,a),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),i=new Fc(t);return this.curves.push(i),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,i,n,s,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+o,t+l,i,n,s,a),this}absarc(e,t,i,n,s,a){return this.absellipse(e,t,i,i,n,s,a),this}ellipse(e,t,i,n,s,a,o,l){let c=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(e+c,t+u,i,n,s,a,o,l),this}absellipse(e,t,i,n,s,a,o,l){let c=new Yo(e,t,i,n,s,a,o,l);if(this.curves.length>0){let h=c.getPoint(0);h.equals(this.currentPoint)||this.lineTo(h.x,h.y)}this.curves.push(c);let u=c.getPoint(1);return this.currentPoint.copy(u),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Ln=class extends Ua{constructor(e){super(e),this.uuid=ia(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let i=0,n=this.holes.length;i<n;i++)t[i]=this.holes[i].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let n=e.holes[t];this.holes.push(n.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,i=this.holes.length;t<i;t++){let n=this.holes[t];e.holes.push(n.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let n=e.holes[t];this.holes.push(new Ua().fromJSON(n))}return this}};function RS(r,e,t=2){let i=e&&e.length,n=i?e[0]*t:r.length,s=Pv(r,0,n,t,!0),a=[];if(!s||s.next===s.prev)return a;let o,l,c;if(i&&(s=LS(r,e,s,t)),r.length>80*t){o=r[0],l=r[1];let u=o,h=l;for(let f=t;f<n;f+=t){let d=r[f],p=r[f+1];d<o&&(o=d),p<l&&(l=p),d>u&&(u=d),p>h&&(h=p)}c=Math.max(u-o,h-l),c=c!==0?32767/c:0}return Uc(s,a,t,o,l,c,0),a}function Pv(r,e,t,i,n){let s;if(n===WS(r,e,t,i)>0)for(let a=e;a<t;a+=i)s=Lx(a/i|0,r[a],r[a+1],s);else for(let a=t-i;a>=e;a-=i)s=Lx(a/i|0,r[a],r[a+1],s);return s&&Zo(s,s.next)&&(Bc(s),s=s.next),s}function Oa(r,e){if(!r)return r;e||(e=r);let t=r,i;do if(i=!1,!t.steiner&&(Zo(t,t.next)||ei(t.prev,t,t.next)===0)){if(Bc(t),t=e=t.prev,t===t.next)break;i=!0}else t=t.next;while(i||t!==e);return e}function Uc(r,e,t,i,n,s,a){if(!r)return;!a&&s&&BS(r,i,n,s);let o=r;for(;r.prev!==r.next;){let l=r.prev,c=r.next;if(s?PS(r,i,n,s):CS(r)){e.push(l.i,r.i,c.i),Bc(r),r=c.next,o=c.next;continue}if(r=c,r===o){a?a===1?(r=IS(Oa(r),e),Uc(r,e,t,i,n,s,2)):a===2&&DS(r,e,t,i,n,s):Uc(Oa(r),e,t,i,n,s,1);break}}}function CS(r){let e=r.prev,t=r,i=r.next;if(ei(e,t,i)>=0)return!1;let n=e.x,s=t.x,a=i.x,o=e.y,l=t.y,c=i.y,u=Math.min(n,s,a),h=Math.min(o,l,c),f=Math.max(n,s,a),d=Math.max(o,l,c),p=i.next;for(;p!==e;){if(p.x>=u&&p.x<=f&&p.y>=h&&p.y<=d&&uc(n,o,s,l,a,c,p.x,p.y)&&ei(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function PS(r,e,t,i){let n=r.prev,s=r,a=r.next;if(ei(n,s,a)>=0)return!1;let o=n.x,l=s.x,c=a.x,u=n.y,h=s.y,f=a.y,d=Math.min(o,l,c),p=Math.min(u,h,f),g=Math.max(o,l,c),m=Math.max(u,h,f),_=o0(d,p,e,t,i),v=o0(g,m,e,t,i),M=r.prevZ,y=r.nextZ;for(;M&&M.z>=_&&y&&y.z<=v;){if(M.x>=d&&M.x<=g&&M.y>=p&&M.y<=m&&M!==n&&M!==a&&uc(o,u,l,h,c,f,M.x,M.y)&&ei(M.prev,M,M.next)>=0||(M=M.prevZ,y.x>=d&&y.x<=g&&y.y>=p&&y.y<=m&&y!==n&&y!==a&&uc(o,u,l,h,c,f,y.x,y.y)&&ei(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;M&&M.z>=_;){if(M.x>=d&&M.x<=g&&M.y>=p&&M.y<=m&&M!==n&&M!==a&&uc(o,u,l,h,c,f,M.x,M.y)&&ei(M.prev,M,M.next)>=0)return!1;M=M.prevZ}for(;y&&y.z<=v;){if(y.x>=d&&y.x<=g&&y.y>=p&&y.y<=m&&y!==n&&y!==a&&uc(o,u,l,h,c,f,y.x,y.y)&&ei(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function IS(r,e){let t=r;do{let i=t.prev,n=t.next.next;!Zo(i,n)&&Dv(i,t,t.next,n)&&Oc(i,n)&&Oc(n,i)&&(e.push(i.i,t.i,n.i),Bc(t),Bc(t.next),t=r=n),t=t.next}while(t!==r);return Oa(t)}function DS(r,e,t,i,n,s){let a=r;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&HS(a,o)){let l=Lv(a,o);a=Oa(a,a.next),l=Oa(l,l.next),Uc(a,e,t,i,n,s,0),Uc(l,e,t,i,n,s,0);return}o=o.next}a=a.next}while(a!==r)}function LS(r,e,t,i){let n=[];for(let s=0,a=e.length;s<a;s++){let o=e[s]*i,l=s<a-1?e[s+1]*i:r.length,c=Pv(r,o,l,i,!1);c===c.next&&(c.steiner=!0),n.push(kS(c))}n.sort(NS);for(let s=0;s<n.length;s++)t=FS(n[s],t);return t}function NS(r,e){let t=r.x-e.x;if(t===0&&(t=r.y-e.y,t===0)){let i=(r.next.y-r.y)/(r.next.x-r.x),n=(e.next.y-e.y)/(e.next.x-e.x);t=i-n}return t}function FS(r,e){let t=US(r,e);if(!t)return e;let i=Lv(t,r);return Oa(i,i.next),Oa(t,t.next)}function US(r,e){let t=e,i=r.x,n=r.y,s=-1/0,a;if(Zo(r,t))return t;do{if(Zo(r,t.next))return t.next;if(n<=t.y&&n>=t.next.y&&t.next.y!==t.y){let h=t.x+(n-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(h<=i&&h>s&&(s=h,a=t.x<t.next.x?t:t.next,h===i))return a}t=t.next}while(t!==e);if(!a)return null;let o=a,l=a.x,c=a.y,u=1/0;t=a;do{if(i>=t.x&&t.x>=l&&i!==t.x&&Iv(n<c?i:s,n,l,c,n<c?s:i,n,t.x,t.y)){let h=Math.abs(n-t.y)/(i-t.x);Oc(t,r)&&(h<u||h===u&&(t.x>a.x||t.x===a.x&&OS(a,t)))&&(a=t,u=h)}t=t.next}while(t!==o);return a}function OS(r,e){return ei(r.prev,r,e.prev)<0&&ei(e.next,r,r.next)<0}function BS(r,e,t,i){let n=r;do n.z===0&&(n.z=o0(n.x,n.y,e,t,i)),n.prevZ=n.prev,n.nextZ=n.next,n=n.next;while(n!==r);n.prevZ.nextZ=null,n.prevZ=null,zS(n)}function zS(r){let e,t=1;do{let i=r,n;r=null;let s=null;for(e=0;i;){e++;let a=i,o=0;for(let c=0;c<t&&(o++,a=a.nextZ,!!a);c++);let l=t;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||i.z<=a.z)?(n=i,i=i.nextZ,o--):(n=a,a=a.nextZ,l--),s?s.nextZ=n:r=n,n.prevZ=s,s=n;i=a}s.nextZ=null,t*=2}while(e>1);return r}function o0(r,e,t,i,n){return r=(r-t)*n|0,e=(e-i)*n|0,r=(r|r<<8)&16711935,r=(r|r<<4)&252645135,r=(r|r<<2)&858993459,r=(r|r<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,r|e<<1}function kS(r){let e=r,t=r;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==r);return t}function Iv(r,e,t,i,n,s,a,o){return(n-a)*(e-o)>=(r-a)*(s-o)&&(r-a)*(i-o)>=(t-a)*(e-o)&&(t-a)*(s-o)>=(n-a)*(i-o)}function uc(r,e,t,i,n,s,a,o){return!(r===a&&e===o)&&Iv(r,e,t,i,n,s,a,o)}function HS(r,e){return r.next.i!==e.i&&r.prev.i!==e.i&&!GS(r,e)&&(Oc(r,e)&&Oc(e,r)&&VS(r,e)&&(ei(r.prev,r,e.prev)||ei(r,e.prev,e))||Zo(r,e)&&ei(r.prev,r,r.next)>0&&ei(e.prev,e,e.next)>0)}function ei(r,e,t){return(e.y-r.y)*(t.x-e.x)-(e.x-r.x)*(t.y-e.y)}function Zo(r,e){return r.x===e.x&&r.y===e.y}function Dv(r,e,t,i){let n=Zh(ei(r,e,t)),s=Zh(ei(r,e,i)),a=Zh(ei(t,i,r)),o=Zh(ei(t,i,e));return!!(n!==s&&a!==o||n===0&&Yh(r,t,e)||s===0&&Yh(r,i,e)||a===0&&Yh(t,r,i)||o===0&&Yh(t,e,i))}function Yh(r,e,t){return e.x<=Math.max(r.x,t.x)&&e.x>=Math.min(r.x,t.x)&&e.y<=Math.max(r.y,t.y)&&e.y>=Math.min(r.y,t.y)}function Zh(r){return r>0?1:r<0?-1:0}function GS(r,e){let t=r;do{if(t.i!==r.i&&t.next.i!==r.i&&t.i!==e.i&&t.next.i!==e.i&&Dv(t,t.next,r,e))return!0;t=t.next}while(t!==r);return!1}function Oc(r,e){return ei(r.prev,r,r.next)<0?ei(r,e,r.next)>=0&&ei(r,r.prev,e)>=0:ei(r,e,r.prev)<0||ei(r,r.next,e)<0}function VS(r,e){let t=r,i=!1,n=(r.x+e.x)/2,s=(r.y+e.y)/2;do t.y>s!=t.next.y>s&&t.next.y!==t.y&&n<(t.next.x-t.x)*(s-t.y)/(t.next.y-t.y)+t.x&&(i=!i),t=t.next;while(t!==r);return i}function Lv(r,e){let t=l0(r.i,r.x,r.y),i=l0(e.i,e.x,e.y),n=r.next,s=e.prev;return r.next=e,e.prev=r,t.next=n,n.prev=t,i.next=t,t.prev=i,s.next=i,i.prev=s,i}function Lx(r,e,t,i){let n=l0(r,e,t);return i?(n.next=i.next,n.prev=i,i.next.prev=n,i.next=n):(n.prev=n,n.next=n),n}function Bc(r){r.next.prev=r.prev,r.prev.next=r.next,r.prevZ&&(r.prevZ.nextZ=r.nextZ),r.nextZ&&(r.nextZ.prevZ=r.prevZ)}function l0(r,e,t){return{i:r,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function WS(r,e,t,i){let n=0;for(let s=e,a=t-i;s<t;s+=i)n+=(r[a]-r[s])*(r[s+1]+r[a+1]),a=s;return n}var c0=class{static triangulate(e,t,i=2){return RS(e,t,i)}},Da=class r{static area(e){let t=e.length,i=0;for(let n=t-1,s=0;s<t;n=s++)i+=e[n].x*e[s].y-e[s].x*e[n].y;return i*.5}static isClockWise(e){return r.area(e)<0}static triangulateShape(e,t){let i=[],n=[],s=[];Nx(e),Fx(i,e);let a=e.length;t.forEach(Nx);for(let l=0;l<t.length;l++)n.push(a),a+=t[l].length,Fx(i,t[l]);let o=c0.triangulate(i,n);for(let l=0;l<o.length;l+=3)s.push(o.slice(l,l+3));return s}};function Nx(r){let e=r.length;e>2&&r[e-1].equals(r[0])&&r.pop()}function Fx(r,e){for(let t=0;t<e.length;t++)r.push(e[t].x),r.push(e[t].y)}var Rr=class r extends Ct{constructor(e=new Ln([new ue(.5,.5),new ue(-.5,.5),new ue(-.5,-.5),new ue(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let i=this,n=[],s=[];for(let o=0,l=e.length;o<l;o++){let c=e[o];a(c)}this.setAttribute("position",new bt(n,3)),this.setAttribute("uv",new bt(s,2)),this.computeVertexNormals();function a(o){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,u=t.steps!==void 0?t.steps:1,h=t.depth!==void 0?t.depth:1,f=t.bevelEnabled!==void 0?t.bevelEnabled:!0,d=t.bevelThickness!==void 0?t.bevelThickness:.2,p=t.bevelSize!==void 0?t.bevelSize:d-.1,g=t.bevelOffset!==void 0?t.bevelOffset:0,m=t.bevelSegments!==void 0?t.bevelSegments:3,_=t.extrudePath,v=t.UVGenerator!==void 0?t.UVGenerator:XS,M,y=!1,b,T,x,S;if(_){M=_.getSpacedPoints(u),y=!0,f=!1;let Q=_.isCatmullRomCurve3?_.closed:!1;b=_.computeFrenetFrames(u,Q),T=new N,x=new N,S=new N}f||(m=0,d=0,p=0,g=0);let I=o.extractPoints(c),A=I.shape,D=I.holes;if(!Da.isClockWise(A)){A=A.reverse();for(let Q=0,$=D.length;Q<$;Q++){let te=D[Q];Da.isClockWise(te)&&(D[Q]=te.reverse())}}function O(Q){let te=10000000000000001e-36,z=Q[0];for(let pe=1;pe<=Q.length;pe++){let qe=pe%Q.length,De=Q[qe],Ge=De.x-z.x,Qe=De.y-z.y,tt=Ge*Ge+Qe*Qe,H=Math.max(Math.abs(De.x),Math.abs(De.y),Math.abs(z.x),Math.abs(z.y)),at=te*H*H;if(tt<=at){Q.splice(qe,1),pe--;continue}z=De}}O(A),D.forEach(O);let P=D.length,B=A;for(let Q=0;Q<P;Q++){let $=D[Q];A=A.concat($)}function G(Q,$,te){return $||st("ExtrudeGeometry: vec does not exist"),Q.clone().addScaledVector($,te)}let U=A.length;function K(Q,$,te){let z,pe,qe,De=Q.x-$.x,Ge=Q.y-$.y,Qe=te.x-Q.x,tt=te.y-Q.y,H=De*De+Ge*Ge,at=De*tt-Ge*Qe;if(Math.abs(at)>Number.EPSILON){let Ke=Math.sqrt(H),Je=Math.sqrt(Qe*Qe+tt*tt),j=$.x-Ge/Ke,we=$.y+De/Ke,fe=te.x-tt/Je,Le=te.y+Qe/Je,R=((fe-j)*tt-(Le-we)*Qe)/(De*tt-Ge*Qe);z=j+De*R-Q.x,pe=we+Ge*R-Q.y;let E=z*z+pe*pe;if(E<=2)return new ue(z,pe);qe=Math.sqrt(E/2)}else{let Ke=!1;De>Number.EPSILON?Qe>Number.EPSILON&&(Ke=!0):De<-Number.EPSILON?Qe<-Number.EPSILON&&(Ke=!0):Math.sign(Ge)===Math.sign(tt)&&(Ke=!0),Ke?(z=-Ge,pe=De,qe=Math.sqrt(H)):(z=De,pe=Ge,qe=Math.sqrt(H/2))}return new ue(z/qe,pe/qe)}let k=[];for(let Q=0,$=B.length,te=$-1,z=Q+1;Q<$;Q++,te++,z++)te===$&&(te=0),z===$&&(z=0),k[Q]=K(B[Q],B[te],B[z]);let C=[],W,ie=k.concat();for(let Q=0,$=P;Q<$;Q++){let te=D[Q];W=[];for(let z=0,pe=te.length,qe=pe-1,De=z+1;z<pe;z++,qe++,De++)qe===pe&&(qe=0),De===pe&&(De=0),W[z]=K(te[z],te[qe],te[De]);C.push(W),ie=ie.concat(W)}let xe;if(m===0)xe=Da.triangulateShape(B,D);else{let Q=[],$=[];for(let te=0;te<m;te++){let z=te/m,pe=d*Math.cos(z*Math.PI/2),qe=p*Math.sin(z*Math.PI/2)+g;for(let De=0,Ge=B.length;De<Ge;De++){let Qe=G(B[De],k[De],qe);Te(Qe.x,Qe.y,-pe),z===0&&Q.push(Qe)}for(let De=0,Ge=P;De<Ge;De++){let Qe=D[De];W=C[De];let tt=[];for(let H=0,at=Qe.length;H<at;H++){let Ke=G(Qe[H],W[H],qe);Te(Ke.x,Ke.y,-pe),z===0&&tt.push(Ke)}z===0&&$.push(tt)}}xe=Da.triangulateShape(Q,$)}let X=xe.length,de=p+g;for(let Q=0;Q<U;Q++){let $=f?G(A[Q],ie[Q],de):A[Q];y?(x.copy(b.normals[0]).multiplyScalar($.x),T.copy(b.binormals[0]).multiplyScalar($.y),S.copy(M[0]).add(x).add(T),Te(S.x,S.y,S.z)):Te($.x,$.y,0)}for(let Q=1;Q<=u;Q++)for(let $=0;$<U;$++){let te=f?G(A[$],ie[$],de):A[$];y?(x.copy(b.normals[Q]).multiplyScalar(te.x),T.copy(b.binormals[Q]).multiplyScalar(te.y),S.copy(M[Q]).add(x).add(T),Te(S.x,S.y,S.z)):Te(te.x,te.y,h/u*Q)}for(let Q=m-1;Q>=0;Q--){let $=Q/m,te=d*Math.cos($*Math.PI/2),z=p*Math.sin($*Math.PI/2)+g;for(let pe=0,qe=B.length;pe<qe;pe++){let De=G(B[pe],k[pe],z);Te(De.x,De.y,h+te)}for(let pe=0,qe=D.length;pe<qe;pe++){let De=D[pe];W=C[pe];for(let Ge=0,Qe=De.length;Ge<Qe;Ge++){let tt=G(De[Ge],W[Ge],z);y?Te(tt.x,tt.y+M[u-1].y,M[u-1].x+te):Te(tt.x,tt.y,h+te)}}}_e(),me();function _e(){let Q=n.length/3;if(f){let $=0,te=U*$;for(let z=0;z<X;z++){let pe=xe[z];it(pe[2]+te,pe[1]+te,pe[0]+te)}$=u+m*2,te=U*$;for(let z=0;z<X;z++){let pe=xe[z];it(pe[0]+te,pe[1]+te,pe[2]+te)}}else{for(let $=0;$<X;$++){let te=xe[$];it(te[2],te[1],te[0])}for(let $=0;$<X;$++){let te=xe[$];it(te[0]+U*u,te[1]+U*u,te[2]+U*u)}}i.addGroup(Q,n.length/3-Q,0)}function me(){let Q=n.length/3,$=0;he(B,$),$+=B.length;for(let te=0,z=D.length;te<z;te++){let pe=D[te];he(pe,$),$+=pe.length}i.addGroup(Q,n.length/3-Q,1)}function he(Q,$){let te=Q.length;for(;--te>=0;){let z=te,pe=te-1;pe<0&&(pe=Q.length-1);for(let qe=0,De=u+m*2;qe<De;qe++){let Ge=U*qe,Qe=U*(qe+1),tt=$+z+Ge,H=$+pe+Ge,at=$+pe+Qe,Ke=$+z+Qe;Fe(tt,H,at,Ke)}}}function Te(Q,$,te){l.push(Q),l.push($),l.push(te)}function it(Q,$,te){Ve(Q),Ve($),Ve(te);let z=n.length/3,pe=v.generateTopUV(i,n,z-3,z-2,z-1);Oe(pe[0]),Oe(pe[1]),Oe(pe[2])}function Fe(Q,$,te,z){Ve(Q),Ve($),Ve(z),Ve($),Ve(te),Ve(z);let pe=n.length/3,qe=v.generateSideWallUV(i,n,pe-6,pe-3,pe-2,pe-1);Oe(qe[0]),Oe(qe[1]),Oe(qe[3]),Oe(qe[1]),Oe(qe[2]),Oe(qe[3])}function Ve(Q){n.push(l[Q*3+0]),n.push(l[Q*3+1]),n.push(l[Q*3+2])}function Oe(Q){s.push(Q.x),s.push(Q.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,i=this.parameters.options;return qS(t,i,e)}static fromJSON(e,t){let i=[];for(let s=0,a=e.shapes.length;s<a;s++){let o=t[e.shapes[s]];i.push(o)}let n=e.options.extrudePath;return n!==void 0&&(e.options.extrudePath=new vd[n.type]().fromJSON(n)),new r(i,e.options)}},XS={generateTopUV:function(r,e,t,i,n){let s=e[t*3],a=e[t*3+1],o=e[i*3],l=e[i*3+1],c=e[n*3],u=e[n*3+1];return[new ue(s,a),new ue(o,l),new ue(c,u)]},generateSideWallUV:function(r,e,t,i,n,s){let a=e[t*3],o=e[t*3+1],l=e[t*3+2],c=e[i*3],u=e[i*3+1],h=e[i*3+2],f=e[n*3],d=e[n*3+1],p=e[n*3+2],g=e[s*3],m=e[s*3+1],_=e[s*3+2];return Math.abs(o-u)<Math.abs(a-c)?[new ue(a,1-l),new ue(c,1-h),new ue(f,1-p),new ue(g,1-_)]:[new ue(o,1-l),new ue(u,1-h),new ue(d,1-p),new ue(m,1-_)]}};function qS(r,e,t){if(t.shapes=[],Array.isArray(r))for(let i=0,n=r.length;i<n;i++){let s=r[i];t.shapes.push(s.uuid)}else t.shapes.push(r.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var zc=class r extends Ct{constructor(e=[new ue(0,-.5),new ue(.5,0),new ue(0,.5)],t=12,i=0,n=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:i,phiLength:n},t=Math.floor(t),n=xt(n,0,Math.PI*2);let s=[],a=[],o=[],l=[],c=[],u=1/t,h=new N,f=new ue,d=new N,p=new N,g=new N,m=0,_=0;for(let v=0;v<=e.length-1;v++)switch(v){case 0:m=e[v+1].x-e[v].x,_=e[v+1].y-e[v].y,d.x=_*1,d.y=-m,d.z=_*0,g.copy(d),d.normalize(),l.push(d.x,d.y,d.z);break;case e.length-1:g.normalize(),l.push(g.x,g.y,g.z);break;default:m=e[v+1].x-e[v].x,_=e[v+1].y-e[v].y,d.x=_*1,d.y=-m,d.z=_*0,p.copy(d),d.x+=g.x,d.y+=g.y,d.z+=g.z,d.normalize(),l.push(d.x,d.y,d.z),g.copy(p)}for(let v=0;v<=t;v++){let M=i+v*u*n,y=Math.sin(M),b=Math.cos(M);for(let T=0;T<=e.length-1;T++){h.x=e[T].x*y,h.y=e[T].y,h.z=e[T].x*b,a.push(h.x,h.y,h.z),f.x=v/t,f.y=T/(e.length-1),o.push(f.x,f.y);let x=l[3*T+0]*y,S=l[3*T+1],I=l[3*T+0]*b;c.push(x,S,I)}}for(let v=0;v<t;v++)for(let M=0;M<e.length-1;M++){let y=M+v*e.length,b=y,T=y+e.length,x=y+e.length+1,S=y+1;s.push(b,T,S),s.push(x,S,T)}this.setIndex(s),this.setAttribute("position",new bt(a,3)),this.setAttribute("uv",new bt(o,2)),this.setAttribute("normal",new bt(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.points,e.segments,e.phiStart,e.phiLength)}};var fi=class r extends Ct{constructor(e=1,t=1,i=1,n=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:n};let s=e/2,a=t/2,o=Math.floor(i),l=Math.floor(n),c=o+1,u=l+1,h=e/o,f=t/l,d=[],p=[],g=[],m=[];for(let _=0;_<u;_++){let v=_*f-a;for(let M=0;M<c;M++){let y=M*h-s;p.push(y,-v,0),g.push(0,0,1),m.push(M/o),m.push(1-_/l)}}for(let _=0;_<l;_++)for(let v=0;v<o;v++){let M=v+c*_,y=v+c*(_+1),b=v+1+c*(_+1),T=v+1+c*_;d.push(M,y,T),d.push(y,b,T)}this.setIndex(d),this.setAttribute("position",new bt(p,3)),this.setAttribute("normal",new bt(g,3)),this.setAttribute("uv",new bt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.width,e.height,e.widthSegments,e.heightSegments)}};var Cr=class r extends Ct{constructor(e=1,t=32,i=16,n=0,s=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:n,phiLength:s,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let l=Math.min(a+o,Math.PI),c=0,u=[],h=new N,f=new N,d=[],p=[],g=[],m=[];for(let _=0;_<=i;_++){let v=[],M=_/i,y=a+M*o,b=e*Math.cos(y),T=Math.sqrt(e*e-b*b),x=0;_===0&&a===0?x=.5/t:_===i&&l===Math.PI&&(x=-.5/t);for(let S=0;S<=t;S++){let I=S/t,A=n+I*s;h.x=-T*Math.cos(A),h.y=b,h.z=T*Math.sin(A),p.push(h.x,h.y,h.z),f.copy(h).normalize(),g.push(f.x,f.y,f.z),m.push(I+x,1-M),v.push(c++)}u.push(v)}for(let _=0;_<i;_++)for(let v=0;v<t;v++){let M=u[_][v+1],y=u[_][v],b=u[_+1][v],T=u[_+1][v+1];(_!==0||a>0)&&d.push(M,y,T),(_!==i-1||l<Math.PI)&&d.push(y,b,T)}this.setIndex(d),this.setAttribute("position",new bt(p,3)),this.setAttribute("normal",new bt(g,3)),this.setAttribute("uv",new bt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var _s=class r extends Ct{constructor(e=1,t=.4,i=12,n=48,s=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:n,arc:s,thetaStart:a,thetaLength:o},i=Math.floor(i),n=Math.floor(n);let l=[],c=[],u=[],h=[],f=new N,d=new N,p=new N;for(let g=0;g<=i;g++){let m=a+g/i*o;for(let _=0;_<=n;_++){let v=_/n*s;d.x=(e+t*Math.cos(m))*Math.cos(v),d.y=(e+t*Math.cos(m))*Math.sin(v),d.z=t*Math.sin(m),c.push(d.x,d.y,d.z),f.x=e*Math.cos(v),f.y=e*Math.sin(v),p.subVectors(d,f).normalize(),u.push(p.x,p.y,p.z),h.push(_/n),h.push(g/i)}}for(let g=1;g<=i;g++)for(let m=1;m<=n;m++){let _=(n+1)*g+m-1,v=(n+1)*(g-1)+m-1,M=(n+1)*(g-1)+m,y=(n+1)*g+m;l.push(_,v,y),l.push(v,M,y)}this.setIndex(l),this.setAttribute("position",new bt(c,3)),this.setAttribute("normal",new bt(u,3)),this.setAttribute("uv",new bt(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}};var Kn=class r extends Ct{constructor(e=new Nc(new N(-1,-1,0),new N(-1,1,0),new N(1,1,0)),t=64,i=1,n=8,s=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:i,radialSegments:n,closed:s};let a=e.computeFrenetFrames(t,s);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new N,l=new N,c=new ue,u=new N,h=[],f=[],d=[],p=[];g(),this.setIndex(p),this.setAttribute("position",new bt(h,3)),this.setAttribute("normal",new bt(f,3)),this.setAttribute("uv",new bt(d,2));function g(){for(let M=0;M<t;M++)m(M);m(s===!1?t:0),v(),_()}function m(M){u=e.getPointAt(M/t,u);let y=a.normals[M],b=a.binormals[M];for(let T=0;T<=n;T++){let x=T/n*Math.PI*2,S=Math.sin(x),I=-Math.cos(x);l.x=I*y.x+S*b.x,l.y=I*y.y+S*b.y,l.z=I*y.z+S*b.z,l.normalize(),f.push(l.x,l.y,l.z),o.x=u.x+i*l.x,o.y=u.y+i*l.y,o.z=u.z+i*l.z,h.push(o.x,o.y,o.z)}}function _(){for(let M=1;M<=t;M++)for(let y=1;y<=n;y++){let b=(n+1)*(M-1)+(y-1),T=(n+1)*M+(y-1),x=(n+1)*M+y,S=(n+1)*(M-1)+y;p.push(b,T,S),p.push(T,x,S)}}function v(){for(let M=0;M<=t;M++)for(let y=0;y<=n;y++)c.x=M/t,c.y=y/n,d.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new r(new vd[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};function qa(r){let e={};for(let t in r){e[t]={};for(let i in r[t]){let n=r[t][i];if(Ux(n))n.isRenderTargetTexture?(rt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=n.clone();else if(Array.isArray(n))if(Ux(n[0])){let s=[];for(let a=0,o=n.length;a<o;a++)s[a]=n[a].clone();e[t][i]=s}else e[t][i]=n.slice();else e[t][i]=n}}return e}function ln(r){let e={};for(let t=0;t<r.length;t++){let i=qa(r[t]);for(let n in i)e[n]=i[n]}return e}function Ux(r){return r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)}function YS(r){let e=[];for(let t=0;t<r.length;t++)e.push(r[t].clone());return e}function D0(r){let e=r.getRenderTarget();return e===null?r.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:St.workingColorSpace}var Ss={clone:qa,merge:ln},ZS=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,$S=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,ti=class extends Ar{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=ZS,this.fragmentShader=$S,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=qa(e.uniforms),this.uniformsGroups=YS(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let n in this.uniforms){let a=this.uniforms[n].value;a&&a.isTexture?t.uniforms[n]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[n]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[n]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[n]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[n]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[n]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[n]={type:"m4",value:a.toArray()}:t.uniforms[n]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let n in this.extensions)this.extensions[n]===!0&&(i[n]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let i in e.uniforms){let n=e.uniforms[i];switch(this.uniforms[i]={},n.type){case"t":this.uniforms[i].value=t[n.value]||null;break;case"c":this.uniforms[i].value=new Pe().setHex(n.value);break;case"v2":this.uniforms[i].value=new ue().fromArray(n.value);break;case"v3":this.uniforms[i].value=new N().fromArray(n.value);break;case"v4":this.uniforms[i].value=new Zt().fromArray(n.value);break;case"m3":this.uniforms[i].value=new ot().fromArray(n.value);break;case"m4":this.uniforms[i].value=new ut().fromArray(n.value);break;default:this.uniforms[i].value=n.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},$o=class extends ti{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},ht=class extends Ar{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Pe(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Pe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=su,this.normalScale=new ue(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Mi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},jn=class extends ht{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new ue(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return xt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new Pe(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Pe(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Pe(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return La('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){La('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var kc=class extends Ar{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Pe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Pe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=su,this.normalScale=new ue(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Mi,this.combine=Fd,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Md=class extends Ar{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=fv,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Sd=class extends Ar{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Uo(r,e){return!r||r.constructor===e?r:typeof e.BYTES_PER_ELEMENT=="number"?new e(r):Array.prototype.slice.call(r)}function $h(r){return r!==void 0&&r.inTangents!==void 0&&r.outTangents!==void 0}var Ks=class{constructor(e,t,i,n){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=n!==void 0?n:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,n=t[i],s=t[i-1];i:{e:{let a;t:{n:if(!(e<n)){for(let o=i+2;;){if(n===void 0){if(e<s)break n;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(s=n,n=t[++i],e<n)break e}a=t.length;break t}if(!(e>=s)){let o=t[1];e<o&&(i=2,s=o);for(let l=i-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(n=s,s=t[--i-1],e>=s)break e}a=i,i=0;break t}break i}for(;i<a;){let o=i+a>>>1;e<t[o]?a=o:i=o+1}if(n=t[i],s=t[i-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,s,n)}return this.interpolate_(i,s,e,n)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,n=this.valueSize,s=e*n;for(let a=0;a!==n;++a)t[a]=i[s+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},bd=class extends Ks{constructor(e,t,i,n){super(e,t,i,n),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:n0,endingEnd:n0}}intervalChanged_(e,t,i){let n=this.parameterPositions,s=e-2,a=e+1,o=n[s],l=n[a];if(o===void 0)switch(this.getSettings_().endingStart){case r0:s=e,o=2*t-i;break;case s0:s=n.length-2,o=t+n[s]-n[s+1];break;default:s=e,o=i}if(l===void 0)switch(this.getSettings_().endingEnd){case r0:a=e,l=2*i-t;break;case s0:a=1,l=i+n[1]-n[0];break;default:a=e-1,l=t}let c=(i-t)*.5,u=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-i),this._offsetPrev=s*u,this._offsetNext=a*u}interpolate_(e,t,i,n){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,u=this._offsetPrev,h=this._offsetNext,f=this._weightPrev,d=this._weightNext,p=(i-t)/(n-t),g=p*p,m=g*p,_=-f*m+2*f*g-f*p,v=(1+f)*m+(-1.5-2*f)*g+(-.5+f)*p+1,M=(-1-d)*m+(1.5+d)*g+.5*p,y=d*m-d*g;for(let b=0;b!==o;++b)s[b]=_*a[u+b]+v*a[c+b]+M*a[l+b]+y*a[h+b];return s}},Td=class extends Ks{constructor(e,t,i,n){super(e,t,i,n)}interpolate_(e,t,i,n){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,u=(i-t)/(n-t),h=1-u;for(let f=0;f!==o;++f)s[f]=a[c+f]*h+a[l+f]*u;return s}},Ed=class extends Ks{constructor(e,t,i,n){super(e,t,i,n)}interpolate_(e){return this.copySampleValue_(e-1)}},wd=class extends Ks{interpolate_(e,t,i,n){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,u=this.inTangents,h=this.outTangents;if(!u||!h){let p=(i-t)/(n-t),g=1-p;for(let m=0;m!==o;++m)s[m]=a[c+m]*g+a[l+m]*p;return s}let f=o*2,d=e-1;for(let p=0;p!==o;++p){let g=a[c+p],m=a[l+p],_=d*f+p*2,v=h[_],M=h[_+1],y=e*f+p*2,b=u[y],T=u[y+1],x=KS(i,t,v,b,n);s[p]=Nv(x,g,M,T,m)}return s}};function Nv(r,e,t,i,n){let s=1-r;return s*s*s*e+3*s*s*r*t+3*s*r*r*i+r*r*r*n}function JS(r,e,t,i,n){let s=1-r;return 3*s*s*(t-e)+6*s*r*(i-t)+3*r*r*(n-i)}function KS(r,e,t,i,n){let s=(r-e)/(n-e);for(let a=0;a<8;a++){let o=Nv(s,e,t,i,n)-r;if(Math.abs(o)<1e-10)break;let l=JS(s,e,t,i,n);if(Math.abs(l)<1e-10)break;s=Math.max(0,Math.min(1,s-o/l))}return s}var Qn=class{constructor(e,t,i,n){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Uo(t,this.TimeBufferType),this.values=Uo(i,this.ValueBufferType),this.setInterpolation(n||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:Uo(e.times,Array),values:Uo(e.values,Array)};let n=e.getInterpolation();n!==e.DefaultInterpolation&&(i.interpolation=n),$h(e.settings)&&(i.settings={inTangents:Uo(e.settings.inTangents,Array),outTangents:Uo(e.settings.outTangents,Array)})}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new Ed(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Td(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new bd(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new wd(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case fc:t=this.InterpolantFactoryMethodDiscrete;break;case ld:t=this.InterpolantFactoryMethodLinear;break;case jh:t=this.InterpolantFactoryMethodSmooth;break;case i0:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return rt("KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return fc;case this.InterpolantFactoryMethodLinear:return ld;case this.InterpolantFactoryMethodSmooth:return jh;case this.InterpolantFactoryMethodBezier:return i0}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,n=t.length;i!==n;++i)t[i]+=e;$h(this.settings)&&(Ox(this.settings.inTangents,e),Ox(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,n=t.length;i!==n;++i)t[i]*=e;$h(this.settings)&&(Bx(this.settings.inTangents,e),Bx(this.settings.outTangents,e))}return this}trim(e,t){let i=this.times,n=i.length,s=0,a=n-1;for(;s!==n&&i[s]<e;)++s;for(;a!==-1&&i[a]>t;)--a;if(++a,s!==0||a!==n){s>=a&&(a=Math.max(a,1),s=a-1);let o=this.getValueSize();this.times=i.slice(s,a),this.values=this.values.slice(s*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(st("KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,n=this.values,s=i.length;s===0&&(st("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==s;o++){let l=i[o];if(typeof l=="number"&&isNaN(l)){st("KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){st("KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(n!==void 0&&eS(n))for(let o=0,l=n.length;o!==l;++o){let c=n[o];if(isNaN(c)){st("KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),n=this.getInterpolation()===jh,s=e.length-1,a=1;for(let o=1;o<s;++o){let l=!1,c=e[o],u=e[o+1];if(c!==u&&(o!==1||c!==e[0]))if(n)l=!0;else{let h=o*i,f=h-i,d=h+i;for(let p=0;p!==i;++p){let g=t[h+p];if(g!==t[f+p]||g!==t[d+p]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let h=o*i,f=a*i;for(let d=0;d!==i;++d)t[f+d]=t[h+d]}++a}}if(s>0){e[a]=e[s];for(let o=s*i,l=a*i,c=0;c!==i;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,n=new i(this.name,e,t);return n.createInterpolant=this.createInterpolant,$h(this.settings)&&(n.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),n}};function Ox(r,e){for(let t=0,i=r.length;t!==i;t+=2)r[t]+=e}function Bx(r,e){for(let t=0,i=r.length;t!==i;t+=2)r[t]*=e}Qn.prototype.ValueTypeName="";Qn.prototype.TimeBufferType=Float32Array;Qn.prototype.ValueBufferType=Float32Array;Qn.prototype.DefaultInterpolation=ld;var js=class extends Qn{constructor(e,t,i){super(e,t,i)}};js.prototype.ValueTypeName="bool";js.prototype.ValueBufferType=Array;js.prototype.DefaultInterpolation=fc;js.prototype.InterpolantFactoryMethodLinear=void 0;js.prototype.InterpolantFactoryMethodSmooth=void 0;var Ad=class extends Qn{constructor(e,t,i,n){super(e,t,i,n)}};Ad.prototype.ValueTypeName="color";var Rd=class extends Qn{constructor(e,t,i,n){super(e,t,i,n)}};Rd.prototype.ValueTypeName="number";var Cd=class extends Ks{constructor(e,t,i,n){super(e,t,i,n)}interpolate_(e,t,i,n){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(i-t)/(n-t),c=e*o;for(let u=c+o;c!==u;c+=4)ci.slerpFlat(s,0,a,c-o,a,c,l);return s}},Hc=class extends Qn{constructor(e,t,i,n){super(e,t,i,n)}InterpolantFactoryMethodLinear(e){return new Cd(this.times,this.values,this.getValueSize(),e)}};Hc.prototype.ValueTypeName="quaternion";Hc.prototype.InterpolantFactoryMethodSmooth=void 0;var Qs=class extends Qn{constructor(e,t,i){super(e,t,i)}};Qs.prototype.ValueTypeName="string";Qs.prototype.ValueBufferType=Array;Qs.prototype.DefaultInterpolation=fc;Qs.prototype.InterpolantFactoryMethodLinear=void 0;Qs.prototype.InterpolantFactoryMethodSmooth=void 0;var Pd=class extends Qn{constructor(e,t,i,n){super(e,t,i,n)}};Pd.prototype.ValueTypeName="vector";var Id=class{constructor(e,t,i){let n=this,s=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this._abortController=null,this.itemStart=function(u){o++,s===!1&&n.onStart!==void 0&&n.onStart(u,a,o),s=!0},this.itemEnd=function(u){a++,n.onProgress!==void 0&&n.onProgress(u,a,o),a===o&&(s=!1,n.onLoad!==void 0&&n.onLoad())},this.itemError=function(u){n.onError!==void 0&&n.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,h){return c.push(u,h),this},this.removeHandler=function(u){let h=c.indexOf(u);return h!==-1&&c.splice(h,2),this},this.getHandler=function(u){for(let h=0,f=c.length;h<f;h+=2){let d=c[h],p=c[h+1];if(d.global&&(d.lastIndex=0),d.test(u))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Fv=new Id,Dd=class{constructor(e){this.manager=e!==void 0?e:Fv,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let i=this;return new Promise(function(n,s){i.load(e,n,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};Dd.DEFAULT_MATERIAL_NAME="__DEFAULT";var Jo=class extends Si{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Pe(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},Gc=class extends Jo{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Si.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Pe(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},t0=new ut,zx=new N,kx=new N,Vc=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ue(512,512),this.mapType=Nn,this.map=null,this.mapPass=null,this.matrix=new ut,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Js,this._frameExtents=new ue(1,1),this._viewportCount=1,this._viewports=[new Zt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;zx.setFromMatrixPosition(e.matrixWorld),t.position.copy(zx),kx.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(kx),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,i,n){t0.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),i.setFromProjectionMatrix(t0,e.coordinateSystem,e.reversedDepth);let s=this._frameExtents,a=n?n.z/s.x:1,o=n?n.w/s.y:1,l=n?n.x/s.x:0,c=n?n.y/s.y:0;e.coordinateSystem===Go||e.reversedDepth?t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(t0)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Jh=new N,Kh=new ci,Hr=new N,Wc=class extends Si{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ut,this.projectionMatrix=new ut,this.projectionMatrixInverse=new ut,this.coordinateSystem=pr,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Jh,Kh,Hr),Hr.x===1&&Hr.y===1&&Hr.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Jh,Kh,Hr.set(1,1,1)).invert()}updateWorldMatrix(e,t,i=!1){super.updateWorldMatrix(e,t,i),this.matrixWorld.decompose(Jh,Kh,Hr),Hr.x===1&&Hr.y===1&&Hr.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Jh,Kh,Hr.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Zs=new N,Hx=new ue,Gx=new ue,on=class extends Wc{constructor(e=50,t=1,i=.1,n=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=n,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=cd*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Pm*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return cd*2*Math.atan(Math.tan(Pm*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){Zs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Zs.x,Zs.y).multiplyScalar(-e/Zs.z),Zs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Zs.x,Zs.y).multiplyScalar(-e/Zs.z)}getViewSize(e,t){return this.getViewBounds(e,Hx,Gx),t.subVectors(Gx,Hx)}setViewOffset(e,t,i,n,s,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=n,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Pm*.5*this.fov)/this.zoom,i=2*t,n=this.aspect*i,s=-.5*n,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;s+=a.offsetX*n/l,t-=a.offsetY*i/c,n*=a.width/l,i*=a.height/c}let o=this.filmOffset;o!==0&&(s+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+n,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var u0=class extends Vc{constructor(){super(new on(90,1,.5,500)),this.isPointLightShadow=!0}},Ba=class extends Jo{constructor(e,t,i=0,n=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=n,this.shadow=new u0}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},za=class extends Wc{constructor(e=-1,t=1,i=1,n=-1,s=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=n,this.near=s,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,n,s,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=n,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,n=(this.top+this.bottom)/2,s=i-e,a=i+e,o=n+t,l=n-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,a=s+c*this.view.width,o-=u*this.view.offsetY,l=o-u*this.view.height}this.projectionMatrix.makeOrthographic(s,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},h0=class extends Vc{constructor(){super(new za(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},ka=class extends Jo{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Si.DEFAULT_UP),this.updateMatrix(),this.target=new Si,this.shadow=new h0}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var Oo=-90,Bo=1,Ko=class extends Si{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let n=new on(Oo,Bo,e,t);n.layers=this.layers,this.add(n);let s=new on(Oo,Bo,e,t);s.layers=this.layers,this.add(s);let a=new on(Oo,Bo,e,t);a.layers=this.layers,this.add(a);let o=new on(Oo,Bo,e,t);o.layers=this.layers,this.add(o);let l=new on(Oo,Bo,e,t);l.layers=this.layers,this.add(l);let c=new on(Oo,Bo,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,n,s,a,o,l]=t;for(let c of t)this.remove(c);if(e===pr)i.up.set(0,1,0),i.lookAt(1,0,0),n.up.set(0,1,0),n.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Go)i.up.set(0,-1,0),i.lookAt(-1,0,0),n.up.set(0,-1,0),n.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:n}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[s,a,o,l,c,u]=this.children,h=e.getRenderTarget(),f=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let g=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let m=!1;e.isWebGLRenderer===!0?m=e.state.buffers.depth.getReversed():m=e.reversedDepthBuffer,e.setRenderTarget(i,0,n),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(i,1,n),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(i,2,n),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(i,3,n),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(i,4,n),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),i.texture.mipmapsAutoUpdate=g,e.setRenderTarget(i,5,n),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),e.setRenderTarget(h,f,d),e.xr.enabled=p,i.texture.needsPMREMUpdate=!0}},Ld=class extends on{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},Xc=class{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(e){this._document=e,e.hidden!==void 0&&(this._pageVisibilityHandler=jS.bind(this),e.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(e){return this._timescale=e,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(e){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(e!==void 0?e:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}};function jS(){this._document.hidden===!1&&this.reset()}var L0="\\[\\]\\.:\\/",QS=new RegExp("["+L0+"]","g"),N0="[^"+L0+"]",eb="[^"+L0.replace("\\.","")+"]",tb=/((?:WC+[\/:])*)/.source.replace("WC",N0),ib=/(WCOD+)?/.source.replace("WCOD",eb),nb=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",N0),rb=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",N0),sb=new RegExp("^"+tb+ib+nb+rb+"$"),ab=["material","materials","bones","map"],d0=class{constructor(e,t,i){let n=i||Wt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,n)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,n=this._bindings[i];n!==void 0&&n.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let n=this._targetGroup.nCachedObjects_,s=i.length;n!==s;++n)i[n].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},Wt=class r{constructor(e,t,i){this.path=t,this.parsedPath=i||r.parseTrackName(t),this.node=r.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new r.Composite(e,t,i):new r(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(QS,"")}static parseTrackName(e){let t=sb.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},n=i.nodeName&&i.nodeName.lastIndexOf(".");if(n!==void 0&&n!==-1){let s=i.nodeName.substring(n+1);ab.indexOf(s)!==-1&&(i.nodeName=i.nodeName.substring(0,n),i.objectName=s)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(s){for(let a=0;a<s.length;a++){let o=s[a];if(o.name===t||o.uuid===t)return o;let l=i(o.children);if(l)return l}return null},n=i(e.children);if(n)return n}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let n=0,s=i.length;n!==s;++n)e[t++]=i[n]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let n=0,s=i.length;n!==s;++n)i[n]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let n=0,s=i.length;n!==s;++n)i[n]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let n=0,s=i.length;n!==s;++n)i[n]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,n=t.propertyName,s=t.propertyIndex;if(e||(e=r.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){rt("PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=t.objectIndex;switch(i){case"materials":if(!e.material){st("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){st("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){st("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===c){c=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){st("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){st("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){st("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(c!==void 0){if(e[c]===void 0){st("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let a=e[n];if(a===void 0){let c=t.nodeName;st("PropertyBinding: Trying to update property for track: "+c+"."+n+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(s!==void 0){if(n==="morphTargetInfluences"){if(!e.geometry){st("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){st("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=s}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=n;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Wt.Composite=d0;Wt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Wt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Wt.prototype.GetterByBindingType=[Wt.prototype._getValue_direct,Wt.prototype._getValue_array,Wt.prototype._getValue_arrayElement,Wt.prototype._getValue_toArray];Wt.prototype.SetterByBindingTypeAndVersioning=[[Wt.prototype._setValue_direct,Wt.prototype._setValue_direct_setNeedsUpdate,Wt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Wt.prototype._setValue_array,Wt.prototype._setValue_array_setNeedsUpdate,Wt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Wt.prototype._setValue_arrayElement,Wt.prototype._setValue_arrayElement_setNeedsUpdate,Wt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Wt.prototype._setValue_fromArray,Wt.prototype._setValue_fromArray_setNeedsUpdate,Wt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var K2=new Float32Array(1);var k0=class k0{constructor(e,t,i,n){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,i,n)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let i=0;i<4;i++)this.elements[i]=e[i+t];return this}set(e,t,i,n){let s=this.elements;return s[0]=e,s[2]=t,s[1]=i,s[3]=n,this}};k0.prototype.isMatrix2=!0;var f0=k0;function F0(r,e,t,i){let n=ob(i);switch(t){case T0:return r*e;case Gd:return r*e/n.components*n.byteLength;case Vd:return r*e/n.components*n.byteLength;case ta:return r*e*2/n.components*n.byteLength;case Wd:return r*e*2/n.components*n.byteLength;case E0:return r*e*3/n.components*n.byteLength;case Ir:return r*e*4/n.components*n.byteLength;case Xd:return r*e*4/n.components*n.byteLength;case Qc:case eu:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*8;case tu:case iu:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*16;case Yd:case $d:return Math.max(r,16)*Math.max(e,8)/4;case qd:case Zd:return Math.max(r,8)*Math.max(e,8)/2;case Jd:case Kd:case Qd:case ef:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*8;case jd:case nu:case tf:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*16;case nf:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*16;case rf:return Math.floor((r+4)/5)*Math.floor((e+3)/4)*16;case sf:return Math.floor((r+4)/5)*Math.floor((e+4)/5)*16;case af:return Math.floor((r+5)/6)*Math.floor((e+4)/5)*16;case of:return Math.floor((r+5)/6)*Math.floor((e+5)/6)*16;case lf:return Math.floor((r+7)/8)*Math.floor((e+4)/5)*16;case cf:return Math.floor((r+7)/8)*Math.floor((e+5)/6)*16;case uf:return Math.floor((r+7)/8)*Math.floor((e+7)/8)*16;case hf:return Math.floor((r+9)/10)*Math.floor((e+4)/5)*16;case df:return Math.floor((r+9)/10)*Math.floor((e+5)/6)*16;case ff:return Math.floor((r+9)/10)*Math.floor((e+7)/8)*16;case pf:return Math.floor((r+9)/10)*Math.floor((e+9)/10)*16;case mf:return Math.floor((r+11)/12)*Math.floor((e+9)/10)*16;case gf:return Math.floor((r+11)/12)*Math.floor((e+11)/12)*16;case _f:case xf:case vf:return Math.ceil(r/4)*Math.ceil(e/4)*16;case yf:case Mf:return Math.ceil(r/4)*Math.ceil(e/4)*8;case ru:case Sf:return Math.ceil(r/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function ob(r){switch(r){case Nn:case y0:return{byteLength:1,components:1};case tl:case M0:case Ci:return{byteLength:2,components:1};case kd:case Hd:return{byteLength:2,components:4};case Pr:case zd:case mr:return{byteLength:4,components:1};case S0:case b0:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${r}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?rt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function ny(){let r=null,e=!1,t=null,i=null;function n(s,a){i=r.requestAnimationFrame(n),t(s,a)}return{start:function(){e!==!0&&t!==null&&r!==null&&(i=r.requestAnimationFrame(n),e=!0)},stop:function(){r!==null&&r.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){r=s}}}function cb(r){let e=new WeakMap;function t(o,l){let c=o.array,u=o.usage,h=c.byteLength,f=r.createBuffer();r.bindBuffer(l,f),r.bufferData(l,c,u),o.onUploadCallback();let d;if(c instanceof Float32Array)d=r.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)d=r.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?d=r.HALF_FLOAT:d=r.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=r.SHORT;else if(c instanceof Uint32Array)d=r.UNSIGNED_INT;else if(c instanceof Int32Array)d=r.INT;else if(c instanceof Int8Array)d=r.BYTE;else if(c instanceof Uint8Array)d=r.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=r.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:h}}function i(o,l,c){let u=l.array,h=l.updateRanges;if(r.bindBuffer(c,o),h.length===0)r.bufferSubData(c,0,u);else{h.sort((d,p)=>d.start-p.start);let f=0;for(let d=1;d<h.length;d++){let p=h[f],g=h[d];g.start<=p.start+p.count+1?p.count=Math.max(p.count,g.start+g.count-p.start):(++f,h[f]=g)}h.length=f+1;for(let d=0,p=h.length;d<p;d++){let g=h[d];r.bufferSubData(c,g.start*u.BYTES_PER_ELEMENT,u,g.start,g.count)}l.clearUpdateRanges()}l.onUploadCallback()}function n(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function s(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=e.get(o);l&&(r.deleteBuffer(l.buffer),e.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let u=e.get(o);(!u||u.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=e.get(o);if(c===void 0)e.set(o,t(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,o,l),c.version=o.version}}return{get:n,remove:s,update:a}}var ub=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,hb=`#ifdef USE_ALPHAHASH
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
#endif`,db=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,fb=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,pb=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,mb=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,gb=`#ifdef USE_AOMAP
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
#endif`,_b=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,xb=`#ifdef USE_BATCHING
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
#endif`,vb=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,yb=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Mb=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Sb=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,bb=`#ifdef USE_IRIDESCENCE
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
#endif`,Tb=`#ifdef USE_BUMPMAP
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
#endif`,Eb=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,wb=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Ab=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Rb=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Cb=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Pb=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Ib=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Db=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Lb=`#define PI 3.141592653589793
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
} // validated`,Nb=`vec3 transformedNormal = objectNormal;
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
#endif`,Fb=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Ub=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Ob=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Bb=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,zb="gl_FragColor = linearToOutputTexel( gl_FragColor );",kb=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Hb=`#ifdef USE_ENVMAP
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
#endif`,Gb=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Vb=`#ifdef USE_ENVMAP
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
#endif`,Wb=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Xb=`#ifdef USE_ENVMAP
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
#endif`,qb=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Yb=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Zb=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,$b=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Jb=`#ifdef USE_GRADIENTMAP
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
}`,Kb=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,jb=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Qb=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,eT=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,tT=`#ifdef USE_ENVMAP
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
#endif`,iT=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,nT=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,rT=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,sT=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,aT=`PhysicalMaterial material;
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
#endif`,oT=`uniform sampler2D dfgLUT;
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
}`,lT=`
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
#endif`,cT=`#if defined( RE_IndirectDiffuse )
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
#endif`,uT=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,hT=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,dT=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,fT=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,pT=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,mT=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,gT=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,_T=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,xT=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,vT=`#if defined( USE_POINTS_UV )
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
#endif`,yT=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,MT=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,ST=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,bT=`#if defined( USE_MORPHCOLORS )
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
#endif`,TT=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,ET=`#ifdef USE_MORPHTARGETS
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
#endif`,wT=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,AT=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,RT=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,CT=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,PT=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,IT=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,DT=`#ifdef USE_NORMALMAP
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
#endif`,LT=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,NT=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,FT=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,UT=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,OT=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,BT=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,zT=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,kT=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,HT=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,GT=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,VT=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,WT=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,XT=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,qT=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,YT=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,ZT=`float getShadowMask() {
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
}`,$T=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,JT=`#ifdef USE_SKINNING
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
#endif`,KT=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,jT=`#ifdef USE_SKINNING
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
#endif`,QT=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,eE=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,tE=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,iE=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,nE=`#ifdef USE_TRANSMISSION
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
#endif`,rE=`#ifdef USE_TRANSMISSION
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
#endif`,sE=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,aE=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,oE=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,lE=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,cE=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,uE=`uniform sampler2D t2D;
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
}`,hE=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,dE=`uniform float backgroundBlurriness;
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
}`,fE=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,pE=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,mE=`#include <common>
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
}`,gE=`#if DEPTH_PACKING == 3200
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
}`,_E=`#define DISTANCE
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
}`,xE=`#define DISTANCE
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
}`,vE=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,yE=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ME=`uniform float scale;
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
}`,SE=`uniform vec3 diffuse;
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
}`,bE=`#include <common>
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
}`,TE=`uniform vec3 diffuse;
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
}`,EE=`#define LAMBERT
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
}`,wE=`#define LAMBERT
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
}`,AE=`#define MATCAP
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
}`,RE=`#define MATCAP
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
}`,CE=`#define NORMAL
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
}`,PE=`#define NORMAL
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
}`,IE=`#define PHONG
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
}`,DE=`#define PHONG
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
}`,LE=`#define STANDARD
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
}`,NE=`#define STANDARD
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
}`,FE=`#define TOON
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
}`,UE=`#define TOON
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
}`,OE=`uniform float size;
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
}`,BE=`uniform vec3 diffuse;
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
}`,zE=`#include <common>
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
}`,kE=`uniform vec3 color;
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
}`,HE=`uniform float rotation;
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
}`,GE=`uniform vec3 diffuse;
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
}`,mt={alphahash_fragment:ub,alphahash_pars_fragment:hb,alphamap_fragment:db,alphamap_pars_fragment:fb,alphatest_fragment:pb,alphatest_pars_fragment:mb,aomap_fragment:gb,aomap_pars_fragment:_b,batching_pars_vertex:xb,batching_vertex:vb,begin_vertex:yb,beginnormal_vertex:Mb,bsdfs:Sb,iridescence_fragment:bb,bumpmap_pars_fragment:Tb,clipping_planes_fragment:Eb,clipping_planes_pars_fragment:wb,clipping_planes_pars_vertex:Ab,clipping_planes_vertex:Rb,color_fragment:Cb,color_pars_fragment:Pb,color_pars_vertex:Ib,color_vertex:Db,common:Lb,defaultnormal_vertex:Nb,displacementmap_pars_vertex:Fb,displacementmap_vertex:Ub,emissivemap_fragment:Ob,emissivemap_pars_fragment:Bb,colorspace_fragment:zb,colorspace_pars_fragment:kb,envmap_fragment:Hb,envmap_common_pars_fragment:Gb,envmap_pars_fragment:Vb,envmap_pars_vertex:Wb,envmap_physical_pars_fragment:tT,envmap_vertex:Xb,fog_vertex:qb,fog_pars_vertex:Yb,fog_fragment:Zb,fog_pars_fragment:$b,gradientmap_pars_fragment:Jb,lightmap_pars_fragment:Kb,lights_lambert_fragment:jb,lights_lambert_pars_fragment:Qb,lights_pars_begin:eT,lights_toon_fragment:iT,lights_toon_pars_fragment:nT,lights_phong_fragment:rT,lights_phong_pars_fragment:sT,lights_physical_fragment:aT,lights_physical_pars_fragment:oT,lights_fragment_begin:lT,lights_fragment_maps:cT,lights_fragment_end:uT,lightprobes_pars_fragment:hT,logdepthbuf_fragment:dT,logdepthbuf_pars_fragment:fT,logdepthbuf_pars_vertex:pT,logdepthbuf_vertex:mT,map_fragment:gT,map_pars_fragment:_T,map_particle_fragment:xT,map_particle_pars_fragment:vT,metalnessmap_fragment:yT,metalnessmap_pars_fragment:MT,morphinstance_vertex:ST,morphcolor_vertex:bT,morphnormal_vertex:TT,morphtarget_pars_vertex:ET,morphtarget_vertex:wT,normal_fragment_begin:AT,normal_fragment_maps:RT,normal_pars_fragment:CT,normal_pars_vertex:PT,normal_vertex:IT,normalmap_pars_fragment:DT,clearcoat_normal_fragment_begin:LT,clearcoat_normal_fragment_maps:NT,clearcoat_pars_fragment:FT,iridescence_pars_fragment:UT,opaque_fragment:OT,packing:BT,premultiplied_alpha_fragment:zT,project_vertex:kT,dithering_fragment:HT,dithering_pars_fragment:GT,roughnessmap_fragment:VT,roughnessmap_pars_fragment:WT,shadowmap_pars_fragment:XT,shadowmap_pars_vertex:qT,shadowmap_vertex:YT,shadowmask_pars_fragment:ZT,skinbase_vertex:$T,skinning_pars_vertex:JT,skinning_vertex:KT,skinnormal_vertex:jT,specularmap_fragment:QT,specularmap_pars_fragment:eE,tonemapping_fragment:tE,tonemapping_pars_fragment:iE,transmission_fragment:nE,transmission_pars_fragment:rE,uv_pars_fragment:sE,uv_pars_vertex:aE,uv_vertex:oE,worldpos_vertex:lE,background_vert:cE,background_frag:uE,backgroundCube_vert:hE,backgroundCube_frag:dE,cube_vert:fE,cube_frag:pE,depth_vert:mE,depth_frag:gE,distance_vert:_E,distance_frag:xE,equirect_vert:vE,equirect_frag:yE,linedashed_vert:ME,linedashed_frag:SE,meshbasic_vert:bE,meshbasic_frag:TE,meshlambert_vert:EE,meshlambert_frag:wE,meshmatcap_vert:AE,meshmatcap_frag:RE,meshnormal_vert:CE,meshnormal_frag:PE,meshphong_vert:IE,meshphong_frag:DE,meshphysical_vert:LE,meshphysical_frag:NE,meshtoon_vert:FE,meshtoon_frag:UE,points_vert:OE,points_frag:BE,shadow_vert:zE,shadow_frag:kE,sprite_vert:HE,sprite_frag:GE},Be={common:{diffuse:{value:new Pe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ot},alphaMap:{value:null},alphaMapTransform:{value:new ot},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ot}},envmap:{envMap:{value:null},envMapRotation:{value:new ot},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ot}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ot}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ot},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ot},normalScale:{value:new ue(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ot},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ot}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ot}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ot}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Pe(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Pe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ot},alphaTest:{value:0},uvTransform:{value:new ot}},sprite:{diffuse:{value:new Pe(16777215)},opacity:{value:1},center:{value:new ue(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ot},alphaMap:{value:null},alphaMapTransform:{value:new ot},alphaTest:{value:0}}},Yr={basic:{uniforms:ln([Be.common,Be.specularmap,Be.envmap,Be.aomap,Be.lightmap,Be.fog]),vertexShader:mt.meshbasic_vert,fragmentShader:mt.meshbasic_frag},lambert:{uniforms:ln([Be.common,Be.specularmap,Be.envmap,Be.aomap,Be.lightmap,Be.emissivemap,Be.bumpmap,Be.normalmap,Be.displacementmap,Be.fog,Be.lights,{emissive:{value:new Pe(0)},envMapIntensity:{value:1}}]),vertexShader:mt.meshlambert_vert,fragmentShader:mt.meshlambert_frag},phong:{uniforms:ln([Be.common,Be.specularmap,Be.envmap,Be.aomap,Be.lightmap,Be.emissivemap,Be.bumpmap,Be.normalmap,Be.displacementmap,Be.fog,Be.lights,{emissive:{value:new Pe(0)},specular:{value:new Pe(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:mt.meshphong_vert,fragmentShader:mt.meshphong_frag},standard:{uniforms:ln([Be.common,Be.envmap,Be.aomap,Be.lightmap,Be.emissivemap,Be.bumpmap,Be.normalmap,Be.displacementmap,Be.roughnessmap,Be.metalnessmap,Be.fog,Be.lights,{emissive:{value:new Pe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:mt.meshphysical_vert,fragmentShader:mt.meshphysical_frag},toon:{uniforms:ln([Be.common,Be.aomap,Be.lightmap,Be.emissivemap,Be.bumpmap,Be.normalmap,Be.displacementmap,Be.gradientmap,Be.fog,Be.lights,{emissive:{value:new Pe(0)}}]),vertexShader:mt.meshtoon_vert,fragmentShader:mt.meshtoon_frag},matcap:{uniforms:ln([Be.common,Be.bumpmap,Be.normalmap,Be.displacementmap,Be.fog,{matcap:{value:null}}]),vertexShader:mt.meshmatcap_vert,fragmentShader:mt.meshmatcap_frag},points:{uniforms:ln([Be.points,Be.fog]),vertexShader:mt.points_vert,fragmentShader:mt.points_frag},dashed:{uniforms:ln([Be.common,Be.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:mt.linedashed_vert,fragmentShader:mt.linedashed_frag},depth:{uniforms:ln([Be.common,Be.displacementmap]),vertexShader:mt.depth_vert,fragmentShader:mt.depth_frag},normal:{uniforms:ln([Be.common,Be.bumpmap,Be.normalmap,Be.displacementmap,{opacity:{value:1}}]),vertexShader:mt.meshnormal_vert,fragmentShader:mt.meshnormal_frag},sprite:{uniforms:ln([Be.sprite,Be.fog]),vertexShader:mt.sprite_vert,fragmentShader:mt.sprite_frag},background:{uniforms:{uvTransform:{value:new ot},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:mt.background_vert,fragmentShader:mt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ot}},vertexShader:mt.backgroundCube_vert,fragmentShader:mt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:mt.cube_vert,fragmentShader:mt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:mt.equirect_vert,fragmentShader:mt.equirect_frag},distance:{uniforms:ln([Be.common,Be.displacementmap,{referencePosition:{value:new N},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:mt.distance_vert,fragmentShader:mt.distance_frag},shadow:{uniforms:ln([Be.lights,Be.fog,{color:{value:new Pe(0)},opacity:{value:1}}]),vertexShader:mt.shadow_vert,fragmentShader:mt.shadow_frag}};Yr.physical={uniforms:ln([Yr.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ot},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ot},clearcoatNormalScale:{value:new ue(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ot},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new ot},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ot},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ot},sheen:{value:0},sheenColor:{value:new Pe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ot},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ot},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ot},transmissionSamplerSize:{value:new ue},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ot},attenuationDistance:{value:0},attenuationColor:{value:new Pe(0)},specularColor:{value:new Pe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ot},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ot},anisotropyVector:{value:new ue},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ot}}]),vertexShader:mt.meshphysical_vert,fragmentShader:mt.meshphysical_frag};var Tf={r:0,b:0,g:0},VE=new ut,ry=new ot;ry.set(-1,0,0,0,1,0,0,0,1);function WE(r,e,t,i,n,s){let a=new Pe(0),o=n===!0?0:1,l,c,u=null,h=0,f=null;function d(v){let M=v.isScene===!0?v.background:null;if(M&&M.isTexture){let y=v.backgroundBlurriness>0;M=e.get(M,y)}return M}function p(v){let M=!1,y=d(v);y===null?m(a,o):y&&y.isColor&&(m(y,1),M=!0);let b=r.xr.getEnvironmentBlendMode();b==="additive"?t.buffers.color.setClear(0,0,0,1,s):b==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,s),(r.autoClear||M)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),r.clear(r.autoClearColor,r.autoClearDepth,r.autoClearStencil))}function g(v,M){let y=d(M);y&&y.isCubeTexture?(c===void 0&&(c=new be(new ui(1,1,1),new ti({name:"BackgroundCubeMaterial",uniforms:qa(Yr.backgroundCube.uniforms),vertexShader:Yr.backgroundCube.vertexShader,fragmentShader:Yr.backgroundCube.fragmentShader,side:Ri,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(b,T,x){this.matrixWorld.copyPosition(x.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=y,c.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(VE.makeRotationFromEuler(M.backgroundRotation)).transpose(),y.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(ry),c.material.toneMapped=St.getTransfer(y.colorSpace)!==Pt,(u!==y||h!==y.version||f!==r.toneMapping)&&(c.material.needsUpdate=!0,u=y,h=y.version,f=r.toneMapping),c.layers.enableAll(),v.unshift(c,c.geometry,c.material,0,0,null)):y&&y.isTexture&&(l===void 0&&(l=new be(new fi(2,2),new ti({name:"BackgroundMaterial",uniforms:qa(Yr.background.uniforms),vertexShader:Yr.background.vertexShader,fragmentShader:Yr.background.fragmentShader,side:ea,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=y,l.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,l.material.toneMapped=St.getTransfer(y.colorSpace)!==Pt,y.matrixAutoUpdate===!0&&y.updateMatrix(),l.material.uniforms.uvTransform.value.copy(y.matrix),(u!==y||h!==y.version||f!==r.toneMapping)&&(l.material.needsUpdate=!0,u=y,h=y.version,f=r.toneMapping),l.layers.enableAll(),v.unshift(l,l.geometry,l.material,0,0,null))}function m(v,M){v.getRGB(Tf,D0(r)),t.buffers.color.setClear(Tf.r,Tf.g,Tf.b,M,s)}function _(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(v,M=1){a.set(v),o=M,m(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(v){o=v,m(a,o)},render:p,addToRenderList:g,dispose:_}}function XE(r,e){let t=r.getParameter(r.MAX_VERTEX_ATTRIBS),i={},n=f(null),s=n,a=!1;function o(D,L,O,P,B){let G=!1,U=h(D,P,O,L);s!==U&&(s=U,c(s.object)),G=d(D,P,O,B),G&&p(D,P,O,B),B!==null&&e.update(B,r.ELEMENT_ARRAY_BUFFER),(G||a)&&(a=!1,y(D,L,O,P),B!==null&&r.bindBuffer(r.ELEMENT_ARRAY_BUFFER,e.get(B).buffer))}function l(){return r.createVertexArray()}function c(D){return r.bindVertexArray(D)}function u(D){return r.deleteVertexArray(D)}function h(D,L,O,P){let B=P.wireframe===!0,G=i[L.id];G===void 0&&(G={},i[L.id]=G);let U=D.isInstancedMesh===!0?D.id:0,K=G[U];K===void 0&&(K={},G[U]=K);let k=K[O.id];k===void 0&&(k={},K[O.id]=k);let C=k[B];return C===void 0&&(C=f(l()),k[B]=C),C}function f(D){let L=[],O=[],P=[];for(let B=0;B<t;B++)L[B]=0,O[B]=0,P[B]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:L,enabledAttributes:O,attributeDivisors:P,object:D,attributes:{},index:null}}function d(D,L,O,P){let B=s.attributes,G=L.attributes,U=0,K=O.getAttributes();for(let k in K)if(K[k].location>=0){let W=B[k],ie=G[k];if(ie===void 0&&(k==="instanceMatrix"&&D.instanceMatrix&&(ie=D.instanceMatrix),k==="instanceColor"&&D.instanceColor&&(ie=D.instanceColor)),W===void 0||W.attribute!==ie||ie&&W.data!==ie.data)return!0;U++}return s.attributesNum!==U||s.index!==P}function p(D,L,O,P){let B={},G=L.attributes,U=0,K=O.getAttributes();for(let k in K)if(K[k].location>=0){let W=G[k];W===void 0&&(k==="instanceMatrix"&&D.instanceMatrix&&(W=D.instanceMatrix),k==="instanceColor"&&D.instanceColor&&(W=D.instanceColor));let ie={};ie.attribute=W,W&&W.data&&(ie.data=W.data),B[k]=ie,U++}s.attributes=B,s.attributesNum=U,s.index=P}function g(){let D=s.newAttributes;for(let L=0,O=D.length;L<O;L++)D[L]=0}function m(D){_(D,0)}function _(D,L){let O=s.newAttributes,P=s.enabledAttributes,B=s.attributeDivisors;O[D]=1,P[D]===0&&(r.enableVertexAttribArray(D),P[D]=1),B[D]!==L&&(r.vertexAttribDivisor(D,L),B[D]=L)}function v(){let D=s.newAttributes,L=s.enabledAttributes;for(let O=0,P=L.length;O<P;O++)L[O]!==D[O]&&(r.disableVertexAttribArray(O),L[O]=0)}function M(D,L,O,P,B,G,U){U===!0?r.vertexAttribIPointer(D,L,O,B,G):r.vertexAttribPointer(D,L,O,P,B,G)}function y(D,L,O,P){g();let B=P.attributes,G=O.getAttributes(),U=L.defaultAttributeValues;for(let K in G){let k=G[K];if(k.location>=0){let C=B[K];if(C===void 0&&(K==="instanceMatrix"&&D.instanceMatrix&&(C=D.instanceMatrix),K==="instanceColor"&&D.instanceColor&&(C=D.instanceColor)),C!==void 0){let W=C.normalized,ie=C.itemSize,xe=e.get(C);if(xe===void 0)continue;let X=xe.buffer,de=xe.type,_e=xe.bytesPerElement,me=de===r.INT||de===r.UNSIGNED_INT||C.gpuType===zd;if(C.isInterleavedBufferAttribute){let he=C.data,Te=he.isInterleavedBuffer===!0?he.stride:he.itemSize,it=C.offset;if(he.isInstancedInterleavedBuffer||he.isInstancedBufferAttribute){for(let Fe=0;Fe<k.locationSize;Fe++)_(k.location+Fe,he.meshPerAttribute);D.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=he.meshPerAttribute*he.count)}else for(let Fe=0;Fe<k.locationSize;Fe++)m(k.location+Fe);r.bindBuffer(r.ARRAY_BUFFER,X);for(let Fe=0;Fe<k.locationSize;Fe++)M(k.location+Fe,ie/k.locationSize,de,W,Te*_e,(it+ie/k.locationSize*Fe)*_e,me)}else{if(C.isInstancedBufferAttribute){for(let he=0;he<k.locationSize;he++)_(k.location+he,C.meshPerAttribute);D.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=C.meshPerAttribute*C.count)}else for(let he=0;he<k.locationSize;he++)m(k.location+he);r.bindBuffer(r.ARRAY_BUFFER,X);for(let he=0;he<k.locationSize;he++)M(k.location+he,ie/k.locationSize,de,W,ie*_e,ie/k.locationSize*he*_e,me)}}else if(U!==void 0){let W=U[K];if(W!==void 0)switch(W.length){case 2:r.vertexAttrib2fv(k.location,W);break;case 3:r.vertexAttrib3fv(k.location,W);break;case 4:r.vertexAttrib4fv(k.location,W);break;default:r.vertexAttrib1fv(k.location,W)}}}}v()}function b(){I();for(let D in i){let L=i[D];for(let O in L){let P=L[O];for(let B in P){let G=P[B];for(let U in G)u(G[U].object),delete G[U];delete P[B]}}delete i[D]}}function T(D){if(i[D.id]===void 0)return;let L=i[D.id];for(let O in L){let P=L[O];for(let B in P){let G=P[B];for(let U in G)u(G[U].object),delete G[U];delete P[B]}}delete i[D.id]}function x(D){for(let L in i){let O=i[L];for(let P in O){let B=O[P];if(B[D.id]===void 0)continue;let G=B[D.id];for(let U in G)u(G[U].object),delete G[U];delete B[D.id]}}}function S(D){for(let L in i){let O=i[L],P=D.isInstancedMesh===!0?D.id:0,B=O[P];if(B!==void 0){for(let G in B){let U=B[G];for(let K in U)u(U[K].object),delete U[K];delete B[G]}delete O[P],Object.keys(O).length===0&&delete i[L]}}}function I(){A(),a=!0,s!==n&&(s=n,c(s.object))}function A(){n.geometry=null,n.program=null,n.wireframe=!1}return{setup:o,reset:I,resetDefaultState:A,dispose:b,releaseStatesOfGeometry:T,releaseStatesOfObject:S,releaseStatesOfProgram:x,initAttributes:g,enableAttribute:m,disableUnusedAttributes:v}}function qE(r,e,t){let i;function n(l){i=l}function s(l,c){r.drawArrays(i,l,c),t.update(c,i,1)}function a(l,c,u){u!==0&&(r.drawArraysInstanced(i,l,c,u),t.update(c,i,u))}function o(l,c,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,u);let f=0;for(let d=0;d<u;d++)f+=c[d];t.update(f,i,1)}this.setMode=n,this.render=s,this.renderInstances=a,this.renderMultiDraw=o}function YE(r,e,t,i){let n;function s(){if(n!==void 0)return n;if(e.has("EXT_texture_filter_anisotropic")===!0){let x=e.get("EXT_texture_filter_anisotropic");n=r.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else n=0;return n}function a(x){return!(x!==Ir&&i.convert(x)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(x){let S=x===Ci&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(x!==Nn&&x!==mr&&!S&&i.convert(x)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_TYPE))}function l(x){if(x==="highp"){if(r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.HIGH_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.MEDIUM_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",u=l(c);u!==c&&(rt("WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let h=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),f=t.logarithmicDepthBuffer===!0&&h===!1;t.reversedDepthBuffer===!0&&h===!1&&rt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&h===!0&&rt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let d=r.getParameter(r.MAX_TEXTURE_IMAGE_UNITS),p=r.getParameter(r.MAX_VERTEX_TEXTURE_IMAGE_UNITS),g=r.getParameter(r.MAX_TEXTURE_SIZE),m=r.getParameter(r.MAX_CUBE_MAP_TEXTURE_SIZE),_=r.getParameter(r.MAX_VERTEX_ATTRIBS),v=r.getParameter(r.MAX_VERTEX_UNIFORM_VECTORS),M=r.getParameter(r.MAX_VARYING_VECTORS),y=r.getParameter(r.MAX_FRAGMENT_UNIFORM_VECTORS),b=r.getParameter(r.MAX_SAMPLES),T=r.getParameter(r.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:f,reversedDepthBuffer:h,maxTextures:d,maxVertexTextures:p,maxTextureSize:g,maxCubemapSize:m,maxAttributes:_,maxVertexUniforms:v,maxVaryings:M,maxFragmentUniforms:y,maxSamples:b,samples:T}}function ZE(r){let e=this,t=null,i=0,n=!1,s=!1,a=new Er,o=new ot,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,f){let d=h.length!==0||f||i!==0||n;return n=f,i=h.length,d},this.beginShadows=function(){s=!0,u(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(h,f){t=u(h,f,0)},this.setState=function(h,f,d){let p=h.clippingPlanes,g=h.clipIntersection,m=h.clipShadows,_=r.get(h);if(!n||p===null||p.length===0||s&&!m)s?u(null):c();else{let v=s?0:i,M=v*4,y=_.clippingState||null;l.value=y,y=u(p,f,M,d);for(let b=0;b!==M;++b)y[b]=t[b];_.clippingState=y,this.numIntersection=g?this.numPlanes:0,this.numPlanes+=v}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function u(h,f,d,p){let g=h!==null?h.length:0,m=null;if(g!==0){if(m=l.value,p!==!0||m===null){let _=d+g*4,v=f.matrixWorldInverse;o.getNormalMatrix(v),(m===null||m.length<_)&&(m=new Float32Array(_));for(let M=0,y=d;M!==g;++M,y+=4)a.copy(h[M]).applyMatrix4(v,o),a.normal.toArray(m,y),m[y+3]=a.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=g,e.numIntersection=0,m}}var lu=class extends di{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},n=[i,i,i,i,i,i];this.texture=new Ac(n),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},n=new ui(5,5,5),s=new ti({name:"CubemapFromEquirect",uniforms:qa(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Ri,blending:xs});s.uniforms.tEquirect.value=t;let a=new be(n,s),o=t.minFilter;return t.minFilter===vs&&(t.minFilter=Mn),new Ko(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,i=!0,n=!0){let s=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,i,n);e.setRenderTarget(s)}},Uv=256,$E=3,JE=20,sy=256,ay=16,KE=3,jE=new N,QE=new Pe,nl=class r{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Ko(1,10,null),this._boxMesh=new be(new ui(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,i=.1,n=100,s={}){let{size:a=256,position:o=jE}=s,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),u=this._getSourceTarget(!0);t>0&&(u.texture.mipmapsAutoUpdate=!1);let h=l.autoClear,f=l.autoClearColor,d=l.autoClearDepth,p=l.autoClearStencil,g=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,g===null&&(e.background=l.getClearColor(QE));let m=new Ko(i,n,u);return m.position.copy(o),m.update(l,e),l.autoClear=h,l.autoClearColor=f,l.autoClearDepth=d,l.autoClearStencil=p,e.background=g,t>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=zv(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Bv(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Uv,Ev(e))}_fromTexture(e,t){e.mapping===Wa||e.mapping===el?this._setSize(e.image.length===0?Uv:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let i=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(i),i}_allocateTarget(){let e=this._cubeSize,t=Ov(e,!1,!1),i=Math.log2(e)-$E;for(let n=0;n<=i;n++)t.texture.mipmaps.push({width:e>>n,height:e>>n});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==t||e&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=Ov(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,i){let n=this._boxMesh,s=this._cubeCamera;n.material=i,s.renderTarget=e,s.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),s.update(this._renderer,n),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===Wa||e.mapping===el?(this._cubemapMaterial===null&&(this._cubemapMaterial=zv()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Bv()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=ew(),this._integrationMaterial=tw());let t=this._cubeSize,i=e.texture.mipmaps.length-1,n=this._ggxMaterial.uniforms;n.envMap.value=this._sourceTarget.texture;let s=this._integrationMaterial.uniforms;s.envMap.value=this._sourceTarget.texture,s.sourceLod.value=Math.log2(t/ay);for(let a=0;a<=i;a++){let o=r.lodToRoughness(a,i);if(a>i-KE)s.roughness.value=o,this._renderCube(e,a,this._integrationMaterial);else{let l=o>0?Math.log2(t)+.5*Math.log2(6/(sy*Math.pow(o,4)))+.5:0;n.roughness.value=o,n.lodBias.value=l,this._renderCube(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=iw());let i=this._blurMaterial,n=i.uniforms,s=this._sourceTarget;n.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,n.envMap.value=s.texture,this._renderCube(e,0,i),n.envMap.value=e.texture,this._renderCube(s,0,i)}};function Ov(r,e,t){return new lu(r,{minFilter:vs,generateMipmaps:e,type:Ci,colorSpace:pc,depthBuffer:t})}function cu(r,e,t){return new ti({name:r,uniforms:e,vertexShader:mt.cube_vert,fragmentShader:t,side:Ri,blending:xs,depthTest:!1,depthWrite:!1})}function ew(){return cu("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${sy}u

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
	`)}function tw(){return cu("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:ay}},`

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
	`)}function iw(){return cu("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${JE}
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
	`)}function Bv(){return cu("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function zv(){return cu("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function nw(r){let e=new WeakMap,t=new WeakMap,i=null;function n(f,d=!1){return f==null?null:d?a(f):s(f)}function s(f){if(f&&f.isTexture){let d=f.mapping;if(d===Ud||d===Od)if(e.has(f)){let p=e.get(f).texture;return o(p,f.mapping)}else{let p=f.image;if(p&&p.height>0){let g=new lu(p.height);return g.fromEquirectangularTexture(r,f),e.set(f,g),f.addEventListener("dispose",c),o(g.texture,f.mapping)}else return null}}return f}function a(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){let d=f.mapping,p=d===Ud||d===Od,g=d===Wa||d===el;if(p||g){let m=t.get(f),_=m!==void 0?m.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==_)return i===null&&(i=new nl(r)),m=p?i.fromEquirectangular(f,m):i.fromCubemap(f,m),m.texture.pmremVersion=f.pmremVersion,t.set(f,m),m.texture;if(m!==void 0)return m.texture;{let v=f.image;return p&&v&&v.height>0||g&&v&&l(v)?(i===null&&(i=new nl(r)),m=p?i.fromEquirectangular(f):i.fromCubemap(f),m.texture.pmremVersion=f.pmremVersion,t.set(f,m),f.addEventListener("dispose",u),m.texture):null}}}return f}function o(f,d){return d===Ud?f.mapping=Wa:d===Od&&(f.mapping=el),f}function l(f){let d=0,p=6;for(let g=0;g<p;g++)f[g]!==void 0&&d++;return d===p}function c(f){let d=f.target;d.removeEventListener("dispose",c);let p=e.get(d);p!==void 0&&(e.delete(d),p.dispose())}function u(f){let d=f.target;d.removeEventListener("dispose",u);let p=t.get(d);p!==void 0&&(t.delete(d),p.dispose())}function h(){e=new WeakMap,t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:n,dispose:h}}function rw(r){let e={};function t(i){if(e[i]!==void 0)return e[i];let n=r.getExtension(i);return e[i]=n,n}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let n=t(i);return n===null&&La("WebGLRenderer: "+i+" extension not supported."),n}}}function sw(r,e,t,i){let n={},s=new WeakMap,a=new FinalizationRegistry(p=>delete n[p]);function o(p){l(p.target)}function l(p){p.index!==null&&e.remove(p.index);for(let m in p.attributes)e.remove(p.attributes[m]);p.removeEventListener("dispose",o),delete n[p.id],a.unregister(p);let g=s.get(p);g&&(e.remove(g),s.delete(p)),i.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,t.memory.geometries--}function c(p,g){return n[g.id]!==void 0||(g.addEventListener("dispose",o),n[g.id]=new WeakRef(g),a.register(g,g.id,g),t.memory.geometries++),g}function u(p){let g=p.attributes;for(let m in g)e.update(g[m],r.ARRAY_BUFFER)}function h(p){let g=p.index,m=p.attributes.position,_=0;if(m===void 0)return;let v=g!==null?g.array.length:m.array.length/3-1,M=m.count>=65535?Sc:Mc,y=new M(Math.ceil(v/3)*6,1),b=y.array;if(g!==null){let x=g.array;_=g.version;for(let S=0,I=0;S<v;S+=3){let A=x[S+0],D=x[S+1],L=x[S+2];b[I++]=A,b[I++]=D,b[I++]=D,b[I++]=L,b[I++]=L,b[I++]=A}}else{_=m.version;for(let x=0,S=0;x<v;x+=3){let I=x+0,A=x+1,D=x+2;b[S++]=I,b[S++]=A,b[S++]=A,b[S++]=D,b[S++]=D,b[S++]=I}}y.version=_;let T=s.get(p);T&&e.remove(T),s.set(p,y)}function f(p){let g=s.get(p);if(g){let m=p.index;m!==null&&g.version<m.version&&h(p)}else h(p);return s.get(p)}function d(){for(let p in n){let g=n[p].deref();g!==void 0&&l(g)}}return{get:c,update:u,getWireframeAttribute:f,dispose:d}}function aw(r,e,t){let i;function n(h){i=h}let s,a;function o(h){s=h.type,a=h.bytesPerElement}function l(h,f){r.drawElements(i,f,s,h*a),t.update(f,i,1)}function c(h,f,d){d!==0&&(r.drawElementsInstanced(i,f,s,h*a,d),t.update(f,i,d))}function u(h,f,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,f,0,s,h,0,d);let g=0;for(let m=0;m<d;m++)g+=f[m];t.update(g,i,1)}this.setMode=n,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=u}function ow(r){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,a,o){switch(t.calls++,a){case r.TRIANGLES:t.triangles+=o*(s/3);break;case r.LINES:t.lines+=o*(s/2);break;case r.LINE_STRIP:t.lines+=o*(s-1);break;case r.LINE_LOOP:t.lines+=o*s;break;case r.POINTS:t.points+=o*s;break;default:st("WebGLInfo: Unknown draw mode:",a);break}}function n(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:n,update:i}}function lw(r,e,t){let i=new WeakMap,n=new Zt;function s(a,o,l){let c=a.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,h=u!==void 0?u.length:0,f=i.get(o);if(f===void 0||f.count!==h){let I=function(){x.dispose(),i.delete(o),o.removeEventListener("dispose",I)};f!==void 0&&f.texture.dispose();let d=o.morphAttributes.position!==void 0,p=o.morphAttributes.normal!==void 0,g=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],_=o.morphAttributes.normal||[],v=o.morphAttributes.color||[],M=0;d===!0&&(M=1),p===!0&&(M=2),g===!0&&(M=3);let y=o.attributes.position.count*M,b=1;y>e.maxTextureSize&&(b=Math.ceil(y/e.maxTextureSize),y=e.maxTextureSize);let T=new Float32Array(y*b*4*h),x=new xc(T,y,b,h);x.type=mr,x.needsUpdate=!0;let S=M*4;for(let A=0;A<h;A++){let D=m[A],L=_[A],O=v[A],P=y*b*4*A;for(let B=0;B<D.count;B++){let G=B*S;d===!0&&(n.fromBufferAttribute(D,B),T[P+G+0]=n.x,T[P+G+1]=n.y,T[P+G+2]=n.z,T[P+G+3]=0),p===!0&&(n.fromBufferAttribute(L,B),T[P+G+4]=n.x,T[P+G+5]=n.y,T[P+G+6]=n.z,T[P+G+7]=0),g===!0&&(n.fromBufferAttribute(O,B),T[P+G+8]=n.x,T[P+G+9]=n.y,T[P+G+10]=n.z,T[P+G+11]=O.itemSize===4?n.w:1)}}f={count:h,texture:x,size:new ue(y,b)},i.set(o,f),o.addEventListener("dispose",I)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(r,"morphTexture",a.morphTexture,t);else{let d=0;for(let g=0;g<c.length;g++)d+=c[g];let p=o.morphTargetsRelative?1:1-d;l.getUniforms().setValue(r,"morphTargetBaseInfluence",p),l.getUniforms().setValue(r,"morphTargetInfluences",c)}l.getUniforms().setValue(r,"morphTargetsTexture",f.texture,t),l.getUniforms().setValue(r,"morphTargetsTextureSize",f.size)}return{update:s}}function cw(r,e,t,i,n){let s=new WeakMap;function a(c){let u=n.render.frame,h=c.geometry,f=e.get(c,h);if(s.get(f)!==u&&(e.update(f),s.set(f,u)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),s.get(c)!==u&&(t.update(c.instanceMatrix,r.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,r.ARRAY_BUFFER),s.set(c,u))),c.isSkinnedMesh){let d=c.skeleton;s.get(d)!==u&&(d.update(),s.set(d,u))}return f}function o(){s=new WeakMap}function l(c){let u=c.target;u.removeEventListener("dispose",l),i.releaseStatesOfObject(u),t.remove(u.instanceMatrix),u.instanceColor!==null&&t.remove(u.instanceColor)}return{update:a,dispose:o}}var uw={[qc]:"LINEAR_TONE_MAPPING",[Yc]:"REINHARD_TONE_MAPPING",[Zc]:"CINEON_TONE_MAPPING",[Va]:"ACES_FILMIC_TONE_MAPPING",[Jc]:"AGX_TONE_MAPPING",[Kc]:"NEUTRAL_TONE_MAPPING",[$c]:"CUSTOM_TONE_MAPPING"};function hw(r,e,t,i,n,s){let a=new di(e,t,{type:r,depthBuffer:n,stencilBuffer:s,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,u=new Ct;u.setAttribute("position",new bt([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new bt([0,2,0,0,2,0],2));let h=new $o({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new be(u,h),d=new za(-1,1,1,-1,0,1),p=null,g=null,m=!1,_,v=null,M=[],y=!1;this.setSize=function(b,T){a.setSize(b,T),o!==null&&o.setSize(b,T),l!==null&&l.setSize(b,T);for(let x=0;x<M.length;x++){let S=M[x];S.setSize&&S.setSize(b,T)}},this.setEffects=function(b){M=b,y=M.length>0&&M[0].isRenderPass===!0;let T=a.width,x=a.height;M.length>0&&o===null&&(o=new di(T,x,{type:Ci,depthBuffer:!1,stencilBuffer:!1}),l=new di(T,x,{type:Ci,depthBuffer:!1,stencilBuffer:!1}));let S=n===!0&&M.some(I=>I.needsDepthTexture===!0);S!==(a.depthTexture!==null)&&(S===!0&&c===null&&(c=new gs(T,x),s===!0&&(c.format=ys,c.type=Xa)),a.dispose(),a.depthTexture=S?c:null,a.resolveDepthBuffer=S,a.storeMultisampledDepthBuffer=S);for(let I=0;I<M.length;I++){let A=M[I];A.setSize&&A.setSize(T,x),S&&A.needsDepthTexture===!0&&A.setDepthTexture&&A.setDepthTexture(c)}},this.begin=function(b,T){if(m||b.toneMapping===Xr&&M.length===0)return!1;if(v=T,T!==null){let x=T.width,S=T.height;(a.width!==x||a.height!==S)&&this.setSize(x,S)}return y===!1&&b.setRenderTarget(a),_=b.toneMapping,b.toneMapping=Xr,!0},this.hasRenderPass=function(){return y},this.end=function(b,T){b.toneMapping=_,m=!0;let x=a,S=o;for(let I=0;I<M.length;I++){let A=M[I];A.enabled!==!1&&(A.render(b,S,x,T),A.needsSwap!==!1&&(x=S,S=S===o?l:o))}if(p!==b.outputColorSpace||g!==b.toneMapping){p=b.outputColorSpace,g=b.toneMapping,h.defines={},St.getTransfer(p)===Pt&&(h.defines.SRGB_TRANSFER="");let I=uw[g];I&&(h.defines[I]=""),h.needsUpdate=!0}h.uniforms.tDiffuse.value=x.texture,b.setRenderTarget(v),b.render(f,d),v=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),u.dispose(),h.dispose()}}var oy=new Sn,ly=new gs(1,1),cy=new Cc(1),uy=new xc,hy=new dd,dy=new Ac,kv=[],Hv=[],Gv=new Float32Array(16),Vv=new Float32Array(9),Wv=new Float32Array(4);function rl(r,e,t){let i=r[0];if(i<=0||i>0)return r;let n=e*t,s=kv[n];if(s===void 0&&(s=new Float32Array(n),kv[n]=s),e!==0){i.toArray(s,0);for(let a=1,o=0;a!==e;++a)o+=t,r[a].toArray(s,o)}return s}function Pi(r,e){if(r.length!==e.length)return!1;for(let t=0,i=r.length;t<i;t++)if(r[t]!==e[t])return!1;return!0}function Ii(r,e){for(let t=0,i=e.length;t<i;t++)r[t]=e[t]}function Af(r,e){let t=Hv[e];t===void 0&&(t=new Int32Array(e),Hv[e]=t);for(let i=0;i!==e;++i)t[i]=r.allocateTextureUnit();return t}function dw(r,e){let t=this.cache;t[0]!==e&&(r.uniform1f(this.addr,e),t[0]=e)}function fw(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(r.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Pi(t,e))return;r.uniform2fv(this.addr,e),Ii(t,e)}}function pw(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(r.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(r.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Pi(t,e))return;r.uniform3fv(this.addr,e),Ii(t,e)}}function mw(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(r.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Pi(t,e))return;r.uniform4fv(this.addr,e),Ii(t,e)}}function gw(r,e){let t=this.cache,i=e.elements;if(i===void 0){if(Pi(t,e))return;r.uniformMatrix2fv(this.addr,!1,e),Ii(t,e)}else{if(Pi(t,i))return;Wv.set(i),r.uniformMatrix2fv(this.addr,!1,Wv),Ii(t,i)}}function _w(r,e){let t=this.cache,i=e.elements;if(i===void 0){if(Pi(t,e))return;r.uniformMatrix3fv(this.addr,!1,e),Ii(t,e)}else{if(Pi(t,i))return;Vv.set(i),r.uniformMatrix3fv(this.addr,!1,Vv),Ii(t,i)}}function xw(r,e){let t=this.cache,i=e.elements;if(i===void 0){if(Pi(t,e))return;r.uniformMatrix4fv(this.addr,!1,e),Ii(t,e)}else{if(Pi(t,i))return;Gv.set(i),r.uniformMatrix4fv(this.addr,!1,Gv),Ii(t,i)}}function vw(r,e){let t=this.cache;t[0]!==e&&(r.uniform1i(this.addr,e),t[0]=e)}function yw(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(r.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Pi(t,e))return;r.uniform2iv(this.addr,e),Ii(t,e)}}function Mw(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(r.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Pi(t,e))return;r.uniform3iv(this.addr,e),Ii(t,e)}}function Sw(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(r.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Pi(t,e))return;r.uniform4iv(this.addr,e),Ii(t,e)}}function bw(r,e){let t=this.cache;t[0]!==e&&(r.uniform1ui(this.addr,e),t[0]=e)}function Tw(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(r.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Pi(t,e))return;r.uniform2uiv(this.addr,e),Ii(t,e)}}function Ew(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(r.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Pi(t,e))return;r.uniform3uiv(this.addr,e),Ii(t,e)}}function ww(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(r.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Pi(t,e))return;r.uniform4uiv(this.addr,e),Ii(t,e)}}function Rf(r){return r.version===0&&(r.compareFunction=R0,r.needsUpdate=!0),r}function Aw(r,e,t){let i=this.cache,n=t.allocateTextureUnit();i[0]!==n&&(r.uniform1i(this.addr,n),i[0]=n);let s;this.type===r.SAMPLER_2D_SHADOW?s=Rf(ly):s=oy,t.setTexture2D(e||s,n)}function Rw(r,e,t){let i=this.cache,n=t.allocateTextureUnit();i[0]!==n&&(r.uniform1i(this.addr,n),i[0]=n),t.setTexture3D(e||hy,n)}function Cw(r,e,t){let i=this.cache,n=t.allocateTextureUnit();i[0]!==n&&(r.uniform1i(this.addr,n),i[0]=n);let s;this.type===r.SAMPLER_CUBE_SHADOW?s=Rf(cy):s=dy,t.setTextureCube(e||s,n)}function Pw(r,e,t){let i=this.cache,n=t.allocateTextureUnit();i[0]!==n&&(r.uniform1i(this.addr,n),i[0]=n),t.setTexture2DArray(e||uy,n)}function Iw(r){switch(r){case 5126:return dw;case 35664:return fw;case 35665:return pw;case 35666:return mw;case 35674:return gw;case 35675:return _w;case 35676:return xw;case 5124:case 35670:return vw;case 35667:case 35671:return yw;case 35668:case 35672:return Mw;case 35669:case 35673:return Sw;case 5125:return bw;case 36294:return Tw;case 36295:return Ew;case 36296:return ww;case 35678:case 36198:case 36298:case 36306:case 35682:return Aw;case 35679:case 36299:case 36307:return Rw;case 35680:case 36300:case 36308:case 36293:return Cw;case 36289:case 36303:case 36311:case 36292:return Pw}}function Dw(r,e){r.uniform1fv(this.addr,e)}function Lw(r,e){let t=rl(e,this.size,2);r.uniform2fv(this.addr,t)}function Nw(r,e){let t=rl(e,this.size,3);r.uniform3fv(this.addr,t)}function Fw(r,e){let t=rl(e,this.size,4);r.uniform4fv(this.addr,t)}function Uw(r,e){let t=rl(e,this.size,4);r.uniformMatrix2fv(this.addr,!1,t)}function Ow(r,e){let t=rl(e,this.size,9);r.uniformMatrix3fv(this.addr,!1,t)}function Bw(r,e){let t=rl(e,this.size,16);r.uniformMatrix4fv(this.addr,!1,t)}function zw(r,e){r.uniform1iv(this.addr,e)}function kw(r,e){r.uniform2iv(this.addr,e)}function Hw(r,e){r.uniform3iv(this.addr,e)}function Gw(r,e){r.uniform4iv(this.addr,e)}function Vw(r,e){r.uniform1uiv(this.addr,e)}function Ww(r,e){r.uniform2uiv(this.addr,e)}function Xw(r,e){r.uniform3uiv(this.addr,e)}function qw(r,e){r.uniform4uiv(this.addr,e)}function Yw(r,e,t){let i=this.cache,n=e.length,s=Af(t,n);Pi(i,s)||(r.uniform1iv(this.addr,s),Ii(i,s));let a;this.type===r.SAMPLER_2D_SHADOW?a=Rf(ly):a=oy;for(let o=0;o!==n;++o)t.setTexture2D(e[o]||a,s[o])}function Zw(r,e,t){let i=this.cache,n=e.length,s=Af(t,n);Pi(i,s)||(r.uniform1iv(this.addr,s),Ii(i,s));for(let a=0;a!==n;++a)t.setTexture3D(e[a]||hy,s[a])}function $w(r,e,t){let i=this.cache,n=e.length,s=Af(t,n);Pi(i,s)||(r.uniform1iv(this.addr,s),Ii(i,s));let a;this.type===r.SAMPLER_CUBE_SHADOW?a=Rf(cy):a=dy;for(let o=0;o!==n;++o)t.setTextureCube(e[o]||a,s[o])}function Jw(r,e,t){let i=this.cache,n=e.length,s=Af(t,n);Pi(i,s)||(r.uniform1iv(this.addr,s),Ii(i,s));for(let a=0;a!==n;++a)t.setTexture2DArray(e[a]||uy,s[a])}function Kw(r){switch(r){case 5126:return Dw;case 35664:return Lw;case 35665:return Nw;case 35666:return Fw;case 35674:return Uw;case 35675:return Ow;case 35676:return Bw;case 5124:case 35670:return zw;case 35667:case 35671:return kw;case 35668:case 35672:return Hw;case 35669:case 35673:return Gw;case 5125:return Vw;case 36294:return Ww;case 36295:return Xw;case 36296:return qw;case 35678:case 36198:case 36298:case 36306:case 35682:return Yw;case 35679:case 36299:case 36307:return Zw;case 35680:case 36300:case 36308:case 36293:return $w;case 36289:case 36303:case 36311:case 36292:return Jw}}var V0=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=Iw(t.type)}},W0=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Kw(t.type)}},X0=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let n=this.seq;for(let s=0,a=n.length;s!==a;++s){let o=n[s];o.setValue(e,t[o.id],i)}}},H0=/(\w+)(\])?(\[|\.)?/g;function Xv(r,e){r.seq.push(e),r.map[e.id]=e}function jw(r,e,t){let i=r.name,n=i.length;for(H0.lastIndex=0;;){let s=H0.exec(i),a=H0.lastIndex,o=s[1],l=s[2]==="]",c=s[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===n){Xv(t,c===void 0?new V0(o,r,e):new W0(o,r,e));break}else{let h=t.map[o];h===void 0&&(h=new X0(o),Xv(t,h)),t=h}}}var il=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){let o=e.getActiveUniform(t,a),l=e.getUniformLocation(t,o.name);jw(o,l,this)}let n=[],s=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?n.push(a):s.push(a);n.length>0&&(this.seq=n.concat(s))}setValue(e,t,i,n){let s=this.map[t];s!==void 0&&s.setValue(e,i,n)}setOptional(e,t,i){let n=t[i];n!==void 0&&this.setValue(e,i,n)}static upload(e,t,i,n){for(let s=0,a=t.length;s!==a;++s){let o=t[s],l=i[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,n)}}static seqWithValue(e,t){let i=[];for(let n=0,s=e.length;n!==s;++n){let a=e[n];a.id in t&&i.push(a)}return i}};function qv(r,e,t){let i=r.createShader(e);return r.shaderSource(i,t),r.compileShader(i),i}var Qw=37297,eA=0;function tA(r,e){let t=r.split(`
`),i=[],n=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let a=n;a<s;a++){let o=a+1;i.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return i.join(`
`)}var Yv=new ot;function iA(r){St._getMatrix(Yv,St.workingColorSpace,r);let e=`mat3( ${Yv.elements.map(t=>t.toFixed(4))} )`;switch(St.getTransfer(r)){case mc:return[e,"LinearTransferOETF"];case Pt:return[e,"sRGBTransferOETF"];default:return rt("WebGLProgram: Unsupported color space: ",r),[e,"LinearTransferOETF"]}}function Zv(r,e,t){let i=r.getShaderParameter(e,r.COMPILE_STATUS),s=(r.getShaderInfoLog(e)||"").trim();if(i&&s==="")return"";let a=/ERROR: 0:(\d+)/.exec(s);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+s+`

`+tA(r.getShaderSource(e),o)}else return s}function nA(r,e){let t=iA(e);return[`vec4 ${r}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var rA={[qc]:"Linear",[Yc]:"Reinhard",[Zc]:"Cineon",[Va]:"ACESFilmic",[Jc]:"AgX",[Kc]:"Neutral",[$c]:"Custom"};function sA(r,e){let t=rA[e];return t===void 0?(rt("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+r+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+r+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Ef=new N;function aA(){St.getLuminanceCoefficients(Ef);let r=Ef.x.toFixed(4),e=Ef.y.toFixed(4),t=Ef.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${r}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function oA(r){return[r.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",r.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ou).join(`
`)}function lA(r){let e=[];for(let t in r){let i=r[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function cA(r,e){let t={},i=r.getProgramParameter(e,r.ACTIVE_ATTRIBUTES);for(let n=0;n<i;n++){let s=r.getActiveAttrib(e,n),a=s.name,o=1;s.type===r.FLOAT_MAT2&&(o=2),s.type===r.FLOAT_MAT3&&(o=3),s.type===r.FLOAT_MAT4&&(o=4),t[a]={type:s.type,location:r.getAttribLocation(e,a),locationSize:o}}return t}function ou(r){return r!==""}function $v(r,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return r.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Jv(r,e){return r.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var uA=/^[ \t]*#include +<([\w\d./]+)>/gm;function q0(r){return r.replace(uA,hA)}function hA(r,e){let t=mt[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return q0(t)}var dA=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Kv(r){return r.replace(dA,fA)}function fA(r,e,t,i){let n="";for(let s=parseInt(e);s<parseInt(t);s++)n+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return n}function jv(r){let e=`precision ${r.precision} float;
	precision ${r.precision} int;
	precision ${r.precision} sampler2D;
	precision ${r.precision} samplerCube;
	precision ${r.precision} sampler3D;
	precision ${r.precision} sampler2DArray;
	precision ${r.precision} sampler2DShadow;
	precision ${r.precision} samplerCubeShadow;
	precision ${r.precision} sampler2DArrayShadow;
	precision ${r.precision} isampler2D;
	precision ${r.precision} isampler3D;
	precision ${r.precision} isamplerCube;
	precision ${r.precision} isampler2DArray;
	precision ${r.precision} usampler2D;
	precision ${r.precision} usampler3D;
	precision ${r.precision} usamplerCube;
	precision ${r.precision} usampler2DArray;
	`;return r.precision==="highp"?e+=`
#define HIGH_PRECISION`:r.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:r.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}var pA={[Ha]:"SHADOWMAP_TYPE_PCF",[jo]:"SHADOWMAP_TYPE_VSM"};function mA(r){return pA[r.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var gA={[el]:"ENVMAP_MODE_REFRACTION"};function _A(r){return r.envMap===!1?"ENVMAP_MODE_REFLECTION":gA[r.envMapMode]||"ENVMAP_MODE_REFLECTION"}var xA={[Fd]:"ENVMAP_BLENDING_MULTIPLY",[uv]:"ENVMAP_BLENDING_MIX",[hv]:"ENVMAP_BLENDING_ADD"};function vA(r){return r.envMap===!1?"ENVMAP_BLENDING_NONE":xA[r.combine]||"ENVMAP_BLENDING_NONE"}function yA(r,e,t,i){let n=r.getContext(),s=t.defines,a=t.vertexShader,o=t.fragmentShader,l=mA(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=_A(t),h=vA(t),f=oA(t),d=lA(s),p=n.createProgram(),g,m,_=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(ou).join(`
`),g.length>0&&(g+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(ou).join(`
`),m.length>0&&(m+=`
`)):(g=[jv(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ou).join(`
`),m=[jv(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+h:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Xr?"#define TONE_MAPPING":"",t.toneMapping!==Xr?mt.tonemapping_pars_fragment:"",t.toneMapping!==Xr?sA("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",mt.colorspace_pars_fragment,nA("linearToOutputTexel",t.outputColorSpace),aA(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(ou).join(`
`)),a=q0(a),a=$v(a,t),a=Jv(a,t),o=q0(o),o=$v(o,t),o=Jv(o,t),a=Kv(a),o=Kv(o),t.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,g=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,m=["#define varying in",t.glslVersion===P0?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===P0?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let v=_+g+a,M=_+m+o,y=qv(n,n.VERTEX_SHADER,v),b=qv(n,n.FRAGMENT_SHADER,M);n.attachShader(p,y),n.attachShader(p,b),t.index0AttributeName!==void 0?n.bindAttribLocation(p,0,t.index0AttributeName):t.hasPositionAttribute===!0&&n.bindAttribLocation(p,0,"position"),n.linkProgram(p);function T(A){if(r.debug.checkShaderErrors){let D=n.getProgramInfoLog(p)||"",L=n.getShaderInfoLog(y)||"",O=n.getShaderInfoLog(b)||"",P=D.trim(),B=L.trim(),G=O.trim(),U=!0,K=!0;if(n.getProgramParameter(p,n.LINK_STATUS)===!1)if(U=!1,typeof r.debug.onShaderError=="function")r.debug.onShaderError(n,p,y,b);else{let k=Zv(n,y,"vertex"),C=Zv(n,b,"fragment");st("WebGLProgram: Shader Error "+n.getError()+" - VALIDATE_STATUS "+n.getProgramParameter(p,n.VALIDATE_STATUS)+`

Material Name: `+A.name+`
Material Type: `+A.type+`

Program Info Log: `+P+`
`+k+`
`+C)}else P!==""?rt("WebGLProgram: Program Info Log:",P):(B===""||G==="")&&(K=!1);K&&(A.diagnostics={runnable:U,programLog:P,vertexShader:{log:B,prefix:g},fragmentShader:{log:G,prefix:m}})}n.deleteShader(y),n.deleteShader(b),x=new il(n,p),S=cA(n,p)}let x;this.getUniforms=function(){return x===void 0&&T(this),x};let S;this.getAttributes=function(){return S===void 0&&T(this),S};let I=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return I===!1&&(I=n.getProgramParameter(p,Qw)),I},this.destroy=function(){i.releaseStatesOfProgram(this),n.deleteProgram(p),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=eA++,this.cacheKey=e,this.usedTimes=1,this.program=p,this.vertexShader=y,this.fragmentShader=b,this}var MA=0,Y0=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,i){let n=this._getShaderCacheForMaterial(e);return n.has(t)===!1&&(n.add(t),t.usedTimes++),n.has(i)===!1&&(n.add(i),i.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new Z0(e),t.set(e,i)),i}},Z0=class{constructor(e){this.id=MA++,this.code=e,this.usedTimes=0}};function SA(r){return r===ta||r===nu||r===ru}function bA(r,e,t,i,n,s){let a=new vc,o=new Y0,l=new Set,c=[],u=new Map,h=i.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(x){return l.add(x),x===0?"uv":`uv${x}`}function p(x,S,I,A,D,L){let O=A.fog,P=D.geometry,B=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?A.environment:null,G=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,U=e.get(x.envMap||B,G),K=f[x.type],k=i.precision;x.precision!==null&&(k=i.getMaxPrecision(x.precision),k!==x.precision&&rt("WebGLProgram.getParameters:",x.precision,"not supported, using",k,"instead."));let C=P.morphAttributes.position||P.morphAttributes.normal||P.morphAttributes.color,W=C!==void 0?C.length:0,ie=0;P.morphAttributes.position!==void 0&&(ie=1),P.morphAttributes.normal!==void 0&&(ie=2),P.morphAttributes.color!==void 0&&(ie=3);let xe,X,de,_e;if(K){let oe=Yr[K];xe=oe.vertexShader,X=oe.fragmentShader}else{xe=x.vertexShader,X=x.fragmentShader;let oe=o.getVertexShaderStage(x),ke=o.getFragmentShaderStage(x);o.update(x,oe,ke),de=oe.id,_e=ke.id}let me=r.getRenderTarget(),he=r.state.buffers.depth.getReversed(),Te=D.isInstancedMesh===!0,it=D.isBatchedMesh===!0,Fe=!!x.map,Ve=!!x.matcap,Oe=!!U,Q=Oe&&U.isPMREMTexture===!0,$=!!x.aoMap,te=!!x.lightMap,z=!!x.bumpMap&&x.wireframe===!1,pe=!!x.normalMap,qe=!!x.displacementMap,De=!!x.emissiveMap,Ge=!!x.metalnessMap,Qe=!!x.roughnessMap,tt=x.anisotropy>0,H=x.clearcoat>0,at=x.diffuseRoughness>0,Ke=x.dispersion>0,Je=x.retroreflectivity>0,j=x.iridescence>0,we=x.sheen>0,fe=x.transmission>0,Le=tt&&!!x.anisotropyMap,R=H&&!!x.clearcoatMap,E=H&&!!x.clearcoatNormalMap,q=H&&!!x.clearcoatRoughnessMap,ge=at&&!!x.diffuseRoughnessMap,le=j&&!!x.iridescenceMap,Me=j&&!!x.iridescenceThicknessMap,Ee=we&&!!x.sheenColorMap,Z=we&&!!x.sheenRoughnessMap,re=!!x.specularMap,ve=!!x.specularColorMap,F=!!x.specularIntensityMap,se=fe&&!!x.transmissionMap,ne=fe&&!!x.thicknessMap,Ae=!!x.gradientMap,Se=!!x.alphaMap,Re=x.alphaTest>0,ye=!!x.alphaHash,Ce=!!x.extensions,ce=Xr;x.toneMapped&&(me===null||me.isXRRenderTarget===!0)&&(ce=r.toneMapping);let ae=Q?U.isCompressedCubeTexture?U.image[0].mipmaps:U.mipmaps:null,Ie={shaderID:K,shaderType:x.type,shaderName:x.name,vertexShader:xe,fragmentShader:X,defines:x.defines,customVertexShaderID:de,customFragmentShaderID:_e,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:k,batching:it,batchingColor:it&&D._colorsTexture!==null,instancing:Te,instancingColor:Te&&D.instanceColor!==null,instancingMorph:Te&&D.morphTexture!==null,outputColorSpace:me===null?r.outputColorSpace:me.isXRRenderTarget===!0?me.texture.colorSpace:St.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:Fe,matcap:Ve,envMap:Oe,envMapMode:Oe&&U.mapping,envMapPMREM:Q,envMapMaxLod:Q?ae.length-1:null,envMapSize:Q?ae[0].width:null,aoMap:$,lightMap:te,bumpMap:z,normalMap:pe,displacementMap:qe,emissiveMap:De,normalMapObjectSpace:pe&&x.normalMapType===pv,normalMapTangentSpace:pe&&x.normalMapType===su,packedNormalMap:pe&&x.normalMapType===su&&SA(x.normalMap.format),metalnessMap:Ge,roughnessMap:Qe,anisotropy:tt,anisotropyMap:Le,clearcoat:H,clearcoatMap:R,clearcoatNormalMap:E,clearcoatRoughnessMap:q,diffuseRoughness:at,diffuseRoughnessMap:ge,dispersion:Ke,retroreflection:Je,iridescence:j,iridescenceMap:le,iridescenceThicknessMap:Me,sheen:we,sheenColorMap:Ee,sheenRoughnessMap:Z,specularMap:re,specularColorMap:ve,specularIntensityMap:F,transmission:fe,transmissionMap:se,thicknessMap:ne,gradientMap:Ae,opaque:x.transparent===!1&&x.blending===Qo&&x.alphaToCoverage===!1,alphaMap:Se,alphaTest:Re,alphaHash:ye,combine:x.combine,mapUv:Fe&&d(x.map.channel),aoMapUv:$&&d(x.aoMap.channel),lightMapUv:te&&d(x.lightMap.channel),bumpMapUv:z&&d(x.bumpMap.channel),normalMapUv:pe&&d(x.normalMap.channel),displacementMapUv:qe&&d(x.displacementMap.channel),emissiveMapUv:De&&d(x.emissiveMap.channel),metalnessMapUv:Ge&&d(x.metalnessMap.channel),roughnessMapUv:Qe&&d(x.roughnessMap.channel),anisotropyMapUv:Le&&d(x.anisotropyMap.channel),clearcoatMapUv:R&&d(x.clearcoatMap.channel),clearcoatNormalMapUv:E&&d(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:q&&d(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ge&&d(x.diffuseRoughnessMap.channel),iridescenceMapUv:le&&d(x.iridescenceMap.channel),iridescenceThicknessMapUv:Me&&d(x.iridescenceThicknessMap.channel),sheenColorMapUv:Ee&&d(x.sheenColorMap.channel),sheenRoughnessMapUv:Z&&d(x.sheenRoughnessMap.channel),specularMapUv:re&&d(x.specularMap.channel),specularColorMapUv:ve&&d(x.specularColorMap.channel),specularIntensityMapUv:F&&d(x.specularIntensityMap.channel),transmissionMapUv:se&&d(x.transmissionMap.channel),thicknessMapUv:ne&&d(x.thicknessMap.channel),alphaMapUv:Se&&d(x.alphaMap.channel),vertexTangents:!!P.attributes.tangent&&(pe||tt),vertexNormals:!!P.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!P.attributes.color&&P.attributes.color.itemSize===4,pointsUvs:D.isPoints===!0&&!!P.attributes.uv&&(Fe||Se),fog:!!O,useFog:x.fog===!0,fogExp2:!!O&&O.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||P.attributes.normal===void 0&&pe===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:he,skinning:D.isSkinnedMesh===!0,hasPositionAttribute:P.attributes.position!==void 0,morphTargets:P.morphAttributes.position!==void 0,morphNormals:P.morphAttributes.normal!==void 0,morphColors:P.morphAttributes.color!==void 0,morphTargetsCount:W,morphTextureStride:ie,numSunLights:S.sun.length,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numSunLightShadows:S.sunShadowMap.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numLightProbeGrids:L.filter(oe=>oe.texture!==null).length,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:x.dithering,shadowMapEnabled:r.shadowMap.enabled&&I.length>0,shadowMapType:r.shadowMap.type,toneMapping:ce,decodeVideoTexture:Fe&&x.map.isVideoTexture===!0&&St.getTransfer(x.map.colorSpace)===Pt,decodeVideoTextureEmissive:De&&x.emissiveMap.isVideoTexture===!0&&St.getTransfer(x.emissiveMap.colorSpace)===Pt,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===ii,flipSided:x.side===Ri,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:Ce&&x.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ce&&x.extensions.multiDraw===!0||it)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return Ie.vertexUv1s=l.has(1),Ie.vertexUv2s=l.has(2),Ie.vertexUv3s=l.has(3),l.clear(),Ie}function g(x){let S=[];if(x.shaderID?S.push(x.shaderID):(S.push(x.customVertexShaderID),S.push(x.customFragmentShaderID)),x.defines!==void 0)for(let I in x.defines)S.push(I),S.push(x.defines[I]);return x.isRawShaderMaterial===!1&&(m(S,x),_(S,x),S.push(r.outputColorSpace)),S.push(x.customProgramCacheKey),S.join()}function m(x,S){x.push(S.precision),x.push(S.outputColorSpace),x.push(S.envMapMode),x.push(S.envMapPMREM),x.push(S.envMapMaxLod),x.push(S.envMapSize),x.push(S.mapUv),x.push(S.alphaMapUv),x.push(S.lightMapUv),x.push(S.aoMapUv),x.push(S.bumpMapUv),x.push(S.normalMapUv),x.push(S.displacementMapUv),x.push(S.emissiveMapUv),x.push(S.metalnessMapUv),x.push(S.roughnessMapUv),x.push(S.anisotropyMapUv),x.push(S.clearcoatMapUv),x.push(S.clearcoatNormalMapUv),x.push(S.clearcoatRoughnessMapUv),x.push(S.diffuseRoughnessMapUv),x.push(S.iridescenceMapUv),x.push(S.iridescenceThicknessMapUv),x.push(S.sheenColorMapUv),x.push(S.sheenRoughnessMapUv),x.push(S.specularMapUv),x.push(S.specularColorMapUv),x.push(S.specularIntensityMapUv),x.push(S.transmissionMapUv),x.push(S.thicknessMapUv),x.push(S.combine),x.push(S.fogExp2),x.push(S.sizeAttenuation),x.push(S.morphTargetsCount),x.push(S.numSunLights),x.push(S.numDirLights),x.push(S.numPointLights),x.push(S.numSpotLights),x.push(S.numSpotLightMaps),x.push(S.numHemiLights),x.push(S.numRectAreaLights),x.push(S.numSunLightShadows),x.push(S.numDirLightShadows),x.push(S.numPointLightShadows),x.push(S.numSpotLightShadows),x.push(S.numSpotLightShadowsWithMaps),x.push(S.numLightProbes),x.push(S.numLightProbeGrids),x.push(S.shadowMapType),x.push(S.toneMapping),x.push(S.numClippingPlanes),x.push(S.numClipIntersection),x.push(S.depthPacking)}function _(x,S){a.disableAll(),S.instancing&&a.enable(0),S.instancingColor&&a.enable(1),S.instancingMorph&&a.enable(2),S.matcap&&a.enable(3),S.envMap&&a.enable(4),S.normalMapObjectSpace&&a.enable(5),S.normalMapTangentSpace&&a.enable(6),S.clearcoat&&a.enable(7),S.iridescence&&a.enable(8),S.alphaTest&&a.enable(9),S.vertexColors&&a.enable(10),S.vertexAlphas&&a.enable(11),S.vertexUv1s&&a.enable(12),S.vertexUv2s&&a.enable(13),S.vertexUv3s&&a.enable(14),S.vertexTangents&&a.enable(15),S.anisotropy&&a.enable(16),S.alphaHash&&a.enable(17),S.batching&&a.enable(18),S.dispersion&&a.enable(19),S.retroreflection&&a.enable(24),S.diffuseRoughness&&a.enable(25),S.batchingColor&&a.enable(20),S.gradientMap&&a.enable(21),S.packedNormalMap&&a.enable(22),S.vertexNormals&&a.enable(23),x.push(a.mask),a.disableAll(),S.fog&&a.enable(0),S.useFog&&a.enable(1),S.flatShading&&a.enable(2),S.logarithmicDepthBuffer&&a.enable(3),S.reversedDepthBuffer&&a.enable(4),S.skinning&&a.enable(5),S.morphTargets&&a.enable(6),S.morphNormals&&a.enable(7),S.morphColors&&a.enable(8),S.premultipliedAlpha&&a.enable(9),S.shadowMapEnabled&&a.enable(10),S.doubleSided&&a.enable(11),S.flipSided&&a.enable(12),S.useDepthPacking&&a.enable(13),S.dithering&&a.enable(14),S.transmission&&a.enable(15),S.sheen&&a.enable(16),S.opaque&&a.enable(17),S.pointsUvs&&a.enable(18),S.decodeVideoTexture&&a.enable(19),S.decodeVideoTextureEmissive&&a.enable(20),S.alphaToCoverage&&a.enable(21),S.numLightProbeGrids>0&&a.enable(22),S.hasPositionAttribute&&a.enable(23),x.push(a.mask)}function v(x){let S=f[x.type],I;if(S){let A=Yr[S];I=Ss.clone(A.uniforms)}else I=x.uniforms;return I}function M(x,S){let I=u.get(S);return I!==void 0?++I.usedTimes:(I=new yA(r,S,x,n),c.push(I),u.set(S,I)),I}function y(x){if(--x.usedTimes===0){let S=c.indexOf(x);c[S]=c[c.length-1],c.pop(),u.delete(x.cacheKey),x.destroy()}}function b(x){o.remove(x)}function T(){o.dispose()}return{getParameters:p,getProgramCacheKey:g,getUniforms:v,acquireProgram:M,releaseProgram:y,releaseShaderCache:b,programs:c,dispose:T}}function TA(){let r=new WeakMap;function e(a){return r.has(a)}function t(a){let o=r.get(a);return o===void 0&&(o={},r.set(a,o)),o}function i(a){r.delete(a)}function n(a,o,l){r.get(a)[o]=l}function s(){r=new WeakMap}return{has:e,get:t,remove:i,update:n,dispose:s}}function EA(r,e){return r.groupOrder!==e.groupOrder?r.groupOrder-e.groupOrder:r.renderOrder!==e.renderOrder?r.renderOrder-e.renderOrder:r.material.id!==e.material.id?r.material.id-e.material.id:r.materialVariant!==e.materialVariant?r.materialVariant-e.materialVariant:r.z!==e.z?r.z-e.z:r.id-e.id}function Qv(r,e){return r.groupOrder!==e.groupOrder?r.groupOrder-e.groupOrder:r.renderOrder!==e.renderOrder?r.renderOrder-e.renderOrder:r.z!==e.z?e.z-r.z:r.id-e.id}function ey(){let r=[],e=0,t=[],i=[],n=[];function s(){e=0,t.length=0,i.length=0,n.length=0}function a(f){let d=0;return f.isInstancedMesh&&(d+=2),f.isSkinnedMesh&&(d+=1),d}function o(f,d,p,g,m,_){let v=r[e];return v===void 0?(v={id:f.id,object:f,geometry:d,material:p,materialVariant:a(f),groupOrder:g,renderOrder:f.renderOrder,z:m,group:_},r[e]=v):(v.id=f.id,v.object=f,v.geometry=d,v.material=p,v.materialVariant=a(f),v.groupOrder=g,v.renderOrder=f.renderOrder,v.z=m,v.group=_),e++,v}function l(f,d,p,g,m,_,v){v.reversedDepth===!0&&(m=-m);let M=o(f,d,p,g,m,_);p.transmission>0?i.push(M):p.transparent===!0?n.push(M):t.push(M)}function c(f,d,p,g,m,_){let v=o(f,d,p,g,m,_);p.transmission>0?i.unshift(v):p.transparent===!0?n.unshift(v):t.unshift(v)}function u(f,d){t.length>1&&t.sort(f||EA),i.length>1&&i.sort(d||Qv),n.length>1&&n.sort(d||Qv)}function h(){for(let f=e,d=r.length;f<d;f++){let p=r[f];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:i,transparent:n,init:s,push:l,unshift:c,finish:h,sort:u}}function wA(){let r=new WeakMap;function e(i,n){let s=r.get(i),a;return s===void 0?(a=new ey,r.set(i,[a])):n>=s.length?(a=new ey,s.push(a)):a=s[n],a}function t(){r=new WeakMap}return{get:e,dispose:t}}function AA(){let r={};return{get:function(e){if(r[e.id]!==void 0)return r[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new N,color:new Pe};break;case"SpotLight":t={position:new N,direction:new N,color:new Pe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new N,color:new Pe,distance:0,decay:0};break;case"HemisphereLight":t={direction:new N,skyColor:new Pe,groundColor:new Pe};break;case"RectAreaLight":t={color:new Pe,position:new N,halfWidth:new N,halfHeight:new N};break}return r[e.id]=t,t}}}function RA(){let r={};return{get:function(e){if(r[e.id]!==void 0)return r[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ue};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ue};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ue,shadowCameraNear:1,shadowCameraFar:1e3};break}return r[e.id]=t,t}}}var CA=0;function PA(r,e){return(e.castShadow?2:0)-(r.castShadow?2:0)+(e.map?1:0)-(r.map?1:0)}function IA(r){let e=new AA,t=RA(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new N);let n=new N,s=new ut,a=new ut;function o(c){let u=0,h=0,f=0;for(let L=0;L<9;L++)i.probe[L].set(0,0,0);let d=0,p=0,g=0,m=0,_=0,v=0,M=0,y=0,b=0,T=0,x=0,S=0,I=0,A=0;c.sort(PA);for(let L=0,O=c.length;L<O;L++){let P=c[L],B=P.color,G=P.intensity,U=P.distance,K=null;if(P.shadow&&P.shadow.map&&(P.shadow.map.texture.format===ta?K=P.shadow.map.texture:K=P.shadow.map.depthTexture||P.shadow.map.texture),P.isAmbientLight)u+=B.r*G,h+=B.g*G,f+=B.b*G;else if(P.isLightProbe){for(let k=0;k<9;k++)i.probe[k].addScaledVector(P.sh.coefficients[k],G);A++}else if(P.isSunLight){let k=e.get(P);if(k.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let C=P.shadow,W=t.get(P);W.shadowIntensity=C.intensity,W.shadowBias=C.bias,W.shadowNormalBias=C.normalBias,W.shadowRadius=C.radius,W.shadowMapSize.copy(C.mapSize).multiply(C.getFrameExtents()),i.sunShadow[p]=W,i.sunShadowMap[p]=K;let ie=C.getViewportCount();for(let xe=0;xe<ie;xe++)i.sunShadowMatrix[g+xe]=C.getMatrix(xe),i.sunShadowCascade[g+xe]=C._cascadeData[xe];g+=ie,p++}i.sun[d]=k,d++}else if(P.isDirectionalLight){let k=e.get(P);if(k.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let C=P.shadow,W=t.get(P);W.shadowIntensity=C.intensity,W.shadowBias=C.bias,W.shadowNormalBias=C.normalBias,W.shadowRadius=C.radius,W.shadowMapSize=C.mapSize,i.directionalShadow[m]=W,i.directionalShadowMap[m]=K,i.directionalShadowMatrix[m]=P.shadow.matrix,b++}i.directional[m]=k,m++}else if(P.isSpotLight){let k=e.get(P);k.position.setFromMatrixPosition(P.matrixWorld),k.color.copy(B).multiplyScalar(G),k.distance=U,k.coneCos=Math.cos(P.angle),k.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),k.decay=P.decay,i.spot[v]=k;let C=P.shadow;if(P.map&&(i.spotLightMap[S]=P.map,S++,C.updateMatrices(P),P.castShadow&&I++),i.spotLightMatrix[v]=C.matrix,P.castShadow){let W=t.get(P);W.shadowIntensity=C.intensity,W.shadowBias=C.bias,W.shadowNormalBias=C.normalBias,W.shadowRadius=C.radius,W.shadowMapSize=C.mapSize,i.spotShadow[v]=W,i.spotShadowMap[v]=K,x++}v++}else if(P.isRectAreaLight){let k=e.get(P);k.color.copy(B).multiplyScalar(G),k.halfWidth.set(P.width*.5,0,0),k.halfHeight.set(0,P.height*.5,0),i.rectArea[M]=k,M++}else if(P.isPointLight){let k=e.get(P);if(k.color.copy(P.color).multiplyScalar(P.intensity),k.distance=P.distance,k.decay=P.decay,P.castShadow){let C=P.shadow,W=t.get(P);W.shadowIntensity=C.intensity,W.shadowBias=C.bias,W.shadowNormalBias=C.normalBias,W.shadowRadius=C.radius,W.shadowMapSize=C.mapSize,W.shadowCameraNear=C.camera.near,W.shadowCameraFar=C.camera.far,i.pointShadow[_]=W,i.pointShadowMap[_]=K,i.pointShadowMatrix[_]=P.shadow.matrix,T++}i.point[_]=k,_++}else if(P.isHemisphereLight){let k=e.get(P);k.skyColor.copy(P.color).multiplyScalar(G),k.groundColor.copy(P.groundColor).multiplyScalar(G),i.hemi[y]=k,y++}}M>0&&(r.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Be.LTC_FLOAT_1,i.rectAreaLTC2=Be.LTC_FLOAT_2):(i.rectAreaLTC1=Be.LTC_HALF_1,i.rectAreaLTC2=Be.LTC_HALF_2)),i.ambient[0]=u,i.ambient[1]=h,i.ambient[2]=f;let D=i.hash;(D.sunLength!==d||D.directionalLength!==m||D.pointLength!==_||D.spotLength!==v||D.rectAreaLength!==M||D.hemiLength!==y||D.numSunShadows!==p||D.numDirectionalShadows!==b||D.numPointShadows!==T||D.numSpotShadows!==x||D.numSpotMaps!==S||D.numLightProbes!==A)&&(i.sun.length=d,i.directional.length=m,i.spot.length=v,i.rectArea.length=M,i.point.length=_,i.hemi.length=y,i.sunShadow.length=p,i.sunShadowMap.length=p,i.sunShadowMatrix.length=g,i.sunShadowCascade.length=g,i.directionalShadow.length=b,i.directionalShadowMap.length=b,i.directionalShadowMatrix.length=b,i.pointShadow.length=T,i.pointShadowMap.length=T,i.pointShadowMatrix.length=T,i.spotShadow.length=x,i.spotShadowMap.length=x,i.spotLightMatrix.length=x+S-I,i.spotLightMap.length=S,i.numSpotLightShadowsWithMaps=I,i.numLightProbes=A,D.sunLength=d,D.directionalLength=m,D.pointLength=_,D.spotLength=v,D.rectAreaLength=M,D.hemiLength=y,D.numSunShadows=p,D.numDirectionalShadows=b,D.numPointShadows=T,D.numSpotShadows=x,D.numSpotMaps=S,D.numLightProbes=A,i.version=CA++)}function l(c,u){let h=0,f=0,d=0,p=0,g=0,m=0,_=u.matrixWorldInverse;for(let v=0,M=c.length;v<M;v++){let y=c[v];if(y.isSunLight){let b=i.sun[h];b.direction.setFromMatrixPosition(y.matrixWorld),b.direction.transformDirection(_),h++}else if(y.isDirectionalLight){let b=i.directional[f];b.direction.setFromMatrixPosition(y.matrixWorld),n.setFromMatrixPosition(y.target.matrixWorld),b.direction.sub(n),b.direction.transformDirection(_),f++}else if(y.isSpotLight){let b=i.spot[p];b.position.setFromMatrixPosition(y.matrixWorld),b.position.applyMatrix4(_),b.direction.setFromMatrixPosition(y.matrixWorld),n.setFromMatrixPosition(y.target.matrixWorld),b.direction.sub(n),b.direction.transformDirection(_),p++}else if(y.isRectAreaLight){let b=i.rectArea[g];b.position.setFromMatrixPosition(y.matrixWorld),b.position.applyMatrix4(_),a.identity(),s.copy(y.matrixWorld),s.premultiply(_),a.extractRotation(s),b.halfWidth.set(y.width*.5,0,0),b.halfHeight.set(0,y.height*.5,0),b.halfWidth.applyMatrix4(a),b.halfHeight.applyMatrix4(a),g++}else if(y.isPointLight){let b=i.point[d];b.position.setFromMatrixPosition(y.matrixWorld),b.position.applyMatrix4(_),d++}else if(y.isHemisphereLight){let b=i.hemi[m];b.direction.setFromMatrixPosition(y.matrixWorld),b.direction.transformDirection(_),m++}}}return{setup:o,setupView:l,state:i}}function ty(r){let e=new IA(r),t=[],i=[],n=[];function s(h){u.camera=h,t.length=0,i.length=0,n.length=0}function a(h){h.isLightProbeGrid?n.push(h):t.push(h)}function o(h){i.push(h)}function l(){e.setup(t),n.sort((h,f)=>h.priority-f.priority||h.id-f.id)}function c(h){e.setupView(t,h)}let u={lightsArray:t,shadowsArray:i,lightProbeGridArray:n,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:s,state:u,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function DA(r){let e=new WeakMap;function t(n,s=0){let a=e.get(n),o;return a===void 0?(o=new ty(r),e.set(n,[o])):s>=a.length?(o=new ty(r),a.push(o)):o=a[s],o}function i(){e=new WeakMap}return{get:t,dispose:i}}var LA=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,NA=`uniform sampler2D shadow_pass;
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
}`,FA=[new N(1,0,0),new N(-1,0,0),new N(0,1,0),new N(0,-1,0),new N(0,0,1),new N(0,0,-1)],UA=[new N(0,-1,0),new N(0,-1,0),new N(0,0,1),new N(0,0,-1),new N(0,-1,0),new N(0,-1,0)],iy=new ut,au=new N,G0=new N;function OA(r,e,t){let i=new Js,n=new ue,s=new ue,a=new Zt,o=new Md,l=new Sd,c={},u=t.maxTextureSize,h={[ea]:Ri,[Ri]:ea,[ii]:ii},f=new ti({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ue},radius:{value:4}},vertexShader:LA,fragmentShader:NA}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let p=new Ct;p.setAttribute("position",new vt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let g=new be(p,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ha;let _=this.type;this.render=function(T,x,S){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||T.length===0)return;this.type===Xx&&(rt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Ha);let I=r.getRenderTarget(),A=r.getActiveCubeFace(),D=r.getActiveMipmapLevel(),L=r.state;L.setBlending(xs),L.buffers.depth.getReversed()===!0?L.buffers.color.setClear(0,0,0,0):L.buffers.color.setClear(1,1,1,1),L.buffers.depth.setTest(!0),L.setScissorTest(!1);let O=_!==this.type;O&&x.traverse(function(P){P.material&&(Array.isArray(P.material)?P.material.forEach(B=>B.needsUpdate=!0):P.material.needsUpdate=!0)});for(let P=0,B=T.length;P<B;P++){let G=T[P],U=G.shadow;if(U===void 0){rt("WebGLShadowMap:",G,"has no shadow.");continue}if(U.autoUpdate===!1&&U.needsUpdate===!1)continue;n.copy(U.mapSize);let K=U.getFrameExtents();n.multiply(K),s.copy(U.mapSize),(n.x>u||n.y>u)&&(n.x>u&&(s.x=Math.floor(u/K.x),n.x=s.x*K.x,U.mapSize.x=s.x),n.y>u&&(s.y=Math.floor(u/K.y),n.y=s.y*K.y,U.mapSize.y=s.y));let k=r.state.buffers.depth.getReversed();if(U.camera._reversedDepth=k,U.map===null||O===!0){if(U.map!==null&&(U.map.depthTexture!==null&&(U.map.depthTexture.dispose(),U.map.depthTexture=null),U.map.dispose()),this.type===jo){if(G.isPointLight){rt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}U.map=new di(n.x,n.y,{format:ta,type:Ci,minFilter:Mn,magFilter:Mn,generateMipmaps:!1}),U.map.texture.name=G.name+".shadowMap",U.map.depthTexture=new gs(n.x,n.y,mr),U.map.depthTexture.name=G.name+".shadowMapDepth",U.map.depthTexture.format=fs,U.map.depthTexture.compareFunction=null,U.map.depthTexture.minFilter=Oi,U.map.depthTexture.magFilter=Oi}else G.isPointLight?(U.map=new lu(n.x),U.map.depthTexture=new Cc(n.x,Pr)):(U.map=new di(n.x,n.y),U.map.depthTexture=new gs(n.x,n.y,Pr)),U.map.depthTexture.name=G.name+".shadowMap",U.map.depthTexture.format=fs,this.type===Ha?(U.map.depthTexture.compareFunction=k?A0:w0,U.map.depthTexture.minFilter=Mn,U.map.depthTexture.magFilter=Mn):(U.map.depthTexture.compareFunction=null,U.map.depthTexture.minFilter=Oi,U.map.depthTexture.magFilter=Oi);U.camera.updateProjectionMatrix()}U.map.isWebGLCubeRenderTarget!==!0&&(U.map.width!==n.x||U.map.height!==n.y)&&U.map.setSize(n.x,n.y);let C=U.map.isWebGLCubeRenderTarget?6:U.getViewportCount();G.isPointLight!==!0&&U.updateMatrices(G,S);let W=(U.camera.layers.mask&4294967294)!==0?U.camera.layers:S.layers;for(let ie=0;ie<C;ie++){let xe=U.getCamera(ie);if(G.isPointLight){let X=U.camera,de=U.matrix,_e=G.distance||X.far;_e!==X.far&&(X.far=_e,X.updateProjectionMatrix()),au.setFromMatrixPosition(G.matrixWorld),X.position.copy(au),G0.copy(X.position),G0.add(FA[ie]),X.up.copy(UA[ie]),X.lookAt(G0),X.updateMatrixWorld(),de.makeTranslation(-au.x,-au.y,-au.z),iy.multiplyMatrices(X.projectionMatrix,X.matrixWorldInverse),U._frustum.setFromProjectionMatrix(iy,X.coordinateSystem,X.reversedDepth)}if(U.map.isWebGLCubeRenderTarget)r.setRenderTarget(U.map,ie),r.clear();else{ie===0&&(r.setRenderTarget(U.map),r.clear());let X=U.getViewport(ie);a.set(s.x*X.x,s.y*X.y,s.x*X.z,s.y*X.w),L.viewport(a)}i=U.getFrustum(ie),y(x,S,xe,G,W,this.type)}U.isPointLightShadow!==!0&&this.type===jo&&v(U,S),U.needsUpdate=!1}_=this.type,m.needsUpdate=!1,r.setRenderTarget(I,A,D)};function v(T,x){let S=e.update(g);f.defines.VSM_SAMPLES!==T.blurSamples&&(f.defines.VSM_SAMPLES=T.blurSamples,d.defines.VSM_SAMPLES=T.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),T.mapPass===null?T.mapPass=new di(n.x,n.y,{format:ta,type:Ci}):(T.mapPass.width!==T.map.width||T.mapPass.height!==T.map.height)&&T.mapPass.setSize(T.map.width,T.map.height),f.uniforms.shadow_pass.value=T.map.depthTexture,f.uniforms.resolution.value.set(T.map.width,T.map.height),f.uniforms.radius.value=T.radius,r.setRenderTarget(T.mapPass),r.clear(),r.renderBufferDirect(x,null,S,f,g,null),d.uniforms.shadow_pass.value=T.mapPass.texture,d.uniforms.resolution.value.set(T.map.width,T.map.height),d.uniforms.radius.value=T.radius,r.setRenderTarget(T.map),r.clear(),r.renderBufferDirect(x,null,S,d,g,null)}function M(T,x,S,I){let A=null,D=S.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(D!==void 0)A=D;else if(A=S.isPointLight===!0?l:o,r.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){let L=A.uuid,O=x.uuid,P=c[L];P===void 0&&(P={},c[L]=P);let B=P[O];B===void 0&&(B=A.clone(),P[O]=B,x.addEventListener("dispose",b)),A=B}if(A.visible=x.visible,A.wireframe=x.wireframe,I===jo?A.side=x.shadowSide!==null?x.shadowSide:x.side:A.side=x.shadowSide!==null?x.shadowSide:h[x.side],A.alphaMap=x.alphaMap,A.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,A.map=x.map,A.clipShadows=x.clipShadows,A.clippingPlanes=x.clippingPlanes,A.clipIntersection=x.clipIntersection,A.displacementMap=x.displacementMap,A.displacementScale=x.displacementScale,A.displacementBias=x.displacementBias,A.wireframeLinewidth=x.wireframeLinewidth,A.linewidth=x.linewidth,S.isPointLight===!0&&A.isMeshDistanceMaterial===!0){let L=r.properties.get(A);L.light=S}return A}function y(T,x,S,I,A,D){if(T.visible===!1)return;if(T.layers.test(A)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&D===jo)&&(!T.frustumCulled||T.intersectsFrustum(i))){T.modelViewMatrix.multiplyMatrices(S.matrixWorldInverse,T.matrixWorld);let P=e.update(T),B=T.material;if(Array.isArray(B)){let G=P.groups;for(let U=0,K=G.length;U<K;U++){let k=G[U],C=B[k.materialIndex];if(C&&C.visible){let W=M(T,C,I,D);T.onBeforeShadow(r,T,x,S,P,W,k),r.renderBufferDirect(S,null,P,W,T,k),T.onAfterShadow(r,T,x,S,P,W,k)}}}else if(B.visible){let G=M(T,B,I,D);T.onBeforeShadow(r,T,x,S,P,G,null),r.renderBufferDirect(S,null,P,G,T,null),T.onAfterShadow(r,T,x,S,P,G,null)}}let O=T.children;for(let P=0,B=O.length;P<B;P++)y(O[P],x,S,I,A,D)}function b(T){T.target.removeEventListener("dispose",b);for(let S in c){let I=c[S],A=T.target.uuid;A in I&&(I[A].dispose(),delete I[A])}}}function BA(r,e){function t(){let F=!1,se=new Zt,ne=null,Ae=new Zt(0,0,0,0);return{setMask:function(Se){ne!==Se&&!F&&(r.colorMask(Se,Se,Se,Se),ne=Se)},setLocked:function(Se){F=Se},setClear:function(Se,Re,ye,Ce,ce){ce===!0&&(Se*=Ce,Re*=Ce,ye*=Ce),se.set(Se,Re,ye,Ce),Ae.equals(se)===!1&&(r.clearColor(Se,Re,ye,Ce),Ae.copy(se))},reset:function(){F=!1,ne=null,Ae.set(-1,0,0,0)}}}function i(){let F=!1,se=!1,ne=null,Ae=null,Se=null;return{setReversed:function(Re){if(se!==Re){let ye=e.get("EXT_clip_control");Re?ye.clipControlEXT(ye.LOWER_LEFT_EXT,ye.ZERO_TO_ONE_EXT):ye.clipControlEXT(ye.LOWER_LEFT_EXT,ye.NEGATIVE_ONE_TO_ONE_EXT),se=Re;let Ce=Se;Se=null,this.setClear(Ce)}},getReversed:function(){return se},setTest:function(Re){Re?he(r.DEPTH_TEST):Te(r.DEPTH_TEST)},setMask:function(Re){ne!==Re&&!F&&(r.depthMask(Re),ne=Re)},setFunc:function(Re){if(se&&(Re=Tv[Re]),Ae!==Re){switch(Re){case ed:r.depthFunc(r.NEVER);break;case td:r.depthFunc(r.ALWAYS);break;case id:r.depthFunc(r.LESS);break;case ko:r.depthFunc(r.LEQUAL);break;case nd:r.depthFunc(r.EQUAL);break;case rd:r.depthFunc(r.GEQUAL);break;case sd:r.depthFunc(r.GREATER);break;case ad:r.depthFunc(r.NOTEQUAL);break;default:r.depthFunc(r.LEQUAL)}Ae=Re}},setLocked:function(Re){F=Re},setClear:function(Re){Se!==Re&&(Se=Re,se&&(Re=1-Re),r.clearDepth(Re))},reset:function(){F=!1,ne=null,Ae=null,Se=null,se=!1}}}function n(){let F=!1,se=null,ne=null,Ae=null,Se=null,Re=null,ye=null,Ce=null,ce=null;return{setTest:function(ae){F||(ae?he(r.STENCIL_TEST):Te(r.STENCIL_TEST))},setMask:function(ae){se!==ae&&!F&&(r.stencilMask(ae),se=ae)},setFunc:function(ae,Ie,oe){(ne!==ae||Ae!==Ie||Se!==oe)&&(r.stencilFunc(ae,Ie,oe),ne=ae,Ae=Ie,Se=oe)},setOp:function(ae,Ie,oe){(Re!==ae||ye!==Ie||Ce!==oe)&&(r.stencilOp(ae,Ie,oe),Re=ae,ye=Ie,Ce=oe)},setLocked:function(ae){F=ae},setClear:function(ae){ce!==ae&&(r.clearStencil(ae),ce=ae)},reset:function(){F=!1,se=null,ne=null,Ae=null,Se=null,Re=null,ye=null,Ce=null,ce=null}}}let s=new t,a=new i,o=new n,l={},c=new WeakMap,u={},h={},f={},d=new WeakMap,p=[],g=null,m=!1,_=null,v=null,M=null,y=null,b=null,T=null,x=null,S=new Pe(0,0,0),I=0,A=!1,D=null,L=null,O=null,P=null,B=null,G=r.getParameter(r.MAX_COMBINED_TEXTURE_IMAGE_UNITS),U=!1,K=0,k=r.getParameter(r.VERSION);k.indexOf("WebGL")!==-1?(K=parseFloat(/^WebGL (\d)/.exec(k)[1]),U=K>=1):k.indexOf("OpenGL ES")!==-1&&(K=parseFloat(/^OpenGL ES (\d)/.exec(k)[1]),U=K>=2);let C=null,W={},ie=r.getParameter(r.SCISSOR_BOX),xe=r.getParameter(r.VIEWPORT),X=new Zt().fromArray(ie),de=new Zt().fromArray(xe);function _e(F,se,ne,Ae){let Se=new Uint8Array(4),Re=r.createTexture();r.bindTexture(F,Re),r.texParameteri(F,r.TEXTURE_MIN_FILTER,r.NEAREST),r.texParameteri(F,r.TEXTURE_MAG_FILTER,r.NEAREST);for(let ye=0;ye<ne;ye++)F===r.TEXTURE_3D||F===r.TEXTURE_2D_ARRAY?r.texImage3D(se,0,r.RGBA,1,1,Ae,0,r.RGBA,r.UNSIGNED_BYTE,Se):r.texImage2D(se+ye,0,r.RGBA,1,1,0,r.RGBA,r.UNSIGNED_BYTE,Se);return Re}let me={};me[r.TEXTURE_2D]=_e(r.TEXTURE_2D,r.TEXTURE_2D,1),me[r.TEXTURE_CUBE_MAP]=_e(r.TEXTURE_CUBE_MAP,r.TEXTURE_CUBE_MAP_POSITIVE_X,6),me[r.TEXTURE_2D_ARRAY]=_e(r.TEXTURE_2D_ARRAY,r.TEXTURE_2D_ARRAY,1,1),me[r.TEXTURE_3D]=_e(r.TEXTURE_3D,r.TEXTURE_3D,1,1),s.setClear(0,0,0,1),a.setClear(1),o.setClear(0),he(r.DEPTH_TEST),a.setFunc(ko),z(!1),pe(p0),he(r.CULL_FACE),$(xs);function he(F){u[F]!==!0&&(r.enable(F),u[F]=!0)}function Te(F){u[F]!==!1&&(r.disable(F),u[F]=!1)}function it(F,se){return f[F]!==se?(r.bindFramebuffer(F,se),f[F]=se,F===r.DRAW_FRAMEBUFFER&&(f[r.FRAMEBUFFER]=se),F===r.FRAMEBUFFER&&(f[r.DRAW_FRAMEBUFFER]=se),!0):!1}function Fe(F,se){let ne=p,Ae=!1;if(F){ne=d.get(se),ne===void 0&&(ne=[],d.set(se,ne));let Se=F.textures;if(ne.length!==Se.length||ne[0]!==r.COLOR_ATTACHMENT0){for(let Re=0,ye=Se.length;Re<ye;Re++)ne[Re]=r.COLOR_ATTACHMENT0+Re;ne.length=Se.length,Ae=!0}}else ne[0]!==r.BACK&&(ne[0]=r.BACK,Ae=!0);Ae&&r.drawBuffers(ne)}function Ve(F){return g!==F?(r.useProgram(F),g=F,!0):!1}let Oe={[Ga]:r.FUNC_ADD,[Yx]:r.FUNC_SUBTRACT,[Zx]:r.FUNC_REVERSE_SUBTRACT};Oe[$x]=r.MIN,Oe[Jx]=r.MAX;let Q={[Kx]:r.ZERO,[jx]:r.ONE,[Qx]:r.SRC_COLOR,[_0]:r.SRC_ALPHA,[sv]:r.SRC_ALPHA_SATURATE,[nv]:r.DST_COLOR,[tv]:r.DST_ALPHA,[ev]:r.ONE_MINUS_SRC_COLOR,[x0]:r.ONE_MINUS_SRC_ALPHA,[rv]:r.ONE_MINUS_DST_COLOR,[iv]:r.ONE_MINUS_DST_ALPHA,[av]:r.CONSTANT_COLOR,[ov]:r.ONE_MINUS_CONSTANT_COLOR,[lv]:r.CONSTANT_ALPHA,[cv]:r.ONE_MINUS_CONSTANT_ALPHA};function $(F,se,ne,Ae,Se,Re,ye,Ce,ce,ae){if(F===xs){m===!0&&(Te(r.BLEND),m=!1);return}if(m===!1&&(he(r.BLEND),m=!0),F!==qx){if(F!==_||ae!==A){if((v!==Ga||b!==Ga)&&(r.blendEquation(r.FUNC_ADD),v=Ga,b=Ga),ae)switch(F){case Qo:r.blendFuncSeparate(r.ONE,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case Wr:r.blendFunc(r.ONE,r.ONE);break;case m0:r.blendFuncSeparate(r.ZERO,r.ONE_MINUS_SRC_COLOR,r.ZERO,r.ONE);break;case g0:r.blendFuncSeparate(r.DST_COLOR,r.ONE_MINUS_SRC_ALPHA,r.ZERO,r.ONE);break;default:st("WebGLState: Invalid blending: ",F);break}else switch(F){case Qo:r.blendFuncSeparate(r.SRC_ALPHA,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case Wr:r.blendFuncSeparate(r.SRC_ALPHA,r.ONE,r.ONE,r.ONE);break;case m0:st("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case g0:st("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:st("WebGLState: Invalid blending: ",F);break}M=null,y=null,T=null,x=null,S.set(0,0,0),I=0,_=F,A=ae}return}Se=Se||se,Re=Re||ne,ye=ye||Ae,(se!==v||Se!==b)&&(r.blendEquationSeparate(Oe[se],Oe[Se]),v=se,b=Se),(ne!==M||Ae!==y||Re!==T||ye!==x)&&(r.blendFuncSeparate(Q[ne],Q[Ae],Q[Re],Q[ye]),M=ne,y=Ae,T=Re,x=ye),(Ce.equals(S)===!1||ce!==I)&&(r.blendColor(Ce.r,Ce.g,Ce.b,ce),S.copy(Ce),I=ce),_=F,A=!1}function te(F,se){F.side===ii?Te(r.CULL_FACE):he(r.CULL_FACE);let ne=F.side===Ri;se&&(ne=!ne),z(ne),F.blending===Qo&&F.transparent===!1?$(xs):$(F.blending,F.blendEquation,F.blendSrc,F.blendDst,F.blendEquationAlpha,F.blendSrcAlpha,F.blendDstAlpha,F.blendColor,F.blendAlpha,F.premultipliedAlpha),a.setFunc(F.depthFunc),a.setTest(F.depthTest),a.setMask(F.depthWrite),s.setMask(F.colorWrite);let Ae=F.stencilWrite;o.setTest(Ae),Ae&&(o.setMask(F.stencilWriteMask),o.setFunc(F.stencilFunc,F.stencilRef,F.stencilFuncMask),o.setOp(F.stencilFail,F.stencilZFail,F.stencilZPass)),De(F.polygonOffset,F.polygonOffsetFactor,F.polygonOffsetUnits),F.alphaToCoverage===!0?he(r.SAMPLE_ALPHA_TO_COVERAGE):Te(r.SAMPLE_ALPHA_TO_COVERAGE)}function z(F){D!==F&&(F?r.frontFace(r.CW):r.frontFace(r.CCW),D=F)}function pe(F){F!==Vx?(he(r.CULL_FACE),F!==L&&(F===p0?r.cullFace(r.BACK):F===Wx?r.cullFace(r.FRONT):r.cullFace(r.FRONT_AND_BACK))):Te(r.CULL_FACE),L=F}function qe(F){F!==O&&(U&&r.lineWidth(F),O=F)}function De(F,se,ne){F?(he(r.POLYGON_OFFSET_FILL),(P!==se||B!==ne)&&(P=se,B=ne,a.getReversed()&&(se=-se,ne=-ne),r.polygonOffset(se,ne))):Te(r.POLYGON_OFFSET_FILL)}function Ge(F){F?he(r.SCISSOR_TEST):Te(r.SCISSOR_TEST)}function Qe(F){F===void 0&&(F=r.TEXTURE0+G-1),C!==F&&(r.activeTexture(F),C=F)}function tt(F,se,ne){ne===void 0&&(C===null?ne=r.TEXTURE0+G-1:ne=C);let Ae=W[ne];Ae===void 0&&(Ae={type:void 0,texture:void 0},W[ne]=Ae),(Ae.type!==F||Ae.texture!==se)&&(C!==ne&&(r.activeTexture(ne),C=ne),r.bindTexture(F,se||me[F]),Ae.type=F,Ae.texture=se)}function H(){let F=W[C];F!==void 0&&F.type!==void 0&&(r.bindTexture(F.type,null),F.type=void 0,F.texture=void 0)}function at(){try{r.compressedTexImage2D(...arguments)}catch(F){st("WebGLState:",F)}}function Ke(){try{r.compressedTexImage3D(...arguments)}catch(F){st("WebGLState:",F)}}function Je(){try{r.texSubImage2D(...arguments)}catch(F){st("WebGLState:",F)}}function j(){try{r.texSubImage3D(...arguments)}catch(F){st("WebGLState:",F)}}function we(){try{r.compressedTexSubImage2D(...arguments)}catch(F){st("WebGLState:",F)}}function fe(){try{r.compressedTexSubImage3D(...arguments)}catch(F){st("WebGLState:",F)}}function Le(){try{r.texStorage2D(...arguments)}catch(F){st("WebGLState:",F)}}function R(){try{r.texStorage3D(...arguments)}catch(F){st("WebGLState:",F)}}function E(){try{r.texImage2D(...arguments)}catch(F){st("WebGLState:",F)}}function q(){try{r.texImage3D(...arguments)}catch(F){st("WebGLState:",F)}}function ge(F){return h[F]!==void 0?h[F]:r.getParameter(F)}function le(F,se){h[F]!==se&&(r.pixelStorei(F,se),h[F]=se)}function Me(F){X.equals(F)===!1&&(r.scissor(F.x,F.y,F.z,F.w),X.copy(F))}function Ee(F){de.equals(F)===!1&&(r.viewport(F.x,F.y,F.z,F.w),de.copy(F))}function Z(F,se){let ne=c.get(se);ne===void 0&&(ne=new WeakMap,c.set(se,ne));let Ae=ne.get(F);Ae===void 0&&(Ae=r.getUniformBlockIndex(se,F.name),r.uniformBlockBinding(se,Ae,Ae),ne.set(F,Ae))}function re(F,se,ne){let Se=c.get(se).get(F);l[Se]!==ne&&(r.bindBufferBase(r.UNIFORM_BUFFER,Se,ne),l[Se]=ne)}function ve(){r.disable(r.BLEND),r.disable(r.CULL_FACE),r.disable(r.DEPTH_TEST),r.disable(r.POLYGON_OFFSET_FILL),r.disable(r.SCISSOR_TEST),r.disable(r.STENCIL_TEST),r.disable(r.SAMPLE_ALPHA_TO_COVERAGE),r.blendEquation(r.FUNC_ADD),r.blendFunc(r.ONE,r.ZERO),r.blendFuncSeparate(r.ONE,r.ZERO,r.ONE,r.ZERO),r.blendColor(0,0,0,0),r.colorMask(!0,!0,!0,!0),r.clearColor(0,0,0,0),r.depthMask(!0),r.depthFunc(r.LESS),a.setReversed(!1),r.clearDepth(1),r.stencilMask(4294967295),r.stencilFunc(r.ALWAYS,0,4294967295),r.stencilOp(r.KEEP,r.KEEP,r.KEEP),r.clearStencil(0),r.cullFace(r.BACK),r.frontFace(r.CCW),r.polygonOffset(0,0),r.activeTexture(r.TEXTURE0),r.bindFramebuffer(r.FRAMEBUFFER,null),r.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),r.bindFramebuffer(r.READ_FRAMEBUFFER,null),r.useProgram(null),r.lineWidth(1),r.scissor(0,0,r.canvas.width,r.canvas.height),r.viewport(0,0,r.canvas.width,r.canvas.height),r.pixelStorei(r.PACK_ALIGNMENT,4),r.pixelStorei(r.UNPACK_ALIGNMENT,4),r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,!1),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,r.BROWSER_DEFAULT_WEBGL),r.pixelStorei(r.PACK_ROW_LENGTH,0),r.pixelStorei(r.PACK_SKIP_PIXELS,0),r.pixelStorei(r.PACK_SKIP_ROWS,0),r.pixelStorei(r.UNPACK_ROW_LENGTH,0),r.pixelStorei(r.UNPACK_IMAGE_HEIGHT,0),r.pixelStorei(r.UNPACK_SKIP_PIXELS,0),r.pixelStorei(r.UNPACK_SKIP_ROWS,0),r.pixelStorei(r.UNPACK_SKIP_IMAGES,0),u={},h={},C=null,W={},f={},l={},d=new WeakMap,p=[],g=null,m=!1,_=null,v=null,M=null,y=null,b=null,T=null,x=null,S=new Pe(0,0,0),I=0,A=!1,D=null,L=null,O=null,P=null,B=null,X.set(0,0,r.canvas.width,r.canvas.height),de.set(0,0,r.canvas.width,r.canvas.height),s.reset(),a.reset(),o.reset()}return{buffers:{color:s,depth:a,stencil:o},enable:he,disable:Te,bindFramebuffer:it,drawBuffers:Fe,useProgram:Ve,setBlending:$,setMaterial:te,setFlipSided:z,setCullFace:pe,setLineWidth:qe,setPolygonOffset:De,setScissorTest:Ge,activeTexture:Qe,bindTexture:tt,unbindTexture:H,compressedTexImage2D:at,compressedTexImage3D:Ke,texImage2D:E,texImage3D:q,pixelStorei:le,getParameter:ge,updateUBOMapping:Z,uniformBlockBinding:re,texStorage2D:Le,texStorage3D:R,texSubImage2D:Je,texSubImage3D:j,compressedTexSubImage2D:we,compressedTexSubImage3D:fe,scissor:Me,viewport:Ee,reset:ve}}function zA(r,e,t,i,n,s,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ue,u=new WeakMap,h=new Set,f,d=new WeakMap,p=new Set,g=new FinalizationRegistry(R=>p.delete(R)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function _(R,E){return m?new OffscreenCanvas(R,E):gc("canvas")}function v(R,E,q){let ge=1,le=Le(R);if((le.width>q||le.height>q)&&(ge=q/Math.max(le.width,le.height)),ge<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){let Me=Math.floor(ge*le.width),Ee=Math.floor(ge*le.height);f===void 0&&(f=_(Me,Ee));let Z=E?_(Me,Ee):f;return Z.width=Me,Z.height=Ee,Z.getContext("2d").drawImage(R,0,0,Me,Ee),rt("WebGLRenderer: Texture has been resized from ("+le.width+"x"+le.height+") to ("+Me+"x"+Ee+")."),Z}else return"data"in R&&rt("WebGLRenderer: Image in DataTexture is too big ("+le.width+"x"+le.height+")."),R;return R}function M(R){return R.generateMipmaps}function y(R){r.generateMipmap(R)}function b(R){return R.isWebGLCubeRenderTarget?r.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?r.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?r.TEXTURE_2D_ARRAY:r.TEXTURE_2D}function T(R,E,q,ge,le,Me=!1){if(R!==null){if(r[R]!==void 0)return r[R];rt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let Ee;ge&&(Ee=e.get("EXT_texture_norm16"),Ee||rt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let Z=E;if(E===r.RED&&(q===r.FLOAT&&(Z=r.R32F),q===r.HALF_FLOAT&&(Z=r.R16F),q===r.UNSIGNED_BYTE&&(Z=r.R8),q===r.UNSIGNED_SHORT&&Ee&&(Z=Ee.R16_EXT),q===r.SHORT&&Ee&&(Z=Ee.R16_SNORM_EXT)),E===r.RED_INTEGER&&(q===r.UNSIGNED_BYTE&&(Z=r.R8UI),q===r.UNSIGNED_SHORT&&(Z=r.R16UI),q===r.UNSIGNED_INT&&(Z=r.R32UI),q===r.BYTE&&(Z=r.R8I),q===r.SHORT&&(Z=r.R16I),q===r.INT&&(Z=r.R32I)),E===r.RG&&(q===r.FLOAT&&(Z=r.RG32F),q===r.HALF_FLOAT&&(Z=r.RG16F),q===r.UNSIGNED_BYTE&&(Z=r.RG8),q===r.UNSIGNED_SHORT&&Ee&&(Z=Ee.RG16_EXT),q===r.SHORT&&Ee&&(Z=Ee.RG16_SNORM_EXT)),E===r.RG_INTEGER&&(q===r.UNSIGNED_BYTE&&(Z=r.RG8UI),q===r.UNSIGNED_SHORT&&(Z=r.RG16UI),q===r.UNSIGNED_INT&&(Z=r.RG32UI),q===r.BYTE&&(Z=r.RG8I),q===r.SHORT&&(Z=r.RG16I),q===r.INT&&(Z=r.RG32I)),E===r.RGB_INTEGER&&(q===r.UNSIGNED_BYTE&&(Z=r.RGB8UI),q===r.UNSIGNED_SHORT&&(Z=r.RGB16UI),q===r.UNSIGNED_INT&&(Z=r.RGB32UI),q===r.BYTE&&(Z=r.RGB8I),q===r.SHORT&&(Z=r.RGB16I),q===r.INT&&(Z=r.RGB32I)),E===r.RGBA_INTEGER&&(q===r.UNSIGNED_BYTE&&(Z=r.RGBA8UI),q===r.UNSIGNED_SHORT&&(Z=r.RGBA16UI),q===r.UNSIGNED_INT&&(Z=r.RGBA32UI),q===r.BYTE&&(Z=r.RGBA8I),q===r.SHORT&&(Z=r.RGBA16I),q===r.INT&&(Z=r.RGBA32I)),E===r.RGB&&(q===r.UNSIGNED_SHORT&&Ee&&(Z=Ee.RGB16_EXT),q===r.SHORT&&Ee&&(Z=Ee.RGB16_SNORM_EXT),q===r.UNSIGNED_INT_5_9_9_9_REV&&(Z=r.RGB9_E5),q===r.UNSIGNED_INT_10F_11F_11F_REV&&(Z=r.R11F_G11F_B10F)),E===r.RGBA){let re=Me?mc:St.getTransfer(le);q===r.FLOAT&&(Z=r.RGBA32F),q===r.HALF_FLOAT&&(Z=r.RGBA16F),q===r.UNSIGNED_BYTE&&(Z=re===Pt?r.SRGB8_ALPHA8:r.RGBA8),q===r.UNSIGNED_SHORT&&Ee&&(Z=Ee.RGBA16_EXT),q===r.SHORT&&Ee&&(Z=Ee.RGBA16_SNORM_EXT),q===r.UNSIGNED_SHORT_4_4_4_4&&(Z=r.RGBA4),q===r.UNSIGNED_SHORT_5_5_5_1&&(Z=r.RGB5_A1)}return(Z===r.R16F||Z===r.R32F||Z===r.RG16F||Z===r.RG32F||Z===r.RGBA16F||Z===r.RGBA32F)&&e.get("EXT_color_buffer_float"),Z}function x(R,E){let q;return R?E===null||E===Pr||E===Xa?q=r.DEPTH24_STENCIL8:E===mr?q=r.DEPTH32F_STENCIL8:E===tl&&(q=r.DEPTH24_STENCIL8,rt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):E===null||E===Pr||E===Xa?q=r.DEPTH_COMPONENT24:E===mr?q=r.DEPTH_COMPONENT32F:E===tl&&(q=r.DEPTH_COMPONENT16),q}function S(R,E){return M(R)===!0||R.isFramebufferTexture&&R.minFilter!==Oi&&R.minFilter!==Mn?Math.log2(Math.max(E.width,E.height))+1:R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?E.mipmaps.length:1}function I(R){let E=new WeakRef(R);i.get(R).__ref=E,p.add(E),g.register(R,E,E)}function A(R){let E=i.get(R).__ref;E!==void 0&&(p.delete(E),g.unregister(E))}function D(R){O(R.target)}function L(R){P(R.target)}function O(R){R.removeEventListener("dispose",D),A(R),G(R),R.isVideoTexture&&u.delete(R),R.isHTMLTexture&&h.delete(R)}function P(R){R.removeEventListener("dispose",L),A(R),K(R)}function B(){for(let R of p){let E=R.deref();E!==void 0&&(E.isRenderTarget===!0?P(E):O(E))}p.clear(),h.clear()}function G(R){let E=i.get(R);if(E.__webglInit===void 0)return;let q=R.source,ge=d.get(q);if(ge){let le=ge[E.__cacheKey];le.usedTimes--,le.usedTimes===0&&U(R),Object.keys(ge).length===0&&d.delete(q)}i.remove(R)}function U(R){let E=i.get(R);r.deleteTexture(E.__webglTexture);let q=R.source,ge=d.get(q);delete ge[E.__cacheKey],a.memory.textures--}function K(R){let E=i.get(R);E.__depthDisposeCallback&&E.__depthDisposeCallback();let q=R.depthTexture;if(q&&q.renderTarget===R&&O(q),R.isWebGLCubeRenderTarget)for(let le=0;le<6;le++){if(Array.isArray(E.__webglFramebuffer[le]))for(let Me=0;Me<E.__webglFramebuffer[le].length;Me++)r.deleteFramebuffer(E.__webglFramebuffer[le][Me]);else r.deleteFramebuffer(E.__webglFramebuffer[le]);E.__webglDepthbuffer&&r.deleteRenderbuffer(E.__webglDepthbuffer[le])}else{if(Array.isArray(E.__webglFramebuffer))for(let le=0;le<E.__webglFramebuffer.length;le++)r.deleteFramebuffer(E.__webglFramebuffer[le]);else r.deleteFramebuffer(E.__webglFramebuffer);if(E.__webglDepthbuffer&&r.deleteRenderbuffer(E.__webglDepthbuffer),E.__webglMultisampledFramebuffer&&r.deleteFramebuffer(E.__webglMultisampledFramebuffer),E.__webglColorRenderbuffer)for(let le=0;le<E.__webglColorRenderbuffer.length;le++)E.__webglColorRenderbuffer[le]&&r.deleteRenderbuffer(E.__webglColorRenderbuffer[le]);E.__webglDepthRenderbuffer&&r.deleteRenderbuffer(E.__webglDepthRenderbuffer)}let ge=R.textures;for(let le=0,Me=ge.length;le<Me;le++){let Ee=i.get(ge[le]);Ee.__webglTexture&&(r.deleteTexture(Ee.__webglTexture),a.memory.textures--),i.remove(ge[le])}i.remove(R)}let k=0;function C(){k=0}function W(){return k}function ie(R){k=R}function xe(){let R=k;return R>=n.maxTextures&&rt("WebGLTextures: Trying to use "+(R+1)+" texture units while this GPU supports only "+n.maxTextures),k+=1,R}function X(R){let E=[];return E.push(R.wrapS),E.push(R.wrapT),E.push(R.wrapR||0),E.push(R.magFilter),E.push(R.minFilter),E.push(R.anisotropy),E.push(R.internalFormat),E.push(R.format),E.push(R.type),E.push(R.generateMipmaps),E.push(R.mipmapsAutoUpdate),E.push(R.premultiplyAlpha),E.push(R.flipY),E.push(R.unpackAlignment),E.push(R.colorSpace),E.join()}function de(R,E){let q=i.get(R);if(R.isVideoTexture&&we(R),R.isRenderTargetTexture===!1&&R.isExternalTexture!==!0&&R.version>0&&q.__version!==R.version){let ge=R.image;if(ge===null)rt("WebGLRenderer: Texture marked for update but no image data found.");else if(ge.complete===!1)rt("WebGLRenderer: Texture marked for update but image is incomplete");else{te(q,R,E);return}}else R.isExternalTexture&&(q.__webglTexture=R.sourceTexture?R.sourceTexture:null);t.bindTexture(r.TEXTURE_2D,q.__webglTexture,r.TEXTURE0+E)}function _e(R,E){let q=i.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&q.__version!==R.version){te(q,R,E);return}else R.isExternalTexture&&(q.__webglTexture=R.sourceTexture?R.sourceTexture:null);t.bindTexture(r.TEXTURE_2D_ARRAY,q.__webglTexture,r.TEXTURE0+E)}function me(R,E){let q=i.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&q.__version!==R.version){te(q,R,E);return}t.bindTexture(r.TEXTURE_3D,q.__webglTexture,r.TEXTURE0+E)}function he(R,E){let q=i.get(R);if(R.version>0&&q.__version!==R.version){z(q,R,E);return}t.bindTexture(r.TEXTURE_CUBE_MAP,q.__webglTexture,r.TEXTURE0+E)}let Te={[Ho]:r.REPEAT,[fr]:r.CLAMP_TO_EDGE,[od]:r.MIRRORED_REPEAT},it={[Oi]:r.NEAREST,[dv]:r.NEAREST_MIPMAP_NEAREST,[jc]:r.NEAREST_MIPMAP_LINEAR,[Mn]:r.LINEAR,[Bd]:r.LINEAR_MIPMAP_NEAREST,[vs]:r.LINEAR_MIPMAP_LINEAR},Fe={[gv]:r.NEVER,[R0]:r.ALWAYS,[_v]:r.LESS,[w0]:r.LEQUAL,[xv]:r.EQUAL,[A0]:r.GEQUAL,[vv]:r.GREATER,[yv]:r.NOTEQUAL};function Ve(R,E){if(E.type===mr&&e.has("OES_texture_float_linear")===!1&&(E.magFilter===Mn||E.magFilter===Bd||E.magFilter===jc||E.magFilter===vs||E.minFilter===Mn||E.minFilter===Bd||E.minFilter===jc||E.minFilter===vs)&&rt("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),r.texParameteri(R,r.TEXTURE_WRAP_S,Te[E.wrapS]),r.texParameteri(R,r.TEXTURE_WRAP_T,Te[E.wrapT]),(R===r.TEXTURE_3D||R===r.TEXTURE_2D_ARRAY)&&r.texParameteri(R,r.TEXTURE_WRAP_R,Te[E.wrapR]),r.texParameteri(R,r.TEXTURE_MAG_FILTER,it[E.magFilter]),r.texParameteri(R,r.TEXTURE_MIN_FILTER,it[E.minFilter]),E.compareFunction&&(r.texParameteri(R,r.TEXTURE_COMPARE_MODE,r.COMPARE_REF_TO_TEXTURE),r.texParameteri(R,r.TEXTURE_COMPARE_FUNC,Fe[E.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(E.magFilter===Oi||E.minFilter!==jc&&E.minFilter!==vs||E.type===mr&&e.has("OES_texture_float_linear")===!1)return;if(E.anisotropy>1||i.get(E).__currentAnisotropy){let q=e.get("EXT_texture_filter_anisotropic");r.texParameterf(R,q.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,n.getMaxAnisotropy())),i.get(E).__currentAnisotropy=E.anisotropy}}}function Oe(R,E){let q=!1;R.__webglInit===void 0&&(R.__webglInit=!0,E.addEventListener("dispose",D),I(E));let ge=E.source,le=d.get(ge);le===void 0&&(le={},d.set(ge,le));let Me=X(E);if(Me!==R.__cacheKey){le[Me]===void 0&&(le[Me]={texture:r.createTexture(),usedTimes:0},a.memory.textures++,q=!0),le[Me].usedTimes++;let Ee=le[R.__cacheKey];Ee!==void 0&&(le[R.__cacheKey].usedTimes--,Ee.usedTimes===0&&U(E)),R.__cacheKey=Me,R.__webglTexture=le[Me].texture}return q}function Q(R,E,q){return Math.floor(Math.floor(R/q)/E)}function $(R,E,q,ge){let Me=R.updateRanges;if(Me.length===0)t.texSubImage2D(r.TEXTURE_2D,0,0,0,E.width,E.height,q,ge,E.data);else{Me.sort((F,se)=>F.start-se.start);let Ee=0;for(let F=1;F<Me.length;F++){let se=Me[Ee],ne=Me[F],Ae=se.start+se.count,Se=Q(ne.start,E.width,4),Re=Q(se.start,E.width,4);ne.start<=Ae+1&&Se===Re&&Q(ne.start+ne.count-1,E.width,4)===Se?se.count=Math.max(se.count,ne.start+ne.count-se.start):(++Ee,Me[Ee]=ne)}Me.length=Ee+1;let Z=t.getParameter(r.UNPACK_ROW_LENGTH),re=t.getParameter(r.UNPACK_SKIP_PIXELS),ve=t.getParameter(r.UNPACK_SKIP_ROWS);t.pixelStorei(r.UNPACK_ROW_LENGTH,E.width);for(let F=0,se=Me.length;F<se;F++){let ne=Me[F],Ae=Math.floor(ne.start/4),Se=Math.ceil(ne.count/4),Re=Ae%E.width,ye=Math.floor(Ae/E.width),Ce=Se,ce=1;t.pixelStorei(r.UNPACK_SKIP_PIXELS,Re),t.pixelStorei(r.UNPACK_SKIP_ROWS,ye),t.texSubImage2D(r.TEXTURE_2D,0,Re,ye,Ce,ce,q,ge,E.data)}R.clearUpdateRanges(),t.pixelStorei(r.UNPACK_ROW_LENGTH,Z),t.pixelStorei(r.UNPACK_SKIP_PIXELS,re),t.pixelStorei(r.UNPACK_SKIP_ROWS,ve)}}function te(R,E,q){let ge=r.TEXTURE_2D;(E.isDataArrayTexture||E.isCompressedArrayTexture)&&(ge=r.TEXTURE_2D_ARRAY),E.isData3DTexture&&(ge=r.TEXTURE_3D);let le=Oe(R,E),Me=E.source;t.bindTexture(ge,R.__webglTexture,r.TEXTURE0+q);let Ee=i.get(Me);if(Me.version!==Ee.__version||le===!0){if(t.activeTexture(r.TEXTURE0+q),(typeof ImageBitmap<"u"&&E.image instanceof ImageBitmap)===!1){let ce=St.getPrimaries(St.workingColorSpace),ae=E.colorSpace===Ms?null:St.getPrimaries(E.colorSpace),Ie=E.colorSpace===Ms||ce===ae?r.NONE:r.BROWSER_DEFAULT_WEBGL;t.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,E.flipY),t.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),t.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ie)}t.pixelStorei(r.UNPACK_ALIGNMENT,E.unpackAlignment);let re=v(E.image,!1,n.maxTextureSize);re=fe(E,re);let ve=s.convert(E.format,E.colorSpace),F=s.convert(E.type),se=T(E.internalFormat,ve,F,E.normalized,E.colorSpace,E.isVideoTexture);Ve(ge,E);let ne,Ae=E.mipmaps,Se=E.isVideoTexture!==!0,Re=Ee.__version===void 0||le===!0,ye=Me.dataReady,Ce=S(E,re);if(E.isDepthTexture)se=x(E.format===ys,E.type),Re&&(Se?t.texStorage2D(r.TEXTURE_2D,1,se,re.width,re.height):t.texImage2D(r.TEXTURE_2D,0,se,re.width,re.height,0,ve,F,null));else if(E.isDataTexture)if(Ae.length>0){Se&&Re&&t.texStorage2D(r.TEXTURE_2D,Ce,se,Ae[0].width,Ae[0].height);for(let ce=0,ae=Ae.length;ce<ae;ce++)ne=Ae[ce],Se?ye&&t.texSubImage2D(r.TEXTURE_2D,ce,0,0,ne.width,ne.height,ve,F,ne.data):t.texImage2D(r.TEXTURE_2D,ce,se,ne.width,ne.height,0,ve,F,ne.data);E.generateMipmaps=!1}else Se?(Re&&t.texStorage2D(r.TEXTURE_2D,Ce,se,re.width,re.height),ye&&$(E,re,ve,F)):t.texImage2D(r.TEXTURE_2D,0,se,re.width,re.height,0,ve,F,re.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){Se&&Re&&t.texStorage3D(r.TEXTURE_2D_ARRAY,Ce,se,Ae[0].width,Ae[0].height,re.depth);for(let ce=0,ae=Ae.length;ce<ae;ce++)if(ne=Ae[ce],E.format!==Ir)if(ve!==null)if(Se){if(ye)if(E.layerUpdates.size>0){let Ie=F0(ne.width,ne.height,E.format,E.type);for(let oe of E.layerUpdates){let ke=ne.data.subarray(oe*Ie/ne.data.BYTES_PER_ELEMENT,(oe+1)*Ie/ne.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,ce,0,0,oe,ne.width,ne.height,1,ve,ke)}}else t.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,ce,0,0,0,ne.width,ne.height,re.depth,ve,ne.data)}else t.compressedTexImage3D(r.TEXTURE_2D_ARRAY,ce,se,ne.width,ne.height,re.depth,0,ne.data,0,0);else rt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Se?ye&&t.texSubImage3D(r.TEXTURE_2D_ARRAY,ce,0,0,0,ne.width,ne.height,re.depth,ve,F,ne.data):t.texImage3D(r.TEXTURE_2D_ARRAY,ce,se,ne.width,ne.height,re.depth,0,ve,F,ne.data);E.layerUpdates.size>0&&E.clearLayerUpdates()}else{Se&&Re&&t.texStorage2D(r.TEXTURE_2D,Ce,se,Ae[0].width,Ae[0].height);for(let ce=0,ae=Ae.length;ce<ae;ce++)ne=Ae[ce],E.format!==Ir?ve!==null?Se?ye&&t.compressedTexSubImage2D(r.TEXTURE_2D,ce,0,0,ne.width,ne.height,ve,ne.data):t.compressedTexImage2D(r.TEXTURE_2D,ce,se,ne.width,ne.height,0,ne.data):rt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Se?ye&&t.texSubImage2D(r.TEXTURE_2D,ce,0,0,ne.width,ne.height,ve,F,ne.data):t.texImage2D(r.TEXTURE_2D,ce,se,ne.width,ne.height,0,ve,F,ne.data)}else if(E.isDataArrayTexture)if(Se){if(Re&&t.texStorage3D(r.TEXTURE_2D_ARRAY,Ce,se,re.width,re.height,re.depth),ye)if(E.layerUpdates.size>0){let ce=F0(re.width,re.height,E.format,E.type);for(let ae of E.layerUpdates){let Ie=re.data.subarray(ae*ce/re.data.BYTES_PER_ELEMENT,(ae+1)*ce/re.data.BYTES_PER_ELEMENT);t.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,ae,re.width,re.height,1,ve,F,Ie)}E.clearLayerUpdates()}else t.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,0,re.width,re.height,re.depth,ve,F,re.data)}else t.texImage3D(r.TEXTURE_2D_ARRAY,0,se,re.width,re.height,re.depth,0,ve,F,re.data);else if(E.isData3DTexture)Se?(Re&&t.texStorage3D(r.TEXTURE_3D,Ce,se,re.width,re.height,re.depth),ye&&t.texSubImage3D(r.TEXTURE_3D,0,0,0,0,re.width,re.height,re.depth,ve,F,re.data)):t.texImage3D(r.TEXTURE_3D,0,se,re.width,re.height,re.depth,0,ve,F,re.data);else if(E.isFramebufferTexture){if(Re)if(Se)t.texStorage2D(r.TEXTURE_2D,Ce,se,re.width,re.height);else{let ce=re.width,ae=re.height;for(let Ie=0;Ie<Ce;Ie++)t.texImage2D(r.TEXTURE_2D,Ie,se,ce,ae,0,ve,F,null),ce>>=1,ae>>=1}}else if(E.isHTMLTexture){if("texElementImage2D"in r){let ce=r.canvas;if(ce.hasAttribute("layoutsubtree")||ce.setAttribute("layoutsubtree","true"),re.parentNode!==ce){ce.appendChild(re),h.add(E),ce.onpaint=ae=>{let Ie=ae.changedElements;for(let oe of h)Ie.includes(oe.image)&&(oe.needsUpdate=!0)},ce.requestPaint();return}if(r.texElementImage2D.length===3)r.texElementImage2D(r.TEXTURE_2D,r.RGBA8,re);else{let Ie=r.RGBA,oe=r.RGBA,ke=r.UNSIGNED_BYTE;r.texElementImage2D(r.TEXTURE_2D,0,Ie,oe,ke,re)}r.texParameteri(r.TEXTURE_2D,r.TEXTURE_MIN_FILTER,r.LINEAR),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_WRAP_S,r.CLAMP_TO_EDGE),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_WRAP_T,r.CLAMP_TO_EDGE)}}else if(Ae.length>0){if(Se&&Re){let ce=Le(Ae[0]);t.texStorage2D(r.TEXTURE_2D,Ce,se,ce.width,ce.height)}for(let ce=0,ae=Ae.length;ce<ae;ce++)ne=Ae[ce],Se?ye&&t.texSubImage2D(r.TEXTURE_2D,ce,0,0,ve,F,ne):t.texImage2D(r.TEXTURE_2D,ce,se,ve,F,ne);E.generateMipmaps=!1}else if(Se){if(Re){let ce=Le(re);t.texStorage2D(r.TEXTURE_2D,Ce,se,ce.width,ce.height)}ye&&t.texSubImage2D(r.TEXTURE_2D,0,0,0,ve,F,re)}else t.texImage2D(r.TEXTURE_2D,0,se,ve,F,re);M(E)&&E.mipmapsAutoUpdate===!0&&y(ge),Ee.__version=Me.version,E.onUpdate&&E.onUpdate(E)}R.__version=E.version}function z(R,E,q){if(E.image.length!==6)return;let ge=Oe(R,E),le=E.source;t.bindTexture(r.TEXTURE_CUBE_MAP,R.__webglTexture,r.TEXTURE0+q);let Me=i.get(le);if(le.version!==Me.__version||ge===!0){t.activeTexture(r.TEXTURE0+q);let Ee=St.getPrimaries(St.workingColorSpace),Z=E.colorSpace===Ms?null:St.getPrimaries(E.colorSpace),re=E.colorSpace===Ms||Ee===Z?r.NONE:r.BROWSER_DEFAULT_WEBGL;t.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,E.flipY),t.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),t.pixelStorei(r.UNPACK_ALIGNMENT,E.unpackAlignment),t.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,re);let ve=E.isCompressedTexture||E.image[0].isCompressedTexture,F=E.image[0]&&E.image[0].isDataTexture,se=[];for(let oe=0;oe<6;oe++)!ve&&!F?se[oe]=v(E.image[oe],!0,n.maxCubemapSize):se[oe]=F?E.image[oe].image:E.image[oe],se[oe]=fe(E,se[oe]);let ne=se[0],Ae=s.convert(E.format,E.colorSpace),Se=s.convert(E.type),Re=T(E.internalFormat,Ae,Se,E.normalized,E.colorSpace),ye=E.isVideoTexture!==!0,Ce=Me.__version===void 0||ge===!0,ce=le.dataReady,ae=S(E,ne);Ve(r.TEXTURE_CUBE_MAP,E);let Ie;if(E.isDepthTexture){if(Re=x(E.format===ys,E.type),Ce)if(ye)t.texStorage2D(r.TEXTURE_CUBE_MAP,1,Re,ne.width,ne.height);else for(let oe=0;oe<6;oe++)t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+oe,0,Re,ne.width,ne.height,0,Ae,Se,null)}else if(ve){ye&&Ce&&t.texStorage2D(r.TEXTURE_CUBE_MAP,ae,Re,ne.width,ne.height);for(let oe=0;oe<6;oe++){Ie=se[oe].mipmaps;for(let ke=0;ke<Ie.length;ke++){let Tt=Ie[ke];E.format!==Ir?Ae!==null?ye?ce&&t.compressedTexSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+oe,ke,0,0,Tt.width,Tt.height,Ae,Tt.data):t.compressedTexImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+oe,ke,Re,Tt.width,Tt.height,0,Tt.data):rt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):ye?ce&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+oe,ke,0,0,Tt.width,Tt.height,Ae,Se,Tt.data):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+oe,ke,Re,Tt.width,Tt.height,0,Ae,Se,Tt.data)}}}else{if(Ie=E.mipmaps,ye&&Ce){Ie.length>0&&ae++;let oe=Le(se[0]);t.texStorage2D(r.TEXTURE_CUBE_MAP,ae,Re,oe.width,oe.height)}for(let oe=0;oe<6;oe++)if(F){ye?ce&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+oe,0,0,0,se[oe].width,se[oe].height,Ae,Se,se[oe].data):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+oe,0,Re,se[oe].width,se[oe].height,0,Ae,Se,se[oe].data);for(let ke=0;ke<Ie.length;ke++){let lt=Ie[ke].image[oe].image;ye?ce&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+oe,ke+1,0,0,lt.width,lt.height,Ae,Se,lt.data):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+oe,ke+1,Re,lt.width,lt.height,0,Ae,Se,lt.data)}}else{ye?ce&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+oe,0,0,0,Ae,Se,se[oe]):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+oe,0,Re,Ae,Se,se[oe]);for(let ke=0;ke<Ie.length;ke++){let Tt=Ie[ke];ye?ce&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+oe,ke+1,0,0,Ae,Se,Tt.image[oe]):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+oe,ke+1,Re,Ae,Se,Tt.image[oe])}}}M(E)&&E.mipmapsAutoUpdate===!0&&y(r.TEXTURE_CUBE_MAP),Me.__version=le.version,E.onUpdate&&E.onUpdate(E)}R.__version=E.version}function pe(R,E,q,ge,le,Me){let Ee=s.convert(q.format,q.colorSpace),Z=s.convert(q.type),re=T(q.internalFormat,Ee,Z,q.normalized,q.colorSpace),ve=i.get(E),F=i.get(q);if(F.__renderTarget=E,!ve.__hasExternalTextures){let se=Math.max(1,E.width>>Me),ne=Math.max(1,E.height>>Me);le===r.TEXTURE_3D||le===r.TEXTURE_2D_ARRAY?t.texImage3D(le,Me,re,se,ne,E.depth,0,Ee,Z,null):t.texImage2D(le,Me,re,se,ne,0,Ee,Z,null)}t.bindFramebuffer(r.FRAMEBUFFER,R),j(E)?o.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,ge,le,F.__webglTexture,0,Je(E)):(le===r.TEXTURE_2D||le>=r.TEXTURE_CUBE_MAP_POSITIVE_X&&le<=r.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&r.framebufferTexture2D(r.FRAMEBUFFER,ge,le,F.__webglTexture,Me),t.bindFramebuffer(r.FRAMEBUFFER,null)}function qe(R,E,q){if(r.bindRenderbuffer(r.RENDERBUFFER,R),E.depthBuffer){let ge=E.depthTexture,le=ge&&ge.isDepthTexture?ge.type:null,Me=x(E.stencilBuffer,le),Ee=E.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;j(E)?o.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,Je(E),Me,E.width,E.height):q?r.renderbufferStorageMultisample(r.RENDERBUFFER,Je(E),Me,E.width,E.height):r.renderbufferStorage(r.RENDERBUFFER,Me,E.width,E.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,Ee,r.RENDERBUFFER,R)}else{let ge=E.textures;for(let le=0;le<ge.length;le++){let Me=ge[le],Ee=s.convert(Me.format,Me.colorSpace),Z=s.convert(Me.type),re=T(Me.internalFormat,Ee,Z,Me.normalized,Me.colorSpace);j(E)?o.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,Je(E),re,E.width,E.height):q?r.renderbufferStorageMultisample(r.RENDERBUFFER,Je(E),re,E.width,E.height):r.renderbufferStorage(r.RENDERBUFFER,re,E.width,E.height)}}r.bindRenderbuffer(r.RENDERBUFFER,null)}function De(R,E,q){let ge=E.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(r.FRAMEBUFFER,R),!(E.depthTexture&&E.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let le=i.get(E.depthTexture);le.__renderTarget=E;let Me=ge?E.depthTexture.image[0]:E.depthTexture.image;(!le.__webglTexture||Me.width!==E.width||Me.height!==E.height)&&(Me.width=E.width,Me.height=E.height,E.depthTexture.needsUpdate=!0),ge?he(E.depthTexture,0):de(E.depthTexture,0);let Ee=le.__webglTexture,Z=Je(E),re=ge?r.TEXTURE_CUBE_MAP_POSITIVE_X+q:r.TEXTURE_2D,ve=E.depthTexture.format===ys?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;if(E.depthTexture.format===fs)j(E)?o.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,ve,re,Ee,0,Z):r.framebufferTexture2D(r.FRAMEBUFFER,ve,re,Ee,0);else if(E.depthTexture.format===ys)j(E)?o.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,ve,re,Ee,0,Z):r.framebufferTexture2D(r.FRAMEBUFFER,ve,re,Ee,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Ge(R){let E=i.get(R),q=R.isWebGLCubeRenderTarget===!0;if(E.__boundDepthTexture!==R.depthTexture){let ge=R.depthTexture;if(E.__depthDisposeCallback&&E.__depthDisposeCallback(),ge){let le=()=>{delete E.__boundDepthTexture,delete E.__depthDisposeCallback,ge.removeEventListener("dispose",le)};ge.addEventListener("dispose",le),E.__depthDisposeCallback=le}E.__boundDepthTexture=ge}if(R.depthTexture&&!E.__autoAllocateDepthBuffer)if(q)for(let ge=0;ge<6;ge++)De(E.__webglFramebuffer[ge],R,ge);else R.texture.mipmaps.length>0?De(E.__webglFramebuffer[0],R,0):De(E.__webglFramebuffer,R,0);else if(q){E.__webglDepthbuffer=[];for(let ge=0;ge<6;ge++)if(t.bindFramebuffer(r.FRAMEBUFFER,E.__webglFramebuffer[ge]),E.__webglDepthbuffer[ge]===void 0)E.__webglDepthbuffer[ge]=r.createRenderbuffer(),qe(E.__webglDepthbuffer[ge],R,!1);else{let le=R.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,Me=E.__webglDepthbuffer[ge];r.bindRenderbuffer(r.RENDERBUFFER,Me),r.framebufferRenderbuffer(r.FRAMEBUFFER,le,r.RENDERBUFFER,Me)}}else if(R.texture.mipmaps.length>0?t.bindFramebuffer(r.FRAMEBUFFER,E.__webglFramebuffer[0]):t.bindFramebuffer(r.FRAMEBUFFER,E.__webglFramebuffer),E.__webglDepthbuffer===void 0)E.__webglDepthbuffer=r.createRenderbuffer(),qe(E.__webglDepthbuffer,R,!1);else{let le=R.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,Me=E.__webglDepthbuffer;r.bindRenderbuffer(r.RENDERBUFFER,Me),r.framebufferRenderbuffer(r.FRAMEBUFFER,le,r.RENDERBUFFER,Me)}t.bindFramebuffer(r.FRAMEBUFFER,null)}function Qe(R,E,q){let ge=i.get(R);E!==void 0&&pe(ge.__webglFramebuffer,R,R.texture,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,0),q!==void 0&&Ge(R)}function tt(R){let E=R.texture,q=i.get(R),ge=i.get(E);R.addEventListener("dispose",L),I(R);let le=R.textures,Me=R.isWebGLCubeRenderTarget===!0,Ee=le.length>1;if(Ee||(ge.__webglTexture===void 0&&(ge.__webglTexture=r.createTexture()),ge.__version=E.version,a.memory.textures++),Me){q.__webglFramebuffer=[];for(let Z=0;Z<6;Z++)if(E.mipmaps.length>0){q.__webglFramebuffer[Z]=[];for(let re=0;re<E.mipmaps.length;re++)q.__webglFramebuffer[Z][re]=r.createFramebuffer()}else q.__webglFramebuffer[Z]=r.createFramebuffer()}else{if(E.mipmaps.length>0){q.__webglFramebuffer=[];for(let Z=0;Z<E.mipmaps.length;Z++)q.__webglFramebuffer[Z]=r.createFramebuffer()}else q.__webglFramebuffer=r.createFramebuffer();if(Ee)for(let Z=0,re=le.length;Z<re;Z++){let ve=i.get(le[Z]);ve.__webglTexture===void 0&&(ve.__webglTexture=r.createTexture(),a.memory.textures++)}if(R.samples>0&&j(R)===!1){q.__webglMultisampledFramebuffer=r.createFramebuffer(),q.__webglColorRenderbuffer=[],t.bindFramebuffer(r.FRAMEBUFFER,q.__webglMultisampledFramebuffer);for(let Z=0;Z<le.length;Z++){let re=le[Z];q.__webglColorRenderbuffer[Z]=r.createRenderbuffer(),r.bindRenderbuffer(r.RENDERBUFFER,q.__webglColorRenderbuffer[Z]);let ve=s.convert(re.format,re.colorSpace),F=s.convert(re.type),se=T(re.internalFormat,ve,F,re.normalized,re.colorSpace,R.isXRRenderTarget===!0),ne=Je(R);r.renderbufferStorageMultisample(r.RENDERBUFFER,ne,se,R.width,R.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+Z,r.RENDERBUFFER,q.__webglColorRenderbuffer[Z])}r.bindRenderbuffer(r.RENDERBUFFER,null),R.depthBuffer&&(q.__webglDepthRenderbuffer=r.createRenderbuffer(),qe(q.__webglDepthRenderbuffer,R,!0)),t.bindFramebuffer(r.FRAMEBUFFER,null)}}if(Me){t.bindTexture(r.TEXTURE_CUBE_MAP,ge.__webglTexture),Ve(r.TEXTURE_CUBE_MAP,E);for(let Z=0;Z<6;Z++)if(E.mipmaps.length>0)for(let re=0;re<E.mipmaps.length;re++)pe(q.__webglFramebuffer[Z][re],R,E,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+Z,re);else pe(q.__webglFramebuffer[Z],R,E,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0);M(E)?y(r.TEXTURE_CUBE_MAP):E.mipmaps.length>0&&r.texParameteri(r.TEXTURE_CUBE_MAP,r.TEXTURE_MAX_LEVEL,E.mipmaps.length-1),t.unbindTexture()}else if(Ee){for(let Z=0,re=le.length;Z<re;Z++){let ve=le[Z],F=i.get(ve),se=r.TEXTURE_2D;(R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(se=R.isWebGL3DRenderTarget?r.TEXTURE_3D:r.TEXTURE_2D_ARRAY),t.bindTexture(se,F.__webglTexture),Ve(se,ve),pe(q.__webglFramebuffer,R,ve,r.COLOR_ATTACHMENT0+Z,se,0),M(ve)&&y(se)}t.unbindTexture()}else{let Z=r.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(Z=R.isWebGL3DRenderTarget?r.TEXTURE_3D:r.TEXTURE_2D_ARRAY),t.bindTexture(Z,ge.__webglTexture),Ve(Z,E),E.mipmaps.length>0)for(let re=0;re<E.mipmaps.length;re++)pe(q.__webglFramebuffer[re],R,E,r.COLOR_ATTACHMENT0,Z,re);else pe(q.__webglFramebuffer,R,E,r.COLOR_ATTACHMENT0,Z,0);M(E)?y(Z):E.mipmaps.length>0&&r.texParameteri(Z,r.TEXTURE_MAX_LEVEL,E.mipmaps.length-1),t.unbindTexture()}R.depthBuffer&&Ge(R)}function H(R){let E=R.textures;for(let q=0,ge=E.length;q<ge;q++){let le=E[q];if(M(le)&&le.mipmapsAutoUpdate===!0){let Me=b(R),Ee=i.get(le).__webglTexture;t.bindTexture(Me,Ee),y(Me),t.unbindTexture()}}}let at=[];function Ke(R){if(R.samples>0){if(j(R)===!1){let E=R.textures,q=R.width,ge=R.height,le=r.COLOR_BUFFER_BIT,Me=R.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,Ee=i.get(R),Z=E.length>1;if(Z)for(let ve=0;ve<E.length;ve++)t.bindFramebuffer(r.FRAMEBUFFER,Ee.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+ve,r.RENDERBUFFER,null),t.bindFramebuffer(r.FRAMEBUFFER,Ee.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+ve,r.TEXTURE_2D,null,0);t.bindFramebuffer(r.READ_FRAMEBUFFER,Ee.__webglMultisampledFramebuffer),R.texture.mipmaps.length>0?t.bindFramebuffer(r.DRAW_FRAMEBUFFER,Ee.__webglFramebuffer[0]):t.bindFramebuffer(r.DRAW_FRAMEBUFFER,Ee.__webglFramebuffer);for(let ve=0;ve<E.length;ve++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(le|=r.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(le|=r.STENCIL_BUFFER_BIT)),Z){r.framebufferRenderbuffer(r.READ_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.RENDERBUFFER,Ee.__webglColorRenderbuffer[ve]);let F=i.get(E[ve]).__webglTexture;r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,F,0)}r.blitFramebuffer(0,0,q,ge,0,0,q,ge,le,r.NEAREST),l===!0&&(at.length=0,at.push(r.COLOR_ATTACHMENT0+ve),R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&at.push(Me),r.invalidateFramebuffer(r.READ_FRAMEBUFFER,at))}if(t.bindFramebuffer(r.READ_FRAMEBUFFER,null),t.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),Z)for(let ve=0;ve<E.length;ve++){t.bindFramebuffer(r.FRAMEBUFFER,Ee.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+ve,r.RENDERBUFFER,Ee.__webglColorRenderbuffer[ve]);let F=i.get(E[ve]).__webglTexture;t.bindFramebuffer(r.FRAMEBUFFER,Ee.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+ve,r.TEXTURE_2D,F,0)}t.bindFramebuffer(r.DRAW_FRAMEBUFFER,Ee.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&l){let E=R.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,[E])}}}function Je(R){return Math.min(n.maxSamples,R.samples)}function j(R){let E=i.get(R);return R.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}function we(R){let E=a.render.frame;u.get(R)!==E&&(u.set(R,E),R.update())}function fe(R,E){let q=R.colorSpace,ge=R.format,le=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||q!==pc&&q!==Ms&&(St.getTransfer(q)===Pt?(ge!==Ir||le!==Nn)&&rt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):st("WebGLTextures: Unsupported texture color space:",q)),E}function Le(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(c.width=R.naturalWidth||R.width,c.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(c.width=R.displayWidth,c.height=R.displayHeight):(c.width=R.width,c.height=R.height),c}this.allocateTextureUnit=xe,this.resetTextureUnits=C,this.getTextureUnits=W,this.setTextureUnits=ie,this.setTexture2D=de,this.setTexture2DArray=_e,this.setTexture3D=me,this.setTextureCube=he,this.rebindTextures=Qe,this.setupRenderTarget=tt,this.updateRenderTargetMipmap=H,this.updateMultisampleRenderTarget=Ke,this.setupDepthRenderbuffer=Ge,this.setupFrameBufferTexture=pe,this.useMultisampledRTT=j,this.dispose=B}function kA(r,e){function t(i,n=Ms){let s,a=St.getTransfer(n);if(i===Nn)return r.UNSIGNED_BYTE;if(i===kd)return r.UNSIGNED_SHORT_4_4_4_4;if(i===Hd)return r.UNSIGNED_SHORT_5_5_5_1;if(i===S0)return r.UNSIGNED_INT_5_9_9_9_REV;if(i===b0)return r.UNSIGNED_INT_10F_11F_11F_REV;if(i===y0)return r.BYTE;if(i===M0)return r.SHORT;if(i===tl)return r.UNSIGNED_SHORT;if(i===zd)return r.INT;if(i===Pr)return r.UNSIGNED_INT;if(i===mr)return r.FLOAT;if(i===Ci)return r.HALF_FLOAT;if(i===T0)return r.ALPHA;if(i===E0)return r.RGB;if(i===Ir)return r.RGBA;if(i===fs)return r.DEPTH_COMPONENT;if(i===ys)return r.DEPTH_STENCIL;if(i===Gd)return r.RED;if(i===Vd)return r.RED_INTEGER;if(i===ta)return r.RG;if(i===Wd)return r.RG_INTEGER;if(i===Xd)return r.RGBA_INTEGER;if(i===Qc||i===eu||i===tu||i===iu)if(a===Pt)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(i===Qc)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===eu)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===tu)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===iu)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(i===Qc)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===eu)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===tu)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===iu)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===qd||i===Yd||i===Zd||i===$d)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(i===qd)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Yd)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Zd)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===$d)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Jd||i===Kd||i===jd||i===Qd||i===ef||i===nu||i===tf)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(i===Jd||i===Kd)return a===Pt?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(i===jd)return a===Pt?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC;if(i===Qd)return s.COMPRESSED_R11_EAC;if(i===ef)return s.COMPRESSED_SIGNED_R11_EAC;if(i===nu)return s.COMPRESSED_RG11_EAC;if(i===tf)return s.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===nf||i===rf||i===sf||i===af||i===of||i===lf||i===cf||i===uf||i===hf||i===df||i===ff||i===pf||i===mf||i===gf)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(i===nf)return a===Pt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===rf)return a===Pt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===sf)return a===Pt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===af)return a===Pt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===of)return a===Pt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===lf)return a===Pt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===cf)return a===Pt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===uf)return a===Pt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===hf)return a===Pt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===df)return a===Pt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===ff)return a===Pt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===pf)return a===Pt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===mf)return a===Pt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===gf)return a===Pt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===_f||i===xf||i===vf)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(i===_f)return a===Pt?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===xf)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===vf)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===yf||i===Mf||i===ru||i===Sf)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(i===yf)return s.COMPRESSED_RED_RGTC1_EXT;if(i===Mf)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===ru)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Sf)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Xa?r.UNSIGNED_INT_24_8:r[i]!==void 0?r[i]:null}return{convert:t}}var HA=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,GA=`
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

}`,$0=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let i=new Pc(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new ti({vertexShader:HA,fragmentShader:GA,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new be(new fi(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},J0=class extends Gr{constructor(e,t){super();let i=this,n=null,s=1,a=null,o="local-floor",l=1,c=null,u=null,h=null,f=null,d=null,p=null,g=typeof XRWebGLBinding<"u",m=new $0,_={},v=t.getContextAttributes(),M=null,y=null,b=[],T=[],x=new ue,S=null,I=null,A=new on;A.viewport=new Zt;let D=new on;D.viewport=new Zt;let L=[A,D],O=new Ld,P=null,B=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(X){let de=b[X];return de===void 0&&(de=new Xo,b[X]=de),de.getTargetRaySpace()},this.getControllerGrip=function(X){let de=b[X];return de===void 0&&(de=new Xo,b[X]=de),de.getGripSpace()},this.getHand=function(X){let de=b[X];return de===void 0&&(de=new Xo,b[X]=de),de.getHandSpace()};function G(X){let de=T.indexOf(X.inputSource);if(de===-1)return;let _e=b[de];_e!==void 0&&(_e.update(X.inputSource,X.frame,c||a),_e.dispatchEvent({type:X.type,data:X.inputSource}))}function U(){n.removeEventListener("select",G),n.removeEventListener("selectstart",G),n.removeEventListener("selectend",G),n.removeEventListener("squeeze",G),n.removeEventListener("squeezestart",G),n.removeEventListener("squeezeend",G),n.removeEventListener("end",U),n.removeEventListener("inputsourceschange",K);for(let X=0;X<b.length;X++){let de=T[X];de!==null&&(T[X]=null,b[X].disconnect(de))}P=null,B=null,m.reset();for(let X in _)delete _[X];if(e.setRenderTarget(M),d=null,f=null,h=null,n=null,y=null,xe.stop(),i.isPresenting=!1,e.setPixelRatio(S),e.setSize(x.width,x.height,!1),I!==null){let X=I.camera;X.fov=I.fov,X.zoom=I.zoom,X.updateProjectionMatrix(),I=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(X){s=X,i.isPresenting===!0&&rt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(X){o=X,i.isPresenting===!0&&rt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(X){c=X},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return h===null&&g&&(h=new XRWebGLBinding(n,t)),h},this.getFrame=function(){return p},this.getSession=function(){return n},this.setSession=async function(X){if(n=X,n!==null){if(M=e.getRenderTarget(),n.addEventListener("select",G),n.addEventListener("selectstart",G),n.addEventListener("selectend",G),n.addEventListener("squeeze",G),n.addEventListener("squeezestart",G),n.addEventListener("squeezeend",G),n.addEventListener("end",U),n.addEventListener("inputsourceschange",K),v.xrCompatible!==!0&&await t.makeXRCompatible(),S=e.getPixelRatio(),e.getSize(x),g&&"createProjectionLayer"in XRWebGLBinding.prototype){let _e=null,me=null,he=null;v.depth&&(he=v.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,_e=v.stencil?ys:fs,me=v.stencil?Xa:Pr);let Te={colorFormat:t.RGBA8,depthFormat:he,scaleFactor:s};h=this.getBinding(),f=h.createProjectionLayer(Te),n.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),y=new di(f.textureWidth,f.textureHeight,{format:Ir,type:Nn,depthTexture:new gs(f.textureWidth,f.textureHeight,me,void 0,void 0,void 0,void 0,void 0,void 0,_e),stencilBuffer:v.stencil,colorSpace:e.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let _e={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:s};d=new XRWebGLLayer(n,t,_e),n.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),y=new di(d.framebufferWidth,d.framebufferHeight,{format:Ir,type:Nn,colorSpace:e.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await n.requestReferenceSpace(o),xe.setContext(n),xe.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(n!==null)return n.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function K(X){for(let de=0;de<X.removed.length;de++){let _e=X.removed[de],me=T.indexOf(_e);me>=0&&(T[me]=null,b[me].disconnect(_e))}for(let de=0;de<X.added.length;de++){let _e=X.added[de],me=T.indexOf(_e);if(me===-1){for(let Te=0;Te<b.length;Te++)if(Te>=T.length){T.push(_e),me=Te;break}else if(T[Te]===null){T[Te]=_e,me=Te;break}if(me===-1)break}let he=b[me];he&&he.connect(_e)}}function k(X,de){de===null?X.matrixWorld.copy(X.matrix):X.matrixWorld.multiplyMatrices(de.matrixWorld,X.matrix),X.matrixWorldInverse.copy(X.matrixWorld).invert()}this.updateCamera=function(X){if(n===null)return;let de=X.near,_e=X.far;m.texture!==null&&(m.depthNear>0&&(de=m.depthNear),m.depthFar>0&&(_e=m.depthFar)),O.near=D.near=A.near=de,O.far=D.far=A.far=_e,(P!==O.near||B!==O.far)&&(n.updateRenderState({depthNear:O.near,depthFar:O.far}),P=O.near,B=O.far),O.layers.mask=X.layers.mask|6,A.layers.mask=O.layers.mask&-5,D.layers.mask=O.layers.mask&-3;let me=X.parent,he=O.cameras;k(O,me);for(let Te=0;Te<he.length;Te++)k(he[Te],me);O.projectionMatrix.copy(A.projectionMatrix),O.projectionMatrixInverse.copy(A.projectionMatrixInverse),I===null&&X.isPerspectiveCamera&&(I={camera:X,fov:X.fov,zoom:X.zoom}),C(X,O,me)};function C(X,de,_e){_e===null?X.matrix.copy(de.matrixWorld):(X.matrix.copy(_e.matrixWorld),X.matrix.invert(),X.matrix.multiply(de.matrixWorld)),X.matrix.decompose(X.position,X.quaternion,X.scale),X.updateMatrixWorld(!0),X.projectionMatrix.copy(de.projectionMatrix),X.projectionMatrixInverse.copy(de.projectionMatrixInverse),X.isPerspectiveCamera&&(X.fov=cd*2*Math.atan(1/X.projectionMatrix.elements[5]),X.zoom=1)}this.getCamera=function(){return O},this.getFoveation=function(){if(!(f===null&&d===null))return l},this.setFoveation=function(X){l=X,f!==null&&(f.fixedFoveation=X),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=X)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(O)},this.getCameraTexture=function(X){return _[X]};let W=null;function ie(X,de){if(u=de.getViewerPose(c||a),p=de,u!==null){let _e=u.views;d!==null&&(e.setRenderTargetFramebuffer(y,d.framebuffer),e.setRenderTarget(y));let me=!1;_e.length!==O.cameras.length&&(O.cameras.length=0,me=!0);for(let Fe=0;Fe<_e.length;Fe++){let Ve=_e[Fe],Oe=null;if(d!==null)Oe=d.getViewport(Ve);else{let $=h.getViewSubImage(f,Ve);Oe=$.viewport,Fe===0&&(e.setRenderTargetTextures(y,$.colorTexture,$.depthStencilTexture),e.setRenderTarget(y))}let Q=L[Fe];Q===void 0&&(Q=new on,Q.layers.enable(Fe),Q.viewport=new Zt,L[Fe]=Q),Q.matrix.fromArray(Ve.transform.matrix),Q.matrix.decompose(Q.position,Q.quaternion,Q.scale),Q.projectionMatrix.fromArray(Ve.projectionMatrix),Q.projectionMatrixInverse.copy(Q.projectionMatrix).invert(),Q.viewport.set(Oe.x,Oe.y,Oe.width,Oe.height),Fe===0&&(O.matrix.copy(Q.matrix),O.matrix.decompose(O.position,O.quaternion,O.scale)),me===!0&&O.cameras.push(Q)}let he=n.enabledFeatures;if(he&&he.includes("depth-sensing")&&n.depthUsage=="gpu-optimized"&&g){h=i.getBinding();let Fe=h.getDepthInformation(_e[0]);Fe&&Fe.isValid&&Fe.texture&&m.init(Fe,n.renderState)}if(he&&he.includes("camera-access")&&g){e.state.unbindTexture(),h=i.getBinding();for(let Fe=0;Fe<_e.length;Fe++){let Ve=_e[Fe].camera;if(Ve){let Oe=_[Ve];Oe||(Oe=new Pc,_[Ve]=Oe);let Q=h.getCameraImage(Ve);Oe.sourceTexture=Q}}}}for(let _e=0;_e<b.length;_e++){let me=T[_e],he=b[_e];me!==null&&he!==void 0&&he.update(me,de,c||a)}W&&W(X,de),de.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:de}),p=null}let xe=new ny;xe.setAnimationLoop(ie),this.setAnimationLoop=function(X){W=X},this.dispose=function(){}}},VA=new ut,fy=new ot;fy.set(-1,0,0,0,1,0,0,0,1);function WA(r,e){function t(m,_){m.matrixAutoUpdate===!0&&m.updateMatrix(),_.value.copy(m.matrix)}function i(m,_){_.color.getRGB(m.fogColor.value,D0(r)),_.isFog?(m.fogNear.value=_.near,m.fogFar.value=_.far):_.isFogExp2&&(m.fogDensity.value=_.density)}function n(m,_,v,M,y){_.isNodeMaterial?_.uniformsNeedUpdate=!1:_.isMeshBasicMaterial?s(m,_):_.isMeshLambertMaterial?(s(m,_),_.envMap&&(m.envMapIntensity.value=_.envMapIntensity)):_.isMeshToonMaterial?(s(m,_),h(m,_)):_.isMeshPhongMaterial?(s(m,_),u(m,_),_.envMap&&(m.envMapIntensity.value=_.envMapIntensity)):_.isMeshStandardMaterial?(s(m,_),f(m,_),_.isMeshPhysicalMaterial&&d(m,_,y)):_.isMeshMatcapMaterial?(s(m,_),p(m,_)):_.isMeshDepthMaterial?s(m,_):_.isMeshDistanceMaterial?(s(m,_),g(m,_)):_.isMeshNormalMaterial?s(m,_):_.isLineBasicMaterial?(a(m,_),_.isLineDashedMaterial&&o(m,_)):_.isPointsMaterial?l(m,_,v,M):_.isSpriteMaterial?c(m,_):_.isShadowMaterial?(m.color.value.copy(_.color),m.opacity.value=_.opacity):_.isShaderMaterial&&(_.uniformsNeedUpdate=!1)}function s(m,_){m.opacity.value=_.opacity,_.color&&m.diffuse.value.copy(_.color),_.emissive&&m.emissive.value.copy(_.emissive).multiplyScalar(_.emissiveIntensity),_.map&&(m.map.value=_.map,t(_.map,m.mapTransform)),_.alphaMap&&(m.alphaMap.value=_.alphaMap,t(_.alphaMap,m.alphaMapTransform)),_.bumpMap&&(m.bumpMap.value=_.bumpMap,t(_.bumpMap,m.bumpMapTransform),m.bumpScale.value=_.bumpScale,_.side===Ri&&(m.bumpScale.value*=-1)),_.normalMap&&(m.normalMap.value=_.normalMap,t(_.normalMap,m.normalMapTransform),m.normalScale.value.copy(_.normalScale),_.side===Ri&&m.normalScale.value.negate()),_.displacementMap&&(m.displacementMap.value=_.displacementMap,t(_.displacementMap,m.displacementMapTransform),m.displacementScale.value=_.displacementScale,m.displacementBias.value=_.displacementBias),_.emissiveMap&&(m.emissiveMap.value=_.emissiveMap,t(_.emissiveMap,m.emissiveMapTransform)),_.specularMap&&(m.specularMap.value=_.specularMap,t(_.specularMap,m.specularMapTransform)),_.alphaTest>0&&(m.alphaTest.value=_.alphaTest);let v=e.get(_),M=v.envMap,y=v.envMapRotation;M&&(m.envMap.value=M,m.envMapRotation.value.setFromMatrix4(VA.makeRotationFromEuler(y)).transpose(),M.isCubeTexture&&M.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(fy),m.reflectivity.value=_.reflectivity,m.ior.value=_.ior,m.refractionRatio.value=_.refractionRatio),_.lightMap&&(m.lightMap.value=_.lightMap,m.lightMapIntensity.value=_.lightMapIntensity,t(_.lightMap,m.lightMapTransform)),_.aoMap&&(m.aoMap.value=_.aoMap,m.aoMapIntensity.value=_.aoMapIntensity,t(_.aoMap,m.aoMapTransform))}function a(m,_){m.diffuse.value.copy(_.color),m.opacity.value=_.opacity,_.map&&(m.map.value=_.map,t(_.map,m.mapTransform))}function o(m,_){m.dashSize.value=_.dashSize,m.totalSize.value=_.dashSize+_.gapSize,m.scale.value=_.scale}function l(m,_,v,M){m.diffuse.value.copy(_.color),m.opacity.value=_.opacity,m.size.value=_.size*v,m.scale.value=M*.5,_.map&&(m.map.value=_.map,t(_.map,m.uvTransform)),_.alphaMap&&(m.alphaMap.value=_.alphaMap,t(_.alphaMap,m.alphaMapTransform)),_.alphaTest>0&&(m.alphaTest.value=_.alphaTest)}function c(m,_){m.diffuse.value.copy(_.color),m.opacity.value=_.opacity,m.rotation.value=_.rotation,_.map&&(m.map.value=_.map,t(_.map,m.mapTransform)),_.alphaMap&&(m.alphaMap.value=_.alphaMap,t(_.alphaMap,m.alphaMapTransform)),_.alphaTest>0&&(m.alphaTest.value=_.alphaTest)}function u(m,_){m.specular.value.copy(_.specular),m.shininess.value=Math.max(_.shininess,1e-4)}function h(m,_){_.gradientMap&&(m.gradientMap.value=_.gradientMap)}function f(m,_){m.metalness.value=_.metalness,_.metalnessMap&&(m.metalnessMap.value=_.metalnessMap,t(_.metalnessMap,m.metalnessMapTransform)),m.roughness.value=_.roughness,_.roughnessMap&&(m.roughnessMap.value=_.roughnessMap,t(_.roughnessMap,m.roughnessMapTransform)),_.envMap&&(m.envMapIntensity.value=_.envMapIntensity)}function d(m,_,v){m.ior.value=_.ior,_.diffuseRoughness>0&&(m.diffuseRoughness.value=_.diffuseRoughness,_.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=_.diffuseRoughnessMap,t(_.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),_.sheen>0&&(m.sheenColor.value.copy(_.sheenColor).multiplyScalar(_.sheen),m.sheenRoughness.value=_.sheenRoughness,_.sheenColorMap&&(m.sheenColorMap.value=_.sheenColorMap,t(_.sheenColorMap,m.sheenColorMapTransform)),_.sheenRoughnessMap&&(m.sheenRoughnessMap.value=_.sheenRoughnessMap,t(_.sheenRoughnessMap,m.sheenRoughnessMapTransform))),_.clearcoat>0&&(m.clearcoat.value=_.clearcoat,m.clearcoatRoughness.value=_.clearcoatRoughness,_.clearcoatMap&&(m.clearcoatMap.value=_.clearcoatMap,t(_.clearcoatMap,m.clearcoatMapTransform)),_.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=_.clearcoatRoughnessMap,t(_.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),_.clearcoatNormalMap&&(m.clearcoatNormalMap.value=_.clearcoatNormalMap,t(_.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(_.clearcoatNormalScale),_.side===Ri&&m.clearcoatNormalScale.value.negate())),_.dispersion>0&&(m.dispersion.value=_.dispersion),_.retroreflectivity>0&&(m.retroreflectivity.value=_.retroreflectivity),_.iridescence>0&&(m.iridescence.value=_.iridescence,m.iridescenceIOR.value=_.iridescenceIOR,m.iridescenceThicknessMinimum.value=_.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=_.iridescenceThicknessMaximum,_.iridescenceMap&&(m.iridescenceMap.value=_.iridescenceMap,t(_.iridescenceMap,m.iridescenceMapTransform)),_.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=_.iridescenceThicknessMap,t(_.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),_.transmission>0&&(m.transmission.value=_.transmission,m.transmissionSamplerMap.value=v.texture,m.transmissionSamplerSize.value.set(v.width,v.height),_.transmissionMap&&(m.transmissionMap.value=_.transmissionMap,t(_.transmissionMap,m.transmissionMapTransform)),m.thickness.value=_.thickness,_.thicknessMap&&(m.thicknessMap.value=_.thicknessMap,t(_.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=_.attenuationDistance,m.attenuationColor.value.copy(_.attenuationColor)),_.anisotropy>0&&(m.anisotropyVector.value.set(_.anisotropy*Math.cos(_.anisotropyRotation),_.anisotropy*Math.sin(_.anisotropyRotation)),_.anisotropyMap&&(m.anisotropyMap.value=_.anisotropyMap,t(_.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=_.specularIntensity,m.specularColor.value.copy(_.specularColor),_.specularColorMap&&(m.specularColorMap.value=_.specularColorMap,t(_.specularColorMap,m.specularColorMapTransform)),_.specularIntensityMap&&(m.specularIntensityMap.value=_.specularIntensityMap,t(_.specularIntensityMap,m.specularIntensityMapTransform))}function p(m,_){_.matcap&&(m.matcap.value=_.matcap)}function g(m,_){let v=e.get(_).light;m.referencePosition.value.setFromMatrixPosition(v.matrixWorld),m.nearDistance.value=v.shadow.camera.near,m.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:n}}function XA(r,e,t,i){let n={},s={};function a(v,M){let y=M.program;i.uniformBlockBinding(v,y,n[v.id])}function o(v,M){let y=n[v.id];y===void 0&&(p(v),y=l(v),n[v.id]=y,v.addEventListener("dispose",m));let b=M.program;i.updateUBOMapping(v,b);let T=e.render.frame;s[v.id]!==T&&(c(v),s[v.id]=T)}function l(v){let M=r.createBuffer(),y=v.__size,b=v.usage;return r.bindBuffer(r.UNIFORM_BUFFER,M),r.bufferData(r.UNIFORM_BUFFER,y,b),r.bindBuffer(r.UNIFORM_BUFFER,null),M}function c(v){let M=n[v.id],y=v.uniforms,b=v.__cache;r.bindBuffer(r.UNIFORM_BUFFER,M);for(let T=0,x=y.length;T<x;T++){let S=y[T];if(Array.isArray(S))for(let I=0,A=S.length;I<A;I++)u(S[I],T,I,b);else u(S,T,0,b)}r.bindBuffer(r.UNIFORM_BUFFER,null)}function u(v,M,y,b){if(f(v,M,y,b)===!0){let T=v.__offset,x=v.value;if(Array.isArray(x)){let S=0;for(let I=0;I<x.length;I++){let A=x[I],D=g(A,!0);h(A,v.__data,S),S+=D.storage/Float32Array.BYTES_PER_ELEMENT}}else h(x,v.__data,0);r.bufferSubData(r.UNIFORM_BUFFER,T,v.__data)}}function h(v,M,y){typeof v=="number"||typeof v=="boolean"?M[y]=v:v.isMatrix3?(M[y]=v.elements[0],M[y+1]=v.elements[1],M[y+2]=v.elements[2],M[y+3]=0,M[y+4]=v.elements[3],M[y+5]=v.elements[4],M[y+6]=v.elements[5],M[y+7]=0,M[y+8]=v.elements[6],M[y+9]=v.elements[7],M[y+10]=v.elements[8],M[y+11]=0):ArrayBuffer.isView(v)?M.set(v.subarray(0,M.length-y),y):v.toArray(M,y)}function f(v,M,y,b){let T=v.value,x=M+"_"+y;if(Array.isArray(T)){b[x]===void 0&&(b[x]=[]);let S=b[x],I=!1;for(let A=0;A<T.length;A++)d(T[A],S,A)===!0&&(I=!0);return I}return d(T,b,x)}function d(v,M,y){if(M[y]===void 0)return typeof v=="number"||typeof v=="boolean"?M[y]=v:ArrayBuffer.isView(v)?M[y]=v.slice():M[y]=v.clone(),!0;{let b=M[y];if(typeof v=="number"||typeof v=="boolean"){if(b!==v)return M[y]=v,!0}else{if(ArrayBuffer.isView(v))return!0;if(b.equals(v)===!1)return b.copy(v),!0}}return!1}function p(v){let M=v.uniforms,y=0,b=16;for(let x=0,S=M.length;x<S;x++){let I=Array.isArray(M[x])?M[x]:[M[x]];for(let A=0,D=I.length;A<D;A++){let L=I[A],O=Array.isArray(L.value)?L.value:[L.value],P=Array.isArray(M[x])||Array.isArray(L.value),B=y;for(let U=0,K=O.length;U<K;U++){let k=O[U],C=g(k,P),W=y%b,ie=W%C.boundary,xe=W+ie;y+=ie,xe!==0&&b-xe<C.storage&&(y+=b-xe),U===0&&(B=y),y+=C.storage}let G=L.type==="int"?Int32Array:L.type==="uint"?Uint32Array:Float32Array;L.__data=new G((y-B)/Float32Array.BYTES_PER_ELEMENT),L.__offset=B}}let T=y%b;return T>0&&(y+=b-T),v.__size=y,v.__cache={},this}function g(v,M){let y={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(y.boundary=4,y.storage=4):v.isVector2?(y.boundary=8,y.storage=8):v.isVector3||v.isColor?(y.boundary=16,y.storage=12):v.isVector4?(y.boundary=16,y.storage=16):v.isMatrix3?(y.boundary=16,y.storage=48):v.isMatrix4?(y.boundary=16,y.storage=64):v.isTexture?rt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(v)?(y.boundary=16,y.storage=v.byteLength):rt("WebGLRenderer: Unsupported uniform value type.",v),M===!0&&(y.boundary=16,y.storage=Math.ceil(y.storage/16)*16),y}function m(v){let M=v.target;M.removeEventListener("dispose",m),r.deleteBuffer(n[M.id]),delete n[M.id],delete s[M.id]}function _(){for(let v in n)r.deleteBuffer(n[v]);n={},s={}}return{bind:a,update:o,dispose:_}}var qA=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),qr=null;function YA(){return qr===null&&(qr=new Ec(qA,16,16,ta,Ci),qr.name="DFG_LUT",qr.minFilter=Mn,qr.magFilter=Mn,qr.wrapS=fr,qr.wrapT=fr,qr.generateMipmaps=!1,qr.needsUpdate=!0),qr}var wf=class{constructor(e={}){let{canvas:t=Mv(),context:i=null,depth:n=!0,stencil:s=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:f=!1,outputBufferType:d=Nn}=e;this.isWebGLRenderer=!0;let p;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=i.getContextAttributes().alpha}else p=a;let g=d,m=new Set([Xd,Wd,Vd]),_=new Set([Nn,Pr,tl,Xa,kd,Hd]),v=new Uint32Array(4),M=new Int32Array(4),y={textures:[],min:[],max:[],resolution:[]},b=null,T=null,x=[],S=[],I=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Xr,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let A=this,D=!1,L=null,O=null,P=null,B=null;this._outputColorSpace=Xi;let G=0,U=0,K=null,k=-1,C=null,W=new Zt,ie=new Zt,xe=null,X=new Pe(0),de=0,_e=t.width,me=t.height,he=1,Te=null,it=null,Fe=new Zt(0,0,_e,me),Ve=new Zt(0,0,_e,me),Oe=!1,Q=new Js,$=new pd,te=!1,z=!1,pe=new ut,qe=new N,De=new Zt,Ge={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Qe=!1;function tt(){return K===null?he:1}let H=i;function at(w,V){return t.getContext(w,V)}let Ke,Je,j,we,fe,Le,R,E,q,ge,le,Me,Ee,Z,re,ve,F,se,ne,Ae,Se,Re,ye;try{let w={alpha:!0,depth:n,stencil:s,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"187"}`),t.addEventListener("webglcontextlost",ae,!1),t.addEventListener("webglcontextrestored",Ie,!1),t.addEventListener("webglcontextcreationerror",oe,!1),H===null){let V="webgl2";if(H=at(V,w),H===null)throw at(V)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Ce()}catch(w){throw t.removeEventListener("webglcontextlost",ae,!1),t.removeEventListener("webglcontextrestored",Ie,!1),t.removeEventListener("webglcontextcreationerror",oe,!1),st("WebGLRenderer: "+w.message),w}function Ce(){Ke=new rw(H),Ke.init(),Se=new kA(H,Ke),Je=new YE(H,Ke,e,Se),j=new BA(H,Ke),Je.reversedDepthBuffer&&f&&j.buffers.depth.setReversed(!0),O=H.createFramebuffer(),P=H.createFramebuffer(),B=H.createFramebuffer(),we=new ow(H),fe=new TA,Le=new zA(H,Ke,j,fe,Je,Se,we),R=new nw(A),E=new cb(H),Re=new XE(H,E),q=new sw(H,E,we,Re),ge=new cw(H,q,E,Re,we),se=new lw(H,Je,Le),re=new ZE(fe),le=new bA(A,R,Ke,Je,Re,re),Me=new WA(A,fe),Ee=new wA,Z=new DA(Ke),F=new WE(A,R,j,ge,p,l),ve=new OA(A,ge,Je),ye=new XA(H,we,Je,j),ne=new qE(H,Ke,we),Ae=new aw(H,Ke,we),we.programs=le.programs,A.capabilities=Je,A.extensions=Ke,A.properties=fe,A.renderLists=Ee,A.shadowMap=ve,A.state=j,A.info=we}g!==Nn&&(I=new hw(g,t.width,t.height,o,n,s));let ce=new J0(A,H);this.xr=ce,this.getContext=function(){return H},this.getContextAttributes=function(){return H.getContextAttributes()},this.forceContextLoss=function(){let w=Ke.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){let w=Ke.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return he},this.setPixelRatio=function(w){w!==void 0&&(he=w,this.setSize(_e,me,!1))},this.getSize=function(w){return w.set(_e,me)},this.setSize=function(w,V,ee=!0){if(ce.isPresenting){rt("WebGLRenderer: Can't change size while VR device is presenting.");return}_e=w,me=V,t.width=Math.floor(w*he),t.height=Math.floor(V*he),ee===!0&&(t.style.width=w+"px",t.style.height=V+"px"),I!==null&&I.setSize(t.width,t.height),this.setViewport(0,0,w,V)},this.getDrawingBufferSize=function(w){return w.set(_e*he,me*he).floor()},this.setDrawingBufferSize=function(w,V,ee){_e=w,me=V,he=ee,t.width=Math.floor(w*ee),t.height=Math.floor(V*ee),this.setViewport(0,0,w,V)},this.setEffects=function(w){if(g===Nn){st("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(w){for(let V=0;V<w.length;V++)if(w[V].isOutputPass===!0){rt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}I.setEffects(w||[])},this.getCurrentViewport=function(w){return w.copy(W)},this.getViewport=function(w){return w.copy(Fe)},this.setViewport=function(w,V,ee,Y){w.isVector4?Fe.set(w.x,w.y,w.z,w.w):Fe.set(w,V,ee,Y),j.viewport(W.copy(Fe).multiplyScalar(tt()).round())},this.getScissor=function(w){return w.copy(Ve)},this.setScissor=function(w,V,ee,Y){w.isVector4?Ve.set(w.x,w.y,w.z,w.w):Ve.set(w,V,ee,Y),j.scissor(ie.copy(Ve).multiplyScalar(tt()).round())},this.getScissorTest=function(){return Oe},this.setScissorTest=function(w){j.setScissorTest(Oe=w)},this.setOpaqueSort=function(w){Te=w},this.setTransparentSort=function(w){it=w},this.getClearColor=function(w){return w.copy(F.getClearColor())},this.setClearColor=function(){F.setClearColor(...arguments)},this.getClearAlpha=function(){return F.getClearAlpha()},this.setClearAlpha=function(){F.setClearAlpha(...arguments)},this.clear=function(w=!0,V=!0,ee=!0){let Y=0;if(w){let J=!1;if(K!==null){let Ue=K.texture.format;J=m.has(Ue)}if(J){let Ue=K.texture.type,Xe=_.has(Ue),Ne=F.getClearColor(),He=F.getClearAlpha(),je=Ne.r,ct=Ne.g,Et=Ne.b;Xe?(v[0]=je,v[1]=ct,v[2]=Et,v[3]=He,H.clearBufferuiv(H.COLOR,0,v)):(M[0]=je,M[1]=ct,M[2]=Et,M[3]=He,H.clearBufferiv(H.COLOR,0,M))}else Y|=H.COLOR_BUFFER_BIT}V&&(Y|=H.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),ee&&(Y|=H.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),Y!==0&&H.clear(Y)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(w){w.setRenderer(this),L=w},this.dispose=function(){t.removeEventListener("webglcontextlost",ae,!1),t.removeEventListener("webglcontextrestored",Ie,!1),t.removeEventListener("webglcontextcreationerror",oe,!1),F.dispose(),Ee.dispose(),Z.dispose(),Le.dispose(),fe.dispose(),R.dispose(),ge.dispose(),q.dispose(),Re.dispose(),ye.dispose(),le.dispose(),ce.dispose(),ce.removeEventListener("sessionstart",Bt),ce.removeEventListener("sessionend",Dt),bi.stop()};function ae(w){w.preventDefault(),_c("WebGLRenderer: Context Lost."),D=!0}function Ie(){_c("WebGLRenderer: Context Restored."),D=!1;let w=we.autoReset,V=ve.enabled,ee=ve.autoUpdate,Y=ve.needsUpdate,J=ve.type;Ce(),we.autoReset=w,ve.enabled=V,ve.autoUpdate=ee,ve.needsUpdate=Y,ve.type=J}function oe(w){st("WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function ke(w){let V=w.target;V.removeEventListener("dispose",ke),Tt(V)}function Tt(w){lt(w),fe.remove(w)}function lt(w){let V=fe.get(w).programs;V!==void 0&&(V.forEach(function(ee){le.releaseProgram(ee)}),w.isShaderMaterial&&le.releaseShaderCache(w))}this.renderBufferDirect=function(w,V,ee,Y,J,Ue){V===null&&(V=Ge);let Xe=J.isMesh&&J.matrixWorld.determinantAffine()<0,Ne=sr(w,V,ee,Y,J);j.setMaterial(Y,Xe);let He=ee.index,je=1;if(Y.wireframe===!0){if(He=q.getWireframeAttribute(ee),He===void 0)return;je=2}let ct=ee.drawRange,Et=ee.attributes.position,Ye=ct.start*je,wt=(ct.start+ct.count)*je;Ue!==null&&(Ye=Math.max(Ye,Ue.start*je),wt=Math.min(wt,(Ue.start+Ue.count)*je)),He!==null?(Ye=Math.max(Ye,0),wt=Math.min(wt,He.count)):Et!=null&&(Ye=Math.max(Ye,0),wt=Math.min(wt,Et.count));let _i=wt-Ye;if(_i<0||_i===1/0)return;Re.setup(J,Y,Ne,ee,He);let Gt,kt=ne;if(He!==null&&(Gt=E.get(He),kt=Ae,kt.setIndex(Gt)),J.isMesh)Y.wireframe===!0?(j.setLineWidth(Y.wireframeLinewidth*tt()),kt.setMode(H.LINES)):kt.setMode(H.TRIANGLES);else if(J.isLine){let $i=Y.linewidth;$i===void 0&&($i=1),j.setLineWidth($i*tt()),J.isLineSegments?kt.setMode(H.LINES):J.isLineLoop?kt.setMode(H.LINE_LOOP):kt.setMode(H.LINE_STRIP)}else J.isPoints?kt.setMode(H.POINTS):J.isSprite&&kt.setMode(H.TRIANGLES);if(J.isBatchedMesh)if(Ke.get("WEBGL_multi_draw"))kt.renderMultiDraw(J._multiDrawStarts,J._multiDrawCounts,J._multiDrawCount);else{let $i=J._multiDrawStarts,Ze=J._multiDrawCounts,hn=J._multiDrawCount,It=He?E.get(He).bytesPerElement:1,oa=fe.get(Y).currentProgram.getUniforms();for(let Ji=0;Ji<hn;Ji++)oa.setValue(H,"_gl_DrawID",Ji),kt.render($i[Ji]/It,Ze[Ji])}else if(J.isInstancedMesh)kt.renderInstances(Ye,_i,J.count);else if(ee.isInstancedBufferGeometry){let $i=ee._maxInstanceCount!==void 0?ee._maxInstanceCount:1/0,Ze=Math.min(ee.instanceCount,$i);kt.renderInstances(Ye,_i,Ze)}else kt.render(Ye,_i)};function Xt(w,V,ee,Y){L!==null&&w.isNodeMaterial&&L.setObject(Y,w),te===!0&&re.setState(w,ee,!1),w.transparent===!0&&w.side===ii&&w.forceSinglePass===!1?(w.side=Ri,w.needsUpdate=!0,zn(w,V,Y),w.side=ea,w.needsUpdate=!0,zn(w,V,Y),w.side=ii):zn(w,V,Y)}this.compile=function(w,V,ee=null){ee===null&&(ee=w),L!==null&&L.renderStart(w,V,ee),T=Z.get(ee),T.init(V),S.push(T),ee.traverseVisible(function(J){J.isLight&&J.layers.test(V.layers)&&(T.pushLight(J),J.castShadow&&T.pushShadow(J))}),w!==ee&&w.traverseVisible(function(J){J.isLight&&J.layers.test(V.layers)&&(T.pushLight(J),J.castShadow&&T.pushShadow(J))}),T.setupLights(),L!==null&&L.updateLights(T.state.lightsArray),z=this.localClippingEnabled,te=re.init(this.clippingPlanes,z),te===!0&&re.setGlobalState(this.clippingPlanes,V),L!==null&&ve.render(T.state.shadowsArray,ee,V);let Y=new Set;return w.traverse(function(J){if(!(J.isMesh||J.isPoints||J.isLine||J.isSprite))return;let Ue=J.material;if(Ue)if(Array.isArray(Ue))for(let Xe=0;Xe<Ue.length;Xe++){let Ne=Ue[Xe];Xt(Ne,ee,V,J),Y.add(Ne)}else Xt(Ue,ee,V,J),Y.add(Ue)}),T=S.pop(),L!==null&&L.renderEnd(),Y},this.compileAsync=function(w,V,ee=null){let Y=this.compile(w,V,ee);return new Promise(J=>{function Ue(){if(Y.forEach(function(Xe){let He=fe.get(Xe).currentProgram;(He===void 0||He.isReady())&&Y.delete(Xe)}),Y.size===0){J(w);return}setTimeout(Ue,10)}Ke.get("KHR_parallel_shader_compile")!==null?Ue():setTimeout(Ue,10)})};let mi=null;function qt(w){mi&&mi(w)}function Bt(){bi.stop()}function Dt(){bi.start()}let bi=new ny;bi.setAnimationLoop(qt),typeof self<"u"&&bi.setContext(self),this.setAnimationLoop=function(w){mi=w,ce.setAnimationLoop(w),w===null?bi.stop():bi.start()},ce.addEventListener("sessionstart",Bt),ce.addEventListener("sessionend",Dt),this.render=function(w,V){if(V!==void 0&&V.isCamera!==!0){st("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(D===!0)return;L!==null&&L.renderStart(w,V);let ee=ce.enabled===!0&&ce.isPresenting===!0,Y=I!==null&&(K===null||ee)&&I.begin(A,K);if(w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),V.parent===null&&V.matrixWorldAutoUpdate===!0&&V.updateMatrixWorld(),ce.enabled===!0&&ce.isPresenting===!0&&(I===null||I.isCompositing()===!1)&&(ce.cameraAutoUpdate===!0&&ce.updateCamera(V),V=ce.getCamera()),w.isScene===!0&&w.onBeforeRender(A,w,V,K),T=Z.get(w,S.length),T.init(V),T.state.textureUnits=Le.getTextureUnits(),S.push(T),pe.multiplyMatrices(V.projectionMatrix,V.matrixWorldInverse),V.isArrayCamera?$.setFromArrayCamera(V):Q.setFromProjectionMatrix(pe,pr,V.reversedDepth),z=this.localClippingEnabled,te=re.init(this.clippingPlanes,z),b=Ee.get(w,x.length),b.init(),x.push(b),this.info.render.frame++,ce.enabled===!0&&ce.isPresenting===!0){let Xe=A.xr.getDepthSensingMesh();Xe!==null&&zt(Xe,V,-1/0,A.sortObjects)}zt(w,V,0,A.sortObjects),b.finish(),L!==null&&L.updateLights(T.state.lightsArray),A.sortObjects===!0&&b.sort(Te,it),Qe=ce.enabled===!1||ce.isPresenting===!1||ce.hasDepthSensing()===!1,Qe&&F.addToRenderList(b,w),this.info.autoReset===!0&&this.info.reset(),te===!0&&re.beginShadows();let J=T.state.shadowsArray;if(ve.render(J,w,V),te===!0&&re.endShadows(),(Y&&I.hasRenderPass())===!1){let Xe=b.opaque,Ne=b.transmissive;if(T.setupLights(),V.isArrayCamera){let He=V.cameras;if(Ne.length>0)for(let je=0,ct=He.length;je<ct;je++){let Et=He[je];Bn(Xe,Ne,w,Et)}Qe&&F.render(w);for(let je=0,ct=He.length;je<ct;je++){let Et=He[je];Zi(b,w,Et,Et.viewport)}}else Ne.length>0&&Bn(Xe,Ne,w,V),Qe&&F.render(w),Zi(b,w,V)}K!==null&&U===0&&(Le.updateMultisampleRenderTarget(K),Le.updateRenderTargetMipmap(K)),Y&&I.end(A),w.isScene===!0&&w.onAfterRender(A,w,V),Re.resetDefaultState(),k=-1,C=null,S.pop(),S.length>0?(T=S[S.length-1],Le.setTextureUnits(T.state.textureUnits),te===!0&&re.setGlobalState(A.clippingPlanes,T.state.camera)):T=null,x.pop(),x.length>0?b=x[x.length-1]:b=null,L!==null&&L.renderEnd()};function zt(w,V,ee,Y){if(w.visible===!1)return;if(w.layers.test(V.layers)){if(w.isGroup)ee=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(V);else if(w.isLight)T.pushLight(w),w.castShadow&&T.pushShadow(w);else if(w.isSprite){let Xe=V.isArrayCamera?$:Q;if(!w.frustumCulled||w.intersectsFrustum(Xe)){Y&&De.setFromMatrixPosition(w.matrixWorld).applyMatrix4(pe);let Ne=ge.update(w),He=w.material;He.visible&&b.push(w,Ne,He,ee,De.z,null,V)}}else if(w.isMesh||w.isLine||w.isPoints){let Xe=V.isArrayCamera?$:Q;if(!w.frustumCulled||w.intersectsFrustum(Xe)){let Ne=ge.update(w),He=w.material;if(Y&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),De.copy(w.boundingSphere.center)):(Ne.boundingSphere===null&&Ne.computeBoundingSphere(),De.copy(Ne.boundingSphere.center)),De.applyMatrix4(w.matrixWorld).applyMatrix4(pe)),Array.isArray(He)){let je=Ne.groups;for(let ct=0,Et=je.length;ct<Et;ct++){let Ye=je[ct],wt=He[Ye.materialIndex];wt&&wt.visible&&b.push(w,Ne,wt,ee,De.z,Ye,V)}}else He.visible&&b.push(w,Ne,He,ee,De.z,null,V)}}}let Ue=w.children;for(let Xe=0,Ne=Ue.length;Xe<Ne;Xe++)zt(Ue[Xe],V,ee,Y)}function Zi(w,V,ee,Y){let{opaque:J,transmissive:Ue,transparent:Xe}=w;T.setupLightsView(ee),te===!0&&re.setGlobalState(A.clippingPlanes,ee),Y&&j.viewport(W.copy(Y)),J.length>0&&ri(J,V,ee),Ue.length>0&&ri(Ue,V,ee),Xe.length>0&&ri(Xe,V,ee),j.buffers.depth.setTest(!0),j.buffers.depth.setMask(!0),j.buffers.color.setMask(!0),j.setPolygonOffset(!1)}function Bn(w,V,ee,Y){if((ee.isScene===!0?ee.overrideMaterial:null)!==null)return;if(T.state.transmissionRenderTarget[Y.id]===void 0){let Ye=Ke.has("EXT_color_buffer_half_float")||Ke.has("EXT_color_buffer_float");T.state.transmissionRenderTarget[Y.id]=new di(1,1,{generateMipmaps:!0,type:Ye?Ci:Nn,minFilter:vs,samples:Math.max(4,Je.samples),stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:St.workingColorSpace})}let Ue=T.state.transmissionRenderTarget[Y.id],Xe=Y.viewport||W;Ue.setSize(Xe.z*A.transmissionResolutionScale,Xe.w*A.transmissionResolutionScale);let Ne=A.getRenderTarget(),He=A.getActiveCubeFace(),je=A.getActiveMipmapLevel();A.setRenderTarget(Ue),A.getClearColor(X),de=A.getClearAlpha(),de<1&&A.setClearColor(16777215,.5),A.clear(),Qe&&F.render(ee);let ct=A.toneMapping;A.toneMapping=Xr;let Et=Y.viewport;if(Y.viewport!==void 0&&(Y.viewport=void 0),T.setupLightsView(Y),te===!0&&re.setGlobalState(A.clippingPlanes,Y),ri(w,ee,Y),Le.updateMultisampleRenderTarget(Ue),Le.updateRenderTargetMipmap(Ue),Ke.has("WEBGL_multisampled_render_to_texture")===!1){let Ye=!1;for(let wt=0,_i=V.length;wt<_i;wt++){let Gt=V[wt],{object:kt,geometry:$i,material:Ze,group:hn}=Gt;if(Ze.side===ii&&kt.layers.test(Y.layers)){let It=Ze.side;Ze.side=Ri,Ze.needsUpdate=!0,gi(kt,ee,Y,$i,Ze,hn),Ze.side=It,Ze.needsUpdate=!0,Ye=!0}}Ye===!0&&(Le.updateMultisampleRenderTarget(Ue),Le.updateRenderTargetMipmap(Ue))}A.setRenderTarget(Ne,He,je),A.setClearColor(X,de),Et!==void 0&&(Y.viewport=Et),A.toneMapping=ct}function ri(w,V,ee){let Y=V.isScene===!0?V.overrideMaterial:null;for(let J=0,Ue=w.length;J<Ue;J++){let Xe=w[J],{object:Ne,geometry:He,group:je}=Xe,ct=Xe.material;ct.allowOverride===!0&&Y!==null&&(ct=Y),Ne.layers.test(ee.layers)&&gi(Ne,V,ee,He,ct,je)}}function gi(w,V,ee,Y,J,Ue){L!==null&&J.isNodeMaterial&&L.setObject(w,J),w.onBeforeRender(A,V,ee,Y,J,Ue),w.modelViewMatrix.multiplyMatrices(ee.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),J.onBeforeRender(A,V,ee,Y,w,Ue),J.transparent===!0&&J.side===ii&&J.forceSinglePass===!1?(J.side=Ri,J.needsUpdate=!0,A.renderBufferDirect(ee,V,Y,J,w,Ue),J.side=ea,J.needsUpdate=!0,A.renderBufferDirect(ee,V,Y,J,w,Ue),J.side=ii):A.renderBufferDirect(ee,V,Y,J,w,Ue),w.onAfterRender(A,V,ee,Y,J,Ue)}function Ti(w){let V=0;for(let ee of w)ee.texture!==null&&V++;return V}function zn(w,V,ee){V.isScene!==!0&&(V=Ge);let Y=fe.get(w),J=T.state.lights,Ue=T.state.shadowsArray,Xe=J.state.version,Ne=le.getParameters(w,J.state,Ue,V,ee,T.state.lightProbeGridArray),He=le.getProgramCacheKey(Ne),je=Y.programs;Y.environment=w.isMeshStandardMaterial||w.isMeshLambertMaterial||w.isMeshPhongMaterial?V.environment:null,Y.fog=V.fog;let ct=w.isMeshStandardMaterial||w.isMeshLambertMaterial&&!w.envMap||w.isMeshPhongMaterial&&!w.envMap;Y.envMap=R.get(w.envMap||Y.environment,ct),Y.envMapRotation=Y.environment!==null&&w.envMap===null?V.environmentRotation:w.envMapRotation,je===void 0&&(w.addEventListener("dispose",ke),je=new Map,Y.programs=je,Y.programVariants=new Map);let Et=je.get(He);if(Et!==void 0){if(Y.currentProgram===Et&&Y.lightsStateVersion===Xe)return si(w,Ne),Et}else Ne.uniforms=le.getUniforms(w),L!==null&&w.isNodeMaterial&&L.build(w,ee,Ne),w.onBeforeCompile(Ne,A),Et=le.acquireProgram(Ne,He),je.set(He,Et),Y.uniforms=Ne.uniforms;let Ye=Y.uniforms;return(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)&&(Ye.clippingPlanes=re.uniform),si(w,Ne),Y.needsLights=Du(w),Y.lightsStateVersion=Xe,Y.needsLights&&(Ye.ambientLightColor.value=J.state.ambient,Ye.lightProbe.value=J.state.probe,Ye.sunLights.value=J.state.sun,Ye.sunLightShadows.value=J.state.sunShadow,Ye.directionalLights.value=J.state.directional,Ye.directionalLightShadows.value=J.state.directionalShadow,Ye.spotLights.value=J.state.spot,Ye.spotLightShadows.value=J.state.spotShadow,Ye.rectAreaLights.value=J.state.rectArea,Ye.ltc_1.value=J.state.rectAreaLTC1,Ye.ltc_2.value=J.state.rectAreaLTC2,Ye.pointLights.value=J.state.point,Ye.pointLightShadows.value=J.state.pointShadow,Ye.hemisphereLights.value=J.state.hemi,Ye.sunShadowMatrix.value=J.state.sunShadowMatrix,Ye.sunShadowCascade.value=J.state.sunShadowCascade,Ye.directionalShadowMatrix.value=J.state.directionalShadowMatrix,Ye.spotLightMatrix.value=J.state.spotLightMatrix,Ye.spotLightMap.value=J.state.spotLightMap,Ye.pointShadowMatrix.value=J.state.pointShadowMatrix),Y.numLightProbeGrids=Ti(T.state.lightProbeGridArray),Y.currentProgram=Et,Y.uniformsList=null,Et}function Ka(w,V,ee,Y,J){let Ue=fe.get(w),Xe=Ue.currentProgram.id+","+Y+","+J,Ne=Ue.programVariants.get(Xe);return Ne===void 0?(Ne=zn(w,V,ee),Ue.programVariants.set(Xe,Ne)):(Ue.currentProgram=Ne,Ue.uniformsList=null,Ue.outputColorSpace=Y,Ue.toneMapping=J),Ne}function Ei(w){if(w.uniformsList===null){let V=w.currentProgram.getUniforms();w.uniformsList=il.seqWithValue(V.seq,w.uniforms)}return w.uniformsList}function si(w,V){let ee=fe.get(w);ee.outputColorSpace=V.outputColorSpace,ee.batching=V.batching,ee.batchingColor=V.batchingColor,ee.instancing=V.instancing,ee.instancingColor=V.instancingColor,ee.instancingMorph=V.instancingMorph,ee.skinning=V.skinning,ee.morphTargets=V.morphTargets,ee.morphNormals=V.morphNormals,ee.morphColors=V.morphColors,ee.morphTargetsCount=V.morphTargetsCount,ee.numClippingPlanes=V.numClippingPlanes,ee.numIntersection=V.numClipIntersection,ee.vertexAlphas=V.vertexAlphas,ee.vertexTangents=V.vertexTangents,ee.toneMapping=V.toneMapping}function sr(w,V,ee,Y,J){V.isScene!==!0&&(V=Ge),Le.resetTextureUnits();let Ue=V.fog,Xe=Y.isMeshStandardMaterial||Y.isMeshLambertMaterial||Y.isMeshPhongMaterial?V.environment:null,Ne=K===null?A.outputColorSpace:K.isXRRenderTarget===!0?K.texture.colorSpace:St.workingColorSpace,He=Y.isMeshStandardMaterial||Y.isMeshLambertMaterial&&!Y.envMap||Y.isMeshPhongMaterial&&!Y.envMap,je=R.get(Y.envMap||Xe,He),ct=Y.vertexColors===!0&&!!ee.attributes.color&&ee.attributes.color.itemSize===4,Et=!!ee.attributes.tangent&&(!!Y.normalMap||Y.anisotropy>0),Ye=!!ee.morphAttributes.position,wt=!!ee.morphAttributes.normal,_i=!!ee.morphAttributes.color,Gt=Xr;Y.toneMapped&&(K===null||K.isXRRenderTarget===!0)&&(Gt=A.toneMapping);let kt=ee.morphAttributes.position||ee.morphAttributes.normal||ee.morphAttributes.color,$i=kt!==void 0?kt.length:0,Ze=fe.get(Y),hn=T.state.lights;if(te===!0&&(z===!0||w!==C)){let Jt=w===C&&Y.id===k;re.setState(Y,w,Jt)}let It=!1,oa=!1;Y.version===Ze.__version?Ze.needsLights&&Ze.lightsStateVersion!==hn.state.version||J.isBatchedMesh&&Ze.batching===!1||!J.isBatchedMesh&&Ze.batching===!0||J.isBatchedMesh&&Ze.batchingColor===!0&&J._colorsTexture===null||J.isBatchedMesh&&Ze.batchingColor===!1&&J._colorsTexture!==null||J.isInstancedMesh&&Ze.instancing===!1||!J.isInstancedMesh&&Ze.instancing===!0||J.isSkinnedMesh&&Ze.skinning===!1||!J.isSkinnedMesh&&Ze.skinning===!0||J.isInstancedMesh&&Ze.instancingColor===!0&&J.instanceColor===null||J.isInstancedMesh&&Ze.instancingColor===!1&&J.instanceColor!==null||J.isInstancedMesh&&Ze.instancingMorph===!0&&J.morphTexture===null||J.isInstancedMesh&&Ze.instancingMorph===!1&&J.morphTexture!==null||Ze.envMap!==je||Y.fog===!0&&Ze.fog!==Ue||Ze.numClippingPlanes!==void 0&&(Ze.numClippingPlanes!==re.numPlanes||Ze.numIntersection!==re.numIntersection)||Ze.vertexAlphas!==ct||Ze.vertexTangents!==Et||Ze.morphTargets!==Ye||Ze.morphNormals!==wt||Ze.morphColors!==_i||Ze.morphTargetsCount!==$i||Ze.numLightProbeGrids!==Ti(T.state.lightProbeGridArray)?It=!0:(Ze.outputColorSpace!==Ne||Ze.toneMapping!==Gt)&&(oa=!0):(It=!0,Ze.__version=Y.version);let Ji=Ze.currentProgram;(It===!0||oa===!0)&&(Ji=oa===!0?Ka(Y,V,J,Ne,Gt):zn(Y,V,J),L&&Y.isNodeMaterial&&L.onUpdateProgram(Y,Ji,Ze));let Lu=!1,Ps=!1,la=!1,Rt=Ji.getUniforms(),Hi=Ze.uniforms;if(j.useProgram(Ji.program)&&(Lu=!0,Ps=!0,la=!0),Y.id!==k&&(k=Y.id,Ps=!0),Lu||C!==w){j.buffers.depth.getReversed()&&w.reversedDepth!==!0&&(w._reversedDepth=!0,w.updateProjectionMatrix()),Rt.setValue(H,"projectionMatrix",w.projectionMatrix),Rt.setValue(H,"viewMatrix",w.matrixWorldInverse);let Li=Rt.map.cameraPosition;Li!==void 0&&Li.setValue(H,qe.setFromMatrixPosition(w.matrixWorld)),Je.logarithmicDepthBuffer&&Rt.setValue(H,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2)),(Y.isMeshPhongMaterial||Y.isMeshToonMaterial||Y.isMeshLambertMaterial||Y.isMeshBasicMaterial||Y.isMeshStandardMaterial||Y.isShaderMaterial)&&Rt.setValue(H,"isOrthographic",w.isOrthographicCamera===!0),C!==w&&(C=w,Ps=!0,la=!0)}if(Ze.needsLights&&(hn.state.sunShadowMap.length>0&&Rt.setValue(H,"sunShadowMap",hn.state.sunShadowMap,Le),hn.state.directionalShadowMap.length>0&&Rt.setValue(H,"directionalShadowMap",hn.state.directionalShadowMap,Le),hn.state.spotShadowMap.length>0&&Rt.setValue(H,"spotShadowMap",hn.state.spotShadowMap,Le),hn.state.pointShadowMap.length>0&&Rt.setValue(H,"pointShadowMap",hn.state.pointShadowMap,Le)),J.isSkinnedMesh){Rt.setOptional(H,J,"bindMatrix"),Rt.setOptional(H,J,"bindMatrixInverse");let Jt=J.skeleton;Jt&&(Jt.boneTexture===null&&Jt.computeBoneTexture(),Rt.setValue(H,"boneTexture",Jt.boneTexture,Le))}J.isBatchedMesh&&(Rt.setOptional(H,J,"batchingTexture"),Rt.setValue(H,"batchingTexture",J._matricesTexture,Le),Rt.setOptional(H,J,"batchingIdTexture"),Rt.setValue(H,"batchingIdTexture",J._indirectTexture,Le),Rt.setOptional(H,J,"batchingColorTexture"),J._colorsTexture!==null&&Rt.setValue(H,"batchingColorTexture",J._colorsTexture,Le));let vr=ee.morphAttributes;if((vr.position!==void 0||vr.normal!==void 0||vr.color!==void 0)&&se.update(J,ee,Ji),(Ps||Ze.receiveShadow!==J.receiveShadow)&&(Ze.receiveShadow=J.receiveShadow,Rt.setValue(H,"receiveShadow",J.receiveShadow)),(Y.isMeshStandardMaterial||Y.isMeshLambertMaterial||Y.isMeshPhongMaterial)&&Y.envMap===null&&V.environment!==null&&(Hi.envMapIntensity.value=V.environmentIntensity),Hi.dfgLUT!==void 0&&(Hi.dfgLUT.value=YA()),Ps){if(Rt.setValue(H,"toneMappingExposure",A.toneMappingExposure),Ze.needsLights&&yl(Hi,la),Ue&&Y.fog===!0&&Me.refreshFogUniforms(Hi,Ue),Me.refreshMaterialUniforms(Hi,Y,he,me,T.state.transmissionRenderTarget[w.id]),Ze.needsLights&&Ze.numLightProbeGrids>0){let Jt=y,Li=0;for(let Jr of T.state.lightProbeGridArray)Jr.texture!==null&&(Jt.textures[Li]=Jr.texture,Jt.min[Li]=Jr.boundingBox.min,Jt.max[Li]=Jr.boundingBox.max,Jt.resolution[Li]=Jr.resolution,Li++);for(let Jr in Jt)Jt[Jr].length=Li;Hi.probesSH.value=Jt.textures,Hi.probesMin.value=Jt.min,Hi.probesMax.value=Jt.max,Hi.probesResolution.value=Jt.resolution}il.upload(H,Ei(Ze),Hi,Le)}if(Y.isShaderMaterial&&Y.uniformsNeedUpdate===!0&&(il.upload(H,Ei(Ze),Hi,Le),Y.uniformsNeedUpdate=!1),Y.isSpriteMaterial&&Rt.setValue(H,"center",J.center),Rt.setValue(H,"modelViewMatrix",J.modelViewMatrix),Rt.setValue(H,"normalMatrix",J.normalMatrix),Rt.setValue(H,"modelMatrix",J.matrixWorld),Y.uniformsGroups!==void 0){let Jt=Y.uniformsGroups;for(let Li=0,Jr=Jt.length;Li<Jr;Li++){let lg=Jt[Li];ye.update(lg,Ji),ye.bind(lg,Ji)}}return Ji}function yl(w,V){w.ambientLightColor.needsUpdate=V,w.lightProbe.needsUpdate=V,w.sunLights.needsUpdate=V,w.sunLightShadows.needsUpdate=V,w.directionalLights.needsUpdate=V,w.directionalLightShadows.needsUpdate=V,w.pointLights.needsUpdate=V,w.pointLightShadows.needsUpdate=V,w.spotLights.needsUpdate=V,w.spotLightShadows.needsUpdate=V,w.rectAreaLights.needsUpdate=V,w.hemisphereLights.needsUpdate=V}function Du(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return G},this.getActiveMipmapLevel=function(){return U},this.getRenderTarget=function(){return K},this.setRenderTargetTextures=function(w,V,ee){let Y=fe.get(w);Y.__autoAllocateDepthBuffer=w.resolveDepthBuffer===!1,Y.__autoAllocateDepthBuffer===!1&&(Y.__useRenderToTexture=!1),fe.get(w.texture).__webglTexture=V,fe.get(w.depthTexture).__webglTexture=Y.__autoAllocateDepthBuffer?void 0:ee,Y.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(w,V){let ee=fe.get(w);ee.__webglFramebuffer=V,ee.__useDefaultFramebuffer=V===void 0},this.setRenderTarget=function(w,V=0,ee=0){K=w,G=V,U=ee;let Y=null,J=!1,Ue=!1;if(w){let Ne=fe.get(w);if(Ne.__useDefaultFramebuffer!==void 0){j.bindFramebuffer(H.FRAMEBUFFER,Ne.__webglFramebuffer),W.copy(w.viewport),ie.copy(w.scissor),xe=w.scissorTest,j.viewport(W),j.scissor(ie),j.setScissorTest(xe),k=-1;return}else if(Ne.__webglFramebuffer===void 0)Le.setupRenderTarget(w);else if(Ne.__hasExternalTextures)Le.rebindTextures(w,fe.get(w.texture).__webglTexture,fe.get(w.depthTexture).__webglTexture);else if(w.depthBuffer){let ct=w.depthTexture;if(Ne.__boundDepthTexture!==ct){if(ct!==null&&fe.has(ct)&&(w.width!==ct.image.width||w.height!==ct.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Le.setupDepthRenderbuffer(w)}}let He=w.texture;(He.isData3DTexture||He.isDataArrayTexture||He.isCompressedArrayTexture)&&(Ue=!0);let je=fe.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(Array.isArray(je[V])?Y=je[V][ee]:Y=je[V],J=!0):w.samples>0&&Le.useMultisampledRTT(w)===!1?Y=fe.get(w).__webglMultisampledFramebuffer:Array.isArray(je)?Y=je[ee]:Y=je,W.copy(w.viewport),ie.copy(w.scissor),xe=w.scissorTest}else W.copy(Fe).multiplyScalar(he).floor(),ie.copy(Ve).multiplyScalar(he).floor(),xe=Oe;if(ee!==0&&(Y=O),j.bindFramebuffer(H.FRAMEBUFFER,Y)&&j.drawBuffers(w,Y),j.viewport(W),j.scissor(ie),j.setScissorTest(xe),J){let Ne=fe.get(w.texture);H.framebufferTexture2D(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_CUBE_MAP_POSITIVE_X+V,Ne.__webglTexture,ee)}else if(Ue){let Ne=V;for(let He=0;He<w.textures.length;He++){let je=fe.get(w.textures[He]);H.framebufferTextureLayer(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0+He,je.__webglTexture,ee,Ne)}}else if(w!==null&&ee!==0){let Ne=fe.get(w.texture);H.framebufferTexture2D(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,Ne.__webglTexture,ee)}k=-1};function Cs(w){let V=fe.get(w);return(V.__readFormat!==w.format||V.__readType!==w.type)&&(V.__readFormat=w.format,V.__readType=w.type,V.__formatReadable=Je.textureFormatReadable(w.format),V.__typeReadable=Je.textureTypeReadable(w.type)),V}this.readRenderTargetPixels=function(w,V,ee,Y,J,Ue,Xe,Ne=0){if(!(w&&w.isWebGLRenderTarget)){st("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let He=fe.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&Xe!==void 0&&(He=He[Xe],Array.isArray(He)&&(He=He[0])),He){j.bindFramebuffer(H.FRAMEBUFFER,He);try{let je=w.textures[Ne],ct=je.format,Et=je.type;w.textures.length>1&&H.readBuffer(H.COLOR_ATTACHMENT0+Ne);let Ye=Cs(je);if(Ye.__formatReadable===!1){st("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Ye.__typeReadable===!1){st("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}V>=0&&V<=w.width-Y&&ee>=0&&ee<=w.height-J&&H.readPixels(V,ee,Y,J,Se.convert(ct),Se.convert(Et),Ue)}finally{let je=K!==null?fe.get(K).__webglFramebuffer:null;j.bindFramebuffer(H.FRAMEBUFFER,je)}}},this.readRenderTargetPixelsAsync=async function(w,V,ee,Y,J,Ue,Xe,Ne=0){if(!(w&&w.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let He=fe.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&Xe!==void 0&&(He=He[Xe],Array.isArray(He)&&(He=He[0])),He)if(V>=0&&V<=w.width-Y&&ee>=0&&ee<=w.height-J){j.bindFramebuffer(H.FRAMEBUFFER,He);let je=w.textures[Ne],ct=je.format,Et=je.type;w.textures.length>1&&H.readBuffer(H.COLOR_ATTACHMENT0+Ne);let Ye=Cs(je);if(Ye.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Ye.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let wt=H.createBuffer();H.bindBuffer(H.PIXEL_PACK_BUFFER,wt),H.bufferData(H.PIXEL_PACK_BUFFER,Ue.byteLength,H.STREAM_READ),H.readPixels(V,ee,Y,J,Se.convert(ct),Se.convert(Et),0),H.bindBuffer(H.PIXEL_PACK_BUFFER,null);let _i=K!==null?fe.get(K).__webglFramebuffer:null;j.bindFramebuffer(H.FRAMEBUFFER,_i);let Gt=H.fenceSync(H.SYNC_GPU_COMMANDS_COMPLETE,0);return H.flush(),await bv(H,Gt,4),H.bindBuffer(H.PIXEL_PACK_BUFFER,wt),H.getBufferSubData(H.PIXEL_PACK_BUFFER,0,Ue),H.bindBuffer(H.PIXEL_PACK_BUFFER,null),H.deleteBuffer(wt),H.deleteSync(Gt),Ue}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(w,V=null,ee=0){let Y=Math.pow(2,-ee),J=Math.floor(w.image.width*Y),Ue=Math.floor(w.image.height*Y),Xe=V!==null?V.x:0,Ne=V!==null?V.y:0;Le.setTexture2D(w,0),H.copyTexSubImage2D(H.TEXTURE_2D,ee,0,0,Xe,Ne,J,Ue),j.unbindTexture()},this.copyTextureToTexture=function(w,V,ee=null,Y=null,J=0,Ue=0){let Xe,Ne,He,je,ct,Et,Ye,wt,_i,Gt=w.isCompressedTexture?w.mipmaps[Ue]:w.image;if(ee!==null)Xe=ee.max.x-ee.min.x,Ne=ee.max.y-ee.min.y,He=ee.isBox3?ee.max.z-ee.min.z:1,je=ee.min.x,ct=ee.min.y,Et=ee.isBox3?ee.min.z:0;else{let Rt=Math.pow(2,-J);Xe=Math.floor(Gt.width*Rt),Ne=Math.floor(Gt.height*Rt),w.isDataArrayTexture?He=Gt.depth:w.isData3DTexture?He=Math.floor(Gt.depth*Rt):He=1,je=0,ct=0,Et=0}Y!==null?(Ye=Y.x,wt=Y.y,_i=Y.z):(Ye=0,wt=0,_i=0);let kt=Se.convert(V.format),$i=Se.convert(V.type),Ze;V.isData3DTexture?(Le.setTexture3D(V,0),Ze=H.TEXTURE_3D):V.isDataArrayTexture||V.isCompressedArrayTexture?(Le.setTexture2DArray(V,0),Ze=H.TEXTURE_2D_ARRAY):(Le.setTexture2D(V,0),Ze=H.TEXTURE_2D),j.activeTexture(H.TEXTURE0),j.pixelStorei(H.UNPACK_FLIP_Y_WEBGL,V.flipY),j.pixelStorei(H.UNPACK_PREMULTIPLY_ALPHA_WEBGL,V.premultiplyAlpha),j.pixelStorei(H.UNPACK_ALIGNMENT,V.unpackAlignment);let hn=j.getParameter(H.UNPACK_ROW_LENGTH),It=j.getParameter(H.UNPACK_IMAGE_HEIGHT),oa=j.getParameter(H.UNPACK_SKIP_PIXELS),Ji=j.getParameter(H.UNPACK_SKIP_ROWS),Lu=j.getParameter(H.UNPACK_SKIP_IMAGES);j.pixelStorei(H.UNPACK_ROW_LENGTH,Gt.width),j.pixelStorei(H.UNPACK_IMAGE_HEIGHT,Gt.height),j.pixelStorei(H.UNPACK_SKIP_PIXELS,je),j.pixelStorei(H.UNPACK_SKIP_ROWS,ct),j.pixelStorei(H.UNPACK_SKIP_IMAGES,Et);let Ps=w.isDataArrayTexture||w.isData3DTexture,la=V.isDataArrayTexture||V.isData3DTexture;if(w.isDepthTexture){let Rt=fe.get(w),Hi=fe.get(V),vr=fe.get(Rt.__renderTarget),Jt=fe.get(Hi.__renderTarget);j.bindFramebuffer(H.READ_FRAMEBUFFER,vr.__webglFramebuffer),j.bindFramebuffer(H.DRAW_FRAMEBUFFER,Jt.__webglFramebuffer);for(let Li=0;Li<He;Li++)Ps&&(H.framebufferTextureLayer(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,fe.get(w).__webglTexture,J,Et+Li),H.framebufferTextureLayer(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,fe.get(V).__webglTexture,Ue,_i+Li)),H.blitFramebuffer(je,ct,je+Xe,ct+Ne,Ye,wt,Ye+Xe,wt+Ne,H.DEPTH_BUFFER_BIT,H.NEAREST);j.bindFramebuffer(H.READ_FRAMEBUFFER,null),j.bindFramebuffer(H.DRAW_FRAMEBUFFER,null)}else if(J!==0||w.isRenderTargetTexture||fe.has(w)){let Rt=fe.get(w),Hi=fe.get(V);j.bindFramebuffer(H.READ_FRAMEBUFFER,P),j.bindFramebuffer(H.DRAW_FRAMEBUFFER,B);for(let vr=0;vr<He;vr++)Ps?H.framebufferTextureLayer(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,Rt.__webglTexture,J,Et+vr):H.framebufferTexture2D(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,Rt.__webglTexture,J),la?H.framebufferTextureLayer(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,Hi.__webglTexture,Ue,_i+vr):H.framebufferTexture2D(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,Hi.__webglTexture,Ue),J!==0?H.blitFramebuffer(je,ct,je+Xe,ct+Ne,Ye,wt,Ye+Xe,wt+Ne,H.COLOR_BUFFER_BIT,H.NEAREST):la?H.copyTexSubImage3D(Ze,Ue,Ye,wt,_i+vr,je,ct,Xe,Ne):H.copyTexSubImage2D(Ze,Ue,Ye,wt,je,ct,Xe,Ne);j.bindFramebuffer(H.READ_FRAMEBUFFER,null),j.bindFramebuffer(H.DRAW_FRAMEBUFFER,null)}else la?w.isDataTexture||w.isData3DTexture?H.texSubImage3D(Ze,Ue,Ye,wt,_i,Xe,Ne,He,kt,$i,Gt.data):V.isCompressedArrayTexture?H.compressedTexSubImage3D(Ze,Ue,Ye,wt,_i,Xe,Ne,He,kt,Gt.data):H.texSubImage3D(Ze,Ue,Ye,wt,_i,Xe,Ne,He,kt,$i,Gt):w.isDataTexture?H.texSubImage2D(H.TEXTURE_2D,Ue,Ye,wt,Xe,Ne,kt,$i,Gt.data):w.isCompressedTexture?H.compressedTexSubImage2D(H.TEXTURE_2D,Ue,Ye,wt,Gt.width,Gt.height,kt,Gt.data):H.texSubImage2D(H.TEXTURE_2D,Ue,Ye,wt,Xe,Ne,kt,$i,Gt);j.pixelStorei(H.UNPACK_ROW_LENGTH,hn),j.pixelStorei(H.UNPACK_IMAGE_HEIGHT,It),j.pixelStorei(H.UNPACK_SKIP_PIXELS,oa),j.pixelStorei(H.UNPACK_SKIP_ROWS,Ji),j.pixelStorei(H.UNPACK_SKIP_IMAGES,Lu),Ue===0&&V.generateMipmaps===!0&&V.mipmapsAutoUpdate===!0&&H.generateMipmap(Ze),j.unbindTexture()},this.initRenderTarget=function(w){fe.get(w).__webglFramebuffer===void 0&&Le.setupRenderTarget(w)},this.initTexture=function(w){w.isCubeTexture?Le.setTextureCube(w,0):w.isData3DTexture?Le.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?Le.setTexture2DArray(w,0):Le.setTexture2D(w,0),j.unbindTexture()},this.resetState=function(){G=0,U=0,K=null,j.reset(),Re.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return pr}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=St._getDrawingBufferColorSpace(e),t.unpackColorSpace=St._getUnpackColorSpace()}};var sl={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};var er=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},ZA=new za(-1,1,1,-1,0,1),K0=class extends Ct{constructor(){super(),this.setAttribute("position",new bt([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new bt([0,2,0,0,2,0],2))}},$A=new K0,na=class{constructor(e){this._mesh=new be($A,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,ZA)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}};var Cf=class extends er{constructor(e,t="tDiffuse"){super(),this.textureID=t,this.uniforms=null,this.material=null,e instanceof ti?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=Ss.clone(e.uniforms),this.material=new ti({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this._fsQuad=new na(this.material)}render(e,t,i){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=i.texture),this._fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var uu=class extends er{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,i){let n=e.getContext(),s=e.state;s.buffers.color.setMask(!1),s.buffers.depth.setMask(!1),s.buffers.color.setLocked(!0),s.buffers.depth.setLocked(!0);let a,o;this.inverse?(a=0,o=1):(a=1,o=0),s.buffers.stencil.setTest(!0),s.buffers.stencil.setOp(n.REPLACE,n.REPLACE,n.REPLACE),s.buffers.stencil.setFunc(n.ALWAYS,a,4294967295),s.buffers.stencil.setClear(o),s.buffers.stencil.setLocked(!0),e.setRenderTarget(i),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),s.buffers.color.setLocked(!1),s.buffers.depth.setLocked(!1),s.buffers.color.setMask(!0),s.buffers.depth.setMask(!0),s.buffers.stencil.setLocked(!1),s.buffers.stencil.setFunc(n.EQUAL,1,4294967295),s.buffers.stencil.setOp(n.KEEP,n.KEEP,n.KEEP),s.buffers.stencil.setLocked(!0)}},Pf=class extends er{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}};var If=class{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){let i=e.getSize(new ue);this._width=i.width,this._height=i.height,t=new di(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:Ci}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new Cf(sl),this.copyPass.material.blending=xs,this.timer=new Xc}swapBuffers(){let e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){let t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){this.timer.update(),e===void 0&&(e=this.timer.getDelta());let t=this.renderer.getRenderTarget(),i=!1;for(let n=0,s=this.passes.length;n<s;n++){let a=this.passes[n];if(a.enabled!==!1){if(a.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(n),a.render(this.renderer,this.writeBuffer,this.readBuffer,e,i),a.needsSwap){if(i){let o=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(o.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),l.setFunc(o.EQUAL,1,4294967295)}this.swapBuffers()}uu!==void 0&&(a instanceof uu?i=!0:a instanceof Pf&&(i=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){let t=this.renderer.getSize(new ue);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;let i=this._width*this._pixelRatio,n=this._height*this._pixelRatio;this.renderTarget1.setSize(i,n),this.renderTarget2.setSize(i,n);for(let s=0;s<this.passes.length;s++)this.passes[s].setSize(i,n)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var Df=class extends er{constructor(e,t,i=null,n=null,s=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=i,this.clearColor=n,this.clearAlpha=s,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new Pe}render(e,t,i){let n=e.autoClear;e.autoClear=!1;let s,a;this.overrideMaterial!==null&&(a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(s=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:i),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(s),this.overrideMaterial!==null&&(this.scene.overrideMaterial=a),e.autoClear=n}};var py={name:"LuminosityHighPassShader",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new Pe(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};var al=class r extends er{constructor(e,t=1,i,n){super(),this.strength=t,this.radius=i,this.threshold=n,this.resolution=e!==void 0?new ue(e.x,e.y):new ue(256,256),this.clearColor=new Pe(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let s=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new di(s,a,{type:Ci,depthBuffer:!1}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let u=0;u<this.nMips;u++){let h=new di(s,a,{type:Ci,depthBuffer:!1});h.texture.name="UnrealBloomPass.h"+u,h.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(h);let f=new di(s,a,{type:Ci,depthBuffer:!1});f.texture.name="UnrealBloomPass.v"+u,f.texture.generateMipmaps=!1,this.renderTargetsVertical.push(f),s=Math.round(s/2),a=Math.round(a/2)}let o=py;this.highPassUniforms=Ss.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=n,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new ti({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];let l=[6,10,14,18,22];s=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let u=0;u<this.nMips;u++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(l[u])),this.separableBlurMaterials[u].uniforms.invSize.value=new ue(1/s,1/a),s=Math.round(s/2),a=Math.round(a/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;let c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new N(1,1,1),new N(1,1,1),new N(1,1,1),new N(1,1,1),new N(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=Ss.clone(sl.uniforms),this.blendMaterial=new ti({uniforms:this.copyUniforms,vertexShader:sl.vertexShader,fragmentShader:sl.fragmentShader,premultipliedAlpha:!0,blending:Wr,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new Pe,this._oldClearAlpha=1,this._basic=new bn,this._fsQuad=new na(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,t){let i=Math.round(e/2),n=Math.round(t/2);this.renderTargetBright.setSize(i,n);for(let s=0;s<this.nMips;s++)this.renderTargetsHorizontal[s].setSize(i,n),this.renderTargetsVertical[s].setSize(i,n),this.separableBlurMaterials[s].uniforms.invSize.value=new ue(1/i,1/n),i=Math.round(i/2),n=Math.round(n/2)}render(e,t,i,n,s){e.getClearColor(this._oldClearColor),this._oldClearAlpha=e.getClearAlpha();let a=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),s&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=i.texture,e.setRenderTarget(null),e.clear(),this._fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=i.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this._fsQuad.render(e);let o=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this._fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=o.texture,this.separableBlurMaterials[l].uniforms.direction.value=r.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[l]),e.clear(),this._fsQuad.render(e),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=r.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[l]),e.clear(),this._fsQuad.render(e),o=this.renderTargetsVertical[l];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this._fsQuad.render(e),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,s&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(i),this._fsQuad.render(e)),e.setClearColor(this._oldClearColor,this._oldClearAlpha),e.autoClear=a}_getSeparableBlurMaterial(e){let t=[],i=e/3;for(let a=0;a<e;a++)t.push(.39894*Math.exp(-.5*a*a/(i*i))/i);let n=[],s=[];for(let a=1;a<e;a+=2){let o=t[a],l=a+1<e?t[a+1]:0,c=o+l;n.push((a*o+(a+1)*l)/c),s.push(c)}return new ti({defines:{KERNEL_PAIRS:n.length},uniforms:{colorTexture:{value:null},invSize:{value:new ue(.5,.5)},direction:{value:new ue(.5,.5)},centerWeight:{value:t[0]},gaussianOffsets:{value:n},gaussianWeights:{value:s}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				#include <common>

				varying vec2 vUv;

				uniform sampler2D colorTexture;
				uniform vec2 invSize;
				uniform vec2 direction;
				uniform float centerWeight;
				uniform float gaussianOffsets[KERNEL_PAIRS];
				uniform float gaussianWeights[KERNEL_PAIRS];

				void main() {

					vec3 diffuseSum = texture2D( colorTexture, vUv ).rgb * centerWeight;

					for ( int i = 0; i < KERNEL_PAIRS; i ++ ) {

						vec2 uvOffset = direction * invSize * gaussianOffsets[ i ];
						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset ).rgb;
						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset ).rgb;
						diffuseSum += ( sample1 + sample2 ) * gaussianWeights[ i ];

					}

					gl_FragColor = vec4( diffuseSum, 1.0 );

				}`})}_getCompositeMaterial(e){return new ti({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				varying vec2 vUv;

				uniform sampler2D blurTexture1;
				uniform sampler2D blurTexture2;
				uniform sampler2D blurTexture3;
				uniform sampler2D blurTexture4;
				uniform sampler2D blurTexture5;
				uniform float bloomStrength;
				uniform float bloomRadius;
				uniform float bloomFactors[NUM_MIPS];
				uniform vec3 bloomTintColors[NUM_MIPS];

				float lerpBloomFactor( const in float factor ) {

					float mirrorFactor = 1.2 - factor;
					return mix( factor, mirrorFactor, bloomRadius );

				}

				void main() {

					// 3.0 for backwards compatibility with previous alpha-based intensity
					vec3 bloom = 3.0 * bloomStrength * (
						lerpBloomFactor( bloomFactors[ 0 ] ) * bloomTintColors[ 0 ] * texture2D( blurTexture1, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 1 ] ) * bloomTintColors[ 1 ] * texture2D( blurTexture2, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 2 ] ) * bloomTintColors[ 2 ] * texture2D( blurTexture3, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 3 ] ) * bloomTintColors[ 3 ] * texture2D( blurTexture4, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 4 ] ) * bloomTintColors[ 4 ] * texture2D( blurTexture5, vUv ).rgb
					);

					float bloomAlpha = max( bloom.r, max( bloom.g, bloom.b ) );
					gl_FragColor = vec4( bloom, bloomAlpha );

				}`})}};al.BlurDirectionX=new ue(1,0);al.BlurDirectionY=new ue(0,1);var hu={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

			#elif defined( CUSTOM_TONE_MAPPING )

				gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );

			#endif

			// color space

			#ifdef SRGB_TRANSFER

				gl_FragColor = sRGBTransferOETF( gl_FragColor );

			#endif

		}`};var Lf=class extends er{constructor(){super(),this.isOutputPass=!0,this.uniforms=Ss.clone(hu.uniforms),this.material=new $o({name:hu.name,uniforms:this.uniforms,vertexShader:hu.vertexShader,fragmentShader:hu.fragmentShader}),this._fsQuad=new na(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,i){this.uniforms.tDiffuse.value=i.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},St.getTransfer(this._outputColorSpace)===Pt&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===qc?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===Yc?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===Zc?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===Va?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===Jc?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===Kc?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===$c&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var Nf=class extends Na{constructor(){super(),this.name="RoomEnvironment",this.position.y=-3.5;let e=new ui;e.deleteAttribute("uv");let t=new ht({side:Ri}),i=new ht,n=new Ba(16777215,900,28,2);n.position.set(.418,16.199,.3),this.add(n);let s=new be(e,t);s.position.set(-.757,13.219,.717),s.scale.set(31.713,28.305,28.591),this.add(s);let a=new Vt(e,i,6),o=new Si;o.position.set(-10.906,2.009,1.846),o.rotation.set(0,-.195,0),o.scale.set(2.328,7.905,4.651),o.updateMatrix(),a.setMatrixAt(0,o.matrix),o.position.set(-5.607,-.754,-.758),o.rotation.set(0,.994,0),o.scale.set(1.97,1.534,3.955),o.updateMatrix(),a.setMatrixAt(1,o.matrix),o.position.set(6.167,.857,7.803),o.rotation.set(0,.561,0),o.scale.set(3.927,6.285,3.687),o.updateMatrix(),a.setMatrixAt(2,o.matrix),o.position.set(-2.017,.018,6.124),o.rotation.set(0,.333,0),o.scale.set(2.002,4.566,2.064),o.updateMatrix(),a.setMatrixAt(3,o.matrix),o.position.set(2.291,-.756,-2.621),o.rotation.set(0,-.286,0),o.scale.set(1.546,1.552,1.496),o.updateMatrix(),a.setMatrixAt(4,o.matrix),o.position.set(-2.193,-.369,-5.547),o.rotation.set(0,.516,0),o.scale.set(3.875,3.487,2.986),o.updateMatrix(),a.setMatrixAt(5,o.matrix),this.add(a);let l=new be(e,ol(50));l.position.set(-16.116,14.37,8.208),l.scale.set(.1,2.428,2.739),this.add(l);let c=new be(e,ol(50));c.position.set(-16.109,18.021,-8.207),c.scale.set(.1,2.425,2.751),this.add(c);let u=new be(e,ol(17));u.position.set(14.904,12.198,-1.832),u.scale.set(.15,4.265,6.331),this.add(u);let h=new be(e,ol(43));h.position.set(-.462,8.89,14.52),h.scale.set(4.38,5.441,.088),this.add(h);let f=new be(e,ol(20));f.position.set(3.235,11.486,-12.541),f.scale.set(2.5,2,.1),this.add(f);let d=new be(e,ol(100));d.position.set(0,20,0),d.scale.set(1,.1,1),this.add(d)}dispose(){let e=new Set;this.traverse(t=>{t.isMesh&&(e.add(t.geometry),e.add(t.material))});for(let t of e)t.dispose()}};function ol(r){return new kc({color:0,emissive:16777215,emissiveIntensity:r})}function my(){let r=Math.min(window.innerWidth,window.innerHeight)<600,e=matchMedia("(pointer: coarse)").matches,t=navigator.hardwareConcurrency||4;return r||e?"low":t<=4?"mid":"high"}var JA={high:{dpr:2,bloom:!0,shadows:!0,shadowSize:2048,particles:11e3,terrain:240,msaa:4,tex:1024},mid:{dpr:1.5,bloom:!0,shadows:!0,shadowSize:1024,particles:8e3,terrain:180,msaa:2,tex:512},low:{dpr:1.5,bloom:!1,shadows:!1,shadowSize:512,particles:4500,terrain:128,msaa:0,tex:512}},KA=`
varying vec3 vDir;
void main(){ vDir = normalize(position); vec4 p = modelViewMatrix*vec4(position,1.0); gl_Position = projectionMatrix*p; gl_Position.z = gl_Position.w*0.9999; }`,jA=`
uniform vec3 uTop; uniform vec3 uBottom; uniform vec3 uGlow; uniform float uGlowY; uniform float uGlowAmt; uniform float uGlowW; uniform float uTime;
varying vec3 vDir;
float h(vec2 p){ return fract(sin(dot(p, vec2(127.1,311.7)))*43758.5453); }
void main(){
  float y = vDir.y;
  vec3 c = mix(uBottom, uTop, smoothstep(-0.35, 0.65, y));
  float g = exp(-pow((y-uGlowY)*uGlowW, 2.0)) * uGlowAmt;
  float side = 0.6 + 0.4*smoothstep(-1.0, 1.0, -vDir.z);
  c += uGlow * g * side;
  c += (h(gl_FragCoord.xy + uTime) - 0.5) * 0.012; // dithering against banding
  gl_FragColor = vec4(c, 1.0);
  #include <colorspace_fragment>
}`,Ff=class{constructor(e,t){this.tierName=t,this.tier={...JA[t]};let i=new wf({canvas:e,antialias:!1,powerPreference:"high-performance",alpha:!1});i.outputColorSpace=Xi,i.toneMapping=Va,i.toneMappingExposure=1,i.shadowMap.enabled=this.tier.shadows,i.shadowMap.type=Ha,this.renderer=i,this.scene=new Na,this.camera=new on(35,1,.05,400),this.scene.add(this.camera),this.scene.fog=new yc(0,.02);let n=new nl(i);this.scene.environment=n.fromScene(new Nf,.04).texture,n.dispose(),this.bgUniforms={uTop:{value:new Pe},uBottom:{value:new Pe},uGlow:{value:new Pe},uGlowY:{value:0},uGlowAmt:{value:0},uGlowW:{value:3.2},uTime:{value:0}};let s=new be(new Cr(200,32,16),new ti({uniforms:this.bgUniforms,vertexShader:KA,fragmentShader:jA,side:Ri,depthWrite:!1,fog:!1}));s.renderOrder=-10,s.frustumCulled=!1,this.bg=s,this.camera.add(s);let a={};a.hemi=new Gc(16777215,0,0),a.key=new ka(16777215,1),a.key.castShadow=this.tier.shadows,a.key.shadow.mapSize.set(this.tier.shadowSize,this.tier.shadowSize),a.key.shadow.bias=-4e-4,a.key.shadow.normalBias=.02,a.key.shadow.radius=4,a.rimA=new ka(16777215,0),a.rimB=new ka(16777215,0),a.point=new Ba(16777215,0,30,1.6);for(let o in a)this.scene.add(a[o]);this.scene.add(a.key.target,a.rimA.target,a.rimB.target),this.lights=a,this.size={w:1,h:1},this.dpr=Math.min(window.devicePixelRatio||1,this.tier.dpr),this.buildComposer(),this.frames=[],this.degradeStep=0}buildComposer(){let e=this.renderer,t=new di(2,2,{type:Ci,samples:this.tier.msaa});this.composer=new If(e,t),this.composer.addPass(new Df(this.scene,this.camera)),this.bloom=new al(new ue(256,256),.35,.55,.82),this.bloom.enabled=this.tier.bloom,this.composer.addPass(this.bloom),this.composer.addPass(new Lf)}resize(e,t){this.size={w:e,h:t},this.renderer.setPixelRatio(this.dpr),this.renderer.setSize(e,t,!1),this.composer.setPixelRatio(this.dpr),this.composer.setSize(e,t),this.bloom.resolution.set(e*.5,t*.5),this.camera.aspect=e/t;let i=t>e*1.1;this.portrait=i,i?this.camera.setViewOffset(e,t,0,t*.16,e,t):this.camera.clearViewOffset(),this.camera.updateProjectionMatrix()}applyRig(e){let t=this.lights,i=this.bgUniforms;i.uTop.value.copy(e.bgTop),i.uBottom.value.copy(e.bgBottom),i.uGlow.value.copy(e.bgGlow),i.uGlowY.value=e.glowY,i.uGlowAmt.value=e.glowAmt,i.uGlowW.value=e.glowW,this.scene.fog.color.copy(e.fogColor),this.scene.fog.density=e.fogDensity,t.hemi.color.copy(e.hemiSky),t.hemi.groundColor.copy(e.hemiGround),t.hemi.intensity=e.hemiInt;for(let s of["key","rimA","rimB"])t[s].color.copy(e[s].color),t[s].intensity=e[s].int,t[s].position.copy(e[s].pos),t[s].target.position.copy(e.target);t.point.color.copy(e.point.color),t.point.intensity=e.point.int,t.point.position.copy(e.point.pos);let n=t.key.shadow.camera;n.left=-e.shadowSize,n.right=e.shadowSize,n.top=e.shadowSize,n.bottom=-e.shadowSize,n.near=.5,n.far=80,n.updateProjectionMatrix(),this.scene.environmentIntensity=e.env,this.renderer.toneMappingExposure=e.exposure,this.bloom.strength=e.bloom}render(e){this.bgUniforms.uTime.value+=e,this.composer.render(e),this.monitor(e)}monitor(e){if(document.hidden||(this.frames.push(e),this.frames.length<90))return;let t=this.frames.slice().sort((n,s)=>n-s),i=t[t.length>>1];this.frames.length=0,i>1/45&&(this.dpr>1?(this.dpr=Math.max(1,this.dpr-.25),this.resize(this.size.w,this.size.h)):this.bloom.enabled?this.bloom.enabled=!1:this.renderer.shadowMap.enabled&&this.lights.key.castShadow&&(this.lights.key.castShadow=!1),this.degradeStep++,this.onDegrade&&this.onDegrade(this.degradeStep))}},Zr=r=>new Pe(r),du=(r,e,t)=>new N(r,e,t);function Bi(r={}){return{bgTop:Zr(r.bgTop??"#0B0A09"),bgBottom:Zr(r.bgBottom??"#050404"),bgGlow:Zr(r.bgGlow??"#000000"),glowY:r.glowY??0,glowAmt:r.glowAmt??0,glowW:r.glowW??3.2,fogColor:Zr(r.fogColor??"#0B0A09"),fogDensity:r.fogDensity??.02,hemiSky:Zr(r.hemiSky??"#ffffff"),hemiGround:Zr(r.hemiGround??"#000000"),hemiInt:r.hemiInt??.2,key:{color:Zr(r.key?.color??"#ffe7c4"),int:r.key?.int??1,pos:r.key?.pos??du(4,6,5)},rimA:{color:Zr(r.rimA?.color??"#E0B252"),int:r.rimA?.int??0,pos:r.rimA?.pos??du(-5,3,-5)},rimB:{color:Zr(r.rimB?.color??"#E0B252"),int:r.rimB?.int??0,pos:r.rimB?.pos??du(5,2,-5)},point:{color:Zr(r.point?.color??"#E2541B"),int:r.point?.int??0,pos:r.point?.pos??du(0,1,2)},target:r.target??du(0,0,0),shadowSize:r.shadowSize??6,env:r.env??.5,exposure:r.exposure??1,bloom:r.bloom??.35}}function gy(r,e,t,i){let n=(s,a,o)=>{if(s instanceof Pe||s instanceof N)return o.copy(s).lerp(a,t);if(typeof s=="number")return s+(a-s)*t;for(let l in s)o[l]=n(s[l],a[l],o[l]);return o};return n(r,e,i)}function _y(r){let e=t=>{if(t instanceof Pe||t instanceof N)return t.clone();if(typeof t=="number")return t;let i={};for(let n in t)i[n]=e(t[n]);return i};return e(r)}var ni=new wr,Uf=new N,xy=new ue,vy=new ue,yy=new ue,Of=class{constructor(e){this.geometry=e.geometry,this.randomFunction=Math.random,this.indexAttribute=this.geometry.index,this.positionAttribute=this.geometry.getAttribute("position"),this.normalAttribute=this.geometry.getAttribute("normal"),this.colorAttribute=this.geometry.getAttribute("color"),this.uvAttribute=this.geometry.getAttribute("uv"),this.weightAttribute=null,this.distribution=null}setWeightAttribute(e){return this.weightAttribute=e?this.geometry.getAttribute(e):null,this}build(){let e=this.indexAttribute,t=this.positionAttribute,i=this.weightAttribute,n=e?e.count/3:t.count/3,s=new Float32Array(n);for(let l=0;l<n;l++){let c=1,u=3*l,h=3*l+1,f=3*l+2;e&&(u=e.getX(u),h=e.getX(h),f=e.getX(f)),i&&(c=i.getX(u)+i.getX(h)+i.getX(f)),ni.a.fromBufferAttribute(t,u),ni.b.fromBufferAttribute(t,h),ni.c.fromBufferAttribute(t,f),c*=ni.getArea(),s[l]=c}let a=new Float32Array(n),o=0;for(let l=0;l<n;l++)o+=s[l],a[l]=o;return this.distribution=a,this}setRandomGenerator(e){return this.randomFunction=e,this}sample(e,t,i,n){let s=this._sampleFaceIndex();return this._sampleFace(s,e,t,i,n)}_sampleFaceIndex(){let e=this.distribution[this.distribution.length-1];return this._binarySearch(this.randomFunction()*e)}_binarySearch(e){let t=this.distribution,i=0,n=t.length-1,s=-1;for(;i<=n;){let a=Math.ceil((i+n)/2);if(a===0||t[a-1]<=e&&t[a]>e){s=a;break}else e<t[a]?n=a-1:i=a+1}return s}_sampleFace(e,t,i,n,s){let a=this.randomFunction(),o=this.randomFunction();a+o>1&&(a=1-a,o=1-o);let l=this.indexAttribute,c=e*3,u=e*3+1,h=e*3+2;return l&&(c=l.getX(c),u=l.getX(u),h=l.getX(h)),ni.a.fromBufferAttribute(this.positionAttribute,c),ni.b.fromBufferAttribute(this.positionAttribute,u),ni.c.fromBufferAttribute(this.positionAttribute,h),t.set(0,0,0).addScaledVector(ni.a,a).addScaledVector(ni.b,o).addScaledVector(ni.c,1-(a+o)),i!==void 0&&(this.normalAttribute!==void 0?(ni.a.fromBufferAttribute(this.normalAttribute,c),ni.b.fromBufferAttribute(this.normalAttribute,u),ni.c.fromBufferAttribute(this.normalAttribute,h),i.set(0,0,0).addScaledVector(ni.a,a).addScaledVector(ni.b,o).addScaledVector(ni.c,1-(a+o)).normalize()):ni.getNormal(i)),n!==void 0&&this.colorAttribute!==void 0&&(ni.a.fromBufferAttribute(this.colorAttribute,c),ni.b.fromBufferAttribute(this.colorAttribute,u),ni.c.fromBufferAttribute(this.colorAttribute,h),Uf.set(0,0,0).addScaledVector(ni.a,a).addScaledVector(ni.b,o).addScaledVector(ni.c,1-(a+o)),n.r=Uf.x,n.g=Uf.y,n.b=Uf.z),s!==void 0&&this.uvAttribute!==void 0&&(xy.fromBufferAttribute(this.uvAttribute,c),vy.fromBufferAttribute(this.uvAttribute,u),yy.fromBufferAttribute(this.uvAttribute,h),s.set(0,0).addScaledVector(xy,a).addScaledVector(vy,o).addScaledVector(yy,1-(a+o))),this}};var Bf=class{constructor(e=Math){this.grad3=[[1,1,0],[-1,1,0],[1,-1,0],[-1,-1,0],[1,0,1],[-1,0,1],[1,0,-1],[-1,0,-1],[0,1,1],[0,-1,1],[0,1,-1],[0,-1,-1]],this.grad4=[[0,1,1,1],[0,1,1,-1],[0,1,-1,1],[0,1,-1,-1],[0,-1,1,1],[0,-1,1,-1],[0,-1,-1,1],[0,-1,-1,-1],[1,0,1,1],[1,0,1,-1],[1,0,-1,1],[1,0,-1,-1],[-1,0,1,1],[-1,0,1,-1],[-1,0,-1,1],[-1,0,-1,-1],[1,1,0,1],[1,1,0,-1],[1,-1,0,1],[1,-1,0,-1],[-1,1,0,1],[-1,1,0,-1],[-1,-1,0,1],[-1,-1,0,-1],[1,1,1,0],[1,1,-1,0],[1,-1,1,0],[1,-1,-1,0],[-1,1,1,0],[-1,1,-1,0],[-1,-1,1,0],[-1,-1,-1,0]],this.p=[];for(let t=0;t<256;t++)this.p[t]=Math.floor(e.random()*256);this.perm=[];for(let t=0;t<512;t++)this.perm[t]=this.p[t&255];this.simplex=[[0,1,2,3],[0,1,3,2],[0,0,0,0],[0,2,3,1],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,2,3,0],[0,2,1,3],[0,0,0,0],[0,3,1,2],[0,3,2,1],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,3,2,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,2,0,3],[0,0,0,0],[1,3,0,2],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,3,0,1],[2,3,1,0],[1,0,2,3],[1,0,3,2],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,0,3,1],[0,0,0,0],[2,1,3,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,0,1,3],[0,0,0,0],[0,0,0,0],[0,0,0,0],[3,0,1,2],[3,0,2,1],[0,0,0,0],[3,1,2,0],[2,1,0,3],[0,0,0,0],[0,0,0,0],[0,0,0,0],[3,1,0,2],[0,0,0,0],[3,2,0,1],[3,2,1,0]]}noise(e,t){let i,n,s,a=.5*(Math.sqrt(3)-1),o=(e+t)*a,l=Math.floor(e+o),c=Math.floor(t+o),u=(3-Math.sqrt(3))/6,h=(l+c)*u,f=l-h,d=c-h,p=e-f,g=t-d,m,_;p>g?(m=1,_=0):(m=0,_=1);let v=p-m+u,M=g-_+u,y=p-1+2*u,b=g-1+2*u,T=l&255,x=c&255,S=this.perm[T+this.perm[x]]%12,I=this.perm[T+m+this.perm[x+_]]%12,A=this.perm[T+1+this.perm[x+1]]%12,D=.5-p*p-g*g;D<0?i=0:(D*=D,i=D*D*this._dot(this.grad3[S],p,g));let L=.5-v*v-M*M;L<0?n=0:(L*=L,n=L*L*this._dot(this.grad3[I],v,M));let O=.5-y*y-b*b;return O<0?s=0:(O*=O,s=O*O*this._dot(this.grad3[A],y,b)),70*(i+n+s)}noise3d(e,t,i){let n,s,a,o,c=(e+t+i)*.3333333333333333,u=Math.floor(e+c),h=Math.floor(t+c),f=Math.floor(i+c),d=1/6,p=(u+h+f)*d,g=u-p,m=h-p,_=f-p,v=e-g,M=t-m,y=i-_,b,T,x,S,I,A;v>=M?M>=y?(b=1,T=0,x=0,S=1,I=1,A=0):v>=y?(b=1,T=0,x=0,S=1,I=0,A=1):(b=0,T=0,x=1,S=1,I=0,A=1):M<y?(b=0,T=0,x=1,S=0,I=1,A=1):v<y?(b=0,T=1,x=0,S=0,I=1,A=1):(b=0,T=1,x=0,S=1,I=1,A=0);let D=v-b+d,L=M-T+d,O=y-x+d,P=v-S+2*d,B=M-I+2*d,G=y-A+2*d,U=v-1+3*d,K=M-1+3*d,k=y-1+3*d,C=u&255,W=h&255,ie=f&255,xe=this.perm[C+this.perm[W+this.perm[ie]]]%12,X=this.perm[C+b+this.perm[W+T+this.perm[ie+x]]]%12,de=this.perm[C+S+this.perm[W+I+this.perm[ie+A]]]%12,_e=this.perm[C+1+this.perm[W+1+this.perm[ie+1]]]%12,me=.6-v*v-M*M-y*y;me<0?n=0:(me*=me,n=me*me*this._dot3(this.grad3[xe],v,M,y));let he=.6-D*D-L*L-O*O;he<0?s=0:(he*=he,s=he*he*this._dot3(this.grad3[X],D,L,O));let Te=.6-P*P-B*B-G*G;Te<0?a=0:(Te*=Te,a=Te*Te*this._dot3(this.grad3[de],P,B,G));let it=.6-U*U-K*K-k*k;return it<0?o=0:(it*=it,o=it*it*this._dot3(this.grad3[_e],U,K,k)),32*(n+s+a+o)}noise4d(e,t,i,n){let s=this.grad4,a=this.simplex,o=this.perm,l=(Math.sqrt(5)-1)/4,c=(5-Math.sqrt(5))/20,u,h,f,d,p,g=(e+t+i+n)*l,m=Math.floor(e+g),_=Math.floor(t+g),v=Math.floor(i+g),M=Math.floor(n+g),y=(m+_+v+M)*c,b=m-y,T=_-y,x=v-y,S=M-y,I=e-b,A=t-T,D=i-x,L=n-S,O=I>A?32:0,P=I>D?16:0,B=A>D?8:0,G=I>L?4:0,U=A>L?2:0,K=D>L?1:0,k=O+P+B+G+U+K,C=a[k][0]>=3?1:0,W=a[k][1]>=3?1:0,ie=a[k][2]>=3?1:0,xe=a[k][3]>=3?1:0,X=a[k][0]>=2?1:0,de=a[k][1]>=2?1:0,_e=a[k][2]>=2?1:0,me=a[k][3]>=2?1:0,he=a[k][0]>=1?1:0,Te=a[k][1]>=1?1:0,it=a[k][2]>=1?1:0,Fe=a[k][3]>=1?1:0,Ve=I-C+c,Oe=A-W+c,Q=D-ie+c,$=L-xe+c,te=I-X+2*c,z=A-de+2*c,pe=D-_e+2*c,qe=L-me+2*c,De=I-he+3*c,Ge=A-Te+3*c,Qe=D-it+3*c,tt=L-Fe+3*c,H=I-1+4*c,at=A-1+4*c,Ke=D-1+4*c,Je=L-1+4*c,j=m&255,we=_&255,fe=v&255,Le=M&255,R=o[j+o[we+o[fe+o[Le]]]]%32,E=o[j+C+o[we+W+o[fe+ie+o[Le+xe]]]]%32,q=o[j+X+o[we+de+o[fe+_e+o[Le+me]]]]%32,ge=o[j+he+o[we+Te+o[fe+it+o[Le+Fe]]]]%32,le=o[j+1+o[we+1+o[fe+1+o[Le+1]]]]%32,Me=.6-I*I-A*A-D*D-L*L;Me<0?u=0:(Me*=Me,u=Me*Me*this._dot4(s[R],I,A,D,L));let Ee=.6-Ve*Ve-Oe*Oe-Q*Q-$*$;Ee<0?h=0:(Ee*=Ee,h=Ee*Ee*this._dot4(s[E],Ve,Oe,Q,$));let Z=.6-te*te-z*z-pe*pe-qe*qe;Z<0?f=0:(Z*=Z,f=Z*Z*this._dot4(s[q],te,z,pe,qe));let re=.6-De*De-Ge*Ge-Qe*Qe-tt*tt;re<0?d=0:(re*=re,d=re*re*this._dot4(s[ge],De,Ge,Qe,tt));let ve=.6-H*H-at*at-Ke*Ke-Je*Je;return ve<0?p=0:(ve*=ve,p=ve*ve*this._dot4(s[le],H,at,Ke,Je)),27*(u+h+f+d+p)}_dot(e,t,i){return e[0]*t+e[1]*i}_dot3(e,t,i,n){return e[0]*t+e[1]*i+e[2]*n}_dot4(e,t,i,n,s){return e[0]*t+e[1]*i+e[2]*n+e[3]*s}};function qi(r=1){let e=r>>>0;return function(){e|=0,e=e+1831565813|0;let t=Math.imul(e^e>>>15,1|e);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}var QA=new Bf({random:qi(7)}),fu=(r,e)=>QA.noise(r,e);function pi(r,e,t=5,i=2.03,n=.5){let s=.5,a=1,o=0;for(let l=0;l<t;l++)o+=s*fu(r*a,e*a),a*=i,s*=n;return o}function zf(r,e,t=5){let i=.5,n=1,s=0,a=1;for(let o=0;o<t;o++){let l=1-Math.abs(fu(r*n,e*n));l*=l,l*=a,a=Math.min(1,Math.max(0,l*1.6)),s+=l*i,n*=2.05,i*=.5}return s}var $t=(r,e=0,t=1)=>Math.min(t,Math.max(e,r)),nt=(r,e,t)=>r+(e-r)*t,yt=r=>(r=$t(r),r*r*(3-2*r));var ze=(r,e,t)=>$t((r-e)/(t-e)),pu=r=>r>=1?1:1-Math.pow(2,-10*r),Nt=r=>(r=$t(r),r<.5?4*r*r*r:1-Math.pow(-2*r+2,3)/2);function Di(r,e=r){let t=document.createElement("canvas");return t.width=r,t.height=e,t}function Yi(r,{srgb:e=!1,repeat:t=!1,aniso:i=4}={}){let n=new Rc(r);return e&&(n.colorSpace=Xi),t&&(n.wrapS=n.wrapT=Ho),n.anisotropy=i,n.needsUpdate=!0,n}function $r(r,e,t,i=2,n=!0){let s=Di(e,t),a=s.getContext("2d"),o=a.createImageData(e,t),l=o.data,c=(u,h)=>(n?(u=(u+e)%e,h=(h+t)%t):(u=$t(u,0,e-1),h=$t(h,0,t-1)),r[h*e+u]);for(let u=0;u<t;u++)for(let h=0;h<e;h++){let f=(c(h+1,u)-c(h-1,u))*i,d=(c(h,u+1)-c(h,u-1))*i,p=-f,g=d,m=1,_=Math.hypot(p,g,m);p/=_,g/=_,m/=_;let v=(u*e+h)*4;l[v]=(p*.5+.5)*255,l[v+1]=(g*.5+.5)*255,l[v+2]=(m*.5+.5)*255,l[v+3]=255}return a.putImageData(o,0,0),s}function ll(r){let{width:e,height:t}=r,i=r.getContext("2d",{willReadFrequently:!0}).getImageData(0,0,e,t).data,n=new Float32Array(e*t);for(let s=0;s<e*t;s++)n[s]=i[s*4]/255;return n}function My(r,e,t){let i=Di(r,e),n=i.getContext("2d");return n.fillStyle="#000",n.fillRect(0,0,r,e),t(n),ll(i)}function Dr(r){let e=new Pe(r);return[e.r*255,e.g*255,e.b*255]}function ra(r,e,t){return[r[0]+(e[0]-r[0])*t,r[1]+(e[1]-r[1])*t,r[2]+(e[2]-r[2])*t]}function kf(r,e,t){let i=Di(r,e),n=Di(r,e),s=i.getContext("2d"),a=n.getContext("2d"),o=s.createImageData(r,e),l=a.createImageData(r,e);for(let c=0;c<e;c++)for(let u=0;u<r;u++){let h=(c*r+u)*4,[f,d,p,g]=t(u,c,c*r+u);o.data[h]=f,o.data[h+1]=d,o.data[h+2]=p,o.data[h+3]=255;let m=$t(g)*255;l.data[h]=m,l.data[h+1]=m,l.data[h+2]=m,l.data[h+3]=255}return s.putImageData(o,0,0),a.putImageData(l,0,0),{col:i,rough:n}}function Hf(r=512,e={}){let t=qi(e.seed||3),i=r,n=r,s=My(i,n,g=>{g.lineCap="round";for(let m=0;m<260;m++){g.strokeStyle=`rgba(255,255,255,${.15+t()*.35})`,g.lineWidth=.5+t()*1.1;let _=t()*i,v=t()*n,M=t()*Math.PI,y=6+t()*50;g.beginPath(),g.moveTo(_,v),g.lineTo(_+Math.cos(M)*y,v+Math.sin(M)*y),g.stroke()}}),a=My(i,n,g=>{if(e.fur){g.lineCap="round";let m=26;for(let _=0;_<m;_++)for(let v=0;v<40;v++){let M=v/40*i+_%2*(i/80)+t()*4,y=_/m*n+t()*4;g.strokeStyle=`rgba(255,255,255,${.6+t()*.4})`,g.lineWidth=1.6+t(),g.beginPath(),g.moveTo(M,y),g.quadraticCurveTo(M+5,y+7,M+2+t()*3,y+16+t()*4),g.stroke()}}if(e.scales){let v=i/18,M=n/12;g.lineWidth=2.2;for(let y=0;y<13;y++)for(let b=0;b<19;b++){let T=b*v+y%2*v*.5,x=y*M;g.strokeStyle="rgba(255,255,255,0.9)",g.beginPath(),g.arc(T,x,v*.55,.15*Math.PI,.85*Math.PI),g.stroke()}}}),o=new Float32Array(i*n),l=Dr(e.color||"#A8733A"),c=Dr("#4a2f16"),u=Dr("#3f4a35"),h=Dr("#e3b46a"),{col:f,rough:d}=kf(i,n,(g,m,_)=>{let v=g/i,M=m/n,y=pi(v*3,M*3,3),b=fu(v*60,M*60)*.5+.5,T=s[_],x=a[_];o[_]=.5+y*.15+b*.05-T*.12-x*.35;let S=ra(l,c,$t(.35-y*.8+x*.55));S=ra(S,u,$t((y-.25)*1.6)*(e.patina??.45)),S=ra(S,h,T*.45);let I=.32+y*.18+b*.08+x*.25-T*.12;return[S[0],S[1],S[2],I]}),p=$r(o,i,n,e.strength||3.2);return{map:Yi(f,{srgb:!0,repeat:!0}),roughnessMap:Yi(d,{repeat:!0}),normalMap:Yi(p,{repeat:!0})}}function Gf(r=512,e={}){let t=r,i=r,n=new Float32Array(t*i),s=Dr(e.color||"#ECE4D6"),a=Dr(e.vein||"#b9ab95"),o=Dr("#d9c9ad"),{col:l,rough:c}=kf(t,i,(u,h,f)=>{let d=u/t,p=h/i,g=pi(d*3.2,p*3.2,5),m=Math.abs(Math.sin((d*5+p*2+g*3.2)*Math.PI)),_=Math.pow(1-m,18),v=pi(d*8+3,p*8,3)*.5+.5;n[f]=.5-_*.05+v*.02;let M=ra(s,o,v*.5);return M=ra(M,a,_*.8),[M[0],M[1],M[2],.35+v*.25+_*.1]});return{map:Yi(l,{srgb:!0,repeat:!0}),roughnessMap:Yi(c,{repeat:!0}),normalMap:Yi($r(n,t,i,1.2),{repeat:!0})}}function bs(r=256,e={}){let t=r,i=r,n=new Float32Array(t*i),s=Dr(e.color||"#6b4a2c"),a=Dr("#3a2615"),{col:o,rough:l}=kf(t,i,(c,u,h)=>{let f=c/t,d=u/i,p=pi(f*2,d*8,3),g=Math.sin((f*40+p*6)*Math.PI)*.5+.5,m=fu(f*200,d*8)*.5+.5;n[h]=g*.3+m*.2;let _=ra(s,a,g*.55+m*.2);return[_[0],_[1],_[2],.7+m*.2]});return{map:Yi(o,{srgb:!0,repeat:!0}),roughnessMap:Yi(l,{repeat:!0}),normalMap:Yi($r(n,t,i,2.5),{repeat:!0})}}function Ya(r=512,e={}){let t=r,i=r,n=qi(e.seed||11),s=e.rows||6,a=e.cols||3,o=[];for(let d=0;d<200;d++)o.push(n());let l=Dr(e.color||"#8c8476"),c=Dr(e.dark||"#4b463e"),u=new Float32Array(t*i),{col:h,rough:f}=kf(t,i,(d,p,g)=>{let m=d/t,_=p/i,v=_*s,M=Math.floor(v),y=M%2*.5,b=m*a+y,T=Math.floor(b),x=b-T,S=v-M,I=Math.min(x,1-x,S*(a/s)*1.2,(1-S)*(a/s)*1.2),A=$t(1-I/.025),D=o[(M*7+T*13+1e3)%200],L=pi(m*10,_*10,4);u[g]=.6-A*.5+L*.12-$t(.06-I)*2;let O=ra(l,c,D*.45+$t(L*.6+.2)*.35);return O=ra(O,c,A*.7),[O[0],O[1],O[2],.82+L*.1]});return{map:Yi(h,{srgb:!0,repeat:!0}),roughnessMap:Yi(f,{repeat:!0}),normalMap:Yi($r(u,t,i,4),{repeat:!0})}}function Sy(r=512,e=128){let t=qi(5),i=Di(r,e),n=i.getContext("2d"),s=["#7b1e12","#b8562a","#7b1e12","#3a1a10","#c99540"],a=9;for(let l=0;l<a;l++)n.fillStyle=s[l%s.length],n.fillRect(l/a*r,0,r/a+1,e);n.globalAlpha=.28,n.strokeStyle="#f0c46b",n.lineWidth=1.2;for(let l=0;l<e+10;l+=10)for(let c=0;c<r+12;c+=12)n.beginPath(),n.arc(c+l/10%2*6,l,6,.1*Math.PI,.9*Math.PI),n.stroke();n.globalAlpha=1;let o=n.getImageData(0,0,r,e);for(let l=0;l<r*e;l++){let c=l%r,u=l/r|0,h=.82+.18*((c+u)%2)+(t()-.5)*.08;o.data[l*4]*=h,o.data[l*4+1]*=h,o.data[l*4+2]*=h}return n.putImageData(o,0,0),n.fillStyle="#c99540",n.fillRect(0,0,6,e),Yi(i,{srgb:!0,repeat:!0})}function j0(r=64){let e=Di(r),t=e.getContext("2d"),i=t.createRadialGradient(r/2,r/2,0,r/2,r/2,r/2);return i.addColorStop(0,"rgba(255,255,255,1)"),i.addColorStop(.25,"rgba(255,255,255,0.6)"),i.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=i,t.fillRect(0,0,r,r),Yi(e)}function mu(r=256,e=9){let t=Di(r),i=t.getContext("2d"),n=i.createImageData(r,r);for(let s=0;s<r;s++)for(let a=0;a<r;a++){let o=a/r-.5,l=s/r-.5,c=Math.hypot(o,l)*2,u=pi(o*4+e,l*4,5)*.5+.5,h=$t((1-c)*1.4)*$t(u*1.6-.25),f=(s*r+a)*4;n.data[f]=n.data[f+1]=n.data[f+2]=255,n.data[f+3]=h*255}return i.putImageData(n,0,0),Yi(t)}function by(r=128){let e=Di(r),t=e.getContext("2d"),i=t.createRadialGradient(r/2,r/2,0,r/2,r/2,r/2);return i.addColorStop(0,"rgba(0,0,0,0.55)"),i.addColorStop(.5,"rgba(0,0,0,0.25)"),i.addColorStop(1,"rgba(0,0,0,0)"),t.fillStyle=i,t.fillRect(0,0,r,r),Yi(e)}function Ts(r,e){return Yi(r,e)}var e2=`
float dHash(vec3 p){ p = fract(p*0.3183099 + 0.1); p *= 17.0; return fract(p.x*p.y*p.z*(p.x+p.y+p.z)); }
float dNoise(vec3 x){ vec3 i = floor(x); vec3 f = fract(x); f = f*f*(3.0-2.0*f);
  return mix(mix(mix(dHash(i+vec3(0,0,0)),dHash(i+vec3(1,0,0)),f.x), mix(dHash(i+vec3(0,1,0)),dHash(i+vec3(1,1,0)),f.x),f.y),
             mix(mix(dHash(i+vec3(0,0,1)),dHash(i+vec3(1,0,1)),f.x), mix(dHash(i+vec3(0,1,1)),dHash(i+vec3(1,1,1)),f.x),f.y), f.z); }
float dFbm(vec3 p){ return dNoise(p)*0.62 + dNoise(p*2.3)*0.38; }`;function Ey(r=2.2,e="#E0B252"){return{uDissolve:{value:0},uDScale:{value:r},uDEdge:{value:new Pe(e)}}}function t2(r,e){let t=r.onBeforeCompile;return r.onBeforeCompile=(i,n)=>{t&&t(i,n),Object.assign(i.uniforms,e),i.vertexShader=i.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vDWorld;`).replace("#include <project_vertex>",`#include <project_vertex>
        vec4 dP = vec4(transformed, 1.0);
        #ifdef USE_INSTANCING
          dP = instanceMatrix * dP;
        #endif
        vDWorld = (modelMatrix * dP).xyz;`),i.fragmentShader=i.fragmentShader.replace("#include <common>",`#include <common>
        varying vec3 vDWorld; uniform float uDissolve; uniform float uDScale; uniform vec3 uDEdge;
        ${e2}`).replace("#include <clipping_planes_fragment>",`#include <clipping_planes_fragment>
        float dn = dFbm(vDWorld * uDScale);
        float dth = uDissolve * 1.12 - 0.06;
        if (dn < dth) discard;
        float dEdge = (1.0 - smoothstep(0.0, 0.045, dn - dth)) * step(0.001, uDissolve) * (1.0 - smoothstep(0.85, 1.0, uDissolve));`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
        totalEmissiveRadiance += uDEdge * dEdge * 2.6;`)},r.customProgramCacheKey=()=>"dissolve-"+r.type,r}function wy(r,e){r.traverse(t=>{if(!t.material||t.userData.noDissolve)return;(Array.isArray(t.material)?t.material:[t.material]).forEach(n=>{!n.userData.dissolve&&(n.isMeshStandardMaterial||n.isMeshPhysicalMaterial||n.isMeshLambertMaterial)&&(t2(n,e),n.userData.dissolve=!0)})})}var cl=new N,Ty=new ut,i2=new N;function Ay(r,e,t=1){r.updateMatrixWorld(!0);let i=qi(t),n=[];r.traverse(l=>{if(!l.isMesh||!l.visible||l.userData.noSample)return;let c=!0,u=l;for(;u;)u.visible||(c=!1),u=u.parent;if(!c||!l.geometry.attributes.position)return;let h=l.geometry;if(!h.index&&h.attributes.position.count<3)return;if(h.index){let _=new Ct;_.setIndex(h.index),_.setAttribute("position",h.attributes.position),h=_.toNonIndexed()}else{let _=new Ct;_.setAttribute("position",h.attributes.position),h=_}let f=new Of(new be(h)).setRandomGenerator(i).build(),d=f.distribution?f.distribution[f.distribution.length-1]:1,p=new N;l.matrixWorld.decompose(new N,new ci,p);let g=Math.abs(p.x*p.y+p.y*p.z+p.x*p.z)/3,m=l.isInstancedMesh?l.count:1;n.push({o:l,sampler:f,w:d*g*m*(l.userData.sampleWeight??1)})});let s=n.reduce((l,c)=>l+c.w,0)||1,a=new Float32Array(e*3),o=0;for(n.forEach((l,c)=>{let u=c===n.length-1?e-o:Math.round(l.w/s*e);for(let h=0;h<u&&o<e;h++,o++)l.sampler.sample(cl,i2),l.o.isInstancedMesh&&(l.o.getMatrixAt(Math.floor(i()*l.o.count),Ty),cl.applyMatrix4(Ty)),cl.applyMatrix4(l.o.matrixWorld),a[o*3]=cl.x,a[o*3+1]=cl.y,a[o*3+2]=cl.z});o<e;o++)a[o*3]=a[o%Math.max(1,o)*3],a[o*3+1]=a[o%Math.max(1,o)*3+1],a[o*3+2]=a[o%Math.max(1,o)*3+2];for(let l=e-1;l>0;l--){let c=Math.floor(i()*(l+1));for(let u=0;u<3;u++){let h=a[l*3+u];a[l*3+u]=a[c*3+u],a[c*3+u]=h}}return a}var n2=`
attribute vec3 aFrom; attribute vec3 aTo; attribute vec4 aRand;
uniform float uMix; uniform float uTime; uniform float uSize; uniform float uSwirl; uniform float uLift; uniform float uPR;
varying float vGlow; varying float vA;
void main(){
  float d = aRand.x * 0.45;
  float m = smoothstep(d, d + 0.55, uMix);
  vec3 p = mix(aFrom, aTo, m);
  float arc = sin(m * 3.14159265);
  p += vec3(sin(aRand.y*6.283 + uTime*0.9 + m*5.0), cos(aRand.z*6.283 + uTime*0.7 + m*4.0), sin(aRand.w*6.283 + uTime*0.8)) * arc * uSwirl;
  p.y += arc * uLift * (0.4 + aRand.y);
  vec4 mv = modelViewMatrix * vec4(p, 1.0);
  gl_Position = projectionMatrix * mv;
  float twinkle = 0.65 + 0.35 * sin(uTime * (2.0 + aRand.z * 4.0) + aRand.w * 30.0);
  gl_PointSize = uSize * uPR * (0.55 + aRand.w * 0.9) * (1.0 + arc * 0.8) / max(0.5, -mv.z);
  vGlow = arc; vA = twinkle;
}`,r2=`
uniform sampler2D uTex; uniform vec3 uColA; uniform vec3 uColB; uniform float uOpacity;
varying float vGlow; varying float vA;
void main(){
  vec4 t = texture2D(uTex, gl_PointCoord);
  vec3 c = mix(uColA, uColB, vGlow);
  gl_FragColor = vec4(c * (0.75 + vGlow * 0.55), t.a * uOpacity * vA * 0.8);
}`,Vf=class{constructor(e){this.n=e;let t=new Ct,i=qi(21),n=new Float32Array(e*4);for(let s=0;s<e*4;s++)n[s]=i();t.setAttribute("position",new vt(new Float32Array(e*3),3)),t.setAttribute("aFrom",new vt(new Float32Array(e*3),3)),t.setAttribute("aTo",new vt(new Float32Array(e*3),3)),t.setAttribute("aRand",new vt(n,4)),this.u={uMix:{value:0},uTime:{value:0},uSize:{value:24},uSwirl:{value:.35},uLift:{value:.6},uPR:{value:1},uTex:{value:j0(64)},uColA:{value:new Pe("#E0B252")},uColB:{value:new Pe("#ffcf7a")},uOpacity:{value:0}},this.points=new qo(t,new ti({uniforms:this.u,vertexShader:n2,fragmentShader:r2,transparent:!0,depthWrite:!1,blending:Wr})),this.points.frustumCulled=!1,this.points.renderOrder=5,this.points.visible=!1,this.key=null}setShapes(e,t,i){if(this.key===e)return;this.key=e;let n=this.points.geometry;n.attributes.aFrom.array.set(t.subarray(0,this.n*3)),n.attributes.aFrom.needsUpdate=!0,n.attributes.aTo.array.set(i.subarray(0,this.n*3)),n.attributes.aTo.needsUpdate=!0}},s2=`
attribute vec4 aRand; uniform float uTime; uniform float uSize; uniform float uPR; uniform vec3 uBox; uniform float uSpeed;
varying float vA;
void main(){
  float life = fract(aRand.w + uTime * uSpeed * (0.4 + aRand.x * 0.6));
  vec3 p = vec3((aRand.x - 0.5) * uBox.x, -uBox.y * 0.5 + life * uBox.y, (aRand.y - 0.5) * uBox.z);
  p.x += sin(uTime * 0.8 + aRand.z * 20.0 + life * 6.0) * 0.35;
  p.z += cos(uTime * 0.6 + aRand.x * 20.0) * 0.25;
  vec4 mv = modelViewMatrix * vec4(p, 1.0);
  gl_Position = projectionMatrix * mv;
  vA = smoothstep(0.0, 0.15, life) * (1.0 - smoothstep(0.6, 1.0, life)) * (0.5 + 0.5 * sin(uTime * 7.0 + aRand.z * 50.0));
  gl_PointSize = uSize * uPR * (0.4 + aRand.z) / max(0.5, -mv.z);
}`,a2=`
uniform sampler2D uTex; uniform vec3 uCol; uniform float uOpacity; varying float vA;
void main(){ vec4 t = texture2D(uTex, gl_PointCoord); gl_FragColor = vec4(uCol * 2.2, t.a * vA * uOpacity); }`,ul=class{constructor(e,t=[10,8,6],i="#ff8a3a"){let n=new Ct,s=qi(33),a=new Float32Array(e*4);for(let o=0;o<e*4;o++)a[o]=s();n.setAttribute("position",new vt(new Float32Array(e*3),3)),n.setAttribute("aRand",new vt(a,4)),this.u={uTime:{value:0},uSize:{value:18},uPR:{value:1},uBox:{value:new N(...t)},uSpeed:{value:.07},uTex:{value:j0(32)},uCol:{value:new Pe(i)},uOpacity:{value:1}},this.points=new qo(n,new ti({uniforms:this.u,vertexShader:s2,fragmentShader:a2,transparent:!0,depthWrite:!1,blending:Wr})),this.points.frustumCulled=!1,this.points.userData.noSample=!0}};var Wf=class{constructor(e,t,i){this.stage=e,this.data=t,this.modules=i,this.layout(),this.particles=new Vf(e.tier.particles),e.scene.add(this.particles.points),i.forEach(n=>e.scene.add(n.scene.group)),this.rigTmp=_y(Bi()),this.camA={pos:new N,target:new N,fov:35},this.tmpTarget=new N}layout(){let e=this.data.reduce((n,s)=>n+s.vh,0);this.totalVh=e;let t=0;this.entries=this.data.map(n=>{let s={id:n.id,start:t/e,end:(t+n.vh)/e};return t+=n.vh,s});let i=Object.fromEntries(this.entries.map(n=>[n.id,n]));this.tw=95/e,this.modules.forEach((n,s)=>{n.start=i[n.entries[0]].start,n.end=i[n.entries[n.entries.length-1]].end,n.a=s===0?n.start:n.start+this.tw/2,n.b=s===this.modules.length-1?n.end:n.end-this.tw/2})}prepareShapes(e){let t=this.modules[e],i=this.modules[e+1],n=this.particles.n;t.endShape=t.scene.sample(1,n,100+e),i.startShape=i.scene.sample(i.scene.sampleStartT??0,n,200+e)}local(e,t){return Math.min(1,Math.max(0,(t-e.a)/(e.b-e.a)))}update(e,t,i){let n=this.modules,s=n.findIndex(_=>e<_.end);s<0&&(s=n.length-1);let a=n[s],o=null,l=0;s<n.length-1&&e>a.b?(o=n[s+1],l=(e-a.b)/(o.a-a.b)):s>0&&e<a.a&&(o=a,a=n[s-1],l=(e-a.b)/(o.a-a.b)),l=Math.min(1,Math.max(0,l)),this.current=o&&l>.5?o:a,this.currentIndex=n.indexOf(this.current);for(let _ of n)_!==a&&_!==o&&(_.scene.group.visible=!1);let c=this.stage,u=c.camera,h=this.particles;if(!o){a.scene.group.visible=!0,a.scene.setDissolve(0);let _=this.local(a,e);a.scene.update(_,t,i),this.applyCam(a.scene.cam(_)),c.applyRig(a.scene.rig(_)),h.points.visible=!1,this.transition=null;return}let f=l<.72,d=l>.28;a.scene.group.visible=f,o.scene.group.visible=d,a.scene.setDissolve(yt(ze(l,.03,.7))),o.scene.setDissolve(1-yt(ze(l,.3,.97))),f&&a.scene.update(1,t,i),d&&o.scene.update(0,t,i);let p=Nt(l),g=a.scene.cam(1);this.camA.pos.copy(g.pos),this.camA.target.copy(g.target),this.camA.fov=g.fov;let m=o.scene.cam(0);if(this.camA.pos.lerp(m.pos,p),this.camA.target.lerp(m.target,p),this.camA.fov+=(m.fov-this.camA.fov)*p,this.applyCam(this.camA),gy(a.scene.rig(1),o.scene.rig(0),yt(l),this.rigTmp),c.applyRig(this.rigTmp),a.endShape&&o.startShape){h.setShapes(n.indexOf(a),a.endShape,o.startShape),h.points.visible=!0,h.u.uMix.value=yt(ze(l,.12,.88)),h.u.uOpacity.value=yt(ze(l,0,.18))*(1-yt(ze(l,.82,1))),h.u.uTime.value=t,h.u.uPR.value=c.dpr;let _=o.scene.particleColor||a.scene.particleColor;_?h.u.uColA.value.set(_):h.u.uColA.value.set("#E0B252")}this.transition={A:a,B:o,k:l}}applyCam(e){let t=this.stage.camera,{w:i,h:n}=this.stage.size,s=i/n,a=Math.min(e.kMax||1.9,Math.max(1,1.05/s));t.position.copy(e.pos).sub(e.target).multiplyScalar(a).add(e.target),t.lookAt(e.target),Math.abs(t.fov-e.fov)>.01&&(t.fov=e.fov,t.updateProjectionMatrix())}};var Lr=r=>r.replace(/&/g,"&amp;").replace(/</g,"&lt;");function o2(r){let e=0;return r.map(([t,i])=>t.trim().split(/\s+/).map(n=>{let s=`<span class="w"><span style="--i:${e++}">${Lr(n)}</span></span>`;return i?`<em>${s}</em>`:s}).join(" ")).join(" ")}var Xf=class{constructor(e,t,i){this.root=e,this.data=t,this.film=i,this.v=new N,e.innerHTML=t.map((s,a)=>{let o=s.beats.map((l,c)=>{if(l.cause!==void 0){let u=nx[l.cause];return`<div class="beat beat--cause" data-b="${c}"><p class="tag tag--${u.tag==="Sigur"?"sure":"debated"}">${u.tag}</p><h3>${Lr(u.title)}</h3><p>${Lr(u.text)}</p></div>`}if(l.stop!==void 0){let u=rx[l.stop];return`<div class="beat beat--stop" data-b="${c}"><h3>${Lr(u.title)}</h3><p>${Lr(u.text)}</p>${u.note?`<p class="note">${Lr(u.note)}</p>`:""}</div>`}return l.frieze?`<div class="beat beat--frieze" data-b="${c}">${sx.map((u,h)=>`<div class="fz" data-k="${h}"><span class="fz__n">${h+1} / 6</span><h3>${Lr(u.title)}</h3><p>${Lr(u.text)}</p></div>`).join("")}</div>`:`<div class="beat" data-b="${c}">${(l.text||[]).map(u=>`<p>${Lr(u)}</p>`).join("")}</div>`}).join("");return`<section class="cap cap--${s.id}" data-id="${s.id}" data-theme="${s.theme}" aria-labelledby="cap-${s.id}">
        <p class="cap__n" aria-hidden="true">${String(a+1).padStart(2,"0")}<span> / ${String(t.length).padStart(2,"0")}</span></p>
        <h2 class="cap__title" id="cap-${s.id}">${o2(s.title)}</h2>
        <div class="cap__beats">${o}</div>
      </section>`}).join("")+'<div class="labels" aria-hidden="true"><svg class="labels__svg"></svg></div><div class="pins" aria-hidden="true"></div>',this.caps=[...e.querySelectorAll(".cap")],this.beats=this.caps.map(s=>[...s.querySelectorAll(".cap__beats > .beat")]),this.fz=[...e.querySelectorAll(".fz")];let n=t.find(s=>s.id==="draco");this.labelsEl=e.querySelector(".labels"),this.svg=e.querySelector(".labels__svg"),this.labels=n.labels.map(s=>{let a=document.createElement("div");a.className="lbl",a.innerHTML=`<h3>${Lr(s.title)}</h3><p>${Lr(s.text)}</p>`,this.labelsEl.appendChild(a);let o=document.createElementNS("http://www.w3.org/2000/svg","polyline"),l=document.createElementNS("http://www.w3.org/2000/svg","circle");l.setAttribute("r","3.5");let c=document.createElementNS("http://www.w3.org/2000/svg","text");return c.setAttribute("text-anchor","middle"),this.svg.append(o,l,c),{...s,el:a,line:o,dot:l,num:c}}),this.pinsEl=e.querySelector(".pins"),this.pinPool=[],this.state={}}project(e,t,i,n){return this.v.copy(e).project(t),{x:(this.v.x*.5+.5)*i,y:(-this.v.y*.5+.5)*n,behind:this.v.z>1}}update(e){let t=this.film.entries;t.forEach((s,a)=>{let o=(e-s.start)/(s.end-s.start),l=a===0,c=a===t.length-1,u=(l?o>=-.01:o>.035)&&(c?o<1:o<.965);this.caps[a]._on!==u&&(this.caps[a]._on=u,this.caps[a].classList.toggle("is-on",u));let h=this.data[a].beats,f=this.film.modules.find(g=>g.entries.length===1&&g.entries[0]===s.id),d=f?Math.min(1,Math.max(0,(e-f.a)/(f.b-f.a))):o,p=0;h.forEach((g,m)=>{d>=g.at&&(p=m)}),this.caps[a]._b!==p&&(this.caps[a]._b=p,this.beats[a].forEach((g,m)=>g.classList.toggle("is-on",m===p))),this.data[a].id==="draco"&&this.drawLabels(u&&o>.56&&o<.93)});let i=this.film.modules.find(s=>s.scene.id==="column"),n=i&&i.scene.friezeIndex!==void 0?i.scene.friezeIndex:-1;if(this._fi!==n){this._fi=n,this.fz.forEach((a,o)=>a.classList.toggle("is-on",o===n));let s=this.caps.find(a=>a.dataset.id==="column");s&&s.classList.toggle("is-frieze",n>=0)}this.drawPins()}drawLabels(e){if(this.labelsEl.classList.toggle("is-on",e),!e)return;let t=this.film.modules.find(u=>u.scene.id==="draco"),i=this.film.stage.camera,{w:n,h:s}=this.film.stage.size,a=t.scene.anchors(),o=n<768;this.svg.setAttribute("viewBox",`0 0 ${n} ${s}`);let l=this.labels.map(u=>({l:u,a:this.project(a[u.part],i,n,s)}));l.forEach(u=>{u.side=u.a.x<n/2?"l":"r"});for(let u of["l","r"]){let h=l.filter(f=>f.side===u).sort((f,d)=>f.a.y-d.a.y);h.length>2&&h.sort((d,p)=>Math.abs(p.a.x-n/2)-Math.abs(d.a.x-n/2)).slice(2).forEach(d=>{d.side=u==="l"?"r":"l"})}let c=[.2,.56];for(let u of["l","r"])l.filter(h=>h.side===u).sort((h,f)=>h.a.y-f.a.y).forEach((h,f)=>{h.slot=c[Math.min(f,1)]});l.forEach(({l:u,a:h,side:f,slot:d})=>{let p=this.labels.indexOf(u),g=o?n-32:Math.min(300,n*.2),m=o?16:f==="r"?n-g-n*.05:n*.05,_=o?s*.37+p*s*.064:s*d;u.el.style.transform=`translate(${m}px, ${_}px)`,u.el.style.textAlign="left",u.el.style.width=g+"px";let v=f==="r"?m-10:m+g+10,M=_+12,y=f==="r"?v-30:v+30;u.line.setAttribute("points",o?"":`${h.x},${h.y} ${y},${M} ${v},${M}`),o||delete u.el.dataset.n,o&&(u.el.dataset.n=this.labels.indexOf(u)+1,u.num.textContent=this.labels.indexOf(u)+1,u.num.setAttribute("x",h.x),u.num.setAttribute("y",h.y+4)),u.num.style.display=o?"":"none",u.dot.setAttribute("cx",h.x),u.dot.setAttribute("cy",h.y),u.dot.setAttribute("r",o?9:3.5)})}drawPins(){let e=this.film.transition?null:this.film.current,t=e&&e.scene.pins?e.scene.pins():[],i=this.film.stage.camera,{w:n,h:s}=this.film.stage.size;for(;this.pinPool.length<t.length;){let a=document.createElement("div");a.className="pin",this.pinsEl.appendChild(a),this.pinPool.push(a)}this.pinPool.forEach((a,o)=>{let l=t[o];if(!l||l.o<=.01){a._v!==0&&(a.style.opacity=0,a._v=0);return}let c=this.project(l.pos,i,n,s);a._t!==l.text&&(a.textContent=l.text,a._t=l.text),a.className="pin"+(l.cls?" pin--"+l.cls:""),a._t2!==l.text&&(a._t2=l.text,a._w=a.offsetWidth);let u=c.x+a._w>n-16?a._w:0;a.style.transform=`translate(${Math.max(12,c.x-u)}px, ${c.y}px)`,a.style.opacity=c.behind?0:l.o,a._v=1})}};var gr=(r,e=document)=>e.querySelector(r),hl=null;async function Q0(r,e={}){let t=new AbortController,i=setTimeout(()=>t.abort(),6e3);try{let n=await fetch(r,{...e,signal:t.signal,headers:{"Content-Type":"application/json"}}),s=await n.json().catch(()=>({}));if(!n.ok)throw new Error(s.error||"Serverul nu a r\u0103spuns corect.");return s}finally{clearTimeout(i)}}async function eg(){if(hl!==null)return hl;if(!/^https?:$/.test(location.protocol))return hl=!1;try{hl=!!(await Q0("api/health")).ok}catch{hl=!1}return hl}var qf=ec.map(r=>r.type==="tf"?r.answer?0:1:r.answer),Yf="dacia-rezultate",Ry=()=>{try{let r=JSON.parse(localStorage.getItem(Yf));return Array.isArray(r)?r:[]}catch{return[]}},Za={ok:(()=>{try{return localStorage.setItem(Yf+"-t","1"),localStorage.removeItem(Yf+"-t"),!0}catch{return!1}})(),save(r,e){let t=Ry(),i=e.map((s,a)=>s===qf[a]?1:0),n={id:t.length+1,name:r.slice(0,40),score:i.reduce((s,a)=>s+a,0),total:qf.length,marks:i,created_at:new Date().toISOString()};return t.push(n),localStorage.setItem(Yf,JSON.stringify(t.slice(-200))),{rank:t.filter(s=>s.score>n.score||s.score===n.score&&s.id<n.id).length+1}},results(){let r=Ry(),e=r.slice().sort((s,a)=>a.score-s.score||s.id-a.id).slice(0,10),t=r.length,i=t?Math.round(r.reduce((s,a)=>s+a.score,0)/t*10)/10:0,n=qf.map((s,a)=>({question:a,percent:t?Math.round(r.filter(o=>o.marks?.[a]).length/t*100):0}));return{top:e,stats:{count:t,average:i,total:qf.length,perQuestion:n}}}},l2=new Intl.DateTimeFormat("ro-RO",{day:"numeric",month:"short"});function Cy(r){let e=gr(".board__list"),t=gr(".board__stats"),i=gr(".board__empty");e.replaceChildren(),i.hidden=r.top.length>0,r.top.forEach(a=>{let o=document.createElement("li"),l=document.createElement("span");l.className="board__name",l.textContent=a.name;let c=document.createElement("span");c.className="board__score",c.textContent=`${a.score} / ${a.total}`;let u=document.createElement("span");u.className="board__date",u.textContent=l2.format(new Date(a.created_at)),o.append(l,c,u),e.appendChild(o)});let n=r.stats;t.replaceChildren();let s=(a,o)=>{let l=document.createElement("div"),c=document.createElement("dt");c.textContent=a;let u=document.createElement("dd");u.textContent=o,l.append(c,u),t.appendChild(l)};if(s("Teste salvate",String(n.count)),n.count){s("Media clasei",`${String(n.average).replace(".",",")} din ${n.total}`);let a=n.perQuestion.slice().sort((o,l)=>o.percent-l.percent)[0];a&&s("Cea mai grea \xEEntrebare",`${ec[a.question].q} (${a.percent}% au r\u0103spuns corect)`)}}async function Py(){if(!await eg()){Za.ok&&Cy(Za.results());return}try{Cy(await Q0("api/results?limit=10"))}catch{}}async function Iy(){if(!gr("#rezultate"))return;let e=await eg();gr(".board__body").hidden=!e&&!Za.ok,gr(".board__off").hidden=e,!e&&Za.ok&&(gr(".board__off").textContent="F\u0103r\u0103 server, rezultatele se salveaz\u0103 doar \xEEn acest browser, pe acest dispozitiv. Pentru un clasament comun al clasei, porne\u0219te site-ul cu serverul inclus (npm start)."),(e||Za.ok)&&Py()}async function Dy(r){let e=gr(".quiz__save");if(!e)return;let t=gr(".quiz__saved"),i=gr("#q-name"),n=gr("button",e);t.textContent="",n.disabled=!1,i.disabled=!1;let s=await eg();e.hidden=!s&&!Za.ok,e.onsubmit=async a=>{a.preventDefault();let o=i.value.trim();if(o.length<2){t.textContent="Scrie un nume de cel pu\u021Bin 2 litere.",i.focus();return}n.disabled=!0,t.textContent="Se salveaz\u0103\u2026";try{let l=s?await Q0("api/results",{method:"POST",body:JSON.stringify({name:o,answers:r})}):Za.save(o,r);t.textContent=`Salvat${s?"":" pe acest dispozitiv"}. E\u0219ti pe locul ${l.rank} \xEEn clasament.`,i.disabled=!0,Py()}catch(l){t.textContent=l.name==="AbortError"?"Serverul nu r\u0103spunde. Verific\u0103 dac\u0103 e pornit \u0219i \xEEncearc\u0103 din nou.":l.message,n.disabled=!1}}}function Ly(){let r=gr(".quiz__save");r&&(r.hidden=!0)}var zi=(r,e=document)=>e.querySelector(r),dl=(r,e=document)=>[...e.querySelectorAll(r)];function Ny(){c2(),u2(),h2(),d2(),f2(),p2(),Iy()}function c2(){let r=dl(".tl__dot"),e=zi("#tl-detail");if(!r.length)return;let t=(i,n)=>{r.forEach((a,o)=>{a.setAttribute("aria-pressed",String(o===i)),a.tabIndex=o===i?0:-1});let s=ax[i];e.innerHTML=`<p class="tl__dyear">${s.year}</p><h3>${s.title}</h3><p>${s.text}</p>`,n&&(r[i].focus(),r[i].scrollIntoView({block:"nearest",inline:"center",behavior:matchMedia("(prefers-reduced-motion: reduce)").matches?"auto":"smooth"}))};r.forEach((i,n)=>{i.addEventListener("click",()=>t(n)),i.addEventListener("keydown",s=>{let a=s.key;(a==="ArrowRight"||a==="ArrowDown")&&(s.preventDefault(),t(Math.min(r.length-1,n+1),!0)),(a==="ArrowLeft"||a==="ArrowUp")&&(s.preventDefault(),t(Math.max(0,n-1),!0)),a==="Home"&&(s.preventDefault(),t(0,!0)),a==="End"&&(s.preventDefault(),t(r.length-1,!0))})})}function u2(){let r=zi(".cmp__stage"),e=zi(".cmp__range input"),t=zi(".cmp__handle");if(!r)return;let i=o=>{o=Math.min(85,Math.max(15,o)),r.style.setProperty("--split",o+"%"),r.dataset.focus=o>62?"l":o<38?"r":"",e.value=Math.round(o)};e.addEventListener("input",()=>i(+e.value));let n=!1,s=o=>{if(!n)return;let l=r.getBoundingClientRect();i((o.clientX-l.left)/l.width*100)};t.addEventListener("pointerdown",o=>{n=!0,t.setPointerCapture(o.pointerId),r.classList.add("is-drag"),s(o)}),t.addEventListener("pointermove",s);let a=()=>{n=!1,r.classList.remove("is-drag")};t.addEventListener("pointerup",a),t.addEventListener("pointercancel",a),r.addEventListener("click",o=>{if(o.target.closest(".cmp__handle"))return;let l=r.getBoundingClientRect();i((o.clientX-l.left)/l.width<.5?72:28)}),i(50)}function h2(){let r=zi(".dict__search input"),e=dl(".dict__item"),t=zi(".dict__empty");if(!r)return;let i=n=>n.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g,"");r.addEventListener("input",()=>{let n=i(r.value.trim()),s=0;e.forEach(a=>{let o=!n||i(a.textContent).includes(n);a.hidden=!o,o&&s++}),t.hidden=s>0})}function d2(){dl(".fact__btn").forEach(r=>r.addEventListener("click",()=>{let e=r.getAttribute("aria-pressed")!=="true";r.setAttribute("aria-pressed",String(e))}))}function f2(){let r=zi(".quiz__form");if(!r)return;let e=dl(".q",r),t=zi(".quiz__next"),i=zi(".quiz__bar span"),n=zi(".quiz__result"),s=zi(".quiz__score"),a=zi(".quiz__msg"),o=zi(".quiz__retry"),l=0,c=0,u=new Array(e.length).fill(-1),h=f=>{e.forEach((d,p)=>{d.hidden=p!==f}),t.disabled=!0,t.textContent=f===e.length-1?"Vezi rezultatul":"\xCEntrebarea urm\u0103toare",i.style.transform=`scaleX(${f/e.length})`};e.forEach((f,d)=>{let p=ec[d],g=dl(".q__opt",f),m=zi(".q__fb",f);g.forEach(_=>_.addEventListener("click",()=>{if(f.dataset.done)return;f.dataset.done="1";let v=+_.dataset.k;u[d]=v;let M=p.type==="tf"?v===0===p.answer:v===p.answer,y=p.type==="tf"?p.answer?0:1:p.answer;M&&c++,g.forEach((b,T)=>{b.setAttribute("aria-disabled","true"),T===y&&b.classList.add("is-right"),T===v&&!M&&b.classList.add("is-wrong"),T===v&&b.setAttribute("aria-pressed","true")}),m.innerHTML=`<p class="q__verdict ${M?"ok":"no"}">${M?"Corect.":"Nu chiar."}</p><p>${p.why}</p>`,t.disabled=!1,t.focus({preventScroll:!0})}))}),t.addEventListener("click",()=>{if(l<e.length-1){l++,h(l),zi(".q__opt",e[l]).focus({preventScroll:!0});return}r.hidden=!0,n.hidden=!1,i.style.transform="scaleX(1)",s.textContent=`Ai r\u0103spuns corect la ${c} din ${e.length} \xEEntreb\u0103ri.`,a.textContent=c===e.length?"Perfect. \u0218tii lec\u021Bia foarte bine.":c>=7?"Foarte bine. Recite\u0219te explica\u021Biile la \xEEntreb\u0103rile gre\u0219ite.":c>=4?"E\u0219ti pe drumul bun. Recite\u0219te lec\u021Bia \u0219i \xEEncearc\u0103 din nou.":"Recite\u0219te lec\u021Bia de mai sus, apoi reia testul.",o.focus({preventScroll:!0}),Dy(u.slice())}),o.addEventListener("click",()=>{l=0,c=0,u.fill(-1),Ly(),e.forEach(f=>{delete f.dataset.done,zi(".q__fb",f).innerHTML="",dl(".q__opt",f).forEach(d=>{d.classList.remove("is-right","is-wrong"),d.removeAttribute("aria-disabled"),d.removeAttribute("aria-pressed")})}),n.hidden=!0,r.hidden=!1,h(0),zi(".q__opt",e[0]).focus()}),h(0)}function p2(){let r=zi(".recap__print");if(!r)return;let e=!1;try{e=window.top!==window.self}catch{e=!0}if(e){r.hidden=!0;return}r.addEventListener("click",()=>{document.documentElement.classList.add("print-recap"),window.print(),setTimeout(()=>document.documentElement.classList.remove("print-recap"),500)}),window.addEventListener("afterprint",()=>document.documentElement.classList.remove("print-recap"))}function Fy(r){r||!matchMedia("(pointer: fine)").matches||document.querySelectorAll(".magnetic").forEach(e=>{e.addEventListener("pointermove",t=>{let i=e.getBoundingClientRect(),n=(t.clientX-i.left-i.width/2)*.25,s=(t.clientY-i.top-i.height/2)*.3;e.style.transform=`translate(${n}px, ${s}px)`}),e.addEventListener("pointerleave",()=>{e.style.transform=""})})}function Uy(r){if(r||!matchMedia("(pointer: fine)").matches)return;let e=0,t=0,i=0;window.addEventListener("pointermove",n=>{t=n.clientX,i=n.clientY,e||(e=requestAnimationFrame(()=>{e=0,document.documentElement.style.setProperty("--mx",t+"px"),document.documentElement.style.setProperty("--my",i+"px")}))},{passive:!0})}var Zf=class{constructor(e){this.btn=e,this.on=!1,this.ctx=null,this.mood=0,e.addEventListener("click",()=>this.toggle())}build(){let e=window.AudioContext||window.webkitAudioContext;if(!e)return!1;let t=this.ctx=new e;this.master=t.createGain(),this.master.gain.value=0,this.master.connect(t.destination);let i=t.sampleRate*4,n=t.createBuffer(1,i,t.sampleRate),s=n.getChannelData(0),a=0;for(let p=0;p<i;p++){let g=Math.random()*2-1;a=(a+.02*g)/1.02,s[p]=a*3.2}let o=t.createBufferSource();o.buffer=n,o.loop=!0;let l=t.createBiquadFilter();l.type="lowpass",l.frequency.value=520,l.Q.value=.7;let c=t.createOscillator();c.frequency.value=.07;let u=t.createGain();u.gain.value=260,c.connect(u),u.connect(l.frequency);let h=t.createGain();h.gain.value=.55,o.connect(l),l.connect(h),h.connect(this.master),this.drone=t.createGain(),this.drone.gain.value=.05,this.drone.connect(this.master),[55,82.4,110.3].forEach((p,g)=>{let m=t.createOscillator();m.type=g===2?"triangle":"sine",m.frequency.value=p,m.detune.value=(g-1)*4,m.connect(this.drone),m.start()}),this.rumble=t.createGain(),this.rumble.gain.value=0;let f=t.createOscillator();f.type="sawtooth",f.frequency.value=41;let d=t.createBiquadFilter();return d.type="lowpass",d.frequency.value=120,f.connect(d),d.connect(this.rumble),this.rumble.connect(this.master),f.start(),o.start(),c.start(),!0}toggle(){if(!this.ctx&&!this.build())return;this.on=!this.on,this.ctx.state==="suspended"&&this.ctx.resume();let e=this.ctx.currentTime;this.master.gain.cancelScheduledValues(e),this.master.gain.setTargetAtTime(this.on?.22:0,e,.4),this.btn.setAttribute("aria-pressed",String(this.on)),this.btn.querySelector(".sound__state").textContent=this.on?"pornit":"oprit"}setMood(e){if(!this.ctx||!this.on||Math.abs(e-this.mood)<.02)return;this.mood=e;let t=this.ctx.currentTime;this.rumble.gain.setTargetAtTime(e*.08,t,.5)}};var ki=class{constructor(e,t={}){this.ctx=e,this.group=new dt,this.group.visible=!1,this.U=Ey(t.dissolveScale||2.2,t.edge||"#E0B252"),this.camOut={pos:new N,target:new N,fov:35}}finalize(){wy(this.group,this.U)}setDissolve(e){this.U.uDissolve.value=e}sample(e,t,i){let n=this.group.visible;this.group.visible=!0,this.update(e,0,0);let s=Ay(this.sampleRoot||this.group,t,i);return this.group.visible=n,s}update(){}cam(){return this.camOut}rig(){return null}anchors(){return{}}};function un(r,e,t,i,n,s,a,o=35){return r.pos.set(e,t,i),r.target.set(n,s,a),r.fov=o,r}function gu(r,e,t,{uRep:i=1,vRep:n=1}={}){let s=new Float32Array((e+1)*(t+1)*3),a=new Float32Array((e+1)*(t+1)*2),o=[],l=new N,c=0;for(let h=0;h<=t;h++)for(let f=0;f<=e;f++)r(f/e,h/t,l),s[c*3]=l.x,s[c*3+1]=l.y,s[c*3+2]=l.z,a[c*2]=f/e*i,a[c*2+1]=h/t*n,c++;for(let h=0;h<t;h++)for(let f=0;f<e;f++){let d=h*(e+1)+f,p=d+1,g=d+e+1,m=g+1;o.push(d,g,p,p,g,m)}let u=new Ct;return u.setAttribute("position",new vt(s,3)),u.setAttribute("uv",new vt(a,2)),u.setIndex(o),u.computeVertexNormals(),u}function _u(r,e,t=64,i=8,n=!1){let s=new Tn(r,n,"centripetal");return new Kn(s,t,e,i,n)}function Fn(r,e=48){return new zc(r.map(([t,i])=>new ue(t,i)),e)}function xu(r){return e=>{if(e<=r[0][0])return r[0][1];for(let t=0;t<r.length-1;t++){let[i,n]=r[t],[s,a]=r[t+1];if(e<=s){let o=(e-i)/(s-i);return o=o*o*(3-2*o),n+(a-n)*o}}return r[r.length-1][1]}}function $f(r,e=.04,t=.015,i=3){let n=new Rr(r,{depth:e,bevelEnabled:!0,bevelThickness:t,bevelSize:t,bevelSegments:i,curveSegments:16});return n.translate(0,0,-e/2),n}function tg(r,e){let t=new Ln;return t.moveTo(0,0),t.bezierCurveTo(r*.6,e*.15,r*.55,e*.75,0,e),t.bezierCurveTo(-r*.55,e*.75,-r*.6,e*.15,0,0),t}function Oy(r){let e=r.map(n=>n.index?n.toNonIndexed():n),t=["position","normal","uv"],i=new Ct;for(let n of t){if(!e.every(c=>c.attributes[n]))continue;let s=e[0].attributes[n].itemSize,a=e.reduce((c,u)=>c+u.attributes[n].count,0),o=new Float32Array(a*s),l=0;for(let c of e)o.set(c.attributes[n].array,l),l+=c.attributes[n].array.length;i.setAttribute(n,new vt(o,s))}return i}var et=(r,e,t)=>new N(r,e,t),fl=r=>nt(-.55,1.18,r),ig=xu([[0,.52],[.16,.62],[.3,.64],[.48,.43],[.7,.29],[.9,.21],[1,.1]]),m2=xu([[0,.5],[.18,.7],[.36,.62],[.48,.42],[.72,.3],[.95,.22],[1,.12]]),ng=xu([[0,.4],[.2,.3],[.5,.12],[1,.06]]),vu=xu([[0,0],[.5,-.04],[1,-.12]]),Jf=-.32,Kf=Math.PI+.32;function $a(r,e,t,i=0){let n=Math.sin(e),s=n>=0?m2(r):ng(r),a=Math.exp(-Math.pow((r-.43)/.05,2))*Math.exp(-Math.pow((Math.abs(Math.cos(e))-.55)/.25,2))*.07*Math.max(0,n),o=1+i;return t.set(fl(r),vu(r)+(s*n+a)*o,ig(r)*Math.cos(e)*o),t}var jf=class extends ki{constructor(e){super(e,{dissolveScale:3.2}),this.cursor=new ue,this.turn=new ue}build(){let e=this.ctx.tier.tex,t=Hf(e,{fur:!0,seed:3}),i=Hf(e>>1,{seed:8,scales:!1}),n=Hf(e>>1,{seed:12,scales:!0,patina:.3}),s=new jn({...t,metalness:1,roughness:1,side:ii,normalScale:new ue(1.1,1.1)});s.map.repeat.set(2,1),s.roughnessMap.repeat.set(2,1),s.normalMap.repeat.set(2,1);let a=new jn({...i,metalness:1,roughness:1}),o=new jn({...n,metalness:1,roughness:1,side:ii}),l=new jn({color:"#d4a75a",metalness:1,roughness:.32,normalMap:i.normalMap,normalScale:new ue(.3,.3)}),c=bs(256),u=new ht({...c,roughness:1});c.map.repeat.set(1,6),c.normalMap.repeat.set(1,6),c.roughnessMap.repeat.set(1,6);let h=new jn({color:"#120804",roughness:.05,metalness:0,clearcoat:1,emissive:"#e2541b",emissiveIntensity:.35}),f=new ht({color:"#120a06",roughness:1,side:ii});this.mats={mHead:s,mPlain:a,mScales:o,mGold:l,mWood:u};let d=new dt,p=new dt;d.add(p),this.group.add(d),this.root=d,this.draco=p,this.parts={};let g=(j,we,fe,Le=et(0,0,0))=>{let R=new dt;return R.add(we),p.add(R),this.parts[j]={g:R,explode:fe,rot:Le,base:R.position.clone()},R},m=(j,we,fe,Le,R)=>gu((E,q,ge)=>$a(nt(j,we,E),nt(Jf,Kf,q),ge,fe),Le,R,{uRep:1,vRep:1}),_=new be(m(0,.47,0,60,48),s),v=new be(m(.44,1,.012,70,40),s),M=(j,we,fe,Le)=>{let R=[],E=et();for(let q=0;q<=24;q++)$a(nt(j,we,q/24),fe,E,Le),R.push(E.clone());return R},y=l,b=new dt;b.add(new be(_u(M(.47,.47,0,.01).map((j,we)=>{let fe=et();return $a(.47,nt(Jf,Kf,we/24),fe,.012),fe}),.018,64,8),y)),_.add(b);let T=new dt;T.add(new be(_u(M(.44,.995,Jf,.012),.016,64,6),y)),T.add(new be(_u(M(.44,.995,Kf,.012),.016,64,6),y)),v.add(T);let x=new be(new Cr(.085,24,16),a);x.scale.set(1,.7,1.25),x.position.copy($a(.985,Math.PI/2,et(),0)).add(et(.02,-.02,0)),v.add(x);for(let j of[1,-1]){let we=$a(.455,Math.PI/2-j*.95,et(),0),fe=new be(new Cr(.055,20,14),h);fe.scale.set(1.5,.7,.6),fe.position.copy(we),fe.lookAt(we.clone().multiplyScalar(2)),fe.rotateZ(.3*j),_.add(fe)}g("skull",_,et(-.2,.75,0),et(0,0,.25)),g("snout",v,et(.95,.35,0),et(0,0,-.15));let S=new Ln;S.moveTo(-.16,0),S.quadraticCurveTo(-.1,.28,.02,.42),S.quadraticCurveTo(.12,.22,.16,0),S.quadraticCurveTo(0,.05,-.16,0);let I=$f(S,.05,.02),A=new dt;for(let j of[1,-1]){let we=new be(I,s),fe=$a(.14,Math.PI/2-j*.5,et(),0);we.scale.setScalar(1.35),we.position.copy(fe).add(et(0,-.06,0)),we.rotation.set(j*.3,j*.3,.3),A.add(we)}g("ears",A,et(-.35,1.25,0),et(0,0,.5));let D=new dt,L=new be(gu((j,we,fe)=>{let Le=nt(.14,.95,j),R=nt(Math.PI+.36,2*Math.PI-.36,we);return fe.set(fl(Le),vu(Le)-.02+Math.sin(R)*(ng(Le)+.05),ig(Le)*.93*Math.cos(R)),fe},56,24),s),O=et(fl(.18),vu(.18)-.05,0);L.position.sub(O),D.position.copy(O),D.rotation.z=-.42,D.add(L);let P=new be(new Fa(.36,32),f);P.position.set(fl(.06),.02,0),P.rotation.y=Math.PI/2,P.scale.set(1,.75,1),p.add(P),this.throat=P,g("jaw",D,et(.25,-1,.35),et(0,0,-.35));let B=new $n(.03,.13,10,1);B.translate(0,-.065,0);let G=[],U=[];for(let j of[1,-1])for(let we=0;we<9;we++){let fe=nt(.52,.96,we/8),Le=$a(fe,j>0?Jf+.06:Kf-.06,et(),-.04);G.push({p:Le,s:we===7?1.9:1-we*.03,flip:!1});let R=et(fl(fe),vu(fe)-.02-ng(fe)*.3,ig(fe)*.86*j);U.push({p:R,s:we===6?1.7:.85,flip:!0})}let K=(j,we)=>{let fe=new Vt(B,l,j.length),Le=new ut,R=new ci,E=et();return j.forEach((q,ge)=>{R.setFromEuler(new Mi(0,0,q.flip?Math.PI:0)),E.setScalar(q.s),Le.compose(q.p,R,E),fe.setMatrixAt(ge,Le)}),we.add(fe),fe},k=new dt;K(G,k),g("teeth",k,et(.7,-.15,.9),et(.2,0,0));let C=new dt;C.position.sub(O),K(U,C),D.add(C);let W=new dt,ie=$f(tg(.12,.62),.012,.008,2);for(let j=0;j<3;j++){let we=new be(ie,l);we.position.set(fl(.45),vu(.45)-.1,(j-1)*.08),we.rotation.set(Math.PI/2,(j-1)*.2,-Math.PI/2+.25-(j-1)*.06),W.add(we)}g("tongues",W,et(1.25,-.55,-.55),et(.4,.3,0));let xe=[[.46,-.04],[.5,0],[.5,.08],[.47,.1],[.47,.38],[.5,.4],[.5,.48],[.46,.5]],X=new be(Fn(xe,64),a);X.rotation.z=Math.PI/2,X.position.set(-.52,0,0);let de=new dt;de.add(X),g("collar",de,et(-.6,.15,0),et(0,0,0));let _e=$f(tg(.16,.24),.016,.01,2);_e.rotateX(-Math.PI/2);let me=16,he=3,Te=new Vt(_e,o,me*he);this.plateData=[];for(let j=0;j<he;j++)for(let we=0;we<me;we++){let fe=(we+j%2*.5)/me*Math.PI*2;this.plateData.push({a:fe,x:-.62-j*.13,r:.52+j*.005})}let it=new dt;it.add(Te),this.plates=Te,g("plates",it,et(-.4,0,0),et(0,0,0)),this.updatePlates(0);let Fe=[];for(let[j,we]of[[-1.03,.47],[-.5,.51]]){let fe=new be(new _s(we,.032,14,72),l);fe.rotation.y=Math.PI/2,fe.position.x=j;let Le=new dt;Le.add(fe),Fe.push(Le)}let Ve=new Vt(new Cr(.024,10,8),l,28),Oe=new ut;for(let j=0;j<28;j++){let we=j/28*Math.PI*2;Oe.makeTranslation(-.78,Math.sin(we)*.53,Math.cos(we)*.53),Ve.setMatrixAt(j,Oe)}Fe[1].add(Ve),g("ring1",Fe[0],et(-.25,-1.45,0),et(0,0,0)),g("ring2",Fe[1],et(-.1,-2.05,0),et(0,0,0));let Q=new dt,$=new be(new Dn(.055,.06,3.6,20,1),u);$.position.y=-2.25,Q.add($);let te=new be(Fn([[0,0],[.09,0],[.1,.05],[.075,.1],[.075,.32],[.1,.36],[.085,.42],[0,.42]],32),a);te.position.y=-.85,Q.add(te);let z=new be(Fn([[0,0],[.08,0],[.09,.04],[.065,.12],[.07,.2],[0,.2]],28),a);z.position.y=-2.4,Q.add(z);let pe=new be(Fn([[0,-.36],[.03,-.2],[.07,0],[.065,.06],[0,.06]],24),a);pe.position.y=-4.05,Q.add(pe);let qe=new be(_u([et(0,-.45,0),et(-.05,-.38,0),et(-.3,-.42,0),et(-.52,-.46,0)],.035,24,8),a);Q.add(qe),Q.position.x=-.15,g("pole",Q,et(0,-1.2,0),et(0,0,.08)),this.tailSeg=this.ctx.tierName==="low"?70:110,this.tailRad=22;let De=new Ct,Ge=(this.tailSeg+1)*(this.tailRad+1);De.setAttribute("position",new vt(new Float32Array(Ge*3),3)),De.setAttribute("normal",new vt(new Float32Array(Ge*3),3));let Qe=new Float32Array(Ge*2),tt=[];for(let j=0;j<=this.tailSeg;j++)for(let we=0;we<=this.tailRad;we++){let fe=j*(this.tailRad+1)+we;if(Qe[fe*2]=j/this.tailSeg,Qe[fe*2+1]=we/this.tailRad,j<this.tailSeg&&we<this.tailRad){let Le=fe,R=fe+1,E=fe+this.tailRad+1,q=E+1;tt.push(Le,E,R,R,E,q)}}De.setAttribute("uv",new vt(Qe,2)),De.setIndex(tt);let H=Sy(512,128),at=new jn({map:H,roughness:.88,sheen:.7,sheenColor:new Pe("#e0b252"),sheenRoughness:.5,side:ii}),Ke=new be(De,at);Ke.castShadow=!0,Ke.frustumCulled=!1,this.tail=Ke;let Je=new dt;Je.add(Ke),g("tail",Je,et(-1.6,-.15,-.6),et(0,.15,0)),this.updateTail(0,0),p.traverse(j=>{j.isMesh&&(j.castShadow=!0,j.receiveShadow=!0)}),d.position.set(.55,.35,0),d.rotation.set(.05,-.5,.06),this.embers=new ul(this.ctx.tierName==="low"?120:260,[12,9,7],"#ffa04a"),this.embers.points.position.set(0,0,-1),this.group.add(this.embers.points),this.anchorObjs={head:_,teeth:k,tail:Je,pole:Q},this.anchorLocal={head:et(.2,.5,.1),teeth:et(.9,-.15,.25),tail:et(-3,-.6,0),pole:et(0,-2.8,0)},this.finalize()}updatePlates(e){let t=new ut,i=new ci,n=new Mi;this.plateData.forEach((s,a)=>{let o=s.r*(1+e*1.1),l=et(s.x-e*.25*(a%3),Math.sin(s.a)*o,Math.cos(s.a)*o);n.set(s.a-Math.PI/2,0,-Math.PI/2+.3,"XYZ"),i.setFromEuler(new Mi(-s.a,0,0)).multiply(new ci().setFromEuler(new Mi(0,0,Math.PI/2+.25))),t.compose(l,i,et(1,1,1)),this.plates.setMatrixAt(a,t)}),this.plates.instanceMatrix.needsUpdate=!0}updateTail(e,t){let i=this.tail.geometry,n=i.attributes.position.array,s=this.tailSeg,a=this.tailRad,o=4.6,l=et(),c=et(),u=et(),h=et(),f=et(0,1,0),d=et(),p=(g,m)=>{let _=1-t*.7,v=.42*g*_;return m.set(-1.05-o*g,-.55*g*g+v*Math.sin(4.2*g-e*2.6)*.8,v*Math.cos(3.1*g-e*2.1+.6)*.9-.35*g*g),m};for(let g=0;g<=s;g++){let m=g/s;p(m,l),p(Math.min(1,m+.01),d),c.subVectors(d,l),g===s&&(p(m-.01,d),c.subVectors(l,d)),c.normalize(),h.crossVectors(c,f).normalize(),u.crossVectors(h,c).normalize();let _=1+.07*Math.sin(18*m-e*7)*m,v=(.47*(1-.72*Math.pow(m,.9))+.02)*_*(1+.15*Math.sin(m*Math.PI)*(.5+.5*Math.sin(e*1.3)));for(let M=0;M<=a;M++){let y=M/a*Math.PI*2,b=1+.05*Math.sin(y*5+m*12-e*4)*m,T=Math.cos(y)*v*b,x=Math.sin(y)*v*b,S=(g*(a+1)+M)*3;n[S]=l.x+u.x*x+h.x*T,n[S+1]=l.y+u.y*x+h.y*T,n[S+2]=l.z+u.z*x+h.z*T}}i.attributes.position.needsUpdate=!0,i.computeVertexNormals()}update(e,t,i){this.time=t;let s=ze(e,.42,1),a=1-ze(s,0,.2);this.turn.x+=(this.cursor.x-this.turn.x)*Math.min(1,i*2.5),this.turn.y+=(this.cursor.y-this.turn.y)*Math.min(1,i*2.5);let o=Nt(ze(s,.02,.38))*Math.PI;this.draco.rotation.set(-this.turn.y*.12*a,o+this.turn.x*.22*a,0);let l=Math.sin(t*.8)*.06*a;this.root.position.y=.35+l,this.root.position.x=this.ctx.stage.portrait?.15:.55;let c=Nt(ze(s,.3,.72));for(let u in this.parts){let h=this.parts[u];h.g.position.copy(h.base).addScaledVector(h.explode,c),h.g.rotation.set(h.rot.x*c,h.rot.y*c,h.rot.z*c)}this.throat.visible=c<.05,this.updatePlates(c),this.group.visible&&this.updateTail(t,c),this.embers.u.uTime.value=t,this.embers.u.uOpacity.value=1-ze(s,.2,.6)*.7,this.embers.u.uPR.value=this.ctx.stage.dpr,this.ex=s}cam(e){let t=ze(e,.42,1),i=ze(e,0,.42),n=yt(ze(this.time||0,.2,2.6)),s=nt(10.2,9.4,yt(i))+yt(ze(t,.25,.75))*1.6+(1-n)*1.4,a=nt(-.2,.3,yt(t));return un(this.camOut,a,.35+yt(t)*.4,s,.05,-.35,0,35)}rig(e){let t=ze(e,.42,1),i=yt(ze(this.time||0,.1,2.4)),n=yt(ze(this.time||0,0,1.4));return Bi({bgTop:"#120f0c",bgBottom:"#050404",bgGlow:"#3a2410",glowY:.05,glowAmt:.55+t*.2,fogColor:"#0B0A09",fogDensity:.012,hemiSky:"#6b5a45",hemiGround:"#000000",hemiInt:.12,key:{color:"#ffd9a8",int:1.1*i,pos:et(3.5+this.turn.x*1.5,2+this.turn.y,6)},rimA:{color:"#E0B252",int:5.5*n,pos:et(-4,3.5,-6)},rimB:{color:"#ffb35c",int:3.4*i,pos:et(6,1,-5)},point:{color:"#E2541B",int:2,pos:et(1.5,-2.6,2.5)},target:et(0,0,0),shadowSize:5,env:.55*i,exposure:nt(.7,1.05,i),bloom:.42})}anchors(){let e={};for(let t in this.anchorObjs)e[t]=this.anchorObjs[t].localToWorld(this.anchorLocal[t].clone());return e}};var yu=new N;function _r(r,e,t,i,n,s){let a=2*Math.PI*n/4,o=Math.max(s-2*n,0),l=Math.PI/4;yu.copy(e),yu[i]=0,yu.normalize();let c=.5*a/(a+o),u=1-yu.angleTo(r)/l;return Math.sign(yu[t])===1?u*c:o/(a+o)+c+c*(1-u)}var xr=class r extends ui{constructor(e=1,t=1,i=1,n=2,s=.1){let a=n*2+1;if(s=Math.min(e/2,t/2,i/2,s),super(1,1,1,a,a,a),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:i,segments:n,radius:s},a===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let l=new N,c=new N,u=new N(e,t,i).divideScalar(2).subScalar(s),h=this.attributes.position.array,f=this.attributes.normal.array,d=this.attributes.uv.array,p=h.length/6,g=new N,m=.5/a;for(let _=0,v=0;_<h.length;_+=3,v+=2)switch(l.fromArray(h,_),c.copy(l),c.x-=Math.sign(c.x)*m,c.y-=Math.sign(c.y)*m,c.z-=Math.sign(c.z)*m,c.normalize(),h[_+0]=u.x*Math.sign(l.x)+c.x*s,h[_+1]=u.y*Math.sign(l.y)+c.y*s,h[_+2]=u.z*Math.sign(l.z)+c.z*s,f[_+0]=c.x,f[_+1]=c.y,f[_+2]=c.z,Math.floor(_/p)){case 0:g.set(1,0,0),d[v+0]=_r(g,c,"z","y",s,i),d[v+1]=1-_r(g,c,"y","z",s,t);break;case 1:g.set(-1,0,0),d[v+0]=1-_r(g,c,"z","y",s,i),d[v+1]=1-_r(g,c,"y","z",s,t);break;case 2:g.set(0,1,0),d[v+0]=1-_r(g,c,"x","z",s,e),d[v+1]=_r(g,c,"z","x",s,i);break;case 3:g.set(0,-1,0),d[v+0]=1-_r(g,c,"x","z",s,e),d[v+1]=1-_r(g,c,"z","x",s,i);break;case 4:g.set(0,0,1),d[v+0]=1-_r(g,c,"x","y",s,e),d[v+1]=1-_r(g,c,"y","x",s,t);break;case 5:g.set(0,0,-1),d[v+0]=_r(g,c,"x","y",s,e),d[v+1]=1-_r(g,c,"y","x",s,t);break}}static fromJSON(e){return new r(e.width,e.height,e.depth,e.segments,e.radius)}};var Mt=(r,e,t)=>new N(r,e,t),pl=1.9;function Mu(r,e){let t=zf(r*.045+3,e*.045+7,5),i=pi(r*.02,e*.02,3),n=t*9+i*4-1.5;n+=Math.min(0,Math.abs(e+18)*.05-1.2);let s=Math.hypot(r*.8,e),a=yt(ze(s,9.5,15));return nt(pl+pi(r*.3,e*.3,2)*.05,n,a)}var Qf=class extends ki{constructor(e){super(e,{dissolveScale:.9}),this.particleColor="#e9c47a"}build(){let e=this.ctx.tier.terrain,t=90,i=new fi(t,t,e,e);i.rotateX(-Math.PI/2);let n=i.attributes.position,s=new Float32Array(n.count*3),a=new Pe("#1d2a1f"),o=new Pe("#4b4a42"),l=new Pe("#6a6a5e"),c=new Pe("#3d3a2d"),u=new Pe;for(let $=0;$<n.count;$++){let te=n.getX($),z=n.getZ($),pe=Mu(te,z);n.setY($,pe)}i.computeVertexNormals();let h=i.attributes.normal;for(let $=0;$<n.count;$++){let te=n.getY($),z=1-h.getY($);u.copy(a).lerp(o,$t(z*2.2)).lerp(l,$t((te-7)/5)),Math.hypot(n.getX($)*.8,n.getZ($))<10&&u.lerp(c,.6),s[$*3]=u.r,s[$*3+1]=u.g,s[$*3+2]=u.b}i.setAttribute("color",new vt(s,3));let f=new be(i,new ht({vertexColors:!0,roughness:.95,metalness:0}));f.receiveShadow=!0,this.group.add(f),this.terrain=f;let d=[];for(let $=0;$<5;$++){let te=new $n(.42-$*.07,.7,9,1,!0);te.translate(0,.55+$*.36,0),d.push(te)}let p=new Dn(.04,.06,.6,5);p.translate(0,.3,0);let g=Oy([...d,p]),m=this.ctx.tierName==="low"?1400:3600,_=new Vt(g,new ht({color:"#16241a",roughness:1,side:ii}),m),v=qi(4),M=new ut,y=new ci,b=Mt(),T=Mt(),x=new Pe,S=0;for(let $=0;$<m*6&&S<m;$++){let te=(v()-.5)*t*.92,z=(v()-.5)*t*.92;if(Math.hypot(te*.8,z)<11)continue;let pe=Mu(te,z);if(Math.abs(Mu(te+.5,z)-pe)+Math.abs(Mu(te,z+.5)-pe)>.7||pe>9.5)continue;let De=.45+v()*.55;T.set(te,pe-.05,z),y.setFromAxisAngle(Mt(0,1,0),v()*6.28),b.set(De,De*(.9+v()*.5),De),M.compose(T,y,b),_.setMatrixAt(S,M),x.setHSL(.37+v()*.05,.22,.05+v()*.05),_.setColorAt(S,x),S++}_.count=S,_.castShadow=!0,_.userData.sampleWeight=.4,this.group.add(_);let I=this.ctx.tier.tex>>1,A=Ya(I,{color:"#6f6a62",dark:"#3c3934",rows:1,cols:1,seed:2}),D=Ya(I,{color:"#b9ae98",dark:"#7d735f",rows:1,cols:1,seed:5}),L=new ht({...A,roughness:1}),O=new ht({...D,roughness:1}),P=bs(256,{color:"#5a3d24"}),B=new ht({...P,roughness:1});this.sanct=new dt,this.group.add(this.sanct),this.rise=[];let G=($,te)=>{this.sanct.add($),this.rise.push({obj:$,delay:te,y:$.position.y})},U=new dt;U.position.set(-4.2,pl,1.5);let K=new Vt(new xr(.34,.16,.2,2,.04),L,104);for(let $=0;$<104;$++){let te=$/104*Math.PI*2;M.compose(Mt(Math.cos(te)*3.2,.06,Math.sin(te)*3.2),y.setFromAxisAngle(Mt(0,1,0),-te),Mt(1,1,1)),K.setMatrixAt($,M)}U.add(K);let k=new Vt(new xr(.09,.8,.09,1,.02),B,84);for(let $=0;$<84;$++){let te=$/84*Math.PI*2;M.compose(Mt(Math.cos(te)*2.7,.4,Math.sin(te)*2.7),y.setFromAxisAngle(Mt(0,1,0),-te),Mt(1,.85+($%7===0?.35:0),1)),k.setMatrixAt($,M)}U.add(k);let C=new Vt(new xr(.11,1.2,.11,1,.02),B,30);for(let $=0;$<30;$++){let te=Math.PI*.15+$/29*Math.PI*1.7;M.compose(Mt(Math.cos(te)*1.3,.6,Math.sin(te)*.9),y.identity(),Mt(1,1,1)),C.setMatrixAt($,M)}U.add(C),G(U,0);let W=Fn([[0,0],[.28,0],[.31,.03],[.31,.15],[.28,.18],[0,.18]],28),ie=Fn([[0,0],[.13,0],[.12,.08],[.11,2.4],[.13,2.5],[0,2.5]],14),xe=($,te,z,pe,qe,De)=>{let Ge=new dt;Ge.position.set($,pl,te);let Qe=new Vt(W,L,z*pe),tt=new Vt(ie,B,z*pe),H=0,at=0;for(let Ke=0;Ke<z;Ke++)for(let Je=0;Je<pe;Je++){let j=(Je-(pe-1)/2)*qe,we=(Ke-(z-1)/2)*qe;M.compose(Mt(j,0,we),y.identity(),Mt(1,1,1)),Qe.setMatrixAt(H++,M);let fe=v();if(fe>.25){let Le=fe>.7?1:.35+fe*.6;M.compose(Mt(j,.18,we),y.setFromAxisAngle(Mt(0,1,0),v()*6),Mt(1,Le,1)),tt.setMatrixAt(at++,M)}}tt.count=at,Qe.castShadow=tt.castShadow=!0,Ge.add(Qe,tt),G(Ge,De)};xe(3.6,-2.6,4,10,.95,.12),xe(4.4,3.4,3,6,1,.2);let X=new dt;X.position.set(-.4,pl,6.2);let de=new Ln,_e=.45,me=1.7,he=.02,Te=Math.PI*2/10-.02;de.moveTo(Math.cos(he)*_e,Math.sin(he)*_e),de.absarc(0,0,me,he,Te,!1),de.lineTo(Math.cos(Te)*_e,Math.sin(Te)*_e),de.absarc(0,0,_e,Te,he,!0);let it=new Rr(de,{depth:.12,bevelEnabled:!0,bevelThickness:.025,bevelSize:.025,bevelSegments:2,curveSegments:12});it.rotateX(-Math.PI/2);for(let $=0;$<10;$++){let te=new be(it,L);te.rotation.y=$/10*Math.PI*2,te.castShadow=te.receiveShadow=!0,X.add(te)}let Fe=new be(Fn([[0,0],[.4,0],[.42,.06],[.38,.16],[0,.18]],32),L);X.add(Fe),G(X,.25);let Ve=new Vt(new xr(.7,.08,.5,2,.03),O,34);for(let $=0;$<34;$++){let te=$/33,z=nt(-8,8,te),pe=Math.sin(te*3)*1.2-.6;M.compose(Mt(z+(v()-.5)*.1,pl+.02,pe+(v()-.5)*.3),y.setFromAxisAngle(Mt(0,1,0),(v()-.5)*.3),Mt(1,1,1)),Ve.setMatrixAt($,M)}Ve.receiveShadow=!0,G(Ve,.05);let Oe=mu(256,4);this.mist=[];let Q=this.ctx.tierName==="low"?10:18;for(let $=0;$<Q;$++){let te=new $s(new ms({map:Oe,color:"#9aa597",transparent:!0,opacity:.16,depthWrite:!1,fog:!1})),z=10+v()*14;te.scale.set(z,z*.45,1),te.userData={noSample:!0,noDissolve:!0,x:(v()-.5)*40,y:pl+.6+v()*2.5,z:(v()-.5)*34,sp:.2+v()*.5},this.group.add(te),this.mist.push(te)}this.camPath=new Tn([Mt(3,19,27),Mt(10,13,20),Mt(12,7.5,12),Mt(9.5,3.4,3.2),Mt(7.6,2.55,-1.2),Mt(4.4,2.45,-2.7),Mt(.6,2.6,-3.4),Mt(-3.6,3.4,-6.5)]),this.tgtPath=new Tn([Mt(0,2,0),Mt(0,2,0),Mt(1,2.2,0),Mt(3.6,2.3,-2.2),Mt(1.5,2.4,-2.8),Mt(-2,2.5,-2.6),Mt(-4.2,2.3,.5),Mt(-4.2,2.2,1.5)]),this.finalize()}sample(e,t,i){if(e>.01)return super.sample(e,t,i);let n=new Float32Array(t*3),s=qi(i);for(let a=0;a<t;a++){let o=(s()-.5)*46,l=(s()-.5)*40-2;n[a*3]=o,n[a*3+1]=Mu(o,l)+.05,n[a*3+2]=l}return n}update(e,t){let i=Nt(ze(e,.08,.42));for(let n of this.rise){let s=yt(ze(i,n.delay,n.delay+.6));n.obj.position.y=n.y-(1-s)*3.2,n.obj.visible=s>.001}for(let n of this.mist){let s=n.userData;n.position.set((s.x+t*s.sp+20)%40-20,s.y,s.z),n.material.opacity=.16*(1-this.U.uDissolve.value)*(.4+.6*ze(e,.2,.5))}}cam(e){let t=Nt(e)*.94+.03,i=this.camPath.getPoint(t),n=this.tgtPath.getPoint(Math.min(1,t+.02));return un(this.camOut,i.x,i.y,i.z,n.x,n.y,n.z,nt(42,50,ze(e,.4,.8)))}rig(e){return Bi({bgTop:"#18211B",bgBottom:"#0a0d0b",bgGlow:"#b98f4c",glowY:0,glowAmt:.3,fogColor:"#18211B",fogDensity:nt(.016,.045,ze(e,.3,.7)),hemiSky:"#8c9a84",hemiGround:"#120e0b",hemiInt:.4,key:{color:"#ffd29a",int:2.4,pos:Mt(-30,14,-22)},rimA:{color:"#E0B252",int:1.4,pos:Mt(-20,6,-30)},rimB:{color:"#9fb5a3",int:.4,pos:Mt(20,10,15)},point:{int:0},target:Mt(0,0,0),shadowSize:16,env:.2,exposure:1,bloom:.2})}};var ep=(r,e,t)=>new N(r,e,t),Nr=1.55,ky=.16;function g2(r,e,t,i,n,s,a){r.font=`600 ${a}px 'Cormorant Garamond', serif`;let o=s;for(let l of e){let c=r.measureText(l).width,u=(c+a*.12)/n;r.save(),r.translate(t+Math.cos(o+u/2)*n,i+Math.sin(o+u/2)*n),r.rotate(o+u/2+Math.PI/2),r.fillText(l,-c/2,0),r.restore(),o+=u}}function Hy(r,e,t,i,n,s){for(let a=0;a<n;a++){let o=a/n*Math.PI*2;r.beginPath(),r.arc(e+Math.cos(o)*i,t+Math.sin(o)*i,s,0,Math.PI*2),r.fill()}}function _2(r){let e=Di(r),t=e.getContext("2d"),i=r/512;t.fillStyle="#000",t.fillRect(0,0,r,r),t.fillStyle="#5a5a5a",Hy(t,r/2,r/2,236*i,120,3.2*i),t.fillStyle="#6e6e6e",g2(t,"IMP CAES NERVA TRAIAN AVG GERM",r/2,r/2,206*i,Math.PI*.62,30*i),t.save(),t.translate(r/2-4*i,r/2+2*i),t.scale(i,i);let n=(o,l,c)=>{let u=t.createRadialGradient(-10,-30,10,-10,-30,190);u.addColorStop(0,l),u.addColorStop(1,c),t.fillStyle=u,t.fill(o)},s=new Path2D("M-40 80 C -46 112 -70 132 -112 150 C -120 166 -116 182 -110 190 L 112 190 C 112 168 96 150 72 138 C 54 128 46 112 44 92 Z");n(s,"#c8c8c8","#8e8e8e"),t.strokeStyle="#7c7c7c",t.lineWidth=4;for(let o=0;o<5;o++)t.beginPath(),t.moveTo(-90+o*34,190),t.quadraticCurveTo(-70+o*30,160,-40+o*26,142),t.stroke();let a=new Path2D("M-44 96 C -70 60 -92 10 -88 -40 C -84 -96 -36 -132 22 -128 C 70 -124 98 -96 104 -58 C 106 -44 104 -36 112 -22 C 122 -6 130 6 124 12 C 118 16 112 18 113 26 C 115 36 109 40 112 48 C 116 56 106 62 98 64 C 96 80 88 92 70 94 C 58 96 50 98 46 108 L 44 92 Z");n(a,"#f4f4f4","#9a9a9a"),t.save(),t.clip(new Path2D("M-92 40 C -92 -60 -40 -134 30 -130 C 66 -128 88 -110 96 -88 C 70 -92 40 -86 16 -70 C -6 -52 -18 -20 -30 20 C -40 40 -60 54 -92 40 Z")),t.fillStyle="#dedede",t.strokeStyle="#8a8a8a",t.lineWidth=3;for(let o=0;o<70;o++){let l=o*2.399%6.283,c=14+o*7%120,u=-10+Math.cos(l)*c*.8,h=-50+Math.sin(l)*c*.7;t.beginPath(),t.arc(u,h,9,.4,5.6),t.fill(),t.stroke()}t.restore(),t.fillStyle="#ffffff",t.strokeStyle="#a0a0a0",t.lineWidth=2;for(let o=0;o<13;o++){let l=o/12,c=70-l*150,u=-104+Math.sin(l*Math.PI)*-10+l*96;for(let h of[-1,1])t.save(),t.translate(c,u),t.rotate(-.4-l*1.3+h*.55),t.beginPath(),t.ellipse(-12,0,16,6,0,0,Math.PI*2),t.fill(),t.stroke(),t.restore()}return t.strokeStyle="#e6e6e6",t.lineWidth=7,t.lineCap="round",t.beginPath(),t.moveTo(-82,-6),t.bezierCurveTo(-104,20,-96,52,-112,78),t.stroke(),t.beginPath(),t.moveTo(-80,-2),t.bezierCurveTo(-92,26,-80,54,-88,86),t.stroke(),t.strokeStyle="#7a7a7a",t.lineWidth=5,t.lineCap="round",t.beginPath(),t.ellipse(-12,6,13,21,.15,0,Math.PI*2),t.stroke(),t.beginPath(),t.moveTo(-14,-4),t.quadraticCurveTo(-6,6,-14,16),t.stroke(),t.beginPath(),t.moveTo(62,-30),t.quadraticCurveTo(76,-36,90,-30),t.stroke(),t.beginPath(),t.moveTo(66,-18),t.quadraticCurveTo(78,-24,88,-16),t.quadraticCurveTo(78,-12,66,-18),t.stroke(),t.beginPath(),t.moveTo(98,50),t.lineTo(112,50),t.stroke(),t.lineWidth=3,t.beginPath(),t.moveTo(30,60),t.quadraticCurveTo(60,86,92,66),t.stroke(),t.restore(),e}function x2(r){let e=Di(r),t=e.getContext("2d"),i=r/512;t.fillStyle="#000",t.fillRect(0,0,r,r),t.fillStyle="#5a5a5a",Hy(t,r/2,r/2,236*i,120,3.2*i),t.save(),t.translate(r/2,r/2),t.fillStyle="#dcdcdc";for(let n=0;n<22;n++)for(let s of[-1,1]){let a=Math.PI/2+s*(.35+n*.12),o=150*i;t.save(),t.translate(Math.cos(a)*o,Math.sin(a)*o),t.rotate(a+s*1.1),t.beginPath(),t.ellipse(0,0,20*i,9*i,0,0,Math.PI*2),t.fill(),t.restore()}return t.fillStyle="#f4f4f4",t.font=`600 ${92*i}px 'Cormorant Garamond', serif`,t.textAlign="center",t.textBaseline="middle",t.fillText("S\xB7P",0,-34*i),t.fillText("Q\xB7R",0,58*i),t.restore(),e}function By(r,e){let t=Di(r.width,r.height),i=t.getContext("2d");return i.filter=`blur(${e}px)`,i.drawImage(r,0,0),i.filter="none",t}function zy(r,e,t,i,n){let s=ll(r),a=[],o=[],l=[];for(let u=0;u<=t;u++){let h=u/t*Nr*.93,f=u===0?1:i;for(let d=0;d<(u===0?1:i);d++){let p=d/f*Math.PI*2,g=Math.cos(p)*h,m=Math.sin(p)*h,_=g/(Nr*2)+.5,v=.5-m/(Nr*2),M=Math.min(e-1,Math.max(0,Math.round(_*(e-1)))),y=Math.min(e-1,Math.max(0,Math.round(v*(e-1)))),b=s[y*e+M]*.055;a.push(n?-g:g,m,ky/2-.012+b),o.push(_,1-v)}}for(let u=0;u<i;u++)l.push(0,1+u,1+(u+1)%i);for(let u=1;u<t;u++){let h=1+(u-1)*i,f=1+u*i;for(let d=0;d<i;d++){let p=(d+1)%i;l.push(h+d,f+d,f+p,h+d,f+p,h+p)}}let c=new Ct;return c.setAttribute("position",new bt(a,3)),c.setAttribute("uv",new bt(o,2)),c.setIndex(l),c.computeVertexNormals(),c}var tp=class extends ki{constructor(e){super(e,{dissolveScale:4.5}),this.particleColor="#b8862e"}build(){let e=this.ctx.tierName==="low"?512:1024,t=this.ctx.tierName==="low"?160:260,i=this.ctx.tierName==="low"?80:140,n=By(_2(e),e/512*2.2),s=By(x2(e),e/512*2.2),a=m=>new jn({color:"#e0a83e",metalness:1,roughness:.3,normalMap:Ts($r(ll(m),e,e,5,!1)),normalScale:new ue(1,1),clearcoat:.25,clearcoatRoughness:.3}),o=new dt,l=new be(zy(n,e,i,t,!1),a(n)),c=new be(zy(s,e,i,t,!1),a(s));c.rotation.y=Math.PI;let u=ky/2,h=new be(Fn([[Nr*.92,u-.01],[Nr*.95,u+.03],[Nr*.995,u+.025],[Nr,u-.01],[Nr,-u+.01],[Nr*.995,-u-.025],[Nr*.95,-u-.03],[Nr*.92,-u+.01]],160),new jn({color:"#d9a03a",metalness:1,roughness:.34}));h.rotation.x=Math.PI/2,o.add(l,c,h),o.traverse(m=>{m.isMesh&&(m.castShadow=!0)}),this.coin=o;let f=new dt;f.add(o),f.position.set(0,1.9,0),this.holder=f,this.group.add(f);let d=Gf(this.ctx.tier.tex>>1);[d.map,d.roughnessMap,d.normalMap].forEach(m=>m.repeat.set(3,3));let p=new be(new Fa(30,64),new ht({...d,roughness:.9}));p.rotation.x=-Math.PI/2,p.receiveShadow=!0,p.userData.noSample=!0,this.group.add(p);let g=new be(new fi(4.6,4.6),new bn({map:by(128),transparent:!0,depthWrite:!1}));g.rotation.x=-Math.PI/2,g.position.y=.01,g.userData.noSample=!0,g.userData.noDissolve=!0,this.shadow=g,this.group.add(g),this.finalize()}update(e,t){let i=e*5,n=Math.min(4,Math.floor(i)),s=i-n,a=n<4?Nt(ze(s,.7,1)):0;this.coin.rotation.y=Math.PI*(n+a)+Math.sin(t*.6)*.06,this.coin.rotation.x=-.12+Math.sin(t*.4)*.03,this.holder.position.y=1.9+Math.sin(t*.9)*.05,this.shadow.material.opacity=.8*(1-this.U.uDissolve.value),this.shadow.scale.setScalar(1+Math.abs(Math.sin(this.coin.rotation.y))*-.25)}cam(e){let t=nt(6.4,5.8,yt(e)),i=this.ctx.stage.portrait;return un(this.camOut,i?0:1.55,i?2:2.35,t,i?0:.95,i?1.45:1.9,0,35)}rig(){return Bi({bgTop:"#f1ebe1",bgBottom:"#d8ccb8",bgGlow:"#fff6e6",glowY:.2,glowAmt:.25,fogColor:"#e3dacb",fogDensity:.012,hemiSky:"#fff7ea",hemiGround:"#8a7a62",hemiInt:.55,key:{color:"#fff1dc",int:2.2,pos:ep(-4,8,5)},rimA:{color:"#ffd28a",int:4,pos:ep(3,3,-6)},rimB:{color:"#ffffff",int:.6,pos:ep(6,4,4)},point:{int:0},target:ep(0,1.5,0),shadowSize:3.5,env:.6,exposure:.78,bloom:.05})}};var ip=2.5,Vy=Math.cos(45.5*Math.PI/180),bu=(r,e)=>[(r-25)*ip*Vy,-(e-45.5)*ip],v2=(r,e)=>[r/(ip*Vy)+25,-e/ip+45.5],y2=[[21.5,44.75],[22.1,45.05],[22.7,45.35],[23.5,45.42],[24.5,45.5],[25.4,45.42],[26.1,45.52],[26.55,45.85],[26.35,46.45],[25.95,46.98],[25.5,47.5],[25,47.95],[24.3,48.35],[23.3,48.5]],M2=[[22.3,43.4],[23.4,42.95],[24.6,42.75],[25.7,42.75],[26.8,42.8],[27.7,42.72]],Tu=[[19.6,45],[20.45,44.82],[21.2,44.75],[21.6,44.63],[22.05,44.55],[22.5,44.62],[22.66,44.63],[22.85,44.3],[22.93,43.99],[23.6,43.82],[24.5,43.72],[25.37,43.63],[25.97,43.88],[26.64,44.07],[27.33,44.17],[28.03,44.34],[28,44.85],[27.97,45.27],[28.2,45.42],[28.8,45.18],[29.3,45.2],[29.65,45.2]],Su=[[28.6,43],[28.62,43.5],[28.67,44],[28.66,44.4],[28.85,44.75],[29.15,44.95],[29.65,45.05],[29.75,45.35],[30.2,45.9],[30.6,46.4]];function S2(r,e,t,i,n,s){let a=n-t,o=s-i,l=$t(((r-t)*a+(e-i)*o)/(a*a+o*o));return Math.hypot(r-t-a*l,e-i-o*l)}function rg(r,e,t){let i=1e9;for(let n=0;n<t.length-1;n++)i=Math.min(i,S2(r,e*1.4,t[n][0],t[n][1]*1.4,t[n+1][0],t[n+1][1]*1.4));return i}function b2(r){for(let e=0;e<Su.length-1;e++){let[t,i]=Su[e],[n,s]=Su[e+1];if(r>=i&&r<=s)return t+(r-i)/(s-i)*(n-t)}return r<Su[0][1]?Su[0][0]:31}function np(r,e){let t=zf(r*1.6,e*1.6,5),i=Math.exp(-Math.pow(rg(r,e,y2)/.45,2))*(.6+t*.5),n=Math.exp(-Math.pow(Math.hypot(r-22.8,(e-46.45)*1.4)/.75,2))*(.42+t*.45),s=Math.exp(-Math.pow(Math.hypot(r-21.9,(e-45.15)*1.4)/.55,2))*(.35+t*.35),a=Math.exp(-Math.pow(Math.hypot(r-23.3,(e-45.6)*1.4)/.35,2))*.25,o=Math.exp(-Math.pow(rg(r,e,M2)/.38,2))*(.45+t*.5),l=Math.exp(-Math.pow(Math.hypot(r-24.3,(e-46.6)*1.3)/1.2,2))*.16,c=(pi(r*1.3,e*1.3,4)*.5+.5)*.08,u=Math.max(i,n,s,o)+a+l+c,h=rg(r,e,Tu);u*=$t(h/.35,.15,1),u-=Math.exp(-Math.pow(h/.05,2))*.06;let f=r-b2(e);return f>-.05&&(u=Math.min(u,-.12-$t(f*.3)*.2)),u*1.25}var rp=.38,Gy={};function sp(r,e){let[t,i]=bu(19.6,48.6),[n,s]=bu(30.3,42.3),a=n-t,o=s-i,l=new fi(a,o,r,Math.round(r*o/a));l.rotateX(-Math.PI/2),l.translate(t+a/2,0,i+o/2);let c=l.attributes.position,u=new Float32Array(c.count*3),h=new Pe,f=new Pe(e.low),d=new Pe(e.mid),p=new Pe(e.high),g=new Pe(e.sea),m=Gy[r]||(Gy[r]=new Float32Array(c.count).fill(NaN));for(let M=0;M<c.count;M++){let[y,b]=v2(c.getX(M),c.getZ(M)),T=Number.isNaN(m[M])?m[M]=np(y,b):m[M];c.setY(M,Math.max(T,-.2)*rp),T<-.05?h.copy(g):T<.35?h.copy(f).lerp(d,T/.35):h.copy(d).lerp(p,$t((T-.35)/.6)),e.tint&&e.tint(y,b,T,h),u[M*3]=h.r,u[M*3+1]=h.g,u[M*3+2]=h.b}l.setAttribute("color",new vt(u,3)),l.computeVertexNormals();let _=new ht({vertexColors:!0,roughness:e.rough??.75,metalness:e.metal??.35});_.onBeforeCompile=M=>{M.uniforms.uLine={value:new Pe(e.line||"#E0B252")},M.vertexShader=M.vertexShader.replace("#include <common>",`#include <common>
varying float vH;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vH = position.y;`),M.fragmentShader=M.fragmentShader.replace("#include <common>",`#include <common>
varying float vH; uniform vec3 uLine;`).replace("#include <color_fragment>",`#include <color_fragment>
        float ch = vH * 22.0; float fw = fwidth(ch);
        float dist = 0.5 - abs(fract(ch) - 0.5);
        float line = 1.0 - smoothstep(fw * 0.5, fw * 1.6, dist);
        if (vH > 0.02) diffuseColor.rgb = mix(diffuseColor.rgb, uLine, line * 0.35);`)},_.customProgramCacheKey=()=>"terrain";let v=new be(l,_);return v.receiveShadow=!0,v}function sa(r,e=.05,t=8){let i=[];for(let a=0;a<r.length-1;a++){let[o,l]=r[a],[c,u]=r[a+1];for(let h=0;h<t;h++){let f=h/t,d=o+(c-o)*f,p=l+(u-l)*f,[g,m]=bu(d,p);i.push(new N(g,Math.max(0,np(d,p))*rp+e,m))}}let[n,s]=bu(...r[r.length-1]);return i.push(new N(n,Math.max(0,np(...r[r.length-1]))*rp+e,s)),new Tn(i,!1,"centripetal")}function Ft(r,e,t=0){let[i,n]=bu(r,e);return new N(i,Math.max(0,np(r,e))*rp+t,n)}function ml(r,{radius:e=.035,color:t="#F2ECE2",dashed:i=!1,glow:n=1.6}={}){let a=new Kn(r,240,e,6,!1),o=r.getLength(),l={uDraw:{value:0},uLen:{value:o},uDash:{value:i?1:0}},c=new bn({color:new Pe(t).multiplyScalar(n),toneMapped:!0,transparent:!0});c.onBeforeCompile=h=>{Object.assign(h.uniforms,l),h.vertexShader=h.vertexShader.replace("#include <common>",`#include <common>
varying vec2 vRU;`).replace("#include <uv_vertex>",`#include <uv_vertex>
vRU = uv;`),h.fragmentShader=h.fragmentShader.replace("#include <common>",`#include <common>
varying vec2 vRU; uniform float uDraw; uniform float uLen; uniform float uDash;`).replace("#include <clipping_planes_fragment>",`#include <clipping_planes_fragment>
        if (vRU.x > uDraw) discard;
        if (uDash > 0.5 && fract(vRU.x * uLen * 3.2) > 0.58) discard;`)},c.customProgramCacheKey=()=>"route";let u=new be(a,c);return u.userData.noDissolve=!0,u.userData.U=l,u}function ap(r,e,t=.12){let i=new be(new $n(t*.6,t*1.6,12),new bn({color:new Pe(e).multiplyScalar(1.6)}));i.userData.noDissolve=!0;let n=r.getPoint(1),s=r.getTangent(1);return i.position.copy(n),i.quaternion.setFromUnitVectors(new N(0,1,0),s.normalize()),i}var Es=(r,e,t)=>new N(r,e,t),op=class extends ki{constructor(e){super(e,{dissolveScale:1.6})}build(){let e=sp(this.ctx.tierName==="low"?200:320,{low:"#231c15",mid:"#3d3022",high:"#7a5c38",sea:"#0f0d0b",line:"#E0B252",metal:.3,rough:.72});e.userData.sampleWeight=.25,this.group.add(e);let t=new be(new fi(60,60),new ht({color:"#0c0b0a",roughness:.35,metalness:.2}));t.rotation.x=-Math.PI/2,t.position.set(8,-.06,0),t.userData.noSample=!0,this.group.add(t);let i=sa(Tu,.02,10),n=new be(new Kn(i,500,.045,6,!1),new ht({color:"#E0B252",emissive:"#c88a2a",emissiveIntensity:.75,metalness:1,roughness:.25}));n.scale.y=.5,n.userData.sampleWeight=60,this.group.add(n),this.river=i;let s=yo,a=[{pts:[s.viminacium,[21.45,45],[21.75,45.3],s.tibiscum,[22.45,45.52],s.tapae],color:"#F2ECE2",dashed:!0,at:[.04,.42]},{pts:[[27.6,45.25],[27.9,44.75],[28,44.45],s.adamclisi],color:"#ff7a3d",dashed:!0,at:[.5,.64]},{pts:[[27.4,44.95],[26.6,44.3],[26,43.8],s.nicopolis],color:"#ff7a3d",dashed:!0,at:[.52,.66]},{pts:[[24.4,43.75],[24.35,44.4],[24.3,45],[24.27,45.55],[23.9,45.65],s.regia],color:"#F2ECE2",dashed:!0,at:[.74,.88]}];this.routes=a.map(u=>{let h=sa(u.pts,.06,10),f=ml(h,{color:u.color,dashed:u.dashed}),d=ap(h,u.color,.11);return f.userData.noSample=d.userData.noSample=!0,this.group.add(f,d),{mesh:f,head:d,at:u.at}});let o=new ht({color:"#E0B252",metalness:1,roughness:.3,emissive:"#7a4a12",emissiveIntensity:.4}),l=new $n(.06,.32,4);l.translate(0,.16,0),this.marks={};for(let u of["viminacium","tibiscum","tapae","regia","adamclisi","nicopolis"]){let h=new be(l,o);h.position.copy(Ft(...s[u],0)),h.userData.noSample=!0,this.group.add(h),this.marks[u]=h}this.ring=new be(new _s(.4,.018,8,64),new bn({color:new Pe("#E0B252").multiplyScalar(2),transparent:!0})),this.ring.rotation.x=-Math.PI/2,this.ring.position.copy(Ft(...s.regia,.06)),this.ring.userData.noSample=this.ring.userData.noDissolve=!0,this.group.add(this.ring);let c=(u,h)=>Ft(u,h,0);this.keys=[[Es(-2,9.5,10.5),c(23.4,45.2)],[Es(-4.6,4.2,5.4),c(21.9,45.1)],[Es(-2.6,3.8,3.4),c(22.5,45.4)],[Es(2.6,6.8,10.4),c(26.6,44.25)],[Es(-.8,5.2,4.6),c(23.6,45.25)]],this.finalize()}update(e,t){let i=1-this.U.uDissolve.value;this.routes.forEach(s=>{let a=Nt(ze(e,s.at[0],s.at[1]));s.mesh.userData.U.uDraw.value=a,s.mesh.material.opacity=i,s.head.visible=a>.98&&i>.5});let n=ze(e,.8,.95);this.ring.material.opacity=n*i*(.6+.4*Math.sin(t*2.4)),this.ring.scale.setScalar(1+.15*Math.sin(t*2.4)),this.t=e}cam(e){let t=[0,.1,.33,.58,.82,1],i=0;for(;i<t.length-2&&e>t[i+1];)i++;let n=this.keys[Math.min(i,this.keys.length-1)],s=this.keys[Math.min(i+1,this.keys.length-1)],a=Nt(ze(e,t[i]+(t[i+1]-t[i])*.55,t[i+1])),o=n[0].clone().lerp(s[0],a),l=n[1].clone().lerp(s[1],a);return un(this.camOut,o.x,o.y,o.z,l.x,l.y,l.z,40)}pins(){let e=this.t||0,t=yo,i=(n,s)=>yt(ze(e,n,n+.05))*(s===void 0?1:1-yt(ze(e,s,s+.05)));return[{text:"Dun\u0103rea",pos:Ft(24.6,43.6,.15),cls:"river",o:i(0)},{text:"Dacia",pos:Ft(24.6,46.5,.4),cls:"region",o:i(0)},{text:"Moesia",pos:Ft(24.5,43.25,.3),cls:"region",o:i(0)},{text:"Viminacium",pos:Ft(...t.viminacium,.35),cls:"key",o:i(.06,.32)},{text:"Tibiscum",pos:Ft(...t.tibiscum,.35),o:i(.2,.55)},{text:"Tapae",pos:Ft(...t.tapae,.35),cls:"key",o:i(.3,.55)},{text:"traseu aproximativ",pos:Ft(21.55,45.12,.2),cls:"note",o:i(.12,.45)},{text:"Adamclisi",pos:Ft(...t.adamclisi,.35),cls:"key",o:i(.55,.8)},{text:"Nicopolis ad Istrum",pos:Ft(...t.nicopolis,.35),o:i(.58,.8)},{text:"dacii \u0219i roxolanii",pos:Ft(27.35,45.15,.3),cls:"enemy",o:i(.5,.8)},{text:"Sarmizegetusa Regia",pos:Ft(...t.regia,.4),cls:"key",o:i(.76)},{text:"traseu aproximativ",pos:Ft(24.45,44.7,.2),cls:"note",o:i(.76)}]}rig(e){return Bi({bgTop:"#17120d",bgBottom:"#070605",bgGlow:"#5a3a18",glowY:.1,glowAmt:.5,fogColor:"#100d0a",fogDensity:.03,hemiSky:"#c9a77a",hemiGround:"#0b0907",hemiInt:.35,key:{color:"#ffd9a6",int:2.2,pos:Es(-12,5,8)},rimA:{color:"#E0B252",int:1.6,pos:Es(10,4,-12)},rimB:{color:"#ffffff",int:.2,pos:Es(0,10,0)},point:{int:0},target:Es(0,0,0),shadowSize:12,env:.35,exposure:1,bloom:.32})}};var ws=(r,e,t)=>new N(r,e,t),lp=20,tr=2.4,As=2.35,cp=1.35;function T2(r){let e=new Float32Array(r*r);for(let i=0;i<r;i++)for(let n=0;n<r;n++){let s=n/r,a=i/r;e[i*r+n]=pi(Math.cos(s*6.283)*1.5+s*4,Math.sin(a*6.283)*1.5+a*12,4)*.5+Math.sin(a*80+pi(s*4,a*4,2)*6)*.08}return Ts($r(e,r,r,6),{repeat:!0})}var up=class extends ki{constructor(e){super(e,{dissolveScale:1.4}),this.sampleStartT=.5}build(){let e=this.ctx.tier.tex>>1,t=Ya(e,{color:"#8f8574",dark:"#4e473c",rows:8,cols:3,seed:21});[t.map,t.normalMap,t.roughnessMap].forEach(O=>O.repeat.set(.9,.9));let i=new ht({...t,roughness:1}),n=bs(256,{color:"#7a5634"}),s=new ht({...n,roughness:1}),a=lp*tr;this.L=a;let o=-a/2;this.waterN=T2(256),this.waterN.repeat.set(10,10);let l=new be(new fi(260,260),new ht({color:"#17130f",roughness:.42,metalness:.1,normalMap:this.waterN,normalScale:new ue(.2,.2)}));l.rotation.x=-Math.PI/2,l.userData.noSample=!0,l.receiveShadow=!0,this.group.add(l);let c=new ht({color:"#2a2118",roughness:1,side:ii});for(let O of[-1,1]){let P=new fi(60,80,60,40);P.rotateX(-Math.PI/2);let B=P.attributes.position;for(let U=0;U<B.count;U++){let K=B.getX(U),k=B.getZ(U),C=(K+30)/60;B.setY(U,Math.max(-.5,C*4-.6+pi(K*.08+O*9,k*.08,4)*3*C))}P.computeVertexNormals();let G=new be(P,c);G.scale.x=O,G.position.set(O*(a/2+31),0,0),G.receiveShadow=!0,G.userData.noSample=!0,this.group.add(G)}let u=new Ln,h=.38,f=.62,d=.95;u.moveTo(-h,-f),u.lineTo(0,-d),u.lineTo(h,-f),u.lineTo(h,f),u.lineTo(0,d),u.lineTo(-h,f),u.closePath();let p=new Rr(u,{depth:cp+1.2,bevelEnabled:!0,bevelThickness:.04,bevelSize:.04,bevelSegments:2});p.rotateX(-Math.PI/2),p.translate(0,-1.2,0);let g=new ui(.95,.12,1.4);this.piers=[];for(let O=0;O<=lp;O++){let P=new dt,B=new be(p,i);B.castShadow=B.receiveShadow=!0;let G=new be(g,i);G.position.y=cp+.06,G.castShadow=!0,P.add(B,G),P.position.x=o+O*tr,this.group.add(P),this.piers.push(P)}let m=new Ln;m.moveTo(-.045,-.06),m.lineTo(.045,-.06),m.lineTo(.045,.06),m.lineTo(-.045,.06),m.closePath();let _=[];for(let O=0;O<=24;O++){let P=O/24,B=Math.PI*P;_.push(ws(-tr/2+.42+(tr-.84)*P,cp+.12+Math.sin(B)*.62,0))}let v=new Tn(_),M=new Rr(m,{steps:40,bevelEnabled:!1,extrudePath:v}),y=new ui(.06,1,.06);this.arches=[];for(let O=0;O<lp;O++){let P=new dt;P.position.x=o+(O+.5)*tr;for(let k of[-.42,0,.42]){let C=new be(M,s);C.position.z=k,C.castShadow=!0,P.add(C)}let B=new Vt(y,s,21),G=new ut,U=0;for(let k=0;k<7;k++){let C=(k+.5)/7,W=-tr/2+.42+(tr-.84)*C,ie=cp+.12+Math.sin(Math.PI*C)*.62,xe=As-ie;for(let X of[-.42,0,.42])G.makeScale(1,xe,1).setPosition(W,ie+xe/2,X),B.setMatrixAt(U++,G)}B.castShadow=!0,P.add(B);let K=new be(new ui(tr,.1,1.1),s);K.position.y=As-.05,P.add(K),this.group.add(P),this.arches.push(P)}let b=new ui(tr,.08,1.25),T=new ui(.05,.32,.05),x=new ui(tr,.04,.04),S=bs(256,{color:"#8a6640"});[S.map,S.normalMap,S.roughnessMap].forEach(O=>{O.repeat.set(1,10),O.rotation=Math.PI/2});let I=new ht({...S,roughness:1});this.decks=[];for(let O=0;O<lp;O++){let P=new dt;P.position.set(o+(O+.5)*tr,As+.04,0);let B=new be(b,I);B.receiveShadow=B.castShadow=!0,P.add(B);let G=new Vt(T,s,12),U=new ut,K=0;for(let k=0;k<6;k++)for(let C of[-.6,.6])U.makeTranslation(-tr/2+(k+.5)*(tr/6),.2,C),G.setMatrixAt(K++,U);P.add(G);for(let k of[-.6,.6]){let C=new be(x,s);C.position.set(0,.34,k),P.add(C)}this.group.add(P),this.decks.push(P)}let A=new Ln;A.moveTo(-.9,0),A.lineTo(.9,0),A.lineTo(.9,1.8),A.lineTo(-.9,1.8),A.closePath();let D=new Ua;D.moveTo(-.45,0),D.lineTo(.45,0),D.lineTo(.45,.9),D.absarc(0,.9,.45,0,Math.PI,!1),D.lineTo(-.45,0),A.holes.push(D);let L=new Rr(A,{depth:.6,bevelEnabled:!0,bevelThickness:.03,bevelSize:.03,bevelSegments:1});L.rotateY(Math.PI/2),L.translate(-.3,0,0),this.gates=[];for(let O of[-1,1]){let P=new be(L,i);P.position.set(O*(a/2+.2),As,0),P.castShadow=!0,this.group.add(P),this.gates.push(P);let B=new be(new ui(2.2,As+1.2,2.2),i);B.position.set(O*(a/2+1),(As-1.2)/2,0),B.castShadow=B.receiveShadow=!0,B.userData.noSample=!0,this.group.add(B)}this.finalize()}update(e,t){let i=ze(e,0,.52);this.piers.forEach((n,s)=>{let a=pu(ze(i,s*.012,.22+s*.012));n.position.y=-3.2*(1-a),n.visible=a>.001}),this.arches.forEach((n,s)=>{let a=pu(ze(i,.28+s*.014,.42+s*.014));n.scale.set(1,Math.max(.001,a),1),n.position.y=(1-a)*.6,n.visible=a>.001}),this.decks.forEach((n,s)=>{let a=pu(ze(i,.56+s*.016,.66+s*.016));n.position.z=(1-a)*4,n.position.y=As+.04+(1-a)*1.2,n.visible=a>.001}),this.gates.forEach(n=>{let s=pu(ze(i,.85,1));n.scale.y=Math.max(.001,s),n.visible=s>.001}),this.waterN.offset.set(t*.006,t*.02)}cam(e){let t=this.L,i=Nt(ze(e,.55,1)),n=nt(-.62,-.32,yt(ze(e,0,.55))),s=ws(Math.sin(n)*26-4,nt(7.5,5.5,ze(e,0,.55)),Math.cos(n)*26),a=ws(-2,1.4,0),o=nt(-t/2-1.5,t/2-6,i),l=ws(o,As+.75,.1+Math.sin(i*9)*.05),c=ws(o+6,As+.55,.15),u=yt(ze(e,.52,.66)),h=s.lerp(l,u),f=a.lerp(c,u),d=this.ctx.stage.portrait;return un(this.camOut,h.x,h.y,h.z,f.x,f.y,f.z,nt(34,52,u))}rig(e){return Bi({bgTop:"#2a221c",bgBottom:"#0c0a08",bgGlow:"#c9853f",glowY:0,glowAmt:.7,glowW:9,fogColor:"#2b2017",fogDensity:.022,hemiSky:"#e8c99a",hemiGround:"#1a140e",hemiInt:.45,key:{color:"#ffc47e",int:2.5,pos:ws(-30,9,-18)},rimA:{color:"#E0B252",int:1.6,pos:ws(10,5,-25)},rimB:{color:"#ffe2b8",int:.5,pos:ws(0,8,20)},point:{int:0},target:ws(0,0,0),shadowSize:26,env:.5,exposure:1.05,bloom:.2})}};var Un=(r,e,t)=>new N(r,e,t);function E2(){let r=Di(256,384),e=r.getContext("2d");e.fillStyle="#6d1a10",e.fillRect(0,0,256,384);let t=e.createLinearGradient(0,0,256,384);t.addColorStop(0,"rgba(255,255,255,0.06)"),t.addColorStop(1,"rgba(0,0,0,0.25)"),e.fillStyle=t,e.fillRect(0,0,256,384),e.strokeStyle="#c99540",e.lineWidth=10,e.strokeRect(14,14,228,356),e.fillStyle="#c99540";for(let n of[-1,1]){e.save(),e.translate(128,192),e.scale(n,1);for(let s=0;s<5;s++)e.beginPath(),e.ellipse(40+s*14,-30-s*12,34-s*4,8,-.6,0,Math.PI*2),e.fill();e.beginPath(),e.moveTo(20,30),e.lineTo(70,70),e.lineTo(55,74),e.lineTo(100,130),e.lineTo(48,86),e.lineTo(62,82),e.closePath(),e.fill(),e.restore()}let i=e.getImageData(0,0,256,384);for(let n=0;n<256*384;n++){let s=.86+pi(n%256*.05,(n/256|0)*.05,3)*.2+Math.random()*.05;i.data[n*4]*=s,i.data[n*4+1]*=s,i.data[n*4+2]*=s}return e.putImageData(i,0,0),Ts(r,{srgb:!0})}var hp=class extends ki{constructor(e){super(e,{dissolveScale:1.8,edge:"#ff7a3d"}),this.particleColor="#ff8a4c"}build(){let e=qi(9),t=this.ctx.tier.tex>>1,i=new fi(80,60,120,90);i.rotateX(-Math.PI/2);let n=i.attributes.position;for(let W=0;W<n.count;W++){let ie=n.getX(W),xe=n.getZ(W);n.setY(W,Math.max(0,-xe-3)*.28+pi(ie*.15,xe*.15,4)*.5+Math.max(0,-xe-18)*.6)}i.computeVertexNormals();let s=new be(i,new ht({color:"#2a1d15",roughness:1}));s.receiveShadow=!0,s.userData.sampleWeight=.15,this.group.add(s),this.groundH=(W,ie)=>Math.max(0,-ie-3)*.28+pi(W*.15,ie*.15,4)*.5+Math.max(0,-ie-18)*.6;let a=Ya(t,{color:"#7d7466",dark:"#3d372f",rows:5,cols:4,seed:31});[a.map,a.normalMap,a.roughnessMap].forEach(W=>W.repeat.set(6,1));let o=-9,l=new be(new ui(26,2.6,1.4),new ht({...a,roughness:1}));l.position.set(0,this.groundH(0,o)+1.1,o),l.castShadow=l.receiveShadow=!0,this.group.add(l);let c=new Vt(new ui(.11,.11,.08),new ht({color:"#140b06",roughness:1}),120),u=new ut,h=0;for(let W=0;W<4;W++)for(let ie=0;ie<30;ie++)u.makeTranslation(-12.6+ie*.87+W%2*.4,l.position.y-.9+W*.6,o+.72),c.setMatrixAt(h++,u);this.group.add(c);let f=bs(256,{color:"#4a3220"}),d=new ht({...f,roughness:1}),p=new Vt(new Dn(.09,.1,1.4,6),d,90);for(let W=0;W<90;W++)u.makeTranslation(-12.8+W*.29,l.position.y+1.9,o-.3),p.setMatrixAt(W,u);p.castShadow=!0,this.group.add(p);let g=new dt,m=new be(new ui(2.4,3.6,2.4),d);m.position.y=1.8,m.castShadow=!0;let _=new be(new $n(2,1.2,4),d);_.position.y=4.2,_.rotation.y=Math.PI/4,g.add(m,_),g.position.set(5.5,l.position.y+1.2,o-.5),this.group.add(g);let v=new fi(140,30,140,1),M=v.attributes.position;for(let W=0;W<M.count;W++)M.getY(W)>0&&M.setY(W,6+Math.abs(pi(M.getX(W)*.04,1,4))*22);let y=new be(v,new bn({color:"#1a0e09",fog:!0}));y.position.set(0,0,-45),y.userData.noSample=!0,this.group.add(y);let b=.62,T=1.02,x=.14,S=gu((W,ie,xe)=>{let X=(W-.5)*b,de=(ie-.5)*T;return xe.set(X,de,-x*Math.pow((W-.5)*2,2)),xe},16,4),I=E2(),A=new ht({map:I,roughness:.7,metalness:.05,side:ii}),D=new ht({color:"#c99540",metalness:1,roughness:.35}),L=new Cr(.1,16,10,0,Math.PI*2,0,Math.PI/2);L.rotateX(Math.PI/2),L.translate(0,0,.01);let O=[];for(let W=0;W<=40;W++){let ie=W/40,xe,X;ie<.25?(xe=ie/.25,X=0):ie<.5?(xe=1,X=(ie-.25)/.25):ie<.75?(xe=1-(ie-.5)/.25,X=1):(xe=0,X=1-(ie-.75)/.25),O.push(Un((xe-.5)*b,(X-.5)*T,-x*Math.pow((xe-.5)*2,2)))}let P=new Kn(new Tn(O,!0,"catmullrom",.05),80,.018,5,!0),B=7,G=5,U=B*G;this.nS=U,this.shields=new Vt(S,A,U),this.rims=new Vt(P,D,U),this.bosses=new Vt(L,D,U),[this.shields,this.rims,this.bosses].forEach(W=>{W.castShadow=!0,W.receiveShadow=!0,this.group.add(W)}),this.sData=[];for(let W=0;W<G;W++)for(let ie=0;ie<B;ie++){let xe=W===0,X=ie===0||ie===B-1,de=(ie-(B-1)/2)*.64,_e=W*.66,me;xe?me=new Mi(0,0,0):X?me=new Mi(0,(ie===0?1:-1)*Math.PI/2,0):me=new Mi(-Math.PI/2+.12,0,0);let he=xe||X?.62:1.55;this.sData.push({to:Un(de+(X&&!xe?ie===0?-.18:.18:0),he,_e),rotTo:new ci().setFromEuler(me),from:Un(de*2.2+(e()-.5)*3,.6+e()*.4,_e*2+4+e()*4),rotFrom:new ci().setFromEuler(new Mi((e()-.5)*.6,(e()-.5)*1.6,(e()-.5)*.4)),delay:(G-W)*.05+e()*.12})}this.formation=new dt,this.group.add(this.formation);let K=mu(256,12);this.smoke=[];let k=this.ctx.tierName==="low"?10:22;for(let W=0;W<k;W++){let ie=new $s(new ms({map:K,color:"#4a342a",transparent:!0,opacity:.5,depthWrite:!1}));ie.userData={noSample:!0,x:(e()-.5)*30,z:o-2+(e()-.5)*10,s:6+e()*8,sp:.2+e()*.3,ph:e()},this.group.add(ie),this.smoke.push(ie)}let C=mu(128,30);this.fires=[];for(let W=0;W<6;W++){let ie=new $s(new ms({map:C,color:"#ff6a2a",transparent:!0,opacity:.8,blending:Wr,depthWrite:!1}));ie.position.set(-10+W*4+e(),l.position.y+2.2+e(),o-1.5),ie.scale.set(4,3,1),ie.userData={noSample:!0,ph:e()*10},this.group.add(ie),this.fires.push(ie)}this.embers=new ul(this.ctx.tierName==="low"?200:420,[30,14,16],"#ff7a35"),this.embers.points.position.set(0,5,-4),this.embers.u.uSpeed.value=.05,this.embers.u.uSize.value=26,this.group.add(this.embers.points),this.finalize()}update(e,t){let i=ze(e,0,.36),n=Nt(ze(e,.34,.75)),s=new ut,a=new ci,o=Un(),l=Un(1,1,1),c=nt(2.5,-3.4,n),u=Math.sin(t*5)*.025*(n>0&&n<1?1:0);this.sData.forEach((d,p)=>{let g=Nt(ze(i,d.delay,d.delay+.55));o.copy(d.from).lerp(d.to,g),o.z+=c,o.y+=this.groundH(o.x,o.z)+u,a.copy(d.rotFrom).slerp(d.rotTo,g),s.compose(o,a,l),this.shields.setMatrixAt(p,s),this.rims.setMatrixAt(p,s),this.bosses.setMatrixAt(p,s)}),this.shields.instanceMatrix.needsUpdate=this.rims.instanceMatrix.needsUpdate=this.bosses.instanceMatrix.needsUpdate=!0;let h=1-this.U.uDissolve.value,f=.35+ze(e,.3,.8)*.4;this.smoke.forEach(d=>{let p=d.userData,g=(t*p.sp*.1+p.ph)%1;d.position.set(p.x+g*3,2+g*9,p.z),d.scale.setScalar(p.s*(.6+g)),d.material.opacity=f*Math.sin(g*Math.PI)*h}),this.fires.forEach(d=>{d.material.opacity=(.55+.3*Math.sin(t*9+d.userData.ph)*Math.sin(t*3.3+d.userData.ph))*h}),this.embers.u.uTime.value=t,this.embers.u.uPR.value=this.ctx.stage.dpr,this.embers.u.uOpacity.value=h,this.flicker=.85+.15*Math.sin(t*11)*Math.sin(t*4.7)}cam(e){let t=Nt(ze(e,.34,.75)),i=Nt(ze(e,.7,1)),n=nt(2.5,-3.4,t),s=Un(nt(5.5,4.2,t),nt(1.8,2.5,t),n+nt(8,7.6,t)),a=Un(nt(-.5,0,t),nt(1.2,1.8,t),n-4);return s.lerp(Un(1.5,2.4,n+6.5),i),a.lerp(Un(0,7.5,-30),i),un(this.camOut,s.x,s.y,s.z,a.x,a.y,a.z,42)}rig(e){let t=this.flicker||1,i=ze(e,.7,1);return Bi({bgTop:"#2a0f07",bgBottom:"#090403",bgGlow:"#E2541B",glowY:.05,glowAmt:.9-i*.35,fogColor:"#1d0b05",fogDensity:.035,hemiSky:"#ff8a4c",hemiGround:"#0a0504",hemiInt:.25,key:{color:"#ff8a3d",int:3.2*t*(1-i*.4),pos:Un(-4,7,-16)},rimA:{color:"#E2541B",int:3.5*t,pos:Un(6,3,-14)},rimB:{color:"#ffd6a0",int:.45,pos:Un(8,6,10)},point:{color:"#ff6a2a",int:40*t*(1-i*.5),pos:Un(0,3.5,-7)},target:Un(0,0,-2),shadowSize:12,env:.2,exposure:1,bloom:.55})}};var On=318,ir=qi(1),$e=r=>{let e=Math.round(Math.max(0,Math.min(1,r))*255);return`rgb(${e},${e},${e})`};function En(r,e,t,i={}){let{ctx:n}=i,s=i.v??.78,a=i.dir??1,o=i.g??On,l=o-e*.47,c=o-e*.8,u=o-e*.9,h=e*.075;n.save(),n.translate(r,0),n.scale(a,1),n.fillStyle=$e(s-.06),n.strokeStyle=$e(s-.06),n.lineCap="round";let f=i.stride??.12;n.lineWidth=e*.085,n.beginPath(),n.moveTo(-e*.04,l),n.lineTo(-e*f,o),n.moveTo(e*.04,l),n.lineTo(e*f*.9,o),n.stroke(),(t==="dacian"||t==="woman")&&(n.lineWidth=e*.09,n.stroke()),n.fillStyle=$e(s),n.beginPath(),t==="woman"?(n.moveTo(-e*.12,c),n.lineTo(e*.12,c),n.lineTo(e*.2,o-4),n.lineTo(-e*.2,o-4)):(n.moveTo(-e*.15,c),n.quadraticCurveTo(0,c-e*.04,e*.15,c),n.lineTo(e*.19,l+e*.1),n.quadraticCurveTo(0,l+e*.14,-e*.19,l+e*.1)),n.closePath(),n.fill(),(t==="trajan"||t==="officer")&&(n.fillStyle=$e(s+.04),n.beginPath(),n.moveTo(-e*.14,c),n.quadraticCurveTo(-e*.3,l,-e*.2,l+e*.25),n.lineTo(-e*.08,l),n.closePath(),n.fill()),n.strokeStyle=$e(s-.2),n.lineWidth=2;for(let p=0;p<3;p++)n.beginPath(),n.moveTo(-e*.08+p*e*.06,c+e*.06),n.quadraticCurveTo(-e*.06+p*e*.07,l,-e*.1+p*e*.08,l+e*.06),n.stroke();n.fillStyle=$e(s+.05),n.beginPath(),n.arc(0,u,h,0,Math.PI*2),n.fill(),(t==="roman"||t==="officer")&&(n.fillStyle=$e(s+.1),n.beginPath(),n.arc(0,u-h*.1,h*1.08,Math.PI,0),n.fill(),n.fillRect(-h*1.1,u-h*.15,h*2.2,h*.25),t==="officer"&&n.fillRect(-h*.2,u-h*1.9,h*.4,h*.9)),t==="dacian"&&(n.fillStyle=$e(s+.08),n.beginPath(),n.moveTo(-h,u-h*.2),n.quadraticCurveTo(-h*.6,u-h*2.2,h*.9,u-h*1.6),n.quadraticCurveTo(h*1.1,u-h*.6,h,u-h*.2),n.closePath(),n.fill(),n.fillStyle=$e(s),n.beginPath(),n.ellipse(h*.5,u+h*.8,h*.6,h*.7,.3,0,Math.PI*2),n.fill()),t==="woman"&&(n.fillStyle=$e(s+.06),n.beginPath(),n.arc(-h*.2,u-h*.2,h*1.15,Math.PI*.9,Math.PI*2.1),n.fill()),t==="trajan"&&(n.strokeStyle=$e(s+.15),n.lineWidth=3,n.beginPath(),n.arc(0,u,h*1.05,Math.PI*1.05,Math.PI*1.95),n.stroke()),n.strokeStyle=$e(s+.02),n.lineWidth=e*.055;let d=i.arm||"down";if(n.beginPath(),n.moveTo(e*.1,c+e*.03),d==="forward"?n.lineTo(e*.34,c+e*.02):d==="up"?n.lineTo(e*.22,c-e*.22):d==="raise"?n.lineTo(e*.28,c-e*.12):n.lineTo(e*.16,l),n.stroke(),i.spear&&(n.strokeStyle=$e(s+.12),n.lineWidth=3,n.beginPath(),n.moveTo(e*.25,o-4),n.lineTo(e*.32,c-e*.45),n.stroke()),i.falx&&(n.strokeStyle=$e(s+.14),n.lineWidth=5,n.beginPath(),n.moveTo(e*.24,c-e*.2),n.quadraticCurveTo(e*.5,c-e*.3,e*.52,c+e*.02),n.stroke()),i.shield==="rect"&&(n.fillStyle=$e(s+.12),sg(n,e*.02,c,e*.3,e*.5,6),n.fill(),n.fillStyle=$e(s+.2),n.beginPath(),n.arc(e*.17,c+e*.25,e*.04,0,6.3),n.fill()),i.shield==="oval"&&(n.fillStyle=$e(s+.12),n.beginPath(),n.ellipse(e*.17,c+e*.2,e*.13,e*.22,0,0,Math.PI*2),n.fill(),n.strokeStyle=$e(s-.05),n.lineWidth=2,n.stroke()),i.standard){n.strokeStyle=$e(s+.1),n.lineWidth=4,n.beginPath(),n.moveTo(e*.2,o),n.lineTo(e*.2,c-e*.6),n.stroke(),n.fillStyle=$e(s+.16);for(let p=0;p<4;p++)n.beginPath(),n.arc(e*.2,c-e*.5+p*e*.1,e*.04,0,6.3),n.fill()}i.draco&&(n.strokeStyle=$e(s+.1),n.lineWidth=4,n.beginPath(),n.moveTo(e*.2,o),n.lineTo(e*.2,c-e*.55),n.stroke(),n.fillStyle=$e(s+.18),n.beginPath(),n.moveTo(e*.2,c-e*.62),n.lineTo(e*.42,c-e*.58),n.lineTo(e*.3,c-e*.52),n.lineTo(e*.16,c-e*.5),n.closePath(),n.fill(),n.strokeStyle=$e(s+.06),n.lineWidth=e*.06,n.beginPath(),n.moveTo(e*.14,c-e*.56),n.bezierCurveTo(-e*.05,c-e*.7,-e*.2,c-e*.45,-e*.4,c-e*.55),n.stroke()),n.restore()}function sg(r,e,t,i,n,s){r.beginPath(),r.moveTo(e+s,t),r.arcTo(e+i,t,e+i,t+n,s),r.arcTo(e+i,t+n,e,t+n,s),r.arcTo(e,t+n,e,t,s),r.arcTo(e,t,e+i,t,s),r.closePath()}function gl(r,e,t,i=.55){r.fillStyle=$e(i-.05),r.fillRect(e-6,On-t*.45,12,t*.45),r.fillStyle=$e(i);for(let n=0;n<5;n++)r.beginPath(),r.ellipse(e+(ir()-.5)*t*.35,On-t*.55-ir()*t*.35,t*.2,t*.16,ir(),0,Math.PI*2),r.fill();r.strokeStyle=$e(i-.15),r.lineWidth=2;for(let n=0;n<14;n++){let s=e+(ir()-.5)*t*.45,a=On-t*.5-ir()*t*.4;r.beginPath(),r.arc(s,a,6,.2,2.6),r.stroke()}}function Wy(r,e,t,i,n,s=.5){r.strokeStyle=$e(s),r.lineWidth=5;for(let a=i;a<n;a+=12){r.beginPath();for(let o=e;o<=t;o+=6){let l=a+Math.sin(o*.06+a)*4;o===e?r.moveTo(o,l):r.lineTo(o,l)}r.stroke()}}function w2(r,e,t,i,n=.62){r.fillStyle=$e(n),r.beginPath(),r.moveTo(e-t/2,i-18),r.quadraticCurveTo(e,i+22,e+t/2,i-18),r.lineTo(e+t/2-6,i-26),r.lineTo(e-t/2+6,i-26),r.closePath(),r.fill(),r.strokeStyle=$e(n-.15),r.lineWidth=2,r.beginPath(),r.moveTo(e-t/2+8,i-12),r.quadraticCurveTo(e,i+8,e+t/2-8,i-12),r.stroke()}function Eu(r,e,t,i,n=.66){r.fillStyle=$e(n),r.strokeStyle=$e(n-.04),r.lineCap="round";let s=On-t*.62;r.beginPath(),r.ellipse(e,s,t*(i==="sheep"?.42:.55),t*.24,0,0,Math.PI*2),r.fill(),r.lineWidth=t*.08;for(let a of[-.35,-.2,.25,.4])r.beginPath(),r.moveTo(e+a*t,s+t*.1),r.lineTo(e+a*t,On),r.stroke();if(r.beginPath(),r.ellipse(e+t*.62,s-t*.18,t*.16,t*.12,-.4,0,Math.PI*2),r.fill(),i==="cow"&&(r.lineWidth=3,r.beginPath(),r.moveTo(e+t*.6,s-t*.28),r.lineTo(e+t*.5,s-t*.42),r.stroke()),i==="sheep"){r.strokeStyle=$e(n-.14),r.lineWidth=2;for(let a=0;a<10;a++)r.beginPath(),r.arc(e+(ir()-.5)*t*.6,s+(ir()-.5)*t*.3,4,0,6),r.stroke()}}function Xy(r,e,t,i,n=.6){r.fillStyle=$e(n),r.fillRect(e,i,t-e,On-i),r.strokeStyle=$e(n-.2),r.lineWidth=2;for(let s=i;s<On;s+=22){r.beginPath(),r.moveTo(e,s),r.lineTo(t,s),r.stroke();for(let a=e+s/22%2*20;a<t;a+=40)r.beginPath(),r.moveTo(a,s),r.lineTo(a,s+22),r.stroke()}}function dp(r,e,t,i,n=.5,s=120,a=On-40){for(let o=e;o<t;o+=46+ir()*20)En(o,s*(.9+ir()*.2),i,{ctx:r,v:n,g:a,shield:i==="roman"?"rect":i==="dacian"&&ir()>.5?"oval":null,stride:.05})}var A2=[r=>{Wy(r,0,1024,286,336,.46),r.fillStyle=$e(.62),r.beginPath(),r.moveTo(70,330),r.bezierCurveTo(66,260,92,205,128,196),r.bezierCurveTo(165,186,215,188,238,206),r.bezierCurveTo(262,226,270,280,282,330),r.closePath(),r.fill(),r.fillStyle=$e(.7),r.beginPath(),r.ellipse(178,142,27,32,.15,0,6.3),r.fill(),r.fillStyle=$e(.66),r.beginPath(),r.moveTo(156,150),r.quadraticCurveTo(170,222,196,218),r.quadraticCurveTo(208,186,202,150),r.closePath(),r.fill(),r.strokeStyle=$e(.5),r.lineWidth=2;for(let t=0;t<7;t++)r.beginPath(),r.moveTo(162+t*5,160),r.quadraticCurveTo(168+t*5,190,166+t*5,212),r.stroke();for(let t=0;t<8;t++)r.beginPath(),r.arc(160+t*6,118+Math.sin(t)*3,7,Math.PI,0),r.stroke();r.strokeStyle=$e(.66),r.lineWidth=20,r.lineCap="round",r.beginPath(),r.moveTo(228,212),r.quadraticCurveTo(300,200,372,214),r.stroke(),r.lineWidth=16,r.beginPath(),r.moveTo(110,220),r.quadraticCurveTo(96,270,120,300),r.stroke(),r.strokeStyle=$e(.54),r.lineWidth=3;for(let t=0;t<6;t++)r.beginPath(),r.moveTo(120+t*22,236),r.quadraticCurveTo(130+t*22,280,118+t*24,320),r.stroke();for(let t=430;t<1010;t+=112)w2(r,t,92,300,.6);r.fillStyle=$e(.66),r.fillRect(390,262,630,12);for(let t=400;t<1010;t+=34)r.fillRect(t,244,4,20);r.fillRect(390,242,630,4),dp(r,440,990,"roman",.56,110,262),[470,555,640,725,810,895].forEach((t,i)=>En(t,150,"roman",{ctx:r,g:262,v:.8,shield:i%2?"rect":null,spear:!(i%2),standard:i===2,stride:.14}))},r=>{gl(r,70,230,.5),gl(r,330,200,.48),gl(r,760,220,.5),gl(r,980,240,.5),r.strokeStyle=$e(.42),r.lineWidth=2;for(let e=0;e<60;e++){let t=ir()*1024,i=30+ir()*110;r.beginPath(),r.moveTo(t,i),r.lineTo(t-14,i+40),r.stroke()}dp(r,110,460,"roman",.55,120),dp(r,580,940,"dacian",.55,120),[140,230,320,410].forEach((e,t)=>En(e,168,"roman",{ctx:r,v:.82,shield:"rect",arm:t%2?"raise":"forward",spear:t===3,stride:.16})),[600,690,780,870].forEach((e,t)=>En(e,166,"dacian",{ctx:r,v:.8,dir:-1,shield:t%2?"oval":null,falx:!(t%2),arm:t%2?"forward":"up",draco:t===3,stride:.15}))},r=>{Xy(r,30,210,190,.5),r.fillStyle=$e(.5);for(let e=34;e<210;e+=22)r.fillRect(e,170,12,22);r.fillStyle=$e(.66),r.fillRect(700,262,270,56),r.fillStyle=$e(.72),r.fillRect(690,254,290,10),En(800,150,"trajan",{ctx:r,g:254,v:.86,dir:-1,arm:"forward"}),[880,930,975].forEach(e=>En(e,150,"officer",{ctx:r,g:254,v:.7,dir:-1,spear:!0})),dp(r,270,660,"dacian",.56,116),[300,380,460,540,620].forEach((e,t)=>En(e,160,"dacian",{ctx:r,v:.8,arm:t<3?"forward":"down",stride:.06}))},r=>{Wy(r,0,1024,292,336,.44),r.fillStyle=$e(.5);for(let e=40;e<1024;e+=130)r.fillRect(e,150,34,140);r.fillStyle=$e(.56),r.fillRect(0,118,1024,12),r.strokeStyle=$e(.55),r.lineWidth=7;for(let e=74;e<1024;e+=130)r.beginPath(),r.arc(e+48,160,48,Math.PI,0),r.stroke(),r.beginPath(),r.arc(e+48,160,36,Math.PI,0),r.stroke();r.lineWidth=3;for(let e=0;e<1024;e+=26)r.beginPath(),r.moveTo(e,130),r.lineTo(e,150),r.stroke();r.fillStyle=$e(.84),r.fillRect(480,262,70,56),r.fillRect(470,254,90,10),r.fillStyle=$e(.9),r.beginPath(),r.moveTo(500,254),r.quadraticCurveTo(515,210,530,254),r.fill(),En(420,166,"trajan",{ctx:r,v:.88,arm:"forward"}),En(620,160,"roman",{ctx:r,v:.8,dir:-1,arm:"forward"}),En(700,160,"roman",{ctx:r,v:.74,dir:-1,standard:!0}),En(330,160,"officer",{ctx:r,v:.72,spear:!0})},r=>{Xy(r,600,1010,150,.62),r.fillStyle=$e(.55);for(let e=604;e<1010;e+=18)r.fillRect(e,118,10,34);r.fillStyle=$e(.66),r.fillRect(850,70,90,80),r.beginPath(),r.moveTo(840,70),r.lineTo(895,30),r.lineTo(950,70),r.fill(),[660,740,820].forEach(e=>{r.fillStyle=$e(.76),r.beginPath(),r.arc(e,132,14,0,6.3),r.fill(),r.fillRect(e-14,140,28,12)});for(let e=0;e<6;e++){let t=130+e*70;r.strokeStyle=$e(.7),r.lineWidth=9,r.beginPath(),r.moveTo(t,250),r.lineTo(t-12,On),r.moveTo(t+18,250),r.lineTo(t+26,On),r.stroke()}for(let e=0;e<2;e++)for(let t=0;t<7;t++)r.fillStyle=$e(.86-e*.06),sg(r,100+t*66+e*30,196+e*26,74,50,6),r.fill(),r.strokeStyle=$e(.66),r.lineWidth=2,r.stroke();for(let e=0;e<7;e++)r.fillStyle=$e(.9),sg(r,96+e*66,236,62,80,6),r.fill(),r.fillStyle=$e(.98),r.beginPath(),r.arc(127+e*66,276,8,0,6.3),r.fill()},r=>{r.fillStyle=$e(.44),r.beginPath(),r.moveTo(560,On),r.lineTo(720,120),r.lineTo(830,220),r.lineTo(920,90),r.lineTo(1024,200),r.lineTo(1024,On),r.fill(),gl(r,980,210,.52),gl(r,60,220,.5),En(180,164,"dacian",{ctx:r,v:.82,spear:!0,stride:.13}),En(260,158,"woman",{ctx:r,v:.8,stride:.08}),En(300,92,"dacian",{ctx:r,v:.82,stride:.1}),Eu(r,420,110,"cow",.74),Eu(r,560,104,"cow",.7),Eu(r,660,70,"sheep",.76),Eu(r,730,66,"sheep",.74),Eu(r,800,70,"sheep",.72),En(880,160,"dacian",{ctx:r,v:.78,stride:.13,arm:"raise"})}];function qy(r=1024,e=384){ir=qi(77);let t=Di(r*6,e),i=t.getContext("2d");i.fillStyle=$e(.3),i.fillRect(0,0,r*6,e);for(let o=0;o<6;o++)i.save(),i.translate(o*r,0),i.scale(r/1024,e/384),i.save(),i.beginPath(),i.rect(0,0,1024,384),i.clip(),A2[o](i),i.restore(),i.fillStyle=$e(.6),i.fillRect(0,On,1024,6),i.fillStyle=$e(.48),i.fillRect(0,340,1024,44),i.fillRect(0,0,1024,16),i.restore();let n=r/1024,s=Di(r*6,e),a=s.getContext("2d");return a.filter=`blur(${7*n}px)`,a.drawImage(t,0,0),a.globalAlpha=.55,a.filter=`blur(${Math.max(.7,1.4*n)}px)`,a.drawImage(t,0,0),a.globalAlpha=1,a.filter="none",s}var nr=(r,e,t)=>new N(r,e,t),Rs=.56,aa=8.2,Yy=23,R2=aa/Yy,Zy=14,Ru=2.3,_l=16*Ru,wu=-.6,xl=6.4,Ja=3.6,Au=1-1/Zy;function C2(r){let{width:e,height:t}=r,i=ll(r),n=Di(e,t),s=n.getContext("2d"),a=s.createImageData(e,t),o=[222,210,190],l=[196,178,150];for(let c=0;c<e*t;c++){let u=i[c],h=.8+u*.3,f=Math.max(0,Math.min(1,(.4-u)*1.6))*.6;a.data[c*4]=(o[0]+(l[0]-o[0])*f)*h,a.data[c*4+1]=(o[1]+(l[1]-o[1])*f)*h,a.data[c*4+2]=(o[2]+(l[2]-o[2])*f)*h,a.data[c*4+3]=255}return s.putImageData(a,0,0),{color:n,H:i}}var fp=class extends ki{constructor(e){super(e,{dissolveScale:2}),this.friezeIndex=-1,this.particleColor="#efe3cc",this.sampleStartT=.18}build(){let e=this.ctx.tierName==="low",t=e?512:1024,i=e?192:384,n=qy(t,i),{color:s,H:a}=C2(n),o=t*6,l=Ts(s,{srgb:!0,repeat:!0,aniso:8}),c=Ts($r(a,o,i,e?4:7),{repeat:!0,aniso:8});l.wrapT=c.wrapT=fr;let u=Gf(this.ctx.tier.tex>>1,{color:"#ddd2bf",vein:"#b3a68f"}),h=new ht({...u,roughness:.9});this.col=new dt,this.group.add(this.col);let f=new be(new xr(2.7,2.2,2.7,3,.06),h);f.position.y=-1.1;let d=new be(new xr(3,.26,3,2,.05),h);d.position.y=-.1;let p=new be(new xr(3.1,.3,3.1,2,.05),h);p.position.y=-2.1;let g=new be(new _s(Rs+.1,.14,16,64),h);g.rotation.x=Math.PI/2,g.position.y=.12;let m=new be(new Dn(Rs-.03,Rs-.02,aa,64,1,!0),h);m.position.y=aa/2+.1;let _=new be(Fn([[Rs-.02,0],[Rs+.06,.06],[Rs+.28,.26],[Rs+.3,.32],[0,.32]],64),h);_.position.y=aa+.1;let v=new be(new xr(1.55,.28,1.55,2,.04),h);v.position.y=aa+.56;let M=new be(Fn([[.42,0],[.45,.05],[.4,.5],[.44,.56],[0,.56]],48),h);M.position.y=aa+.7,[f,d,p,g,m,_,v,M].forEach(k=>{k.castShadow=k.receiveShadow=!0,this.col.add(k)});let y=e?1400:2600,b=8,T=(y+1)*(b+1),x=new Float32Array(T*3),S=new Float32Array(T*3),I=new Float32Array(T*3),A=new Float32Array(T*3),D=new Float32Array(T),L=new Float32Array(T*2),O=(k,C)=>{let W=Math.floor((k%1+1)%1*(o-1)),ie=Math.floor((1-C)*(i-1));return a[ie*o+W]},P=0;for(let k=0;k<=y;k++){let C=k/y,W=Math.PI/2-2*Math.PI*Yy*C,ie,xe,X,de;if(C>=Au)ie=wu+(C-Au)/(1-Au)*_l,xe=Ja,X=0,de=1;else{let _e=(Au-C)/(1-Au)*_l*.11,me=0,he=.75,Te=0;for(;Te<_e&&he>.2;)Te+=he*.05,me+=.05,he=Math.max(.2,.75-me*.006);ie=wu-he*Math.sin(me),xe=Ja-.75+he*Math.cos(me),X=-Math.sin(me),de=Math.cos(me)}for(let _e=0;_e<=b;_e++,P++){let me=_e/b,he=C*Zy,Te=(O(he,me*.98+.01)-.3)*.05,it=C*aa+me*R2+.1,Fe=Math.cos(W),Ve=Math.sin(W);x[P*3]=Fe*(Rs+Te),x[P*3+1]=it,x[P*3+2]=Ve*(Rs+Te),I[P*3]=Fe,I[P*3+1]=0,I[P*3+2]=Ve,S[P*3]=ie+X*Te*4,S[P*3+1]=xl-Ru/2+me*Ru,S[P*3+2]=xe+de*Te*4,A[P*3]=X,A[P*3+1]=0,A[P*3+2]=de,D[P]=C,L[P*2]=he,L[P*2+1]=me}}let B=[];for(let k=0;k<y;k++)for(let C=0;C<b;C++){let W=k*(b+1)+C,ie=W+1,xe=W+b+1,X=xe+1;B.push(W,ie,xe,ie,X,xe)}let G=new Ct;G.setAttribute("position",new vt(x,3)),G.setAttribute("normal",new vt(I.slice(),3)),G.setAttribute("aFlat",new vt(S,3)),G.setAttribute("aNH",new vt(I,3)),G.setAttribute("aNF",new vt(A,3)),G.setAttribute("aS",new vt(D,1)),G.setAttribute("uv",new vt(L,2)),G.setIndex(B),this.peelU={uPeel:{value:0},uDelay:{value:1.6}};let U=new ht({map:l,normalMap:c,normalScale:new ue(1.4,1.4),roughness:.82,side:ii});U.onBeforeCompile=k=>{Object.assign(k.uniforms,this.peelU),k.vertexShader=k.vertexShader.replace("#include <common>",`#include <common>
attribute vec3 aFlat; attribute vec3 aNH; attribute vec3 aNF; attribute float aS; uniform float uPeel; uniform float uDelay;`).replace("#include <beginnormal_vertex>",`float pe = smoothstep(0.0, 1.0, clamp(uPeel * (1.0 + uDelay) - uDelay * (1.0 - aS), 0.0, 1.0));
          vec3 objectNormal = normalize(mix(aNH, aNF, pe));
          #ifdef USE_TANGENT
            vec3 objectTangent = vec3( tangent.xyz );
          #endif`).replace("#include <begin_vertex>",`float arcK = sin(3.14159265 * pe);
          vec3 transformed = mix(position, aFlat, pe) + aNH * arcK * 1.4 + vec3(0.0, arcK * 0.5, 0.0);`)},U.customProgramCacheKey=()=>"ribbon";let K=new be(G,U);K.frustumCulled=!1,K.receiveShadow=!0,this.ribbon=K,this.col.add(K),this.finalize()}update(e){let t=Nt(ze(e,0,.16));this.col.position.y=-13*(1-t),this.peelU.uPeel.value=Nt(ze(e,.58,.78));let i=this.pan(e);this.friezeIndex=e>.78?$t(Math.floor((i-wu)/(_l/6)),0,5):-1}sample(e,t,i){if(e<.99)return super.sample(e,t,i);let n=new Float32Array(t*3),s=i*9301+49297,a=()=>(s=(s*9301+49297)%233280,s/233280);for(let o=0;o<t;o++)n[o*3]=this.pan(1)+(a()-.5)*11,n[o*3+1]=xl-Ru/2+a()*Ru,n[o*3+2]=Ja+a()*.08;return n}pan(e){return nt(wu+_l/12,wu+_l-_l/12,Nt(ze(e,.8,1)))}cam(e){let t=this.ctx.stage.portrait,i=1,n=nr(.6,2.6,13.5*i),s=nr(0,4.6,0),a=40,o=ze(e,.14,.58);if(o>0){let u=Nt(o),h=Math.PI/2+u*Math.PI*2*1.3,f=nt(13.5,3.6,yt(ze(o,0,.3)))*i,d=nt(2.6,aa+.6,u),p=nr(Math.cos(h)*f*(o<.3?.08+.92*yt(ze(o,0,.3)):1)+.6*(1-yt(ze(o,0,.3))),d,Math.sin(h)*f),g=nr(0,nt(4.6,d+.2,yt(ze(o,0,.3))),0),m=yt(ze(o,0,.12));n.lerp(p,m),s.lerp(g,m)}let l=yt(ze(e,.56,.64))*(1-yt(ze(e,.72,.8)));l>0&&(n.lerp(nr(6.5*i,6.2,9.5*i),l),s.lerp(nr(.8,5.6,1.2),l),a=nt(a,42,l));let c=yt(ze(e,.72,.8));if(c>0){let u=this.pan(e);n.lerp(nr(u,xl-.7,Ja+6.4),c),s.lerp(nr(u,xl-.95,Ja),c),a=nt(a,t?38:34,c)}return un(this.camOut,n.x,n.y,n.z,s.x,s.y,s.z,a),this.camOut.kMax=nt(1.9,2.8,c),this.camOut}rig(e){let t=ze(e,.6,.8),i=yt(ze(e,.7,.8)),n=nr(-6,14,9).lerp(nr(this.pan(e)-9,xl+7,Ja+6),i);return Bi({bgTop:"#3a342c",bgBottom:"#0e0c0a",bgGlow:"#e9dcc4",glowY:.25,glowAmt:.35,fogColor:"#1b1814",fogDensity:nt(.02,.028,t),hemiSky:"#efe3cc",hemiGround:"#2a2219",hemiInt:.55,key:{color:"#ffe6c2",int:nt(3,3.6,i),pos:n},rimA:{color:"#E0B252",int:2.2,pos:nr(5,6,-8)},rimB:{color:"#ffffff",int:.35,pos:nr(8,4,8)},point:{int:0},target:nr(this.pan(e)*i,nt(4,xl,i),nt(0,Ja,i)),shadowSize:7,env:nt(.4,.25,i),exposure:1,bloom:.18})}};var Cu=(r,e,t)=>new N(r,e,t),Pu=[[21.25,44.78],[20.95,45.35],[21.3,46.05],[22.2,46.75],[22.9,47.25],[23.6,47.4],[24.4,47.2],[25.3,46.85],[25.85,46.25],[25.65,45.75],[24.6,45.55],[24.45,45],[24.38,44.4],[24.35,43.76],[23.6,43.82],[22.93,43.99],[22.66,44.63],[22.05,44.55],[21.6,44.63],[21.25,44.78]];function P2(r,e){let t=!1;for(let i=0,n=Pu.length-1;i<Pu.length;n=i++){let[s,a]=Pu[i],[o,l]=Pu[n];a>e!=l>e&&r<(o-s)*(e-a)/(l-a)+s&&(t=!t)}return t}var pp=class extends ki{constructor(e){super(e,{dissolveScale:1.6}),this.particleColor="#f3c76f"}build(){let e=new Pe("#E0B252"),t=sp(this.ctx.tierName==="low"?200:320,{low:"#3e2f20",mid:"#6a5030",high:"#b48b55",sea:"#2b2016",line:"#fff0cc",metal:.2,rough:.8,tint:(f,d,p,g)=>{P2(f,d)&&p>-.05&&g.lerp(e,.14)}});t.userData.sampleWeight=.3,this.group.add(t);let i=new be(new fi(60,60),new ht({color:"#3a2a18",roughness:.25,metalness:.3}));i.rotation.x=-Math.PI/2,i.position.set(8,-.06,0),i.userData.noSample=!0,this.group.add(i);let n=sa(Tu,.02,10),s=new be(new Kn(n,500,.05,6,!1),new ht({color:"#fff0c8",emissive:"#d9a24a",emissiveIntensity:.9,metalness:.6,roughness:.3}));s.scale.y=.5,this.group.add(s);let a=sa(Pu,.05,8);this.border=ml(a,{color:"#ffd98a",radius:.026,glow:1.15}),this.border.userData.sampleWeight=40,this.border.userData.noSample=!1,this.group.add(this.border);let o=yo,l=[[o.drobeta,o.ulpia,o.apulum,o.potaissa,o.napoca,o.porolissum],[o.romula,[24.35,45],[24.27,45.55],o.apulum]];this.roads=l.map(f=>{let d=ml(sa(f,.05,10),{color:"#F2ECE2",radius:.022,glow:1.4});return d.userData.noSample=!0,this.group.add(d),d});let c=sa([o.apulum,[23.7,45.4],[23.9,44.6],[24,43.9],[24.05,43.35]],.12,10);this.retreat=ml(c,{color:"#ff8a4c",radius:.04,dashed:!0,glow:1.8}),this.retreatHead=ap(c,"#ff8a4c",.13),this.retreat.userData.noSample=this.retreatHead.userData.noSample=!0,this.group.add(this.retreat,this.retreatHead);let u=new ht({color:"#fff3d6",metalness:.4,roughness:.4,emissive:"#b98a3a",emissiveIntensity:.4}),h=new Dn(.05,.07,.26,8);h.translate(0,.13,0);for(let f of["ulpia","apulum","napoca","porolissum","potaissa","drobeta","romula"]){let d=new be(h,u);d.position.copy(Ft(...o[f],0)),d.userData.noSample=!0,this.group.add(d)}this.finalize()}update(e){let t=1-this.U.uDissolve.value;this.border.userData.U.uDraw.value=Nt(ze(e,0,.25)),this.border.material.opacity=t,this.roads.forEach((n,s)=>{n.userData.U.uDraw.value=Nt(ze(e,.34+s*.05,.55+s*.05)),n.material.opacity=t});let i=Nt(ze(e,.68,.86));this.retreat.userData.U.uDraw.value=i,this.retreat.material.opacity=t,this.retreatHead.visible=i>.98&&t>.5,this.t=e}cam(e){let t=Nt(e),i=this.ctx.stage.portrait,n=Cu(nt(-2.2,.4,t),nt(9.4,8.2,t),nt(10.4,9.2,t)),s=Ft(nt(23.3,23.7,t),nt(46.1,45.6,t),0);return un(this.camOut,n.x,n.y,n.z,s.x,s.y,s.z,40)}pins(){let e=this.t||0,t=yo,i=(n,s)=>yt(ze(e,n,n+.05))*(s===void 0?1:1-yt(ze(e,s,s+.05)));return[{text:"Provincia Dacia (contur aproximativ)",pos:Ft(21.35,46,.4),cls:"region",o:i(.08)},{text:"Ulpia Traiana Sarmizegetusa, capitala",pos:Ft(...t.ulpia,.35),cls:"key",o:i(.06)},{text:"dacii liberi (de exemplu, carpii)",pos:Ft(26.6,47.2,.3),cls:"region",o:i(.12)},{text:"Apulum",pos:Ft(...t.apulum,.35),o:i(.36)},{text:"Napoca",pos:Ft(...t.napoca,.35),o:i(.4)},{text:"Porolissum",pos:Ft(...t.porolissum,.35),o:i(.42)},{text:"Drobeta",pos:Ft(...t.drobeta,.35),o:i(.36)},{text:"Romula",pos:Ft(...t.romula,.35),o:i(.4)},{text:"drumuri romane (aproximativ)",pos:Ft(22.2,45,.25),cls:"note",o:i(.4,.66)},{text:"Dun\u0103rea",pos:Ft(25.6,43.55,.15),cls:"river",o:i(0)},{text:"retragerea aurelian\u0103, 271\u2013275",pos:Ft(24.25,43.9,.3),cls:"enemy",o:i(.8)}]}rig(e){return Bi({bgTop:"#a67a44",bgBottom:"#3a2614",bgGlow:"#f0c27a",glowY:.02,glowAmt:.3+ze(e,0,1)*.2,glowW:6,fogColor:"#a7784a",fogDensity:.022,hemiSky:"#ffe3b0",hemiGround:"#3a2614",hemiInt:.7,key:{color:"#ffd59a",int:3,pos:Cu(14,5,-6)},rimA:{color:"#ffe2a8",int:1.6,pos:Cu(-10,6,-12)},rimB:{color:"#ffffff",int:.3,pos:Cu(0,10,8)},point:{int:0},target:Cu(0,0,0),shadowSize:12,env:.4,exposure:.95,bloom:.18})}};var ag=[{id:"draco",Scene:jf,entries:["hero","draco"]},{id:"dacia",Scene:Qf,entries:["dacia"]},{id:"causes",Scene:tp,entries:["causes"]},{id:"war1",Scene:op,entries:["war1"]},{id:"bridge",Scene:up,entries:["bridge"]},{id:"war2",Scene:hp,entries:["war2"]},{id:"column",Scene:fp,entries:["column"]},{id:"after",Scene:pp,entries:["after"]}];Qu.registerPlugin(pt);var rr=r=>document.querySelector(r),Iu=new URLSearchParams(location.search),og=Iu.has("reduced")||matchMedia("(prefers-reduced-motion: reduce)").matches,I2=Iu.has("nowebgl"),vl=document.documentElement;vl.classList.remove("no-js");function D2(){try{let r=document.createElement("canvas");return!!(r.getContext("webgl2")||r.getContext("webgl"))}catch{return!1}}var L2=()=>new Promise(r=>requestAnimationFrame(()=>setTimeout(r,0))),gp={el:rr(".loader"),path:rr(".loader__spiral path"),pct:rr(".loader__pct"),len:0,init(){this.len=this.path.getTotalLength(),this.path.style.strokeDasharray=this.len,this.set(0)},set(r){this.path.style.strokeDashoffset=this.len*(1-r),this.pct.textContent=Math.round(r*100)+"%"},done(){this.set(1),this.el.classList.add("is-done"),setTimeout(()=>{this.el.hidden=!0},900)}};async function N2(r){gp.init();for(let e=0;e<r.length;e++)await r[e](),gp.set((e+1)/r.length),await L2()}async function $y(r,e,t=[]){let i,n,s={tierName:e},a=[],o=[async()=>{await Promise.all(['500 1em "Cormorant Garamond"','italic 500 1em "Cormorant Garamond"','400 1em "Source Sans 3"'].map(l=>document.fonts.load(l,"\u0103\xE2\xEE\u0219\u021B")))},async()=>{i=new Ff(r,e),s.stage=i,s.tier=i.tier,i.resize(r.clientWidth||innerWidth,r.clientHeight||innerHeight)}];ag.forEach(l=>o.push(async()=>{let c=new l.Scene(s);c.id=l.id,c.build(),a.push({scene:c,entries:l.entries})})),o.push(async()=>{n=new Wf(i,Ql,a)});for(let l=0;l<ag.length-1;l++)o.push(async()=>n.prepareShapes(l));return o.push(async()=>{a.forEach(l=>{l.scene.group.visible=!0,l.scene.update(.5,0,.016)}),n.particles.points.visible=!0,i.renderer.compile(i.scene,i.camera),n.update(0,0,.016)}),o.push(...t.map(l=>()=>l(i,n))),await N2(o),{stage:i,film:n}}async function F2(){vl.classList.add("is-film"),rr("#film").style.height=`calc(${Ql.reduce((M,y)=>M+y.vh,0)}svh + 100svh)`;let r=rr(".gl"),e=Iu.get("tier")||my(),{stage:t,film:i}=await $y(r,e),n=rr("#film"),s=rr(".stage"),a=new Xf(rr(".captions"),Ql,i),o=i.modules.find(M=>M.scene.id==="draco"),l={p:0},c=Qu.to(l,{p:1,ease:"none",scrollTrigger:{trigger:n,start:"top top",end:"bottom bottom",scrub:.8,invalidateOnRefresh:!0}});pt.refresh();let u=c.scrollTrigger,h=M=>{window.scrollTo(0,u.start+M*(u.end-u.start)),pt.update(),c.progress(M),l.p=M};Iu.has("p")?h(Math.min(1,Math.max(0,parseFloat(Iu.get("p"))||0))):c.progress(u.progress),window.film={seek:h,get p(){return l.p},stage:t,film:i};let f=()=>{let M=t.renderer.domElement,y=M.clientWidth,b=M.clientHeight;y&&b&&(y!==t.size.w||b!==t.size.h)&&t.resize(y,b)};"ResizeObserver"in window&&new ResizeObserver(f).observe(t.renderer.domElement),addEventListener("resize",f),f(),addEventListener("pointermove",M=>{o&&o.scene.cursor.set(M.clientX/innerWidth*2-1,M.clientY/innerHeight*2-1)},{passive:!0}),r.addEventListener("webglcontextlost",M=>{M.preventDefault(),p=!1,mp(!1)},!1);let d=!0,p=!0,g=performance.now(),m=0;new IntersectionObserver(([M])=>{d=M.isIntersecting,d&&(g=performance.now(),requestAnimationFrame(v))},{rootMargin:"0px"}).observe(s);let _="";function v(M){if(!p||!d)return;let y=Math.min(.05,(M-g)/1e3);g=M,m+=y;let b=l.p;i.update(b,m,y),a.update(b);let T=i.entries.find(S=>b<S.end)||i.entries[i.entries.length-1],x=Ql.find(S=>S.id===T.id).theme;x!==_&&(s.dataset.theme=x,vl.dataset.theme=x,_=x),s.classList.toggle("is-start",b<.012),U2.setMood(x==="ember"?1:0),t.render(y),requestAnimationFrame(v)}gp.done(),requestAnimationFrame(v)}async function mp(r){if(vl.classList.remove("is-film"),vl.classList.add("is-stills"),rr("#film").hidden=!0,rr("#stills").hidden=!1,r){let t=document.createElement("canvas");t.className="gl gl--offscreen",document.body.appendChild(t);try{await $y(t,"mid",[async(i,n)=>{i.resize(1280,860);let o={hero:.45,draco:.62,dacia:.55,causes:.12,war1:.55,bridge:.4,war2:.3,column:.75,after:.5};for(let l of n.entries){let c=l.start+(l.end-l.start)*(o[l.id]??.5);n.update(c,2,.016),n.update(c,2,.016),i.composer.render(.016);let u=t.toDataURL("image/jpeg",.86),h=document.querySelector(`.still__art[data-art="${l.id}"]`),f=h&&h.querySelector("svg");if(f){let d=new Image(1280,860);d.src=u,d.alt="",d.decoding="async",f.replaceWith(d)}}i.renderer.dispose(),i.renderer.forceContextLoss()}])}catch{}t.remove()}gp.done();let e=new IntersectionObserver(t=>t.forEach(i=>{i.isIntersecting&&(i.target.classList.add("is-in"),e.unobserve(i.target))}),{threshold:.15});document.querySelectorAll(".still").forEach(t=>e.observe(t))}Ny();var U2=new Zf(rr(".sound"));Fy(og);Uy(og);var O2=rr(".jump");new IntersectionObserver(([r])=>{let e=r.isIntersecting||r.boundingClientRect.top<0;O2.classList.toggle("is-hidden",e),vl.classList.toggle("in-learn",e)},{rootMargin:"0px 0px -40% 0px"}).observe(rr("#lectie"));I2||!D2()?mp(!1):og?mp(!0):F2().catch(r=>{console.warn("Filmul 3D nu a putut porni:",r),mp(!1)});})();
/*! Bundled license information:

gsap/gsap-core.js:
  (*!
   * GSAP 3.15.1
   * https://gsap.com
   *
   * @license Copyright 2008-2026, GreenSock. All rights reserved.
   * Subject to the terms at https://gsap.com/standard-license
   * @author: Jack Doyle, jack@greensock.com
  *)

gsap/CSSPlugin.js:
  (*!
   * CSSPlugin 3.15.1
   * https://gsap.com
   *
   * Copyright 2008-2026, GreenSock. All rights reserved.
   * Subject to the terms at https://gsap.com/standard-license
   * @author: Jack Doyle, jack@greensock.com
  *)

gsap/Observer.js:
  (*!
   * Observer 3.15.1
   * https://gsap.com
   *
   * @license Copyright 2008-2026, GreenSock. All rights reserved.
   * Subject to the terms at https://gsap.com/standard-license
   * @author: Jack Doyle, jack@greensock.com
  *)

gsap/ScrollTrigger.js:
  (*!
   * ScrollTrigger 3.15.1
   * https://gsap.com
   *
   * @license Copyright 2008-2026, GreenSock. All rights reserved.
   * Subject to the terms at https://gsap.com/standard-license
   * @author: Jack Doyle, jack@greensock.com
  *)

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
