var e=Object.create,t=Object.defineProperty,n=Object.getOwnPropertyDescriptor,r=Object.getOwnPropertyNames,i=Object.getPrototypeOf,a=Object.prototype.hasOwnProperty,o=(e,t,n)=>()=>{if(n)throw n[0];try{return e&&(t=e(e=0)),t}catch(e){throw n=[e],e}},s=(e,t)=>()=>(t||(e((t={exports:{}}).exports,t,t.exports),e=null),t.exports),c=(e,n)=>{let r=Object.setPrototypeOf({},null);for(var i in e)t(r,i,{get:e[i],enumerable:!0});return n&1||t(r,Symbol.toStringTag,{value:`Module`}),n&2?r:Object.preventExtensions(r)},l=(e,i,o,s)=>{if(i&&typeof i==`object`||typeof i==`function`)for(let c of r(i))!a.call(e,c)&&c!==o&&(s=n(i,c),t(e,c,{get:s&&s.get&&!s.configurable?s.get:()=>i[c],enumerable:!s||s.enumerable}));return e},u=(n,r,o)=>(o=n==null?{}:e(i(n)),l(r||!n||!n.__esModule||!a.call(n,`default`)?t(o,`default`,{value:n,enumerable:!0}):o,n)),d=e=>a.call(e,`module.exports`)?e[`module.exports`]:l(t({},`__esModule`,{value:!0}),e),f=o((()=>{})),p=o((()=>{})),m=o((()=>{f(),p()}));function h(){var e,t;return{promise:new Promise((n,r)=>{e=n,t=r}),resolve:e,reject:t}}function g(e,t){if(Array.isArray(e))return e;if(t===void 0)return Array.from(e);if(!(Symbol.iterator in Object(e))){let n=Math.min(t,e.length);return Array.from({length:n},(t,n)=>e[n])}let n=[];for(let r of e)if(n.push(r),n.length===t)break;return n}var _,v,y,b,x,S,C,w,T,E,D,O,k=o((()=>{_=Array.isArray,v=Array.prototype.indexOf,y=Array.prototype.includes,b=Array.from,x=Object.defineProperty,S=Object.getOwnPropertyDescriptor,C=Object.getOwnPropertyDescriptors,w=Object.prototype,T=Array.prototype,E=Object.getPrototypeOf,D=Object.isExtensible,O=()=>{}})),A,j,ee,M,te,ne,re,ie,ae,oe,se,ce,le,ue,de,fe,pe,me,he,ge,_e,ve,ye,be,xe,Se,Ce=o((()=>{A=2048,j=4096,ee=8192,M=16384,te=32768,ne=1<<25,re=65536,ie=1<<17,ae=1<<19,oe=1<<28,se=1<<21,ce=1<<22,le=1<<23,ue=1<<27,de=1<<26,fe=Symbol(`$state`),pe=Symbol(`component`),me=Symbol(`legacy props`),he=Symbol(`attributes`),ge=Symbol(`class`),_e=Symbol(`style`),ve=Symbol(`text`),ye=Symbol(`form reset`),be=new class extends Error{name=`StaleReactionError`;message="The reaction that called `getAbortSignal()` was re-run or destroyed"},xe=!!globalThis.document?.contentType&&globalThis.document.contentType.includes(`xml`),Se={fragment:11,element:1,text:3,comment:8}})),we,Te,N=o((()=>{we={},Te=Symbol(`uninitialized`)}));function Ee(e){console.warn(`https://svelte.dev/e/hydration_mismatch`)}function et(e){console.warn(`https://svelte.dev/e/svelte_boundary_reset_noop`)}var tt=o((()=>{m()}));function P(e){L=e}function nt(e){st=e}function F(e){if(e===null)throw Ee(),we;return ct=e}function rt(){return F(ca(ct))}function I(e){if(L){if(ca(ct)!==null)throw Ee(),we;ct=e}}function it(e=1){if(L){for(var t=e,n=ct;t--;)n=ca(n);ct=n}}function at(e=!0){for(var t=0,n=ct;;){if(_a(n)===8){var r=Ta(n)??``;if(r===`]`){if(t===0)return n;--t}else(r===`[`||r===`[!`||r.startsWith(`[?`)||r[0]===`[`&&!isNaN(Number(r.slice(1))))&&(t+=1)}var i=ca(n);e&&wa(n),n=i}}function ot(e){if(!e||_a(e)!==8)throw Ee(),we;return Ta(e)??``}var L,st,ct,lt=o((()=>{Ce(),N(),tt(),po(),st=L=!1}));function ut(e){return e===this.v}function dt(e){return!function(e,t){return e==e?e!==t||typeof e==`object`&&!!e||typeof e==`function`:t==t}(e,this.v)}var ft=o((()=>{m()}));function pt(e){throw Error(`https://svelte.dev/e/custom_renderer_unsupported_operation`)}function mt(e){throw Error(`https://svelte.dev/e/effect_update_depth_exceeded`)}function ht(e){throw Error(`https://svelte.dev/e/hydration_failed`)}function gt(e){throw Error(`https://svelte.dev/e/invalid_bundler_config`)}function _t(e){throw Error(`https://svelte.dev/e/svelte_boundary_reset_onerror`)}var vt=o((()=>{m(),ft()})),yt=o((()=>{}));function bt(){var e=Ct;Ct=[],function(e){for(var t=0;t<e.length;t++)e[t]()}(e)}function xt(e){if(Ct.length===0&&!br){var t=Ct;queueMicrotask(()=>{t===Ct&&bt()})}Ct.push(e)}function St(){for(;Ct.length>0;)bt()}var Ct,wt=o((()=>{k(),mi(),Ct=[]}));function Tt(e,t){e.f=e.f&en|t}function Et(e){e.f&512||e.edges===null?Tt(e,0):Tt(e,j)}var en,tn=o((()=>{Ce(),en=~(A|j)})),nn=o((()=>{k()}));function rn(e){ln=e}function an(e,t=!1,n){ln={p:ln,i:!1,c:null,e:null,s:e,x:null,r:bl,l:null}}function on(e){var t=ln,n=t.e;if(n!==null){t.e=null;for(var r of n)xo(r)}return e!==void 0&&(t.x=e),t.i=!0,ln=t.p,sn(e)}function sn(e={}){return x(e,pe,{value:!0}),e}function cn(){return!0}var ln,un=o((()=>{m(),vt(),lu(),ms(),yt(),Ce(),k(),ln=null})),R,dn=o((()=>{lt(),R=null}));function fn(e,t,n,r){r(t.map(cn()?gn:vn))}function pn(e){for(;e.merged!==null;)e=e.merged;return e}var mn=o((()=>{Ce(),m(),un(),dn(),yt(),go(),lt(),lu(),mi(),wn(),ms()})),hn=o((()=>{Ce(),lu()}));function gn(e){var t=2|A;return bl!==null&&(bl.f|=ae),{ctx:ln,deps:null,dv:null,edges:null,effects:null,equals:ut,f:t,fn:e,reactions:null,rv:0,v:Te,wv:0,parent:bl,ac:null}}function _n(e){let t=gn(e);return ec(t),t}function vn(e){let t=gn(e);return t.equals=dt,t}function yn(e){var t=e.effects;if(t!==null){e.effects=null;for(var n=0;n<t.length;n+=1)as(t[n])}}function bn(e){var t=bl,n=e.parent;if(!ml&&n!==null&&e.v!==Te&&n.f&24576)return console.warn(`https://svelte.dev/e/derived_inert`),Et(e),e.v;Es(n);try{return yn(e),xc(e)}finally{Es(t)}}function xn(e){var t=e;if(fc(t)){var n=vr?.records,r=n?.get(t),i=r===void 0?null:uc(t);if(r!==void 0&&sc(r.deps,r.dv,i)){if(dc(i))return;n.delete(t),el(t,r)}else bn(t)}}function Sn(e){return e}function Cn(e){if(e.effects!==null)for(let t of e.effects)t.teardown&&t.fn!==null&&ol(t)}var wn=o((()=>{m(),Ce(),lu(),vt(),tt(),ms(),Ci(),yt(),un(),N(),mi(),mn(),k(),tn(),hn()}));function Tn(e){hr=e}function En(e){var t=hr={reverted_values:new Map(hr?.reverted_values),derived_cache:null,parent:hr};for(let[n,r]of e??[])t.reverted_values.set(n,r);return t}function er(e){for(var t=hr;t!==null;t=t.parent)t.reverted_values.delete(e),t.derived_cache?.clear()}function tr(e){return nr(e)}function nr(e){var t=br,n=vr===pr?null:vr;br=!0;try{var r;for(e&&(nr(),r=e());;){if(St(),pr===null)return r;pr.flush()}}finally{br=t,vr=n}}function rr(){try{mt()}catch(e){ho(e,yr)}}function ir(e){if((e.f&32772)!=4)return!1;for(var t=e.b;t!==null;t=t.parent)if(t.is_pending)return t.defer_effect(e),!0;return!1}function ar(e,t=null){var n=e.length;if(n===0)return t;for(var r=0;r<n;){var i=e[r++];if(!(i.f&24576)&&!pr?.is_skipped(i)&&!ir(i)&&fc(i)){si=new Set;var a=Tl;if(ol(i),i.edges===null&&i.first===null&&i.nodes===null&&i.teardown===null&&i.ac===null&&ss(i),si?.size>0){var o=hr;t!==null&&En(t);var s=ci;ci=new Map(t);try{for(let e of si){if(e.f&24576||pr?.is_skipped(e))continue;let t=[e],n=e.parent;for(;n!==null;)si.has(n)&&(si.delete(n),t.push(n)),n=n.parent;for(let e=t.length-1;e>=0;e--){let n=t[e];n.f&24576||pr?.is_skipped(n)||ol(n)}}}finally{ci=s,si?.clear(),hr=o}}if(Tl!==a&&pr!==null&&oi!==null)for(let e of oi){var c=pr.current.get(e);c!==void 0&&c.wv>a&&(t??=new Map).set(e,c)}}oi?.clear()}return si=null,t}function or(e,t){for(var n=e.next;n!==null&&(n.is_fork||!n.current.has(t));)n=n.next;return n}function sr(e,t){rc(),e.v=t.v,e.wv=t.wv,e.f=t.e?e.f|le:e.f&~le,e.f&2&&(e.f|=de,Et(e))}function cr(){tr(()=>{let e=li;li=new Map;for(let[t,n]of e){let e=fi.get(t);t.f&16384||!(t.f&10240)&&(t.f&4096||Tt(t,j),fc(t)===!1)||xi(e)}})}function lr(e){var t=vr;vr=null;try{return e()}finally{vr=t}}function ur(e,t){if(!(t!==0&&e.f&32&&e.wv<t)){Tt(e,0);for(var n=e.first;n!==null;)ur(n,t),n=n.next}}var dr,fr,pr,mr,hr,gr,_r,vr,yr,br,xr,Sr,Cr,wr,Tr,Er,ei,ti,ni,ri,ii,ai,oi,si,ci,li,ui,di,fi,pi,mi=o((()=>{Ce(),yt(),k(),lu(),vt(),wt(),m(),go(),Ci(),ms(),N(),tn(),wn(),un(),mn(),yr=vr=_r=gr=hr=mr=pr=fr=dr=null,br=!1,Sr=xr=null,Cr=0,wr=null,Tr=0,Er=1,ei=null,ti=0,ni=[],ri=[],ii=class e{id=Er++;started=!1;linked=!0;prev=null;next=null;async_deriveds=null;current=new Map;previous=new Map;records=null;folded=[];#e=null;#t=null;#n=null;#r=[];#i=null;#a=null;#o=[];#s=null;#c=null;is_fork=!1;merged=null;merge_requests=null;constructor(){fr===null?dr=fr=this:(fr.next=this,this.prev=fr),fr=this}#l(){return!1}#u(e){if(this.#s?.has(e))return!0;if(this.#c?.has(e))return!1;if(e.f&268435456)return!0;for(var t=this.folded.length-1;t>=0;t--){var n=this.folded[t];if(n.#s?.has(e))return!0;if(n.#c?.has(e))return!1}return!1}is_skipped(e){for(var t=e;t!==null;t=t.parent)if(this.#u(t))return!0;return!1}is_blocked_by(e,t=null){return!1}is_boundary_ready(e){return!0}skip_effect(e){(this.#s??=new Set).add(e),this.#c?.delete(e)}unskip_effect(e){(this.#s?.delete(e)||!this.#c?.has(e)&&e.f&268435456)&&this.revalidate_branch(e),(this.#c??=new Set).add(e)}get has_skipped_branches(){return this.#s!==null&&this.#s.size>0}unskip_new_effect(e){(this.#c??=new Set).add(e)}revalidate_branch(e){for(var t=e.first;t!==null;t=t.next){var n=t.f;!(n&24576)&&!this.#u(t)&&(!(n&131168)&&t.fn!==null&&this.schedule(t,j),this.revalidate_branch(t))}}#d(e){var t=[];for(let i of this.#o)if(!(i.f&24576||!(i.f&6144))){for(var n=i,r=!1;n.parent!==null;)if((n=n.parent).f&96){if(n.wv===e){r=!0;break}n.wv=e}r||t.push(n)}return this.#o=[],t}#f(){for(var e=this;e!==null;)e=e.#p()}#p(){if(pr=mr=this,this.#n!==null&&this.#r.length>0){for(let e of this.#r){var t=this.#n.get(e)??0;t<=1?this.#n.delete(e):this.#n.set(e,t-1)}this.#r.length=0}if(hr?.derived_cache?.clear(),this.started=!0,ei=this.id,this.#a!==null){for(let[e,t]of this.#a)this.#x(e,t);this.#a.clear()}this.activate();var n=xr=[],r=[],i=Sr=[];for(ti+1;this.#o.length>0;){Cr++>1e3&&(this.#C(),rr());var a=++ti,o=this.#d(a);ni.push(o),ri.push(a);try{for(let e=0;e<o.length;e++){var s=o[e];s.f&16384||this.#m(s,n,r,a)}}catch(e){let t=this.#l();if(t)this.#y(r),this.#y(n),this.#y(this.#o),this.#y(i);else{for(let e of this.#o)Tt(e,0);for(let e of i)Tt(e,0)}this.#o=[];for(let e of o)ur(e,0);throw t||this.discard(),e}finally{ni.pop(),ri.pop()}if(this.#o.length>0){for(let e of r)this.#o.push(e);for(let e of n)this.#o.push(e);r.length=0,n.length=0}}if(pr=null,i.length>0){var c=e.ensure();for(let e of i)e.f&6144&&c.schedule(e,j)}if(Sr=xr=null,this.merge_requests!==null&&this.merge_requests.size>0){let e=Array.from(this.merge_requests,pn).filter(e=>e!==this&&e.linked&&!e.is_fork).sort((e,t)=>e.id-t.id);if(this.merge_requests.clear(),e.length>0){this.#y(r),this.#y(n);for(var l=this,u=e.length;u--;){var d=e[u];d!==l&&(d.#_(l),l=d)}return l}}let f=this.#h();if(f)return this.#y(r),this.#y(n),f.#_(this),f;this.#S(!0),this.#b(this.#e);var p=ai,m=oi;try{ai=!0,ar(n,ar(r))}finally{ai=p,oi=m}this.#i?.resolve();var h=pr;if(this.#n?.size||this.#o.length!==0&&h===null||this.#C(),h!==null&&hr!==null)for(let[e,t]of hr.reverted_values)h.previous.get(e)?.wv!==t.wv&&hr.reverted_values.delete(e);return h}#m(e,t,n,r){e.wv=r-1;for(var i=e.first;i!==null;){var a=i.f,o=!!(a&96);if(!(o&&i.wv<r||a&139264||this.#u(i))&&i.fn!==null){o?a&64&&(i.wv=r-1):a&4?t.push(i):a&1048576?n.push(i):fc(i)&&ol(i);var s=i.first;if(s!==null){i=s;continue}}for(;i!==null;){var c=i.next;if(c!==null){i=c;break}i=i.parent}}}#h(){for(var e=this.prev;e!==null;e=e.prev)if(!e.is_fork&&this.#g(e))return e;return null}#g(e){for(let t of this.current.keys())if(e.current.has(t))return!0;return!1}#_(e){if(e.merge_requests!==null){for(let t of e.merge_requests)(this.merge_requests??=new Set).add(t);e.merge_requests.clear()}for(let[t,n]of e.current){if(!this.previous.has(t)){let n=e.previous.get(t);n&&this.previous.set(t,n)}this.current.set(t,n)}for(let[n,r]of e.records??[])if(!(n.f&16)){var t=this.records?.get(n);(this.records??=new Map).set(n,r),e.records?.delete(n),hc(n,t)}if(e.#r.length>0){for(let t of e.#r)this.#r.push(t);e.#r.length=0}if(e.#a!==null){for(let[t,n]of e.#a)this.#v(t,n);e.#a.clear()}let n=()=>e.discard();this.oncommit(n),this.ondiscard(n),e.merged=this,e.#C()}#v(e,t){(t===2048||this.#a?.get(e)!==2048)&&(this.#a??=new Map).set(e,t)}#y(e){for(var t=0;t<e.length;t+=1){var n=e[t],r=n.f&(A|j);r!==0&&(this.#v(n,n.dv===null?j:r),Tt(n,0))}}capture(e,t,n,r=!1,i=null){var a=this.previous.get(e),o=or(this,e);a===void 0&&((a=o?.previous.get(e))!==void 0||e.v===Te&&e.f&4194306||(a={v:e.v,wv:e.wv,e:(e.f&le)!==0,assigned:(e.f&de)!==0}),a!==void 0&&this.previous.set(e,a)),ml?er(e):a!==void 0&&(hr?.reverted_values.set(e,a),hr?.derived_cache?.clear());var s={v:t,wv:n?e.wv:ac(),e:r,assigned:!!(e.f&2),async:(e.f&ce)!==0};this.current.set(e,s),ai&&(oi??=new Set).add(e),gr?.set(e,s),n&&rc(),_r?.delete(e),!this.is_fork&&o!==null&&o.previous.set(e,s),!this.is_fork&&!n&&o===null&&sr(e,s),n||(wr=null,Tr=0,this.mark(e,A,i),wr=null)}deactivate(){pr=mr=vr=null}flush(){var e=En(this.previous);try{this.#f()}finally{Cr=0,Sr=xr=yr=null,hr=e.parent,this.deactivate()}}discard(){this.#b(this.#t),this.#C(),this.#i?.resolve()}commit_writes(){}increment(e){}decrement(e){}oncommit(e){(this.#e??=new Map).set(e,ci?.size?ci:null)}ondiscard(e){(this.#t??=new Map).set(e,ci?.size?ci:null)}#b(e){e!==null&&e.size!==0&&(pl(()=>{for(let[n,r]of e)if(r===null)n(this);else{var t=En();for(let[e,n]of r)t.reverted_values.has(e)&&t.reverted_values.set(e,n);try{n(this)}finally{hr=t.parent}}}),e.clear())}settled(){return(this.#i??=h()).promise}static ensure(){if(pr===null){let t=pr=new e;mr===null&&!br&&xt(()=>{t.started||t.flush()})}return pr}activate(){pr=this,vr=this,ei!==this.id&&(ei=null)}with_view(e){return vr===this?e():lr(()=>(this.activate(),e()))}get_record(e){return this.records?.get(e)}mark(e,t,n=null){var r=e.reactions;if(r!==null){var i=cn(),a=r.length;if((Tr+=a)>1e5&&wr===null&&(wr=new Set),wr!==null){if(wr.has(e))return;wr.add(e)}for(var o=0;o<a;o++){var s=r[o],c=s.f;if(i||s!==bl){var l=(c&A)===0;if(ps&&c&131072){if(!this.is_fork){l&&Tt(s,t);var u=s;li.size===0&&xt(cr),li.set(u,this)}}else if(c&2){l&&Tt(s,t);var d=s;_r?.delete(d),this.mark(d,j,n)}else if(l){var f=s;c&16&&si!==null&&(Tt(f,t),si.add(f)),n===null?this.schedule(f,t):(Tt(f,t),n.push(f))}}}}}schedule(e,t){yr=e,mr===this||!this.started&&!this.is_fork&&e===_l||!this.started&&!this.is_fork&&this.prev===null&&this.next===null&&vr===null?this.#x(e,t):(e.f&2097152||(t=j),this.#v(e,t))}#x(e,t){e.f&2048||Tt(e,t),this.#o.push(e)}#S(e=!1){var t=this.records;if(t!==null){this.records=null;for(let[n,r]of t)n.f&16386||(e&&el(n,r),nl(n)),hc(n,r)}}#C(){if(this.linked){var e=this.prev,t=this.next;e===null?dr=t:e.next=t,t===null?fr=e:t.prev=e,this.linked=!1,this.#S()}}},ai=!1,ci=si=oi=null,li=new Map,ui=!1,di=null,fi=new WeakMap,pi=!1})),hi=o((()=>{Ce(),ms(),mi(),wn(),lu()}));function gi(e,t){return{f:0,v:e,reactions:null,equals:ut,rv:0,wv:0}}function z(e,t){let n=gi(e,t);return ec(n),n}function _i(e,t=!1,n=!0){let r=gi(e);return t||(r.equals=dt),r}function vi(e){if(_l!==null){var t=di&&_l===di?ie:_l.f;(t&131072||!yl&&t&4194322)&&cn()&&(xl===null||!xl.has(e))&&function(e){throw Error(`https://svelte.dev/e/state_unsafe_mutation`)}()}}function B(e,t,n=!1){return vi(e),yi(e,t,n)}function yi(e,t,n=!1){return bi(e,n?Ei(t):t,Sr)}function bi(e,t,n=null){var r=e.equals(t)&&!(e.f&8388608),i=gr?.get(e);if(!r||i!==void 0&&(i.e||!e.equals.call(i,t))){var a=ii.ensure();(e.f&67110914)==2050&&bn(e),a.capture(e,t,r,!1,n),cn()&&bl!==null&&!(bl.f&6240)&&function(e){vl!==null&&(wl??=[]).push(e)}(e)}else ml&&er(e);return t}function xi(e){{let t=e,n=e.v+1;vi(t),bi(t,n,Sr)}}function Si(e){yi(e,e.v+1)}var Ci=o((()=>{m(),lu(),Ce(),vt(),yt(),hi(),un(),mi(),na(),wn(),tn()}));function wi(e){return(gr?.get(e)??e).v}function Ti(e){return((ml&&!pi&&e.wv<=hl?hr?.reverted_values.get(e):void 0)??gr?.get(e)??e).v}function Ei(e){if(typeof e!=`object`||!e||fe in e||pe in e)return e;let t=E(e);if(t!==w&&t!==T)return e;var n=new Map,r=_(e),i=z(0),a=null,o=ru,s=e=>{if(ru===o)return e();var t=_l,n=ru;Ts(null),nc(o);var r=e();return Ts(t),nc(n),r},c=e;r&&n.set(`length`,z(e.length,a));var l=(e,t)=>s(()=>{var e=t?.writable?t.value:Te,n=z(e,a);try{n.v=Ei(e)}catch{}return n});return new Proxy(c,{defineProperty(e,t,r){`value`in r&&r.configurable!==!1&&r.enumerable!==!1&&r.writable!==!1||function(e){throw Error(`https://svelte.dev/e/state_descriptors_fixed`)}(),vi(i);var o=n.get(t);return o===void 0?s(()=>{var e=z(r.value,a);return n.set(t,e),e}):yi(o,r.value,!0),!0},deleteProperty(e,t){vi(i);var r=n.get(t);return r===void 0&&t in e&&(r=l(t,S(e,t)),n.set(t,r)),r!==void 0&&(yi(r,Te),Si(i)),!0},get(t,r,i){if(r===fe)return e;var o=n.get(r),c=r in t;if(o===void 0&&(!c||S(t,r)?.writable)&&(o=s(()=>z(Ei(c?t[r]:Te),a)),n.set(r,o)),o!==void 0){var l=G(o);return l===Te?void 0:l}return Reflect.get(t,r,i)},getOwnPropertyDescriptor(e,t){this.has?.(e,t);var r=Reflect.getOwnPropertyDescriptor(e,t),i=n.get(t);if(i!==void 0){var a=G(i);if(a===Te)return;if(r&&`value`in r)r.value=a;else return{enumerable:!0,configurable:!0,value:a,writable:!0}}return r},has(e,t){if(t===fe)return!0;var r=n.get(t),i=r===void 0&&Reflect.has(e,t);return r!==void 0||(bl!==null||_l!==null)&&(!i||S(e,t)?.writable)?(r===void 0&&(r=s(()=>z(i?Ei(e[t]):Te,a)),n.set(t,r)),G(r)!==Te):i},set(e,t,a,o){vi(i);var c=n.get(t),u=t in e;if(r&&t===`length`)for(var d=a;d<wi(c);d+=1){var f=n.get(d+``);f===void 0&&d in e&&(f=l(d+``,S(e,d)),n.set(d+``,f)),f!==void 0&&yi(f,Te)}var p=S(e,t);if(c===void 0)(!u||p?.writable)&&(c=l(t,p),yi(c,Ei(a)),n.set(t,c));else{u=wi(c)!==Te;var m=s(()=>Ei(a));yi(c,m)}if(p?.set&&p.set.call(o,a),!u){if(r&&typeof t==`string`){var h=n.get(`length`),g=Number(t);Number.isInteger(g)&&g>=wi(h)&&yi(h,g+1)}Si(i)}return!0},ownKeys(e){G(i);var t=Reflect.ownKeys(e).filter(e=>{var t=n.get(e);return t===void 0||Ti(t)!==Te});for(var[r,a]of n)Ti(a)!==Te&&!(r in e)&&t.push(r);return t},setPrototypeOf(){(function(e){throw Error(`https://svelte.dev/e/state_prototype_fixed`)})()}})}function ea(e){try{if(typeof e==`object`&&e&&fe in e)return e[fe]}catch{}return e}function ta(e,t){return Object.is(ea(e),ea(t))}var na=o((()=>{m(),lu(),k(),Ci(),Ce(),N(),vt(),hi(),mi()})),ra=o((()=>{na()}));function ia(){if(co===void 0){co=window,lo=document;var e=Element.prototype,t=Node.prototype,n=Text.prototype;uo=S(t,`firstChild`).get,fo=S(t,`nextSibling`).get,D(e)&&(e[ge]=void 0,e[he]=null,e[_e]=void 0,e.__e=void 0),D(n)&&(n[ve]=void 0)}}function aa(){return R?R.createText(``):document.createTextNode(``)}function oa(){return R?R.createComment(``):document.createTextNode(``)}function sa(e){return R?R.getFirstChild(e):uo.call(e)}function ca(e){return R?R.getNextSibling(e):fo.call(e)}function V(e,t){if(!L)return sa(e);var n=sa(ct);if(n===null)n=xa(ct,aa());else if(t&&_a(n)!==3){var r=aa();return Sa(n,r),F(r),r}return t&&ga(n),F(n),n}function la(e,t=!1){if(!L){var n=sa(e);return function(e){return R?!!e&&_a(e)===8:e instanceof Comment}(n)&&Ta(n)===``?ca(n):n}if(t){if(_a(ct)!==3){var r=aa();return ct&&Sa(ct,r),F(r),r}ga(ct)}return ct}function H(e,t=!1){if(!L)return sa(e);var n=V(e,t);return I(e),n}function U(e,t=1,n=!1){let r=L?ct:e;for(var i;t--;)i=r,r=ca(r);if(!L)return r;if(n){if(_a(r)!==3){var a=aa();return r===null?i&&Ca(i,a):Sa(r,a),F(a),a}ga(r)}return F(r),r}function ua(e){if(R)for(var t=R.getFirstChild(e);t!==null;){var n=R.getNextSibling(t);R.remove(t),t=n}else e.textContent=``}function da(){return ci!==null&&(bl.f&te)!==0}function fa(e,t,n){return R?R.createElement(e):t==null||t===`http://www.w3.org/1999/xhtml`?n?document.createElement(e,{is:n}):document.createElement(e):n?document.createElementNS(t,e,{is:n}):document.createElementNS(t,e)}function pa(){return R?R.createFragment():document.createDocumentFragment()}function ma(e=``){return R?R.createComment(e):document.createComment(e)}function ha(e,t,n=``){if(R)R.setAttribute(e,t,n);else if(t.startsWith(`xlink:`))e.setAttributeNS(`http://www.w3.org/1999/xlink`,t,n);else return e.setAttribute(t,n)}function ga(e){if(R||e.nodeValue.length<65536)return;let t=e.nextSibling;for(;t!==null&&_a(t)===3;)t.remove(),e.nodeValue+=t.nodeValue,t=e.nextSibling}function _a(e){if(e!=null){if(R){let t=R.getNodeType(e);return Se[t]}return e.nodeType}}function va(e){return R?``:e.nodeName}function ya(e){return R?R.getLastChild(e):e.lastChild}function ba(e){return R?R.getParent(e):e.parentNode}function xa(e,t){return R?(R.insert(e,t,null),t):e.appendChild(t)}function Sa(e,t){if(R){var n=R.getParent(e);R.insert(n,t,e)}else e.before(t)}function Ca(e,t){if(R){var n=R.getParent(e),r=R.getNextSibling(e);R.insert(n,t,r)}else e.after(t)}function wa(e){R?R.remove(e):e.remove()}function Ta(e){return R?R.getText(e):e.nodeValue}function Ea(e,t,n,r){r==null?e.removeAttribute(t,n):e.setAttribute(t,n,r)}function eo(e,t){return R?R.getAttribute(e,t):e.getAttribute(t)}function to(e,t){R?R.removeAttribute(e,t):e.removeAttribute(t)}function no(e,t){return R?R.hasAttribute(e,t):e.hasAttribute(t)}function ro(e,t){return R&&pt({operation:`importNode`}),document.importNode(e,t)}function io(e,t,n,r){R?R.addEventListener(e,t,n,r):e.addEventListener(t,n,r)}function ao(e,t,n,r){e.style.setProperty(t,n,r)}function oo(e,t){e.style.removeProperty(t)}function so(e,t,n){e.classList.toggle(t,n)}var co,lo,uo,fo,po=o((()=>{lt(),m(),ra(),k(),lu(),yt(),Ce(),mi(),N(),dn(),vt(),fo=uo=gt}));function mo(e){var t=bl;if(t===null)return e;if(!(t.f&32768)&&!(t.f&4))throw e;ho(e,t)}function ho(e,t){if(e===we)throw e;if(!(t!==null&&t.f&16384)){for(;t!==null;){if(t.f&128&&!(t.f&33570816)){if(!(t.f&32768))throw e;try{t.b.error(e);return}catch(t){e=t}}t=t.parent}throw e}}var go=o((()=>{m(),N(),po(),Ce(),lu()}));function _o(e){bl===null&&(_l===null&&function(e){throw Error(`https://svelte.dev/e/effect_orphan`)}({rune:e}),function(e){throw Error(`https://svelte.dev/e/effect_in_unowned_derived`)}()),ml&&function(e){throw Error(`https://svelte.dev/e/effect_in_teardown`)}({rune:e})}function vo(e,t){var n=bl;n!==null&&n.f&8192&&(e|=ee);var r={ctx:ln,deps:null,dv:null,edges:null,nodes:null,f:e|A|512,first:null,fn:t,last:null,next:null,parent:n,b:n&&n.b,prev:null,teardown:null,wv:0,ac:null,r:R},i=r;if(e&4)xr===null?ii.ensure().schedule(r,A):xr.push(r);else if(t!==null){try{ol(r)}catch(e){throw as(r),e}i.edges===null&&i.teardown===null&&i.nodes===null&&i.first===i.last&&!(i.f&524288)&&(i=i.first,e&16&&e&65536&&i!==null&&(i.f|=re))}if(i!==null&&(i.parent=n,n!==null&&function(e,t){var n=t.last;n===null?t.last=t.first=e:(n.next=e,e.prev=n,t.last=e)}(i,n),_l!==null&&_l.f&2&&!(e&64))){var a=_l;(a.effects??=[]).push(i)}return r}function yo(e){let t=vo(0,null);return Tt(t,0),t.teardown=e,t}function bo(e){_o(`$effect`);var t=bl.f;if(!_l&&t&32&&ln!==null&&!ln.i){var n=ln;(n.e??=[]).push(e)}else return xo(e)}function xo(e){return vo(4,e)}function So(e){ii.ensure();let t=vo(64|ae,e);return(e={})=>new Promise(n=>{e.outro?cs(t,()=>{as(t),n(void 0)}):(as(t),n(void 0))})}function Co(e){return vo(4,e)}function wo(e,t=0){return vo(t,e)}function W(e,t=[],n=[],r=[]){fn(r,t,n,t=>{vo(0,()=>{e(...t.map(G))})})}function To(e,t=[],n=[],r=[]){fn(r,t,n,t=>{vo(4,()=>e(...t.map(G)))})}function Eo(e,t=0){return vo(16|t,e)}function es(e){return vo(32|ae,e)}function ts(e){var t=e.teardown;if(t!==null){e.teardown=null;let n=ml,r=hl,i=hr,a=_l;ws(!0),Ts(null);try{t.call(null)}catch(t){ho(t,e.parent)}finally{ws(n,r),Tn(i),Ts(a)}}}function ns(e,t=!1,n=null){var r=n===null?e.first:n.next;for(n===null&&(e.first=e.last=null);r!==null;){bc(r);var i=r.next;r.f&64?(n!==null&&ss(r),is(r)):as(r,t),r=i}}function rs(e){for(var t=e.first;t!==null;){var n=t.next;t.f&64?(ss(t),is(t)):t.f&32||as(t),t=n}}function is(e){e.parent=e.prev=e.next=null,function(e){for(let t=ri.length-1;t>=0;t--)e.wv>=ri[t]&&ni[t].push(e)}(e)}function as(e,t=!0){var n=!1;try{t&&e.nodes!==null&&e.nodes.end!==null&&(os(e.nodes.start,e.nodes.end),n=!0),e.f|=ne,ns(e,t&&!n),al(e);var r=e.nodes&&e.nodes.t;if(r!==null)for(let e of r)e.stop();ts(e)}finally{}e.f^=ne,e.f|=M;var i=e.parent;i!==null&&i.first!==null&&ss(e),e.next=e.prev=e.teardown=e.ctx=e.deps=e.dv=e.edges=e.fn=e.nodes=e.ac=e.b=e.r=null}function os(e,t){for(;e!==null;){var n=e===t?null:ca(e);wa(e),e=n}}function ss(e){var t=e.parent,n=e.prev,r=e.next;n!==null&&(n.next=r),r!==null&&(r.prev=n),t!==null&&(t.first===e&&(t.first=r),t.last===e&&(t.last=n))}function cs(e,t,n=!0){var r=[];e.f|=256,ls(e,r,!0);var i=()=>{n&&as(e),t&&t()},a=r.length;if(a>0){var o=hr,s=()=>{if(!--a){var e=hr;try{o&&(o.derived_cache?.clear(),Tn(o)),i()}finally{o&&Tn(e)}}};for(var c of r)c.out(s)}else i()}function ls(e,t,n){if(!(e.f&8192)){e.f^=ee;var r=e.nodes&&e.nodes.t;if(r!==null)for(let e of r)(e.is_global||n)&&t.push(e);for(var i=e.first;i!==null;){var a=i.next;if(!(i.f&268435520)){var o=!!(i.f&65536)||!!(i.f&32)&&!!(e.f&16);ls(i,t,o?n:!1)}i=a}}}function us(e){if(e.f&8448){var t=(e.f&oe)===0;t&&(e.f&=-257),ds(e,!0,t)}}function ds(e,t,n){e.f&=~ee,e.f&6144&&ii.ensure().schedule(e,j);for(var r=e.first;r!==null;){var i=r.next,a=!!(r.f&65536)||!!(r.f&32);r.f&268435776||ds(r,a?t:!1,n),r=i}var o=e.nodes&&e.nodes.t;if(n&&o!==null)for(let e of o)(e.is_global||t)&&e.in()}function fs(e,t){if(e.nodes)try{for(var n=e.nodes.start,r=e.nodes.end;n!==null;){var i=n===r?null:ca(n);xa(t,n),n=i}}finally{}}var ps,ms=o((()=>{lu(),Ce(),go(),vt(),m(),po(),un(),mi(),mn(),tn(),dn(),yt(),ps=!1})),hs,gs=o((()=>{Ci(),lu(),hs=null}));function _s(){vs||(vs=!0,io(document,`reset`,e=>{if(!(e.target instanceof HTMLFormElement))return;let t=e.target;Promise.resolve().then(function n(){if(e.eventPhase!==Event.NONE)setTimeout(n);else if(!e.defaultPrevented)for(let e of t.elements)e[ye]?.()})},{capture:!0}))}var vs,ys=o((()=>{lt(),po(),wt(),Ce(),vs=!1}));function bs(e){var t=_l,n=bl;Ts(null),Es(null);try{return e()}finally{Ts(t),Es(n)}}function xs(e,t,n,r=n){e.addEventListener(t,()=>bs(n));let i=e[ye];i?e[ye]=()=>{i(),r(!0)}:e[ye]=()=>r(!0),_s()}function Ss(e,t){return typeof t==`object`&&t?e.some(e=>e===t||ea(e)===t):e.includes(t)}var Cs=o((()=>{na(),ms(),lu(),Ce(),ys()}));function ws(e,t=Tl){ml=e,hl=t}function Ts(e){_l=e}function Es(e){bl=e}function ec(e){_l!==null&&(_l.f&2097152||_l.f&2)&&(xl??=new Set).add(e)}function tc(){return tu-eu-(Sl===null?0:Sl.length)}function nc(e){ru=e}function rc(){(iu!==0||gr!==null)&&(au?.clear(),ou++)}function ic(){iu=0,au=null}function ac(e=!1){return e||rc(),++Tl}function oc(e){return gr===null?(xn(e),e.wv):e.f&2?Sn(e).wv:(gr.get(e)??e).wv}function sc(e,t,n=null){if(e!==null){iu!==0&&gr!==null&&(iu+=t.length)>1e5&&(au??=new Map);for(var r=0;r<t.length;r++){var i=oc(e[r]);if(dc(n))return!0;if(i!==t[r])return!1}}return!0}function cc(e,t,n=null,r=null){if(e!==null)for(var i=0;i<e.length;i++){if(dc(n))return!1;var a=e[i];if(a.f&2){var o=a;if(gr===null?xn(a):o=Sn(a),dc(n))return!1;if(o.wv>t){if(o===a?a.f&67108864:!(`dv`in o))return!0;if(r===null)r=new Set;else if(r.has(o))continue;if(cc(o.deps,t,n,r))return!0;r.add(o)}}else if(oc(a)>t)return!0}return!1}function lc(e){return!!(e.f&4194320)&&vr?.get_record(e)||e}function uc(e){var t=e.f&2?e.parent:e;return dc(t)?null:t}function dc(e){return e!==null&&!!(e.f&16384)}function fc(e){var t=e.f;if(!(t&6144))return!1;if((t&67110912)==2048)return!0;var n=uc(e);if(t&67108864){if(cc(e.deps,e.wv,n))return!0}else{var r=lc(e),i=r.deps,a=r.dv;if(a===null)return!0;if(gr===null){var o=iu!==0,s=ou;if(o&&(iu+=a.length)>1e5&&(au??=new Map,!(t&512)&&au.get(e)===null))return!1;if(!sc(i,a,n))return!0;o&&(t&514)==2&&s===ou&&!dc(n)&&au?.set(e,null)}else if(!sc(i,a,n))return!0}return dc(n)||t&512&&Tt(e,0),!1}function pc(e,t,n){var r=e.reactions;if(r!==null&&!(xl!==null&&xl.has(e)))for(var i=n===void 0?A:j,a=0;a<r.length;a++){var o=r[a];if(o.f&2){var s=o;if((n??=new Set).has(s))continue;n.add(s),pc(s,t,n)}else t===o&&ii.ensure().schedule(t,i)}}function mc(e){cu&&e&&bs(()=>e.abort(be))}function hc(e,t,n=!1){if(cu&&t?.ac){for(var r=dr;r!==null;r=r.next)if(r.records?.get(e)===t&&(!n||r!==vr&&!yc(pr,r)))return;mc(t.ac),t.ac=null}}function gc(e,t){var n=pr,r=!!(t&2);if(!(r&&ml&&!pi)){var i=n===null||!n.is_fork;hc(e,vr?.records?.get(e),!0),(r?gr===null||i&&vc(e):i)&&mc(e.ac);for(var a=dr;a!==null;a=a.next)yc(n,a)&&hc(e,a.records?.get(e),!0)}}function _c(e){mc(e.ac),e.ac=su}function vc({deps:e,dv:t}){return t===null||t.some((t,n)=>e[n].wv!==t)}function yc(e,t){return e!==null&&!e.is_fork&&!t.is_fork&&t.id<e.id&&(gr===null||t.previous.size===0||e.folded.includes(t))}function bc(e){if(!cu||!(e.f&0x8000000))return!1;e.f^=ue,mc(e.ac),e.ac=null;for(var t=dr;t!==null;t=t.next){var n=t.records?.get(e);n?.ac&&(mc(n.ac),n.ac=null)}return!0}function xc(e){let t=pr;var n=Sl,r=eu,i=Cl,a=wl,o=_l,s=vl,c=xl,l=ln,u=yl,d=ru,f=e.f,p=e.deps;eu=tu,wl=Cl=Sl=null,_l=f&96?null:e,xl=null,vl=e,rn(e.ctx),yl=!1,ru=++nu;var m=su;su=null,cu&&f&0x8000000&&gc(e,f);try{e.f|=se;var h=(0,e.fn)();if(e.f|=te,Cc(e,f,h,!1),wl!==null&&cn()&&!yl&&tu>eu&&!(e.f&6146))for(var g=0;g<wl.length;g++)pc(wl[g],e);return wl!==null&&o!==null&&o===s&&o!==e&&(a===null?a=wl:a.push(...wl)),h}catch(t){var _=t;try{if(ui&&f&2)throw t;_=mo(t)}finally{Cc(e,f,_,_===t)}return _}finally{var v=su?.signal;cu&&t!==null&&v!==void 0&&v.addEventListener(`abort`,()=>{if(pr!==null){let e=pn(t);e!==pr&&e.linked&&!e.is_fork&&(pr.merge_requests??=new Set).add(e)}}),Sl!==null&&Sc(Sl,Sl.length),p!==null&&Sc(p,tc()),e.f^=se,tu=eu,eu=r,Sl=n,Cl=i,wl=a,_l=o,vl=s,xl=c,rn(l),yl=u,ru=d,su=m}}function Sc(e,t){if(eu===1)for(let n=0;n<t;n++)e[n].rv=0;else for(let n=t-1;n>=0;n--)e[n].rv=El.pop()}function Cc(e,t,n,r){var i=e.deps,a=tu-eu,o=e.dv;if(e.f&16384)mc(su);else if(cu&&su!==null&&!(e.f&0x8000000)&&(mc(su),su=null),t&2&&ml&&!pi)ul(i,a,t,n,r);else if(t&2&&gr===null&&dr!==null&&dr.next!==null&&Ec(e,t),Sl===null&&gr===null&&o!==null&&a===i?.length&&e.edges===i&&!(t&4194320)){for(var s=0;s<a;s++)o[s]=i[s].wv;o.length!==a&&(o.length=a),t&2&&wc(e,n,r),cu&&(e.ac||su)&&_c(e)}else Tc(e,t,a,n,r)}function wc(e,t,n){if(ui&&n)e.dv=null,Tt(e,A);else{var r=e.f&~de;(n||r&8388608||!e.equals(t))&&(e.v=t,e.wv=ac(!0),r=n?r|le:r&~le),e.f=r,Et(e)}}function Tc(e,t,n,r,i){var a=!(t&4194304)&&(t&32784)!=32784?!1:vr!==null&&vr===pr,o=e.deps,s=o,c=tc();(Sl!==null||c!==o?.length)&&(s=c===0?Sl:o.slice(0,c).concat(Sl??[]));var l=(!a&&gr===null?e.dv:Cl)??[];if(gr===null)for(var u=0;u<n;u++)l[u]=s[u].wv;else for(u=0;u<n;u++){var d=s[u];d.f&2?l[u]??=-1:l[u]=(gr.get(d)??d).wv}if(gr!==null&&t&2){var f=e,p=gr.get(f);for(a=p!==void 0&&p.wv!==f.wv,u=0;!a&&u<n;u++)d=s[u],a=l[u]!==d.wv||!!(d.f&6144);a||Ec(f,t)}l.length!==n&&(l.length=n);var m=a||tl(e),h=_l!==null&&!yl&&!!(e.f&512),g=e.edges;if(a&&g!==null){if(Sl!==null){e.edges=g=g.slice();for(d of Sl)y.call(g,d)||(g.push(d),h&&(d.reactions??=[]).push(e))}}else if(!m&&g===o){if(g!==null)for(u=c;u<g.length;u++)il(e,g[u]);if(h&&Sl!==null)for(d of Sl)(d.reactions??=[]).push(e);e.edges=s}else{var _=new Set(s);if(m)for(var v=dr;v!==null;v=v.next)for(d of v.records?.get(e)?.deps??[])_.add(d);var b=m?Array.from(_):s;for(d of g??[])_.delete(d)||il(e,d);if(h)for(d of _)(d.reactions??=[]).push(e);e.edges=b}if(a){var x=vr;(x.records??=new Map).set(e,t&2?{deps:s,dv:l,v:r,e:i,wv:function(e,t,n,r){return e.wv}(e,x,r,i),ac:su}:{deps:s,dv:l,ac:su})}else e.deps=s,e.dv=l,cu&&(e.ac||su)&&_c(e),t&2&&(wc(e,r,i),vr?.records?.delete(e))}function Ec(e,t){var n=e.dv;if(!(n===null||n.length===0||t&67108864)){for(var r,i=cu?e.ac:null,a=i!==null&&pr!==null&&pr.is_fork&&!i.signal.aborted,o=dr;o!==null;o=o.next)o!==vr&&!o.records?.has(e)&&(i===null||a||yc(pr,o))&&(r??={deps:e.deps,dv:n.slice(),v:e.v,wv:e.wv,e:(t&le)!==0},(o.records??=new Map).set(e,r));a&&r!==void 0&&(r.ac=i,e.ac=null)}}function el(e,t){if(e.deps=t.deps,e.dv=e.f&2?t.dv.slice():t.dv,e.f&2){var n=e;n.v=t.v,n.wv=t.wv,n.f=(t.e?n.f|le:n.f&~le)&~de,Et(n)}cu&&mc(e.ac),e.ac=t.ac??null,t.ac=null}function tl(e){for(var t=dr;t!==null;t=t.next)if(t.records?.has(e))return!0;return!1}function nl(e){var t=e.edges,n=e.deps;if(!(t===n||tl(e))){for(var r of t)n!==null&&y.call(n,r)||il(e,r);e.edges=n}}function rl(e,t){var n=e.reactions??=[];y.call(n,t)||n.push(t)}function il(e,t){let n=t.reactions;if(n!==null){var r=v.call(n,e);if(r!==-1){var i=n.length-1;i===0?n=t.reactions=null:(n[r]=n[i],n.pop())}}if(n===null&&t.f&2&&(Sl===null||!y.call(Sl,t))){var a=t;if(a.f&512&&(a.f^=512,_r?.delete(a)),a.v!==Te&&Et(a),cu&&bc(a)){rc(),Tt(a,A),a.dv=null;for(var o=dr;o!==null;o=o.next)o.records?.delete(a);_r?.delete(a)}(function(e){if(e.effects!==null)for(let t of e.effects)(t.teardown||t.f&0x8000000)&&(t.teardown?.(),bc(t),t.fn!==null&&(t.teardown=O),al(t),ns(t))})(a),al(a)}}function al(e){var t=e.edges;if(t!==null)for(var n=0;n<t.length;n++)il(e,t[n])}function ol(e){var t=e.f;if(!(t&16384)){Tt(e,0);var n=bl;bl=e;try{if(t&16777232?rs(e):ns(e),ts(e),e.f&16384)return;var r=xc(e);e.teardown=typeof r==`function`?r:null,t&96||(e.wv=Tl)}finally{bl=n}}}async function sl(){await Promise.resolve(),tr()}function cl(){return ii.ensure().settled()}function G(e){var t=e.f,n=!!(t&2),r=!1;hs?.add(e);var i=null,a=!1;if(_l!==null&&!yl&&!(bl!==null&&bl.f&16384)&&(xl===null||!xl.has(e))){r=n&&!(e.f&512)&&!!(_l.f&512);var o=_l.deps;if(_l.f&2097152)e.rv<eu&&(eu!==1&&El.push(e.rv),e.rv=tu++,Sl===null?(o===null||o[e.rv-eu]!==e)&&(Sl=[e]):Sl.push(e)),a=!0;else{i=_l;var s=_l.edges;s!==null&&y.call(s,e)||(_l.edges=s===null?[e]:[...s,e]),rl(e,_l)}}if(ml&&!pi){var c=dl(e);if(c!==void 0){if(c.e)throw c.v;return c.v}}var l;if(n){var u=e,d=!(t&32768)&&u.edges===null;if(r&&(u.f|=512),!(t&512)&&!d){var f=iu===0;f&&(iu=1);try{gr===null?xn(u):l=Sn(u)}finally{f&&ic(),r&&(Cn(u),ll(u))}}else gr===null?xn(u):l=Sn(u);if(l!==void 0&&a){var p=e.rv-eu,m=Cl??=Array(p+1),h=m[p];h===void 0?m[p]=l.wv:h!==l.wv&&(m[p]=-1)}}else gr!==null&&(l=gr.get(e));if(i!==null&&function(e,t,n){var r=lc(e),i=r.deps;r.dv===null||i!==null&&y.call(i,t)||(r.deps=i===null?[t]:[...i,t],r.dv.push(n))}(i,e,l===void 0?e.wv:l.wv),l!==void 0&&l!==e){if(l.e)throw l.v;return l.v}if(e.f&8388608)throw e.v;return e.v}function ll(e){if(e.f|=512,e.edges!==null)for(let t of e.edges)rl(t,e),t.f&2&&!(t.f&512)&&(Cn(t),ll(t))}function ul(e,t,n,r,i){for(var a=0,o=tc(),s=0;s<t;s++){var c=s<o?e[s]:Sl[s-o];a=Math.max(a,fl(c))}gl={v:r,wv:a,e:i,assigned:(n&de)!==0}}function dl(e){var t=e.wv>hl?void 0:hr?.reverted_values.get(e);if(!(e.f&2))return t;var n=e,r=(hr??En()).derived_cache??=new Map,i=r.get(n);if(i!==void 0)return i;var a=t??gr?.get(n),o=a===void 0?(n.f&de)!==0:a.assigned,s=a===void 0&&!o?n.dv:null,c=n.deps??[],l=o||s!==null,u=s?.length??c.length;a??={v:n.v,wv:n.wv,e:(n.f&le)!==0,assigned:(n.f&de)!==0};for(var d=0;l&&d<u;d++){var f=fl(c[d]);l=s===null?f<=a.wv:f===s[d]}return l?i=a:(bn(n),i=gl,a.wv<i.wv&&!a.e&&!i.e&&n.equals.call(a,i.v)&&(i.wv=a.wv)),r.set(n,i),i}function fl(e){return(dl(e)??gr?.get(e)??e).wv}function pl(e){var t=yl;try{return yl=!0,e()}finally{yl=t}}var ml,hl,gl,_l,vl,yl,bl,xl,Sl,Cl,wl,Tl,El,eu,tu,nu,ru,iu,au,ou,su,cu,lu=o((()=>{m(),k(),ms(),Ce(),wn(),yt(),hi(),nn(),un(),mi(),go(),N(),gs(),Cs(),tn(),mn(),vt(),tt(),dn(),ml=!1,hl=0,gl={v:void 0,wv:0,e:!1,assigned:!1},vl=_l=null,yl=!1,wl=Cl=Sl=xl=bl=null,Tl=1,El=[],tu=eu=1,iu=ru=nu=0,au=null,ou=0,su=null,cu=!1})),uu=o((()=>{Th(),tg(),ms(),Ce()}));function du(e){return pu.includes(e)}var fu,pu,mu,hu=o((()=>{fu=`allowfullscreen.async.autofocus.autoplay.checked.controls.default.disabled.formnovalidate.indeterminate.inert.ismap.loop.multiple.muted.nomodule.novalidate.open.playsinline.readonly.required.reversed.seamless.selected.webkitdirectory.defer.disablepictureinpicture.disableremoteplayback`.split(`.`),[...fu],pu=[`touchstart`,`touchmove`],mu=[`$state`,`$state.raw`,`$derived`,`$derived.by`],[...mu]})),gu=o((()=>{Ce(),hu(),lu()})),_u=o((()=>{po()})),vu=o((()=>{Ce(),lt(),un(),po()}));function yu(e,t,n,r={}){var i=R!=null;function a(...e){if(i)return bs(()=>n?.apply(this,e));var a=e[0];if(r.capture||Cu.call(t,a),r.capture||a[Tu]!==t)return bs(()=>n?.call(this,a))}return io(t,e,a,r),a}function bu(e,t,n,r,i){var a={capture:r,passive:i},o=yu(e,t,n,a);R==null&&(t===document.body||t===window||t===document||t instanceof HTMLMediaElement)&&yo(()=>{{let n=t,r=e,i=o,s=a;R?R.removeEventListener(n,r,i,s):n.removeEventListener(r,i,s)}})}function K(e,t,n){(t[wu]??={})[e]=n}function xu(e){for(var t=0;t<e.length;t++)Eu.add(e[t]);for(var n of ed)n(e)}function Su(e){var t=new Set,n=n=>{for(var r=0;r<n.length;r++){var i=n[r];if(!t.has(i)){t.add(i);var a=du(i);for(let t of[e,document]){var o=td.get(t);o===void 0&&(o=new Map,td.set(t,o));var s=o.get(i);s===void 0?(t.addEventListener(i,Cu,{passive:a}),o.set(i,1)):o.set(i,s+1)}}}};return n(b(Eu)),ed.add(n),()=>{for(var r of t)for(let t of[e,document]){var i=td.get(t),a=i.get(r);--a==0?(t.removeEventListener(r,Cu),i.delete(r),i.size===0&&td.delete(t)):i.set(r,a)}ed.delete(n)}}function Cu(e){var t=this,n=e.cancelBubble;if(!(n&&e[Tu]===t)){n||delete e[Tu];var r=t.ownerDocument,i=e.type,a=e.composedPath?.()||[],o=a[0]||e.target;nd=e,rd||(rd=!0,setTimeout(()=>{rd=!1,nd=null}));var s=0,c=nd===e&&e[wu];if(c){var l=a.indexOf(c);if(l!==-1&&(t===document||t===window)){e[wu]=t;return}var u=a.indexOf(t);if(u===-1)return;l<=u&&(s=l)}if((o=a[s]||e.target)!==t){x(e,`currentTarget`,{configurable:!0,get(){return o||r}});var d=_l,f=bl;Ts(null),Es(null);try{for(var p,m=[];o!==null&&o!==t;){try{var h=o[wu]?.[i];h==null||o.disabled&&e.target!==o||h.call(o,e)}catch(e){p?m.push(e):p=e}if(e.cancelBubble){n||(e[Tu]=t);break}s++,o=s<a.length?a[s]:null}if(p){for(let e of m)queueMicrotask(()=>{throw e});throw p}}finally{o=null,e[wu]=t,delete e.currentTarget,Ts(d),Es(f)}}}}var wu,Tu,Eu,ed,td,nd,rd,id=o((()=>{ms(),k(),hu(),lt(),lu(),Cs(),po(),dn(),wu=Symbol(`events`),Tu=Symbol(`propagation stopped at`),Eu=new Set,ed=new Set,td=new Map,nd=null,rd=!1}));function ad(e){var t,n=fa(`template`);return function(e,t){R&&pt({operation:`innerHTML`}),e.innerHTML=t}(n,(t=e.replaceAll(`<!>`,`<!---->`),od?.createHTML(t)??t)),n.content}var od,sd=o((()=>{po(),od=globalThis?.window?.trustedTypes&&globalThis.window.trustedTypes.createPolicy(`svelte-trusted-html`,{createHTML:e=>e})}));function cd(e,t){var n=bl;n.nodes===null&&(n.nodes={start:e,end:t,a:null,t:null})}function q(e,t){var n=!!(t&1),r,i=!e.startsWith(`<!>`);return()=>{if(L)return cd(ct,null),ct;r===void 0&&(r=ad(i?e:`<!>`+e),n||(r=sa(r)));var t=ro(r,!0);return n?cd(sa(t),ya(t)):cd(t,t),t}}function ld(e,t,n=`svg`){var r=!e.startsWith(`<!>`),i=!!(t&1),a=`<${n}>${r?e:`<!>`+e}</${n}>`,o;return()=>{if(L)return cd(ct,null),ct;if(!o){var e=sa(ad(a));if(i)for(o=pa();sa(e);)xa(o,sa(e));else o=sa(e)}var t=ro(o,!0);return i?cd(sa(t),ya(t)):cd(t,t),t}}function ud(e,t){return ld(e,t,`svg`)}function dd(e=``){if(!L){var t=function(e){return R?R.createText(e):document.createTextNode(e)}(e+``);return cd(t,t),t}var n=ct;return _a(n)===3?ga(n):(Sa(n,n=aa()),F(n)),cd(n,n),n}function fd(){if(L)return cd(ct,null),ct;var e=pa(),t=ma(``),n=oa();return xa(e,t),xa(e,n),cd(t,n),e}function J(e,t){if(L){var n=bl;n.f&32768&&n.nodes.end!==null||(n.nodes.end=ct),rt()}else e!==null&&Sa(e,t)}var pd=o((()=>{Ce(),N(),dn(),lu(),lt(),po(),sd()})),md=o((()=>{lu(),ms(),Ci(),hi(),wt()})),hd,gd,_d,vd=o((()=>{Ce(),N(),un(),go(),ms(),lu(),lt(),wt(),vt(),tt(),mi(),Ci(),hi(),md(),po(),tn(),dn(),yt(),hd=re|ae,gd=!1,_d=class{parent;is_pending=!1;transform_error;#e;#t=L?ct:null;#n;#r;#i;#a=null;#o=null;#s=null;#c=null;local_pending_count=0;#l=[];effect_pending=null;effect_pending_subscriber=null;constructor(e,t,n,r){this.#e=e,this.#n=t,this.#r=e=>{var t=bl;t.b=this,t.f|=128,n(e)},this.parent=bl.b,this.transform_error=r??this.parent?.transform_error??(e=>e),this.#i=Eo(()=>{if(L){let e=ot(this.#t);if(rt(),e.startsWith(`[?`)){let t=JSON.parse(e.slice(2));this.#d(t)}else this.#u()}else this.#m()},hd),L&&(this.#e=ct)}#u(){var e=L;try{this.#a=es(()=>this.#r(this.#e))}catch(t){e&&P(!0),this.error(t)}}#d(e){let t=this.#n.failed,{reset:n,invoke_onerror:r}=this.#f(e);xt(r),t&&(this.#s=es(()=>{t(this.#e,()=>e,()=>n)}))}#f(e){var t=!1,n=!1;let r=()=>{this.#p()||(t?et():(t=!0,n&&_t(),this.#s!==null&&cs(this.#s,()=>{this.#s=null}),this.#h(()=>{this.#m()})))};return{reset:r,invoke_onerror:()=>{if(!this.#p())try{n=!0,this.#n.onerror?.(e,r),n=!1}catch(e){ho(e,this.#i&&this.#i.parent)}}}}#p(){return(this.#i.f&(M|ne))!==0}#m(){try{this.local_pending_count=0,this.#a=es(()=>{this.#r(this.#e)}),ii.ensure()}catch(e){this.error(e)}}defer_effect(e){this.#l.push(e)}#h(e){var t=bl,n=_l,r=ln;Es(this.#i),Ts(this.#i),rn(this.#i.ctx);try{return ii.ensure().with_view(e)}finally{Es(t),Ts(n),rn(r)}}is_ready(e){return e.is_boundary_ready(this.#a)}reveal(){if(this.is_pending=!1,this.#o&&cs(this.#o,()=>{this.#o=null}),this.#c)try{Sa(this.#e,this.#c),this.#c=null}finally{}}queue_effects(e){for(let t of this.#l)Tt(t,A),e.push(t);this.#l.length=0}update_effect_pending(e){}error(e){if(e===we||!gd||!this.#n.onerror&&!this.#n.failed)throw e;this.#g(e)}#g(e){if(!gd)return;this.#a&&=(as(this.#a),null),this.#o&&=(as(this.#o),null),this.#s&&=(as(this.#s),null),L&&(F(this.#t),it(),F(at()));let t=this.#n.failed,n=e=>{if(this.#p())return;let{reset:n,invoke_onerror:r}=this.#f(e);r(),t&&!this.#p()&&(this.#s=this.#h(()=>{try{return es(()=>{var r=bl;r.b=this,r.f|=128,t(this.#e,()=>e,()=>n)})}catch(e){return ho(e,this.#i.parent),null}}))};xt(()=>{if(!this.#p()){var t;try{t=this.transform_error(e)}catch(e){ho(e,this.#i&&this.#i.parent);return}typeof t==`object`&&t&&typeof t.then==`function`?t.then(n,e=>ho(e,this.#i&&this.#i.parent)):n(t)}})}}}));function Y(e,t){var n=t==null?``:typeof t==`object`?`${t}`:t;n!==(e[ve]??=Ta(e))&&(e[ve]=n,function(e,t){R?R.setText(e,t):e.nodeValue=t}(e,`${n}`))}function yd(e,t){return xd(e,t)}function bd(e,t){t.intro=t.intro??!1;let n=t.target,r=L,i=ct;try{for(var a=sa(n);a&&(_a(a)!==8||Ta(a)!==`[`);)a=ca(a);if(!a)throw we;P(!0),F(a);let r=xd(e,{...t,anchor:a});return P(!1),r}catch(r){if(r instanceof Error&&r.message.split(`
`).some(e=>e.startsWith(`https://svelte.dev/e/`)))throw r;return r!==we&&console.warn(`Failed to hydrate: `,r),t.recover===!1&&ht(),ua(n),P(!1),yd(e,t)}finally{P(r),F(i)}}function xd(e,t){var n=st;nt(!1);try{return Sd(e,t)}finally{nt(n)}}function Sd(e,{target:t,anchor:n,props:r={},events:i,context:a,intro:o=!0,transformError:s,renderer:c}){var l=void 0,u=So(()=>{var u=n??xa(t,oa());new _d(u,{pending:()=>{}},t=>{an({});var n=ln;if(a&&(n.c=a),i&&(r.$$events=i),L&&cd(t,null),Cd=o,l=e(t,r)||sn(),Cd=!0,L&&(bl.nodes.end=ct,ct===null||_a(ct)!==8||Ta(ct)!==`]`))throw Ee(),we;on()},s);var d=c?null:Su(t);return()=>{if(d?.(),u!==n){var e=ba(u);e&&function(e,t){return R?(R.remove(t),t):e.removeChild(t)}(e,u)}}});return wd.set(l,u),l}var Cd,wd,Td=o((()=>{m(),po(),N(),lu(),un(),ms(),lt(),id(),tt(),vt(),pd(),Ce(),vd(),dn(),yt(),mi(),wd=new WeakMap})),Ed=o((()=>{Ce(),lt(),ms(),Ci(),Td(),lu()})),ef=o((()=>{Ce(),un(),hu()})),tf=o((()=>{vt(),un()})),nf=o((()=>{ms(),lu()})),rf=o((()=>{mn(),ms(),lu(),lt(),po(),pd()})),af=o((()=>{dn(),vt()})),of,sf=o((()=>{lu(),mi(),ms(),Ce(),tn(),lt(),po(),m(),dn(),yt(),of=class{anchor;#e=new Map;#t=new Map;#n=new Map;#r=new Set;#i=!0;#a=null;#o=null;constructor(e,t=!0){this.anchor=e,this.#i=t,this.#a=R}#s(e,t){if(this.#e.has(t)){if(e&&t.is_skipped(e))Tt(e,A),this.#c(t);else try{var n=this.#e.get(t),r=this.#t.get(n);if(r)us(r),this.#r.delete(n);else{var i=this.#n.get(n);i&&(this.#t.set(n,i.effect),this.#n.delete(n),wa(ya(i.fragment)),Sa(this.anchor,i.fragment),r=i.effect,r.f&=~oe,us(r))}this.#c(t);for(let[e,t]of this.#t){if(e===n||this.#r.has(e))continue;let i=()=>{if(Array.from(this.#e.values()).includes(e)){var n=pa();fs(t,n),t.f|=oe,us(t),xa(n,oa()),this.#n.set(e,{effect:t,fragment:n})}else as(t);this.#r.delete(e),this.#t.delete(e)};this.#i||!r?(this.#r.add(e),cs(t,i,!1)):i()}}finally{}}}#c=e=>{for(let t of this.#e.keys())t!==e&&t.linked||this.#e.delete(t);let t=Array.from(this.#e.values());for(let[e,n]of this.#n)t.includes(e)||(as(n.effect),this.#n.delete(e))};ensure(e,t){var n=pr,r=da();if(t&&!this.#t.has(e)&&!this.#n.has(e)){if(r){var i=pa(),a=oa();xa(i,a);var o=es(()=>t(a));o.f|=oe,n.unskip_new_effect(o),this.#n.set(e,{effect:o,fragment:i})}else this.#t.set(e,es(()=>t(this.anchor)))}if(this.#e.set(n,e),L&&(this.anchor=ct),r){for(let[t,r]of this.#t)t===e?n.unskip_effect(r):n.skip_effect(r);for(let[t,r]of this.#n)t===e?n.unskip_effect(r.effect):n.skip_effect(r.effect);this.#o??=this.#s.bind(this,bl),n.oncommit(this.#o),n.ondiscard(this.#c)}else if(this.#s(null,n),n!==null&&n.has_skipped_branches){var s=this.#t.get(e);s!==void 0&&n.unskip_effect(s)}}}})),cf=o((()=>{ms(),Ci(),lt(),wt(),po(),Ce(),un(),mi(),sf(),mn(),lu(),go()}));function X(e,t,n=!1){var r;L&&(r=ct,rt());var i=new of(e);function a(e,t){if(L){var n=ot(r);if(e!==parseInt(n.substring(1))){var a=at();F(a),i.anchor=a,P(!1),i.ensure(e,t),P(!0);return}}i.ensure(e,t)}Eo(()=>{var e=!1;t((t,n=0)=>{e=!0,a(n,t)}),e||a(-1,null)},n?re:0)}var lf=o((()=>{Ce(),lt(),ms(),sf()})),uf=o((()=>{un(),ms(),lt(),sf()}));function df(e){return typeof e==`object`?ff(e):e??``}function ff(e){var t=[],n=new Map;function r(e){var r=t.length;if(t.push(e),!vf.test(e)){var i=n.get(e);i?i.push(r):n.set(e,[r])}}function i(){for(t.pop();t[t.length-1]===``;)t.pop()}function a(e){if(e){if(typeof e==`string`||typeof e==`number`){t.length&&r(` `);for(var o of(``+e).match(/[^ \t\n\r\f\v\u00a0\ufeff]+|[ \t\n\r\f\v\u00a0\ufeff]/g)||[])r(o)}else if(_(e))for(var s=0;s<e.length;s++)a(e[s]);else if(typeof e==`object`)for(var c in e){var l=e[c];if(l&&c)a(c);else if(l===!1)for(var u of c.split(vf)){var d=n.get(u);if(d){n.delete(u);for(var f of d)f<t.length-2?t[f]=t[f+1]=``:(i(),i())}}}}}return a(e),t.join(``)}function pf(e,t){for(var n=0;(n=e.indexOf(t,n))>=0;){var r=n+t.length;if((n===0||vf.test(e[n-1]))&&(r===e.length||vf.test(e[r]))){if(r===e.length)return e.substring(0,n-1);e=e.substring(0,n)+e.substring(r+1)}else n=r}return e}function mf(e,t,n){var r=e==null?``:``+e;if(t&&(r=r?r+` `+t:t),n)for(var i of Object.keys(n))n[i]?r=r?r+` `+i:i:r.length&&(r=pf(r,i));return r===``?null:r}function hf(e,t=!1){var n=t?` !important;`:`;`,r=``;for(var i of Object.keys(e)){var a=e[i];a!=null&&a!==``&&(r+=` `+i+`: `+a+n)}return r}function gf(e){return e[0]!==`-`||e[1]!==`-`?e.toLowerCase():e}function _f(e,t){if(t){var n=``,r,i;if(Array.isArray(t)?(r=t[0],i=t[1]):r=t,e){e=String(e).trim();var a=!1,o=0,s=[];r&&s.push(...Object.keys(r).map(gf)),i&&s.push(...Object.keys(i).map(gf));var c=0,l=``,u=null;let t=e.length;for(var d=0;d<=t;d++){var f=e[d];if(a)a===f&&(a=!1);else if(f===`/`&&e[d+1]===`*`){var p=e.indexOf(`*/`,d+2);if(p===-1)break;l+=e.slice(c,d),d=p+1,c=d+1}else f===`"`||f===`'`?a=f:f===`(`?o++:f===`)`?o--:o===0&&(f===`:`&&u===null?u=gf((l+e.slice(c,d)).trim()):(f===`;`||d===t)&&(u!==null&&!s.includes(u)&&(l+=e.slice(c,d),n+=` `+l.trim()+`;`),c=d+1,l=``,u=null))}}return r&&(n+=hf(r)),i&&(n+=hf(i,!0)),(n=n.trim())===``?null:n}return e==null?null:String(e)}var vf,yf=o((()=>{k(),vf=/[ \t\n\r\f\v\u00a0\ufeff]+/})),bf=o((()=>{ms(),lt(),po(),dn()}));function xf(e,t){return t}function Sf(e,t,n){for(var r=[],i=t.length,a,o=0;o<i;o++){let n=t[o];cs(n,()=>{if(a){if(a.pending.delete(n),a.done.add(n),a.pending.size===0){var t=e.outrogroups;wf(e,b(a.done)),t.delete(a),t.size===0&&(e.outrogroups=null)}}else r.push(n)},!1)}if(r.length===i){var s=n!==null&&e.pending.size===0;if(s){var c=n,l=ba(c);ua(l),xa(l,c),e.items.clear()}wf(e,t,!s)}else{a={pending:new Set(t),done:new Set(r)};for(let e of r)a.pending.delete(e);(e.outrogroups??=new Set).add(a)}}function Cf(e){var t=new Set;for(let n of e.pending.values())for(let r of n)t.add(e.items.get(r).e);return t}function wf(e,t,n=!0){for(var r=e.pending.size>0?Cf(e):void 0,i=0;i<t.length;i++){var a=t[i];r?.has(a)?(a.f|=oe,fs(a,pa()),us(a),a!==e.effect.last&&(ap(e,a.prev,a.next),ap(e,e.effect.last,a),ap(e,a,null))):as(t[i],n)}}function Tf(e,t){if(e.outrogroups!==null){for(let n of e.outrogroups)if(n.pending.has(t)||n.done.has(t))return!0}return!1}function Ef(){var e=op.get(R??sp);if(e)return e;var t=oa();return R&&xa(pa(),t),op.set(R??sp,t),t}function ep(e,t,n,r,i,a=null){var o=e,s=new Map;if(t&4){var c=e;o=L?F(sa(c)):xa(c,oa())}L&&rt();var l=null,u=vn(()=>{var e=n();return _(e)?e:e==null?[]:b(e)}),d=new Map,f=0;function p(e){if(!(g.effect.f&16384)){try{if(g.pending.delete(e),f===1)return;var n=G(u);g.fallback=l,np(g,n,o,t,r),l!==null&&(n.length===0?l.f&268435456?(l.f^=oe,ip(l,null,o)):us(l):cs(l,()=>{l=null}))}finally{}h()}}function m(e){g.pending.delete(e),g.effect.f&16384||h()}function h(){for(var e,t=g.effect.last;t!==null;){var n=t.prev;if(t.f&32&&t!==l){if(!(t.f&268435456))break;!(e??=Cf(g)).has(t)&&!Tf(g,t)&&as(t)}t=n}}var g={effect:Eo(()=>{var e=++f===1,c=G(u),h=c.length;let g=!1;L&&ot(o)===`[!`!=(h===0)&&(o=at(),F(o),P(!1),g=!0);for(var _=new Set,v=pr,y=da()||!1,b=0;b<h;b+=1){L&&_a(ct)===8&&Ta(ct)===`]`&&(o=ct,g=!0,P(!1));var x=c[b],S=r(x,b),C=e?null:s.get(S);C?(C.v&&bi(C.v,x),C.i&&bi(C.i,b),y&&v.unskip_effect(C.e)):(C=rp(s,e?o:Ef(),x,S,b,i,t,n),e||(C.e.f|=oe),y&&v.unskip_new_effect(C.e),s.set(S,C)),_.add(S)}if(h===0&&a&&!l&&(e?l=es(()=>a(o)):(l=es(()=>a(Ef())),l.f|=oe,y&&v.unskip_new_effect(l))),y&&l!==null&&(h===0?v.unskip_effect(l):v.skip_effect(l)),h>_.size&&function(e){throw Error(`https://svelte.dev/e/each_key_duplicate`)}({a:``,b:``,value:``}),L&&h>0&&F(at()),!e||y){if(d.set(v,_),y){if(s.size!==_.size)for(let[e,t]of s)_.has(e)||v.skip_effect(t.e);v.oncommit(p),v.ondiscard(m)}else if(p(v),v!==null&&v.has_skipped_branches){for(let e of _){var w=s.get(e);w!==void 0&&v.unskip_effect(w.e)}h===0&&l!==null&&v.unskip_effect(l)}}g&&P(!0),G(u)}),flags:t,items:s,pending:d,outrogroups:null,fallback:l};L&&(o=ct)}function tp(e){for(;e!==null&&!(e.f&32);)e=e.next;return e}function np(e,t,n,r,i){var a=!!(r&8),o=t.length,s=e.items,c=tp(e.effect.first),l,u=null,d,f=[],p=[],m,h,g,_;if(a)for(_=0;_<o;_+=1)m=t[_],h=i(m,_),(g=s.get(h).e).f&268435456||(g.nodes?.a?.measure(),(d??=new Set).add(g));for(_=0;_<o;_+=1){if(m=t[_],h=i(m,_),g=s.get(h).e,e.outrogroups!==null)for(let t of e.outrogroups)t.pending.delete(g),t.done.delete(g);if(g.f&8192&&(us(g),a&&(g.nodes?.a?.unfix(),(d??=new Set).delete(g))),g.f&268435456){if(g.f^=oe,a&&g.nodes?.a?.unfix(),g===c)ip(g,null,n),us(g);else{var v=u?u.next:c;g===e.effect.last&&(e.effect.last=g.prev),g.prev&&(g.prev.next=g.next),g.next&&(g.next.prev=g.prev),ap(e,u,g),ap(e,g,v),ip(g,v,n),us(g),u=g,f=[],p=[],c=tp(u.next);continue}}if(g!==c){if(l!==void 0&&l.has(g)){if(f.length<p.length){var y=p[0],x;u=y.prev;var S=f[0],C=f[f.length-1];for(x=0;x<f.length;x+=1)ip(f[x],y,n);for(x=0;x<p.length;x+=1)l.delete(p[x]);ap(e,S.prev,C.next),ap(e,u,S),ap(e,C,y),c=y,u=C,--_,f=[],p=[]}else l.delete(g),ip(g,c,n),ap(e,g.prev,g.next),ap(e,g,u===null?e.effect.first:u.next),ap(e,u,g),u=g;continue}for(f=[],p=[];c!==null&&c!==g;)(l??=new Set).add(c),p.push(c),c=tp(c.next);if(c===null)continue}g.f&268435456||f.push(g),u=g,c=tp(g.next)}if(e.outrogroups!==null){for(let t of e.outrogroups)t.pending.size===0&&(wf(e,b(t.done)),e.outrogroups?.delete(t));e.outrogroups.size===0&&(e.outrogroups=null)}if(c!==null||l!==void 0){var w=[];if(l!==void 0)for(g of l)g.f&8192||w.push(g);for(;c!==null;)!(c.f&268443648)&&c!==e.fallback&&w.push(c),c=tp(c.next);var T=w.length;if(T>0){var E=r&4&&o===0?n:null;if(a){for(_=0;_<T;_+=1){var D=w[_].nodes?.a;D?.measure(),D?.capture_size()}for(_=0;_<T;_+=1)w[_].nodes?.a?.set_position();for(_=0;_<T;_+=1)w[_].nodes?.a?.set_transform()}Sf(e,w,E)}}a&&xt(()=>{if(d!==void 0)for(g of d)g.nodes?.a?.apply()})}function rp(e,t,n,r,i,a,o,s){var c=o&1?o&16?gi(n):_i(n,!1,!1):null,l=o&2?gi(i):null;return{v:c,i:l,e:es(()=>(a(t,c??n,l??i,s),()=>{e.delete(r)}))}}function ip(e,t,n){if(e.nodes)for(var r=e.nodes.start,i=e.nodes.end,a=t&&!(t.f&268435456)?t.nodes.start:n;r!==null;){var o=ca(r);if(Sa(a,r),r===i)return;r=o}}function ap(e,t,n){t===null?e.effect.first=n:t.next=n,n===null?e.effect.last=t:n.prev=t}var op,sp,cp=o((()=>{N(),lt(),po(),ms(),Ci(),k(),Ce(),wt(),lu(),m(),wn(),mi(),vt(),hi(),dn(),yt(),op=new WeakMap,sp={}})),lp=o((()=>{ms(),lt(),pd(),hu(),un(),po(),lu(),Ce(),vu()})),up=o((()=>{vu(),lt(),po(),pd()})),dp=o((()=>{hu(),ft()})),fp=o((()=>{Ce(),po(),wt(),mi(),dn()})),pp=o((()=>{ms(),pd(),po(),id(),vt(),dn(),fp()}));function mp(e,t,...n){var r=new of(e);Eo(()=>{let e=t()??null;r.ensure(e,e&&(t=>e(t,...n)))},re)}var hp=o((()=>{Ce(),ms(),un(),lt(),sd(),pd(),vt(),m(),po(),dp(),sf(),vu(),dn(),pp()}));function gp(e,t,n){var r;L&&(r=ct,rt());var i=new of(e);Eo(()=>{var e=t()??null;if(L&&ot(r)===`[`!=(e!==null)){var a=at();F(a),i.anchor=a,P(!1),i.ensure(e,e&&(t=>n(t,e))),P(!0)}else i.ensure(e,e&&(t=>n(t,e)))},re)}var _p=o((()=>{Ce(),ms(),lt(),sf(),N()})),vp=o((()=>{ms(),lu(),Td(),Ce(),wt(),Cs()})),yp=o((()=>{lt(),po(),ms(),Td(),lu(),un(),Ce(),pd(),hu(),sf(),vp(),vu(),dn()}));function bp(e,t){let n=null,r=L;var i;if(L){n=ct;for(var a=sa(document.head);a!==null&&(_a(a)!==8||Ta(a)!==e);)a=ca(a);if(a===null)P(!1);else{var o=ca(a);wa(a),F(o)}}L||(i=xa(document.head,oa()));try{Eo(()=>{var e=es(()=>{yo(()=>{var t=e?.nodes;t?.end&&ba(t.start)&&os(t.start,t.end)}),t(i)});L||(e.nodes===null?e.nodes={start:i,end:i,a:null,t:null}:e.nodes.end=i)})}finally{r&&(P(!0),F(n))}}var xp=o((()=>{lt(),po(),ms(),Ce()})),Sp=o((()=>{_u(),ms(),po(),lu()})),Cp=o((()=>{Ce(),ms(),lu()})),wp=o((()=>{ms()}));function Tp(e,t,n,r,i,a){var o=e[ge];if(L||o!==n||o===void 0){var s=mf(n,r,a);L&&s===eo(e,`class`)||(s==null?to(e,`class`):t?e.className=s:ha(e,`class`,s)),e[ge]=n}else if(a&&i!==a)for(var c in a){var l=!!a[c];(i==null||l!==!!i[c])&&so(e,c,l)}return a}var Ep=o((()=>{yf(),yt(),dn(),Ce(),lt(),po()}));function em(e,t={},n,r){for(var i in n){var a=n[i];t[i]!==a&&(n[i]==null?oo(e,i):ao(e,i,a,r))}}function tm(e,t,n,r){var i=e[_e];if(L||i!==t){var a=_f(t,r);L&&a===eo(e,`style`)||(a==null?to(e,`style`):function(e,t){R?R.setAttribute(e,`style`,t):e.style.cssText=t}(e,a)),e[_e]=t}else r&&(Array.isArray(r)?(em(e,n?.[0],r[0]),em(e,n?.[1],r[1],`important`)):em(e,n,r));return r}var nm=o((()=>{yf(),yt(),dn(),Ce(),lt(),po()}));function rm(e,t){R?Ea(R,e,`selected`,t):t?no(e,`selected`)||ha(e,`selected`,``):to(e,`selected`)}function im(e,t){var n=e.__defaultValue,r=e.multiple,i=r?n??[]:null;if(!r||_(i)){var a=e.selectedIndex,o=t&&r?new Set(e.selectedOptions):null;for(var s of e.options){var c=cm(s);rm(s,r?Ss(i,c):ta(c,n))}if(t){if(o!==null)for(s of e.options){var l=o.has(s);s.selected!==l&&(s.selected=l)}else e.selectedIndex!==a&&(e.selectedIndex=a)}}}function am(e,t,n=!1){if(e.multiple){if(t==null)return;if(!_(t))return console.warn(`https://svelte.dev/e/select_multiple_invalid_value`),void 0;for(var r of e.options)r.selected=Ss(t,cm(r))}else{for(r of e.options)if(ta(cm(r),t)){e.size>1&&!r.selected?e.selectedIndex=r.index:r.selected=!0;return}n&&t===void 0||(e.selectedIndex=-1)}}function om(e){var t=new MutationObserver(t=>{t.every(lm)||(`__defaultValue`in e&&im(e,!1),`__value`in e&&am(e,e.__value))});t.observe(e,{childList:!0,subtree:!0,attributes:!0,attributeFilter:[`value`]}),yo(()=>{t.disconnect()})}function sm(e,t,n=t){var r=new WeakSet,i=!0;xs(e,`change`,t=>{var i=t?`[selected]`:`:checked`,a;if(e.multiple)a=[].map.call(e.querySelectorAll(i),cm);else{var o=e.querySelector(i)??e.querySelector(`option:not([disabled])`);a=o&&cm(o)}n(a),e.__value=a,pr!==null&&r.add(pr)}),Co(()=>{var a=t();if(e===document.activeElement&&r.has(vr)){if(e.multiple&&_(a))for(let e=0;e<a.length;e++)a[e]}else{if(am(e,a,i),i&&a===void 0){var o=e.querySelector(`:checked`);o!==null&&(a=cm(o),n(a))}e.__value=a,i=!1}})}function cm(e){return`__value`in e?e.__value:e.value}function lm(e){if(e.target.closest(`selectedcontent`)!==null)return!0;if(e.type===`childList`){var t=[...e.addedNodes,...e.removedNodes];return t.length>0&&t.every(e=>e.nodeName===`SELECTEDCONTENT`)}return!1}var um=o((()=>{ms(),Cs(),na(),k(),tt(),mi(),po(),dn()}));function dm(e){if(L){var t=!1,n=()=>{if(!t){if(t=!0,no(e,`value`)){var n=e.value;Z(e,`value`,null),e.value=n}if(no(e,`checked`)){var r=e.checked;Z(e,`checked`,null),e.checked=r}}};e[ye]=n,xt(n),_s()}}function fm(e,t){var n=mm(e);n.value===(n.value=t??void 0)||R==null&&typeof t==`string`&&e.value===t||function(e,t){R?Ea(R,e,`value`,t):e.value=t??``}(e,t)}function pm(e,t){var n=mm(e);n.checked!==(n.checked=t??void 0)&&function(e,t){R?Ea(R,e,`checked`,t):e.checked=t}(e,t)}function Z(e,t,n,r){var i=mm(e);if(!(L&&(i[t]=eo(e,t),t===`src`||t===`srcset`||t===`href`&&va(e)===vm))){var a=i[t];a!==(i[t]=n)&&(n==null?to(e,t):typeof n!=`string`&&hm(e).has(t)?e[t]=n:(!L||typeof n!=`number`&&typeof n!=`boolean`||a!==String(n))&&ha(e,t,n))}}function mm(e){return e[he]??={[gm]:va(e).includes(`-`),[_m]:R==null&&e.namespaceURI===`http://www.w3.org/1999/xhtml`}}function hm(e){if(R)return bm;var t=eo(e,`is`),n=t||va(e),r=ym.get(n);if(r)return r;r=new Set,customElements&&(t||n.includes(`-`))&&!customElements.get(t||n.toLowerCase())||ym.set(n,r);for(var i,a=e,o=Element.prototype;o!==a;){for(var s in i=C(a))i[s].set&&s!==`innerHTML`&&s!==`textContent`&&s!==`innerText`&&r.add(s);a=E(a)}return r}var gm,_m,vm,ym,bm,xm=o((()=>{m(),lt(),k(),id(),ys(),tt(),Ce(),wt(),hu(),lu(),wp(),Ep(),nm(),N(),ms(),um(),mn(),po(),dn(),gm=Symbol(`is custom element`),_m=Symbol(`is html`),vm=xe?`link`:`LINK`,ym=new Map,bm=new Set})),Sm=o((()=>{lt(),po(),sd(),wp()})),Cm=o((()=>{Cs()}));function wm(e,t,n=t){var r=new WeakSet;xs(e,`input`,async i=>{var a=i?e.defaultValue:e.value;if(a=Tm(e)?Em(a):a,n(a),pr!==null&&r.add(pr),await sl(),a!==(a=t())){var o=e.selectionStart,s=e.selectionEnd,c=e.value.length;if(e.value=a??``,s!==null){var l=e.value.length;o===s&&s===c&&l>c?(e.selectionStart=l,e.selectionEnd=l):(e.selectionStart=o,e.selectionEnd=Math.min(s,l))}}}),(L&&e.defaultValue!==e.value||pl(t)==null&&e.value)&&(n(Tm(e)?Em(e.value):e.value),pr!==null&&r.add(pr)),wo(()=>{var n=t();e===document.activeElement&&r.has(vr)||Tm(e)&&n===Em(e.value)||(e.type!==`date`||n||e.value)&&n!==e.value&&(e.value=n??``)})}function Tm(e){var t=e.type;return t===`number`||t===`range`}function Em(e){return e===``?null:+e}var eh=o((()=>{m(),ms(),Cs(),vt(),na(),wt(),lt(),lu(),mi()})),th=o((()=>{ms(),Cs()})),nh=o((()=>{Cs()})),rh=o((()=>{ms()})),ih=o((()=>{ms(),lu()}));function ah(e,t){return e===t||e?.[fe]===t}function oh(e=sn(),t,n,r){var i=ln.r,a=bl;return Co(()=>{var o,s;return wo(()=>{o=s,s=r?.()||[],pl(()=>{ah(n(...s),e)||(t(e,...s),o&&ah(n(...o),e)&&t(null,...o))})}),()=>{let r=a;for(;r!==i&&r.parent!==null&&r.parent.f&33554432;)r=r.parent;let o=()=>{s&&ah(n(...s),e)&&t(null,...s)},c=r.teardown;r.teardown=()=>{o(),c?.()}}}),e}var sh=o((()=>{Ce(),un(),ms(),lu()}));function ch(e,t,n,r,i){var a=()=>{r(n[e])};n.addEventListener(t,a),i?wo(()=>{n[e]=i()}):a(),(n===document.body||n===window||n===document)&&yo(()=>{n.removeEventListener(t,a)})}var lh=o((()=>{ms(),Cs()})),uh=o((()=>{ms(),Cs()})),dh=o((()=>{ms(),id()})),fh=o((()=>{un(),wn(),ms(),lu()})),ph=o((()=>{Ci(),lu()})),mh=o((()=>{lu()})),hh=o((()=>{mh()}));function gh(e){var t=_h;try{return _h=!1,[e(),_h]}finally{_h=t}}var _h,vh=o((()=>{mh(),hh(),lu(),ms(),Ci(),_h=!1}));function yh(e,t,n,r){var i=!!(n&8),a=!!(n&16),o=r,s=!0,c=void 0,l=()=>a?(c??=gn(r),G(c)):(s&&(s=!1,o=a?pl(r):r),o);let u;if(i){var d=fe in e||me in e;u=S(e,t)?.set??(d&&t in e?n=>e[t]=n:void 0)}var f,p=!1;i?[f,p]=gh(()=>e[t]):f=e[t],f===void 0&&r!==void 0&&(f=l(),u&&(function(e){throw Error(`https://svelte.dev/e/props_invalid_value`)}({key:t}),u(f)));var m=()=>{var n=e[t];return n===void 0?l():(s=!0,n)};if(!(n&4))return m;if(u){var h=e.$$legacy;return(function(e,t){return arguments.length>0?((!t||h||p)&&u(t?m():e),e):m()})}var g=(n&1?gn:vn)(m);i&&G(g);var _=bl;return(function(e,t){if(arguments.length>0){let n=t?G(g):i?Ei(e):e;return B(g,n),o!==void 0&&(o=n),e}return _.f&16384?g.v:G(g)})}var bh=o((()=>{m(),N(),k(),Ci(),wn(),lu(),vt(),Ce(),na(),vh(),yt()})),xh=o((()=>{un(),ms(),vh(),mn()})),Sh=o((()=>{Ce(),ms(),Ci(),Td(),lu(),mi(),k(),vt(),un(),yt(),tn(),dh()})),Ch=o((()=>{Sh(),ms(),pd(),k(),po()})),wh=o((()=>{Ce(),lu()})),Th=o((()=>{uu(),N(),un(),gu(),_u(),vu(),Ed(),ef(),tf(),hi(),nf(),rf(),af(),cf(),lf(),uf(),bf(),cp(),lp(),up(),hp(),_p(),yp(),xp(),Sp(),Cp(),wp(),xm(),Ep(),id(),ys(),Sm(),nm(),vp(),Cm(),eh(),th(),nh(),rh(),um(),Cs(),ih(),sh(),lh(),uh(),lt(),dh(),fh(),ph(),pd(),ft(),mn(),mi(),wn(),ms(),Ci(),bh(),vh(),vd(),gs(),Td(),lu(),xh(),k(),yt(),m(),na(),Ch(),po(),yf(),dp(),ra(),wh(),dn(),pp()})),Eh=o((()=>{lt(),vt()}));function eg(e){ln===null&&function(e){throw Error(`https://svelte.dev/e/lifecycle_outside_component`)}({name:`onMount`}),bo(()=>{let t=pl(e);if(typeof t==`function`)return t})}var tg=o((()=>{lu(),Th(),vt(),yt(),un(),mi(),Eh(),Td(),hp()})),ng,rg,ig,ag,og=o((()=>{ng=class{constructor(e){this.status=e.status,this.body=e}toString(){return JSON.stringify(this.body)}},rg=class extends ng{},ig=class{constructor(e,t){try{new Headers({location:t})}catch{throw Error(`Invalid redirect location ${JSON.stringify(t)}: this string contains characters that cannot be used in HTTP headers`)}this.status=e,this.location=t}},ag=class extends Error{constructor(e,t,n){super(n),this.status=e,this.text=t}}})),sg=o((()=>{og()})),cg=o((()=>{sg()})),lg=o((()=>{})),ug=o((()=>{m()}));function dg(e,t){return e===`/`||t===`ignore`?e:t===`never`?e.endsWith(`/`)?e.slice(0,-1):e:t===`always`&&!e.endsWith(`/`)?e+`/`:e}function fg({href:e}){return e.split(`#`)[0]}var pg=o((()=>{new URL(`a://`)}));function mg(...e){let t=5381;for(let n of e)if(typeof n==`string`){let e=n.length;for(;e;)t=t*33^n.charCodeAt(--e)}else if(ArrayBuffer.isView(n)){let e=new Uint8Array(n.buffer,n.byteOffset,n.byteLength),r=e.length;for(;r;)t=t*33^e[--r]}else throw TypeError(`value must be a string or TypedArray`);return(t>>>0).toString(36)}function hg(e){let t=atob(e),n=new Uint8Array(t.length);for(let e=0;e<t.length;e++)n[e]=t.charCodeAt(e);return n}var gg=o((()=>{m(),new TextEncoder,new TextDecoder}));function _g(e,...t){if(!Array.isArray(e)||!Array.isArray(e.raw))throw TypeError("`js` must be used as a tagged template, but was called as a regular function");return{[vg]:new yg(e,t)}}var vg,yg,bg=o((()=>{vg=Symbol(`JavaScriptSource`),yg=class e{constructor(e,t){this.strings=e,this.values=t}render(t){let{strings:n,values:r}=this,i=n[0];for(let a=0;a<r.length;a++){let o=r[a];i+=e.is_fragment(o)?e.from(o).render(t):t(o),i+=n[a+1]}return i}visit(t,n,r){let{strings:i,values:a}=this;if(!r.has(i)){r.add(i);for(let e of i){let t=e.replace(/\\u(?:([\da-f]{4})|\{([\da-f]+)\})/gi,(e,t,n)=>{let r=parseInt(t||n,16);return r<128?String.fromCharCode(r):e});for(let e of t.match(/[a-zA-Z_$][\w$]*/g)||[])n.add(e)}}for(let i of a)e.is_fragment(i)?e.from(i).visit(t,n,r):t(i)}static is_fragment(e){return typeof e==`object`&&!!e&&vg in e}static from(t){if(!e.is_fragment(t))throw TypeError(`Invalid JavaScript fragment`);return t[vg]}}})),xg,Sg,Cg=o((()=>{xg=2**32-1,Sg=xg-1}));function wg(e,t){let n=[];for(let r=0;r<e.length;r+=1){let i=e[r];i===g_?n.push(`.get(${t(e[++r])})`):typeof i==`number`?n.push(`[${i}]`):n.push(c_(i))}return n}function Tg(e){return e===null||typeof e!=`object`&&typeof e!=`function`}function Eg(e){let t=Object.getPrototypeOf(e);return t===Object.prototype||t===null||Object.getPrototypeOf(t)===null||Object.getOwnPropertyNames(t).sort().join(`\0`)===__}function e_(e){return Object.prototype.toString.call(e).slice(8,-1)}function t_(e){return typeof Buffer<`u`&&Buffer.isBuffer(e)}function n_(e){return`(function(a){a[${Sg}]=0;delete a[${Sg}];a.length=${e};return a}([]))`}function r_(e){let t=``;do t=f_[e%54]+t,e=~~(e/54)-1;while(e>=0);return p_.test(t)?`${t}0`:t}function i_(e){return S_[e]}function a_(e){return!v_.test(e)&&b_(e)?`"${e}"`:JSON.stringify(e).replace(x_,i_)}function o_(e){if(e.length>C_)return a_(e);let t=w_.get(e);return t===void 0&&(w_.size>=1024&&w_.clear(),t=a_(e),w_.set(e,t)),t}function s_(e){let t=Object.getOwnPropertySymbols(e);return t.length===0?t:t.filter(t=>Object.getOwnPropertyDescriptor(e,t)?.enumerable)}function c_(e){return T_.test(e)?`.`+e:`[`+JSON.stringify(e)+`]`}function l_(e){return!(!Number.isInteger(e)||e<0||e>Sg)}function u_(e){if(e.length===0||e.length>1&&e.charCodeAt(0)===48)return!1;for(let t=0;t<e.length;t++){let n=e.charCodeAt(t);if(n<48||n>57)return!1}return l_(+e)}function d_(e){let t=Object.keys(e);return t.length=function(e){for(var t=e.length-1;t>=0&&!u_(e[t]);t--);return t+1}(t),t}var f_,p_,m_,h_,g_,__,v_,y_,b_,x_,S_,C_,w_,T_,E_=o((()=>{Cg(),f_=`abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ_$`,p_=/^(?:do|if|in|for|int|let|new|try|var|byte|case|char|else|enum|goto|long|this|void|with|await|break|catch|class|const|final|float|short|super|throw|while|yield|delete|double|export|import|native|return|switch|throws|typeof|boolean|default|extends|finally|package|private|abstract|continue|debugger|function|volatile|interface|protected|transient|implements|instanceof|synchronized)$/,m_={"<":`\\u003C`,"\\":`\\\\`,"\b":`\\b`,"\f":`\\f`,"\n":`\\n`,"\r":`\\r`,"	":`\\t`,"\u2028":`\\u2028`,"\u2029":`\\u2029`},h_=class extends Error{constructor(e,t,n,r){super(e),this.name=`DevalueError`,this.path=t.join(``),this.value=n,this.root=r}},g_=Symbol(),__=Object.getOwnPropertyNames(Object.prototype).sort().join(`\0`),v_=/["<\\\u0000-\u001f\u2028\u2029]/,y_=/[\ud800-\udfff]/,b_=typeof String.prototype.isWellFormed==`function`?e=>e.isWellFormed():e=>!y_.test(e),x_=/[<\u2028\u2029]/g,S_={"<":`\\u003C`,"\u2028":`\\u2028`,"\u2029":`\\u2029`},C_=64,w_=new Map,T_=/^[a-zA-Z_$][a-zA-Z_$0-9]*$/}));function e1(e,t){let n=new Map,r=new Set,i=new Set,a=new Set,o=[],s=new Map;function c(t,n){let r=wg(o,e=>Tg(e)?o1(e):`...`);throw new h_(t,r,n,e)}let l,u;function d(e){if(typeof e==`string`&&e.length>=c1||typeof e==`bigint`){u??=new Map;let t=u.get(e);return t===void 0&&(t=o1(e),u.set(e,t)),t}return o1(e)}function f(e){if(Tg(e))typeof e==`symbol`?c(`Cannot stringify a Symbol primitive`,e):(typeof e==`string`&&e.length>=c1||typeof e==`bigint`)&&(l??=new Map).set(e,(l.get(e)||0)+1);else{if(a.has(e)){n.has(e)||n.set(e,``);return}if(a.add(e),t){let n=t(e,_g);if(n){let t=yg.from(n);s.set(e,t),t.visit(f,r,i);return}if(n!=null&&n!==!1)throw TypeError(`Invalid uneval replacer result`)}switch(typeof e==`function`&&c(`Cannot stringify a function`,e),e_(e)){case`BigInt`:case`String`:f(e.valueOf());return;case`Number`:case`Boolean`:case`Date`:case`RegExp`:case`URL`:case`URLSearchParams`:return;case`Array`:for(let t of d_(e))o.push(+t),f(e[t]),o.pop();break;case`Set`:for(let t of e)f(t);break;case`Map`:for(let[t,n]of e)o.push(g_,t),f(t),f(n),o.pop(),o.pop();break;case`Int8Array`:case`Uint8Array`:case`Uint8ClampedArray`:case`Int16Array`:case`Uint16Array`:case`Float16Array`:case`Int32Array`:case`Uint32Array`:case`Float32Array`:case`Float64Array`:case`BigInt64Array`:case`BigUint64Array`:case`DataView`:t_(e)||f(e.buffer);return;case`ArrayBuffer`:case`Temporal.Duration`:case`Temporal.Instant`:case`Temporal.PlainDate`:case`Temporal.PlainTime`:case`Temporal.PlainDateTime`:case`Temporal.PlainMonthDay`:case`Temporal.PlainYearMonth`:case`Temporal.ZonedDateTime`:return;default:Eg(e)||c(`Cannot stringify arbitrary non-POJOs`,e),s_(e).length>0&&c(`Cannot stringify POJOs with symbolic keys`,e);for(let t of Object.keys(e))t===`__proto__`&&c(`Cannot stringify objects with __proto__ keys`,e),o.push(t),f(e[t]),o.pop()}}}f(e);let p=0;function m(){let e;do e=r_(p++);while(r.has(e));return e}for(let e of n.keys())n.set(e,m());if(l)for(let[e,t]of l){if(t<2)continue;let r=m(),i=d(e).length;i*t>i+(t+1)*r.length+40&&n.set(e,r)}a.clear();let h=s.size>0?new Set:null,g=new Map,_=[];function v(e){let t=n.get(e);if(t){if(a.has(e))g.get(e)?.();else{if(Tg(e))return a.add(e),_.push(`let ${t}=${d(e)}`),t;let n=s.has(e)?null:e_(e);switch(n){case`Object`:a.add(e),_.push(`let ${t}=${Object.getPrototypeOf(e)===null?`Object.create(null)`:`{}`}`),Object.keys(e).forEach(n=>{_.push(`${t}${a1(n)}=${v(e[n])}`)});break;case`Array`:{a.add(e);let n=d_(e),r=e.length>32+2*n.length?n_(e.length):`Array(${e.length})`;_.push(`let ${t}=${r}`);for(let r of n)_.push(`${t}[${r}]=${v(e[r])}`);break}case`Set`:case`Map`:{a.add(e);let r=[],i=!1,o=-1,s=()=>{i||(i=!0,g.delete(e),_.push(`let ${t}=new ${n}${r.length?`([${r.join(`,`)}])`:``}`))};g.set(e,s);for(let a of e){let e=n===`Map`?`${v(a[0])},${v(a[1])}`:v(a);if(!i)r.push(n===`Map`?`[${e}]`:e);else{let r=`.${n===`Map`?`set`:`add`}(${e})`;o===_.length-1?_[o]+=r:o=_.push(t+r)-1}}s();break}default:let r=y(e);a.has(e)||_.push(`let ${t}=${r}`),a.add(e)}}return t}if(Tg(e))return d(e);if(h===null)return y(e);if(h.has(e))return n.set(e,m()),v(e);h.add(e);let r=y(e);return h.delete(e),n.get(e)||r}function y(e){let t=s.get(e);if(t)return t.render(v);let r=e_(e);switch(r){case`Number`:case`String`:case`Boolean`:case`BigInt`:return`Object(${v(e.valueOf())})`;case`RegExp`:let{source:t,flags:i}=e;return i?`new RegExp(${a_(t)},"${i}")`:`new RegExp(${a_(t)})`;case`Date`:return`new Date(${e.getTime()})`;case`URL`:return`new URL(${a_(e.toString())})`;case`URLSearchParams`:return`new URLSearchParams(${a_(e.toString())})`;case`Array`:{let t=!1,n=`[`;for(let r=0;r<e.length;r+=1)if(r>0&&(n+=`,`),Object.hasOwn(e,r))n+=v(e[r]);else if(!t){let n=d_(e),r=n.length,i=String(e.length).length,a=n_(e.length);if(e.length+2>a.length+18+r*(i+2))return`Object.assign(${a},{${n.map(t=>`${t}:${v(e[t])}`).join(`,`)}})`;t=!0}let r=e.length===0||Object.hasOwn(e,e.length-1)?``:`,`;return n+r+`]`}case`Set`:return`new Set([${Array.from(e,v).join(`,`)}])`;case`Map`:return`new Map([${Array.from(e,([e,t])=>`[${v(e)},${v(t)}]`).join(`,`)}])`;case`Int8Array`:case`Uint8Array`:case`Uint8ClampedArray`:case`Int16Array`:case`Uint16Array`:case`Float16Array`:case`Int32Array`:case`Uint32Array`:case`Float32Array`:case`Float64Array`:case`BigInt64Array`:case`BigUint64Array`:{if(t_(e)&&(e=new Uint8Array(e)),e.buffer.byteLength%e.BYTES_PER_ELEMENT!==0)return`new ${r}(${v(e.buffer)},${e.byteOffset},${e.length})`;let t=`new ${r}`;if(n.has(e.buffer)?t+=`(${v(e.buffer)})`:t+=`([${t1(r,e.buffer)}])`,e.byteLength!==e.buffer.byteLength){let n=e.byteOffset/e.BYTES_PER_ELEMENT,r=n+e.length;t+=`.subarray(${n},${r})`}return t}case`DataView`:{let t=`new DataView`;return n.has(e.buffer)?t+=`(${v(e.buffer)}`:t+=`(new Uint8Array([${new Uint8Array(e.buffer)}]).buffer`,e.byteLength!==e.buffer.byteLength&&(t+=`,${e.byteOffset},${e.byteLength}`),t+`)`}case`ArrayBuffer`:return`new Uint8Array([${new Uint8Array(e).toString()}]).buffer`;case`Temporal.Duration`:case`Temporal.Instant`:case`Temporal.PlainDate`:case`Temporal.PlainTime`:case`Temporal.PlainDateTime`:case`Temporal.PlainMonthDay`:case`Temporal.PlainYearMonth`:case`Temporal.ZonedDateTime`:return`${r}.from(${a_(e.toString())})`;default:let a=Object.keys(e),o=a.map(t=>`${i1(t)}:${v(e[t])}`).join(`,`);return Object.getPrototypeOf(e)===null?a.length>0?`{${o},__proto__:null}`:`{__proto__:null}`:`{${o}}`}}let b=v(e);return _.length===0?b:`(function(){${_.join(`;`)};return ${b}}())`}function t1(e,t){let n=new globalThis[e](t);return e===`BigInt64Array`||e===`BigUint64Array`?Array.from(n,e=>`${e}n`).join(`,`):n instanceof Float32Array||n instanceof Float64Array||typeof Float16Array<`u`&&n instanceof Float16Array?Array.from(n,e=>Object.is(e,-0)?`-0`:`${e}`).join(`,`):n.toString()}function n1(e){return m_[e]||e}function r1(e){return e.replace(s1,n1)}function i1(e){return/^[_$a-zA-Z][_$a-zA-Z0-9]*$/.test(e)?e:r1(JSON.stringify(e))}function a1(e){return/^[_$a-zA-Z][_$a-zA-Z0-9]*$/.test(e)?`.${e}`:`[${r1(JSON.stringify(e))}]`}function o1(e){let t=typeof e;if(t===`string`)return a_(e);if(e===void 0)return`void 0`;if(e===0&&1/e<0)return`-0`;let n=String(e);return t===`number`?n.replace(/^(-)?0\./,`$1.`):t===`bigint`?e+`n`:n}var s1,c1,l1=o((()=>{bg(),E_(),s1=/[<\b\f\n\r\t\0\u2028\u2029]/g,c1=128}));function u1(e){return new Uint8Array(e).toBase64()}function d1(e){return Uint8Array.fromBase64(e).buffer}function f1(e){return Buffer.from(e).toString(`base64`)}function p1(e){return Uint8Array.from(Buffer.from(e,`base64`)).buffer}function m1(e){let t=new Uint8Array(e),n=``,r=32768;for(let e=0;e<t.length;e+=r){let i=t.subarray(e,e+r);n+=String.fromCharCode.apply(null,i)}return btoa(n)}function h1(e){let t=atob(e),n=t.length,r=new Uint8Array(n);for(let e=0;e<n;e++)r[e]=t.charCodeAt(e);return r.buffer}var g1,_1,v1,y1,b1=o((()=>{g1=typeof Uint8Array.fromBase64==`function`,_1=typeof process==`object`&&process.versions?.node!==void 0,v1=g1?u1:_1?f1:m1,y1=g1?d1:_1?p1:h1}));function x1(e,t){if(!t)return e;let n={};for(let r of Object.keys(e))n[r]=t[r]??e[r];return n}var S1,C1,w1,T1,E1,e0,t0,n0,r0=o((()=>{Cg(),E_(),S1=Object.freeze({kind:`not-plain`}),C1=Object.freeze({kind:`symbol-keys`}),w1={identify:e=>e,typeOf:e=>e===null?`null`:typeof e,toPrimitive:e=>e,tagOf:e=>e_(e),isThenable:e=>typeof e.then==`function`,toPromise:e=>Promise.resolve(e),unbox:e=>e.valueOf(),toISOString:e=>isNaN(e.getDate())?``:e.toISOString(),toStringValue:e=>e.toString(),regExpInfo:e=>({source:e.source,flags:e.flags}),valuesOf:e=>e,entriesOf:e=>e,viewInfo:e=>(t_(e)&&(e=new Uint8Array(e)),{buffer:e.buffer,byteOffset:e.byteOffset,byteLength:e.byteLength,length:e.length,bufferByteLength:e.buffer.byteLength}),toArrayBuffer:e=>e,lengthOf:e=>e.length,hasOwn:(e,t)=>Object.hasOwn(e,t),indicesOf:e=>d_(e),shapeOf:e=>Eg(e)?s_(e).length>0?C1:{kind:Object.getPrototypeOf(e)===null?`null-proto`:`plain`,keys:Object.keys(e)}:S1,get:(e,t)=>e[t]},T1=Object.freeze(w1),E1=Object.getOwnPropertyDescriptor(ArrayBuffer.prototype,`byteLength`)?.get,e0=typeof SharedArrayBuffer>`u`?void 0:Object.getOwnPropertyDescriptor(SharedArrayBuffer.prototype,`byteLength`)?.get,t0={fromPrimitive:e=>e,fromISOString:e=>new Date(e),fromStringValue:(e,t)=>e===`URL`?new URL(t):e===`URLSearchParams`?new URLSearchParams(t):Temporal[e.slice(9)].from(t),fromArrayBuffer:e=>e,fromRegExpInfo:(e,t)=>new RegExp(e,t),fromViewInfo:(e,t,n,r)=>{try{E1.call(t)}catch(e){if(!e0)throw e;e0.call(t)}let i=globalThis[e];return n===void 0?new i(t):new i(t,n,r)},box:e=>Object(e),createArray:e=>Array(e),createSparseArray:e=>{let t=[];return t[Sg]=void 0,delete t[Sg],t.length=e,t},createObject:()=>({}),createNullPrototypeObject:()=>Object.create(null),createSet:()=>new Set,createMap:()=>new Map,set:(e,t,n)=>{e[t]=n},addValue:(e,t)=>{e.add(t)},addEntry:(e,t,n)=>{e.set(t,n)}},n0=Object.freeze(t0)}));function i0(){throw Error(`Invalid input`)}function a0(e,t,n){let r=x1(n0,n?.operations);if(typeof e==`number`)return c(e,!0);Array.isArray(e)&&e.length!==0||i0();let i=e,a=Array(i.length),o=null;function s(e){return(!l_(e)||e>=i.length)&&i0(),i[e]}function c(e,n=!1){if(e===-1)return r.fromPrimitive(void 0);if(e===-3)return r.fromPrimitive(NaN);if(e===-4)return r.fromPrimitive(1/0);if(e===-5)return r.fromPrimitive(-1/0);if(e===-6)return r.fromPrimitive(-0);if((n||typeof e!=`number`)&&i0(),e in a)return a[e];e>=i.length&&i0();let l=i[e];if(!l||typeof l!=`object`)a[e]=r.fromPrimitive(l);else if(Array.isArray(l)){if(typeof l[0]==`string`){let n=l[0],u=t&&Object.hasOwn(t,n)?t[n]:void 0;if(u){let t=l[1];if(typeof t!=`number`&&(t=i.push(l[1])-1),Object.hasOwn(a,t))return a[e]=u(a[t]);if((o??=new Set).has(t))throw Error(`Invalid circular reference`);return o.add(t),a[e]=u(c(t)),o.delete(t),a[e]}switch(n){case`Date`:a[e]=r.fromISOString(l[1]);break;case`Set`:let t=r.createSet();a[e]=t;for(let e=1;e<l.length;e+=1)r.addValue(t,c(l[e]));break;case`Map`:let i=r.createMap();a[e]=i;for(let e=1;e<l.length;e+=2)r.addEntry(i,c(l[e]),c(l[e+1]));break;case`RegExp`:a[e]=r.fromRegExpInfo(l[1],l[2]);break;case`Object`:{let t=l[1];if(t!==-3&&t!==-4&&t!==-5&&t!==-6){let e=s(t),n=Array.isArray(e)&&e[0]===`BigInt`;e!==void 0&&typeof e!=`object`||n||i0()}a[e]=r.box(c(t));break}case`BigInt`:a[e]=r.fromPrimitive(BigInt(l[1]));break;case`null`:let o=r.createNullPrototypeObject();a[e]=o;for(let e=1;e<l.length;e+=2){let t=l[e];if(typeof t!=`string`)throw Error(`Cannot parse an object with a non-string key`);if(t===`__proto__`)throw Error("Cannot parse an object with a `__proto__` property");r.set(o,t,c(l[e+1]))}break;case`Int8Array`:case`Uint8Array`:case`Uint8ClampedArray`:case`Int16Array`:case`Uint16Array`:case`Float16Array`:case`Int32Array`:case`Uint32Array`:case`Float32Array`:case`Float64Array`:case`BigInt64Array`:case`BigUint64Array`:case`DataView`:{let t=l[1],i=s(t);Array.isArray(i)&&i[0]===`ArrayBuffer`||i0();let o=c(t);a[e]=r.fromViewInfo(n,o,l[2],l[3]);break}case`ArrayBuffer`:{let t=l[1];if(typeof t!=`string`)throw Error(`Invalid ArrayBuffer encoding`);a[e]=r.fromArrayBuffer(y1(t));break}case`URL`:case`URLSearchParams`:case`Temporal.Duration`:case`Temporal.Instant`:case`Temporal.PlainDate`:case`Temporal.PlainTime`:case`Temporal.PlainDateTime`:case`Temporal.PlainMonthDay`:case`Temporal.PlainYearMonth`:case`Temporal.ZonedDateTime`:a[e]=r.fromStringValue(n,l[1]);break;default:throw Error(`Unknown type ${n}`)}}else if(l[0]===-7){let t=l[1];(function(e){return!(!Number.isInteger(e)||e<0||e>xg)})(t)||i0();let n=r.createSparseArray(t);a[e]=n;for(let e=2;e<l.length;e+=2){let i=l[e];(!l_(i)||i>=t)&&i0(),r.set(n,i,c(l[e+1]))}}else{let t=r.createArray(l.length);a[e]=t;for(let e=0;e<l.length;e+=1){let n=l[e];n!==-2&&r.set(t,e,c(n))}}}else{let t=r.createObject();a[e]=t;for(let e of Object.keys(l)){if(e===`__proto__`)throw Error("Cannot parse an object with a `__proto__` property");r.set(t,e,c(l[e]))}}return a[e]}return c(0)}var o0=o((()=>{b1(),Cg(),r0(),E_()}));function s0(e,t,n,r){let i=x1(T1,r?.operations),a=[],o=new Map,s=[];if(n)for(let e of Object.getOwnPropertyNames(n))s.push({key:e,fn:n[e]});let c=[],l=0;function u(e,n){let r=wg(c,e=>{let t=i.typeOf(e);return t!==`object`&&t!==`function`&&t!==`symbol`?c0(i.toPrimitive(e)):`...`});throw new h_(e,r,n,t)}function d(t,n){let r=i.typeOf(t),f;if(r===`undefined`)return-1;if(r===`number`){if(f=i.toPrimitive(t),Number.isNaN(f))return-3;if(f===1/0)return-4;if(f===-1/0)return-5;if(f===0&&1/f<0)return-6}let p=i.identify(t);if(o.has(p))return o.get(p);n??=l++,o.set(p,n);for(let{key:e,fn:r}of s){let i=r(t);if(i)return a[n]=`["${e}",${d(i)}]`,n}r===`function`?u(`Cannot stringify a function`,t):r===`symbol`&&u(`Cannot stringify a Symbol primitive`,t);let m=``;if(r!==`object`)m=c0(r===`number`?f:i.toPrimitive(t));else if(i.isThenable(t)){e||u(`Cannot stringify a Promise or thenable — use stringifyAsync instead`,t);let r=c.slice();(m=i.toPromise(t).then(e=>{c=r;let t=d(e,n);t<0&&(a[n]=t)})).catch(()=>{})}else{let e=i.tagOf(t);switch(e){case`Number`:case`String`:case`Boolean`:case`BigInt`:m=`["Object",${d(i.unbox(t))}]`;break;case`Date`:m=`["Date","${i.toISOString(t)}"]`;break;case`URL`:m=`["URL",${a_(i.toStringValue(t))}]`;break;case`URLSearchParams`:m=`["URLSearchParams",${a_(i.toStringValue(t))}]`;break;case`RegExp`:let{source:n,flags:r}=i.regExpInfo(t);m=r?`["RegExp",${a_(n)},"${r}"]`:`["RegExp",${a_(n)}]`;break;case`Array`:{let e=!1,n=i.lengthOf(t);m=`[`;for(let r=0;r<n;r+=1)if(r>0&&(m+=`,`),i.hasOwn(t,r))c.push(r),m+=d(i.get(t,r)),c.pop();else if(e)m+=-2;else{let r=i.indicesOf(t),a=r.length,o=String(n).length;if((n-a)*3>4+o+a*(o+1)){m=`[-7,`+n;for(let e=0;e<r.length;e++){let n=r[e];c.push(+n),m+=`,`+n+`,`+d(i.get(t,n)),c.pop()}break}e=!0,m+=-2}m+=`]`;break}case`Set`:m=`["Set"`;for(let e of i.valuesOf(t))m+=`,${d(e)}`;m+=`]`;break;case`Map`:m=`["Map"`;for(let[e,n]of i.entriesOf(t))c.push(g_,e),m+=`,${d(e)},${d(n)}`,c.pop(),c.pop();m+=`]`;break;case`Int8Array`:case`Uint8Array`:case`Uint8ClampedArray`:case`Int16Array`:case`Uint16Array`:case`Float16Array`:case`Int32Array`:case`Uint32Array`:case`Float32Array`:case`Float64Array`:case`BigInt64Array`:case`BigUint64Array`:{let n=i.viewInfo(t);m=`["`+e+`",`+d(n.buffer),n.byteLength!==n.bufferByteLength&&(m+=`,${n.byteOffset},${n.length}`),m+=`]`;break}case`DataView`:{let n=i.viewInfo(t);m=`["`+e+`",`+d(n.buffer),n.byteLength!==n.bufferByteLength&&(m+=`,${n.byteOffset},${n.byteLength}`),m+=`]`;break}case`ArrayBuffer`:m=`["ArrayBuffer","${v1(i.toArrayBuffer(t))}"]`;break;case`Temporal.Duration`:case`Temporal.Instant`:case`Temporal.PlainDate`:case`Temporal.PlainTime`:case`Temporal.PlainDateTime`:case`Temporal.PlainMonthDay`:case`Temporal.PlainYearMonth`:case`Temporal.ZonedDateTime`:m=`["${e}",${a_(i.toStringValue(t))}]`;break;default:{let e=i.shapeOf(t);if(e.kind===`not-plain`&&u(`Cannot stringify arbitrary non-POJOs`,t),e.kind===`symbol-keys`&&u(`Cannot stringify POJOs with symbolic keys`,t),e.kind===`null-proto`){m=`["null"`;for(let n of e.keys)n===`__proto__`&&u(`Cannot stringify objects with __proto__ keys`,t),c.push(n),m+=`,${o_(n)},${d(i.get(t,n))}`,c.pop();m+=`]`}else{m=`{`;let n=!1;for(let r of e.keys)r===`__proto__`&&u(`Cannot stringify objects with __proto__ keys`,t),n&&(m+=`,`),n=!0,c.push(r),m+=`${o_(r)}:${d(i.get(t,r))}`,c.pop();m+=`}`}}}}return a[n]=m,n}let f=d(t);return f<0?`${f}`:a}function c0(e){let t=typeof e;return t===`string`?a_(e):e===void 0?`-1`:e===0&&1/e<0?`-6`:t===`bigint`?`["BigInt","${e}"]`:String(e)}var l0=o((()=>{E_(),Cg(),b1(),r0()})),u0=o((()=>{l1(),o0(),l0(),r0(),E_()}));function d0(e){let t=Object.entries(e);_0=t.length>0,h0=Object.fromEntries(t.map(([e,t])=>[e,t.encode])),g0=Object.fromEntries(t.map(([e,t])=>[e,t.decode])),f0=e=>e1(e,v0),p0=e=>function(e,t,n){let r=s0(!1,e,t,n);return typeof r==`string`?r:`[${r.join(`,`)}]`}(e,h0),m0=e=>function(e,t,n){return a0(JSON.parse(e),t,n)}(e,g0)}var f0,p0,m0,h0,g0,_0,v0,y0=o((()=>{u0(),m(),p0=()=>{throw Error(``)},m0=()=>{throw Error(``)},h0={},g0={},v0=(e,t)=>{for(let n of Object.keys(h0)){let r=h0[n](e);if(r)return t`app.decode(${n}, ${r})`}}}));function b0(e,t){return e.origin===t.origin?e.href.slice(t.origin.length):e.href}function x0(e,t){return e+`/`+t}var S0,C0=o((()=>{gg(),S0=`__skrao`,Symbol(S0)}));function w0(e,t){let n=E0(e,t);if(n){let e=document.querySelector(n);if(e?.textContent){e.remove();let{body:t,...r}=JSON.parse(e.textContent);e.getAttribute(`data-b64`)!==null&&(t=hg(t));let i=e.getAttribute(`data-ttl`);return i&&tv.set(n,{body:t,init:r,ttl:1e3*Number(i)}),Promise.resolve(new Response(t,r))}}return window.fetch(e,t)}function T0(e,t,n){if(tv.size>0){let t=E0(e,n),r=t&&tv.get(t);if(r){if(performance.now()<r.ttl&&[`default`,`force-cache`,`only-if-cached`,void 0].includes(n?.cache))return new Response(r.body,r.init);tv.delete(t)}}return window.fetch(t,n)}function E0(e,t){let n=`script[data-sveltekit-fetched][data-url=${JSON.stringify(e instanceof Request?e.url:e)}]`;if(t?.headers||t?.body){let e=t.body;if(e&&typeof e!=`string`&&!ArrayBuffer.isView(e))return null;n+=`[data-hash="${function(e,t){let n=[];return e&&n.push([...new Headers(e)].join(`,`)),t&&n.push(t),mg(...n)}(t.headers,e)}"]`}return n}var ev,tv,nv=o((()=>{m(),gg(),C0(),ev=window.fetch,window.fetch=(e,t)=>((e instanceof Request?e.method:t?.method||`GET`)!==`GET`&&function(e){let t=E0(b0(new URL(e instanceof Request?e.url:e,location.href),location));for(let e of tv.keys())e.startsWith(t)&&tv.delete(e)}(e),ev(e,t)),tv=new Map}));function rv(e){return String.fromCodePoint(...e.split(`-`).map(e=>parseInt(e,16)))}function iv(e,t){return t%2==0||e.startsWith(`x+`)||e.startsWith(`u+`)}function av(e){let t=[];return{pattern:e===`/`||dv.test(e)?/^\/$/:RegExp(`^${e.slice(1).split(`/`).filter(ov).map(e=>{let n=/^\[\.\.\.([\w-]+)(?:=([\w-]+))?\]$/.exec(e);if(n)return t.push({name:n[1],matcher:n[2],optional:!1,rest:!0,chained:!0}),`(?:/([^]*))?`;let r=/^\[\[([\w-]+)(?:=([\w-]+))?\]\]$/.exec(e);if(r)return t.push({name:r[1],matcher:r[2],optional:!0,rest:!1,chained:!0}),`(?:/([^/]+))?`;if(!e)return;let i=e.split(/\[(.+?)\](?!\])/);return`/`+i.map((e,n)=>{if(n%2){if(e.startsWith(`x+`)||e.startsWith(`u+`))return lv(rv(e.slice(2)));let[,r,a,o,s]=uv.exec(e);if(t.push({name:o,matcher:s,optional:!!r,rest:!!a,chained:a?n===1&&i[0]===``:!1}),a)return`([^]*?)`;if(r)return`([^/]*)?`;let c=n+1,l=``;for(;c<i.length&&iv(i[c],c);){let e=i[c];l+=c%2?lv(rv(e.slice(2))):lv(e),c+=1}return l&&c<i.length?`([^/](?:(?!${l})[^/])*?)`:`([^/]+?)`}return lv(e)}).join(``)}).join(``)}/?$`),params:t}}function ov(e){return e!==``&&!/^\([^)]+\)$/.test(e)}function sv(e,t){let n=e[`~standard`].validate(t);if(n instanceof Promise&&function(e){throw Error(`https://svelte.dev/e/kit/param_matcher_async`)}(),n.issues)return{success:!1};let r=n.value;return typeof r!=`string`&&typeof r!=`number`&&typeof r!=`boolean`&&typeof r!=`bigint`&&function(e){throw Error(`https://svelte.dev/e/kit/param_matcher_result_invalid`)}(),{success:!0,value:r}}function cv(e,t,n){let r={},i=e.slice(1),a=i.filter(e=>e!==void 0),o=0;for(let e=0;e<t.length;e+=1){let s=t[e],c=i[e-o];if(s.chained&&s.rest&&o&&(c=i.slice(e-o,e+1).filter(e=>e).join(`/`),o=0),c===void 0){if(s.rest)c=``;else continue}let l=decodeURIComponent(c);if(s.matcher){let e=sv(n[s.matcher],l);if(!e.success){if(s.optional&&s.chained){o++;continue}return}r[s.name]=e.value}else r[s.name]=l;let u=t[e+1],d=i[e+1];u&&!u.rest&&u.optional&&d&&s.chained&&(o=0),!u&&!d&&Object.keys(r).length===a.length&&(o=0)}if(!o)return r}function lv(e){return e.normalize().split(/([%/?#])/).map((e,t)=>t%2?pv[e]:e.replace(/[.*+?^${}()|[\]\\]/g,e=>`\\`+e)).join(``)}var uv,dv,fv,pv,mv,hv=o((()=>{ug(),uv=/^(\[)?(\.\.\.)?([\w-]+)(?:=([\w-]+))?(\])?$/,dv=/^\/\((?:[^)]+)\)$/,fv=/\[([ux])\+([^\]]+)\]/,pv={"%":`%25`,"/":`%2[Ff]`,"?":`%3[Ff]`,"#":`%23`},mv=/\[(\[)?(\.\.\.)?([\w-]+?)(?:=([\w-]+))?\]\]?/g,RegExp(`${fv.source}|${mv.source}`,`g`)}));function gv({nodes:e,server_loads:t,dictionary:n,matchers:r}){let i=new Set(t);return Object.entries(n).map(([t,[n,i,o]])=>{let{pattern:s,params:c}=av(t),l={id:t,exec:e=>{let t=s.exec(e);if(t)return cv(t,c,r)},errors:[1,...o||[]].map(t=>e[t]),layouts:[0,...i||[]].map(a),leaf:function(t){let n=t<0;return n&&(t=~t),[n,e[t]]}(n)};return l.errors.length=l.layouts.length=Math.max(l.errors.length,l.layouts.length),l});function a(t){return t===void 0?t:[i.has(t),e[t]]}}var _v=o((()=>{hv()}));function vv(e,t=JSON.parse){try{return t(sessionStorage[e])}catch{}}function yv(e,t,n=JSON.stringify){let r=n(t);try{sessionStorage[e]=r}catch{}}var bv,xv=o((()=>{bv=globalThis.__sveltekit_10im1w4??{}})),Sv,Cv,wv=o((()=>{xv(),ug(),Sv=bv.base??``,Cv=bv.assets??Sv??``})),Tv,Ev,ey,ty,ny,ry=o((()=>{Tv=`sveltekit:snapshot`,Ev=`sveltekit:navigation-snapshot`,ey=`sveltekit:history-info`,ty=`sveltekit:metadata`,ny={tap:1,hover:2,viewport:3,eager:4,false:-1}}));function iy(e){if(e instanceof URL)return e;let t=document.baseURI;if(!t){let e=document.getElementsByTagName(`base`);t=e.length?e[0].href:document.URL}return new URL(e,t)}function ay(){return{x:pageXOffset,y:pageYOffset}}function oy(e,t){return e.getAttribute(`data-sveltekit-${t}`)}function sy(e){let t=e.assignedSlot??e.parentNode;return t?.nodeType===11&&(t=t.host),t}function cy(e,t){for(;e&&e!==t;){if((e instanceof HTMLAnchorElement||e instanceof SVGAElement)&&e.hasAttribute(`href`))return e;e=sy(e)}}function ly(e,t,n){let r;try{if(r=new URL(e instanceof SVGAElement?e.href.baseVal:e.href,document.baseURI),n&&r.hash.match(/^#[^/]/)){let e=location.hash.split(`#`)[1]||`/`;r.hash=`#${e}${r.hash}`}}catch{}let i=e instanceof SVGAElement?e.target.baseVal:e.target,a=!r||!!i||dy(r,t,n)||(e.getAttribute(`rel`)||``).split(/\s+/).includes(`external`),o=r?.origin===py&&e.hasAttribute(`download`);return{url:r,external:a,target:i,download:o}}function uy(e){let t=null,n=null,r=null,i=null,a=null,o=e;for(;o&&o!==document.documentElement;)t===null&&(t=oy(o,`preload-code`)),n===null&&(n=oy(o,`preload-data`)),r===null&&(r=oy(o,`reload`)),i===null&&(i=oy(o,`replacestate`)),a===null&&(a=oy(o,`reset`)),o=sy(o);function s(e){switch(e){case``:case`true`:return!0;case`false`:return!1}}return{preload_code:my[t??`false`],preload_data:my[n??`false`],reload:s(r),replace_state:s(i),reset:s(a)??!0}}function dy(e,t,n){return e.origin!==py||!e.pathname.startsWith(t)?!0:n?e.pathname!==location.pathname:!1}function fy(e,t){let n=t?e.hash.split(`#`,3)[2]??``:e.hash.slice(1);return n?document.getElementById(decodeURIComponent(n)):null}var py,my,hy=o((()=>{m(),ry(),py=location.origin,my={...ny,"":ny.hover}}));function gy(e){let t=document.activeElement;e&&(t instanceof HTMLElement||t instanceof SVGElement)&&t!==document.body&&t.blur()}function _y(e){let t=window.parent===window||document.hasFocus(),n=document.querySelector(`[autofocus]`);if(n)t&&n.focus();else{t&&function(e){let t=e.getAttribute(`tabindex`);e.setAttribute(`tabindex`,`-1`),e.focus({preventScroll:!0,focusVisible:!1}),t===null?e.removeAttribute(`tabindex`):e.setAttribute(`tabindex`,t)}(fy(e,!1)??document.body);let n=getSelection();if(n&&n.type!==`None`){let e=[];for(let t=0;t<n.rangeCount;t+=1)e.push(n.getRangeAt(t));setTimeout(()=>{if(n.rangeCount===e.length){for(let t=0;t<n.rangeCount;t+=1){let r=e[t],i=n.getRangeAt(t);if(r.commonAncestorContainer!==i.commonAncestorContainer||r.startContainer!==i.startContainer||r.endContainer!==i.endContainer||r.startOffset!==i.startOffset||r.endOffset!==i.endOffset)return}n.removeAllRanges()}})}}}var vy=o((()=>{wv(),hy()}));function yy(e,t,n){if(t&&by){if(n)scrollTo(n.x,n.y);else{let t=fy(e,!1);t?t.scrollIntoView():scrollTo(0,0)}}by=!0}var by,xy=o((()=>{wv(),hy(),by=!0})),Sy=o((()=>{m()}));function Cy(){return new Set(t2)}function wy(e){t2.size===0?delete e2[e]:e2[e]=Object.fromEntries(Array.from(t2,({id:e,capture:t})=>[e,p0(t())]))}function Ty(e,t){let n=e2[e];for(let e of t2)n&&Object.hasOwn(n,e.id)?e.restore(m0(n[e.id])):t?.has(e)&&e.reset?.()}function Ey(e){delete e2[e]}var e2,t2,n2=o((()=>{tg(),ry(),y0(),e2=vv(`sveltekit:navigation-snapshot`)??{},t2=new Set})),r2,i2,a2=o((()=>{ug(),r2=new Set([`load`,`prerender`,`csr`,`ssr`,`trailingSlash`,`config`]),[...r2],i2=new Set([...r2]),[...i2]})),o2=o((()=>{cg()}));function s2(){}var c2=o((()=>{})),l2=o((()=>{wv(),hv(),pg()})),u2,d2=o((()=>{xv(),u2=bv.version})),f2=o((()=>{d2()}));function p2(e){Object.assign(h2,e)}function m2(e){B(_2,e)}var h2,g2,_2,v2,y2,b2,x2,S2,C2=o((()=>{Th(),m(),tg(),l2(),f2(),h2=new class{#e=z({});get data(){return G(this.#e)}set data(e){B(this.#e,e)}#t=z(null);get form(){return G(this.#t)}set form(e){B(this.#t,e)}#n=z(null);get error(){return G(this.#n)}set error(e){B(this.#n,e)}#r=z({});get params(){return G(this.#r)}set params(e){B(this.#r,e)}#i=z({id:null});get route(){return G(this.#i)}set route(e){B(this.#i,e)}#a=z(null);get shallow(){return G(this.#a)}set shallow(e){B(this.#a,e)}#o=z({});get state(){return G(this.#o)}set state(e){B(this.#o,e)}#s=z(-1);get status(){return G(this.#s)}set status(e){B(this.#s,e)}#c=z(new URL(`a:`));get url(){return G(this.#c)}set url(e){B(this.#c,e)}},g2={get data(){return h2.data},get error(){return h2.error},get form(){return h2.form},get params(){return h2.params},get route(){return h2.route},get shallow(){return h2.shallow},get state(){return h2.state},get status(){return h2.status},get url(){return h2.url}},_2=z(null),v2=36e5,x2=z(!1),S2={get current(){return G(x2)},async check(){return window.clearTimeout(y2),G(x2)?Promise.resolve(!0):b2??=(async()=>{try{let e=await fetch(`${Cv}/_app/version.json`,{headers:{"cache-control":`no-cache`}});if(!e.ok)return!1;let t=await e.json();return B(x2,G(x2)||t.version!==u2)}catch{return!1}finally{b2=void 0,G(x2)||(y2=window.setTimeout(S2.check,v2))}})()}},v2&&(y2=window.setTimeout(S2.check,v2))})),w2=o((()=>{})),T2=o((()=>{l2(),w2()})),E2=o((()=>{po(),ia()})),e4=o((()=>{})),t4=o((()=>{e4(),typeof window<`u`&&((globalThis.__svelte??={}).v??=new Set).add(`5`)})),n4=o((()=>{mb(),n2()})),r4=o((()=>{n4()}));function i4(e,t){an(t,!0);let n=(e,i=O,a=O)=>{let o=(e,t=O)=>{var n=fd();gp(la(n),()=>G(c),(e,n)=>{n(e,{get error(){return t()}})}),J(e,n)},s=_n(()=>i().component),c=_n(()=>i().error),l=_n(()=>i().data);var u=fd();(function(e,t,n,r){gd=!0,new _d(e,t,n,r)})(la(u),{get failed(){return i().guarded?o:void 0},get onerror(){return i().guarded?t.onerror:void 0}},e=>{var o=fd(),c=la(o),u=e=>{var o=fd();gp(la(o),()=>G(s),(e,o)=>{oh(o(e,{get data(){return G(l)},get form(){return t.form},get params(){return t.page.params},children:(e,t)=>{n(e,()=>i().child,()=>a()+1)},$$slots:{default:!0}}),e=>r()[a()]=e,()=>r()?.[a()])}),J(e,o)},d=e=>{var n=fd();gp(la(n),()=>G(s),(e,n)=>{oh(n(e,{get data(){return G(l)},get form(){return t.form},get params(){return t.page.params},get error(){return t.error}}),e=>r()[a()]=e,()=>r()?.[a()])}),J(e,n)};X(c,e=>{i().child?e(u):e(d,-1)}),J(e,o)}),J(e,u)},r=yh(t,`components`,7),i=z(!1),a=z(!1),o=z(``);(function(e){{let t=C6,n=e;eg(()=>(t.add(n),()=>{t.delete(n)}))}})(()=>{G(i)?(B(a,!0),B(o,document.title||`untitled page`,!0)):B(i,!0)});var s=o4(),c=la(s);n(c,()=>t.tree,()=>0);var l=U(c,2),u=e=>{var t=a4(),n=V(t),r=e=>{var t=dd();W(()=>Y(t,G(o))),J(e,t)};X(n,e=>{G(a)&&e(r)}),I(t),J(e,t)};X(l,e=>{G(i)&&e(u)}),J(e,s),on()}var a4,o4,s4=o((()=>{E2(),t4(),Th(),r4(),a4=q(`<div id="svelte-announcer" aria-live="assertive" aria-atomic="true" style="position: absolute; left: 0; top: 0; clip: rect(0 0 0 0); clip-path: inset(50%); overflow: hidden; white-space: nowrap; width: 1px; height: 1px"><!></div>`),o4=q(`<!> <!>`,1)})),c4,l4,u4=o((()=>{Th(),c2(),c4=class{#e;get form(){return G(this.#e)}set form(e){B(this.#e,e)}#t;get error(){return G(this.#t)}set error(e){B(this.#t,e)}page;components=[];tree;onerror;constructor({page:e,tree:t,form:n,error:r,onerror:i=s2}){this.page=e,this.tree=t,this.onerror=i,this.#e=z(n),this.#t=z(r)}},l4=class{component;#e=z();get error(){return G(this.#e)}set error(e){B(this.#e,e)}#t=z(!1);get guarded(){return G(this.#t)}set guarded(e){B(this.#t,e)}#n=z({});get data(){return G(this.#n)}set data(e){B(this.#n,e)}#r=z();get child(){return G(this.#r)}set child(e){B(this.#r,e)}constructor(e,t,n){this.component=e,this.error=t,this.guarded=!!t||!!n,n?.then(e=>{this.error=e,this.guarded=!!e})}}}));function d4(e,t,n){let r=[void 0],i=-1;for(let a=1;a<e.length;a+=1){if(!e[a])continue;let o=a-1;for(;o>i+1&&t[o]==null;)--o;i=o;let s=t[o];r.push(s==null?void 0:n(s)?.catch(()=>void 0))}return r}function*f4(e,t,n){for(;e--;){let r=n[e];if(r!=null){let n=e;for(;!t[n];)--n;yield{error:r,idx:n+1}}}}function p4(e){s6[e].scroll=ay()}function m4(e,t){s6[e]={...s6[e],resetIndex:t.resetIndex}}function h4(e,t){Ey(e);let n=e+1;for(;s6[n];)delete s6[n],Ey(n),n+=1;for(n=t+1;c6[n];)delete c6[n],n+=1}function g4(e,t=!1){return t?location.replace(e.href):location.href=e.href,new Promise(s2)}async function _4(){try{if(`serviceWorker`in navigator){let e=await navigator.serviceWorker.getRegistration(Sv||`/`);e&&await e.update()}}catch{}}function v4(){y6?.fork?.then(e=>e?.discard()),y6=null,pb={element:void 0,href:void 0}}function y4(e=history.state){return e?.[ty]}function*b4(e){for(let[t,n]of e)for(let[e,r]of n)yield[x0(t,e),r]}async function x4(e,t,n){var r,i;if(bv.data){let{q:e={},p:t={},l:n={},f:r={}}=bv.data;for(let t in e)g6[t]=e[t];for(let e in n)g6[e]=n[e];for(let e in r)g6[e]=r[e];for(let e in t)_6[e]=t[e]}document.URL!==location.href&&(location.href=location.href),h6=e,d0(h6.hooks.transport??{}),await e.hooks.init?.(),u6=gv(e),p6=document.documentElement,m6=t,d6=e.nodes[0],f6=e.nodes[1],d6().catch(s2),f6().catch(s2);let a=y4();ab=a?.historyIndex??0,ob=a?.navigationIndex??0,sb=a?.resetIndex??0,ab||(ab=ob=sb=Date.now(),history.replaceState({...history.state,[ty]:{historyIndex:ab,navigationIndex:ob,state:p0({}),persistState:!1,resetIndex:ab}},``)),m4(ab,y4());let o=s6[ab]?.scroll;function s(){o&&(history.scrollRestoration=`manual`,scrollTo(o.x,o.y))}n?(s(),await t6(m6,n)):(await _3({type:`enter`,url:iy(h6.hash?(r=new URL(location.href),i=new URL(r),i.hash=decodeURIComponent(r.hash),i):location.href),replace_state:!0,state:a?.persistState?m0(a.state):{},persist_state:a?.persistState??!1}),s()),e6()}function S4(e){l6.components.some(e=>e?.snapshot)&&(c6[e]=l6.components.map(e=>e?.snapshot?.capture()))}function C4(e){c6[e]?.forEach((e,t)=>{l6.components[t]?.snapshot?.restore(e)})}function w4(){p4(ab),yv(ey,s6),S4(ob),yv(Tv,c6),function(e){wy(e),yv(Ev,e2)}(ab)}async function T4(e,t={},n=0,r={},i){let a,o;t.refreshAll&&v4(),await _3({type:t.type??`goto`,url:iy(e),reset:t.reset,replace_state:t.replace,state:t.state,persist_state:t.persistState,event:t.event,action_result:t.action_result,redirect_count:n,nav_token:r,intent:i,accept:()=>{if(t.refreshAll){ib=!0,a=new Set;for(let[e,t]of b4(db))t.resource?.reset(),a.add(e);o=new Set;for(let[e]of b4(fb))o.add(e)}t.invalidate&&t.invalidate.forEach(T3)}}),t.refreshAll&&sl().then(sl).then(()=>{for(let[e,{resource:t}]of b4(db))a?.has(e)&&t.start();for(let[e,{resource:t}]of b4(fb))o?.has(e)&&t.reconnect()})}async function E4(e){if(e.id!==y6?.id){v4();let t={};ub.add(t),(y6={id:e.id,token:t,promise:l3({...e,preload:t}).finally(()=>{ub.delete(t)}),fork:null}).promise.catch(v4)}return y6.promise}async function e3(e){await Promise.all([...e.layouts,e.leaf].filter(Boolean).map(([,e])=>e()))}async function t3(e){let t=(await m3(e,!1))?.route;t&&await e3(t)}async function n3(e,t,n){l6=new c4({page:g2,tree:e.props.tree,form:e.props.form,error:e.props.error,onerror:(e,t)=>o6.add(t)});let r={params:e.state.params,route:{id:e.state.route?.id??null},url:new URL(location.href)};if(w6={...e.state,nav:r},p2(e.props.page),(n?bd:yd)(i4,{target:t,props:l6,transformError:async e=>{let t=await S3(e,w6.nav);return p2({error:t,status:t.status}),t}}),await Promise.resolve(),n){let e={from:null,to:{...r,scroll:s6[ab]?.scroll??ay()},willUnload:!1,type:`enter`,shallow:!1,complete:Promise.resolve()};C6.forEach(t=>t(e))}C4(ob),T6&&Ty(ab),E6=!0}async function r3({url:e,params:t,branch:n,errors:r,status:i,error:a,route:o,form:s}){let c=`never`;if(Sv&&(e.pathname===Sv||e.pathname===Sv+`/`))c=`always`;else for(let e of n)e?.slash!==void 0&&(c=e.slash);e.pathname=dg(e.pathname,c),e.search=e.search;let l=n[0],u={type:`loaded`,state:{url:e,params:t,branch:n,error:a,route:o},props:{page:{...g2},tree:new l4(l.node.component,void 0)}};a&&(u.props.error=a),s!==void 0&&(u.props.form=s);let d={},f=!g2,p=r&&d4(n,r,e=>e().then(e=>e.component)),m=a&&p&&await Promise.all(p),h=u.props.tree,g=1,_=l6?.tree;for(let e=0;e<n.length;e+=1){let t=n[e],r=w6.branch[e];if(t&&(f||!_||t?.data!==r?.data?(h.data={...d,...t.data},f=!0):h.data=_.data,d=h.data,e<n.length-1)){let t=e+1;for(;t<n.length&&!n[t];)t+=1;let r=n[t];if(r){let e=g++;h=h.child=new l4(r.node.component,m?.[e],m?void 0:p?.[e]),_=_?.child}}}return(!w6.url||e.href!==w6.url.href||w6.error!==a||s!==void 0&&s!==g2.form||f)&&(u.props.page={error:a,params:t,route:{id:o?.id??null},state:{},shallow:null,status:i??a?.status??200,url:new URL(e),form:s??null,data:d}),u}async function i3({loader:e,parent:t,url:n,params:r,route:i,server_data_node:a}){let o={dependencies:new Set,params:new Set,parent:!1,route:!1,url:!1,search_params:new Set},s=await e();return{node:s,loader:e,server:a,universal:s.universal?.load?{type:`data`,data:null,uses:o}:null,data:a?.data??null,slash:s.universal?.trailingSlash??a?.slash}}function a3(e,t,n){let r=new URL(e instanceof Request?e.url:e,n),i=b0(r,n);return{resolved:r,promise:E6?T0(i,r.href,t):w0(i,t)}}function o3(e,t,n,r,i,a){if(ib)return!0;if(!i)return!1;if(i.parent&&e||i.route&&t||i.url&&n)return!0;for(let e of i.search_params)if(r.has(e))return!0;for(let e of i.params)if(a[e]!==w6.params[e])return!0;for(let e of i.dependencies)if(v6.some(t=>t(new URL(e))))return!0;return!1}function s3(e,t){return e?.type===`data`?e:e?.type===`skip`?t??null:null}function c3(e,t){if(!e)return new Set(t.searchParams.keys());let n=new Set([...e.searchParams.keys(),...t.searchParams.keys()]);for(let r of n){let i=e.searchParams.getAll(r).sort(),a=t.searchParams.getAll(r).sort();i.length===a.length&&i.every((e,t)=>e===a[t])&&n.delete(r)}return n}async function l3({id:e,invalidating:t,url:n,params:r,route:i,preload:a,action_result:o}){if(!o&&y6?.id===e)return ub.delete(y6.token),y6.promise;let{errors:s,layouts:c,leaf:l}=i,u=[...c,l],d=u.length-1,f=o?.type===`error`;s.forEach(e=>e?.().catch(s2)),u.forEach(e=>e?.[1]().catch(s2));let p=w6.url?e!==h3(w6.url):!1,m=!w6.route||i.id!==w6.route.id,h=c3(w6.url,n),g=!1,_=u.map(async(e,t)=>{if(!e||f&&t===d)return;let a=w6.branch[t];return e[1]===a?.loader&&!o3(g,m,p,h,a.universal?.uses,r)?a:(g=!0,i3({loader:e[1],url:n,params:r,route:i,parent:async()=>{let e={};for(let n=0;n<t;n+=1)Object.assign(e,(await _[n])?.data);return e},server_data_node:s3(e[0]?{type:`skip`}:null,e[0]?a?.server:void 0)}))});for(let e of _)e.catch(s2);let v=[];for(let e=0;e<u.length;e+=1)if(u[e])try{v.push(await _[e])}catch(t){if(t instanceof ig)return{type:`redirect`,status:t.status,location:t.location};if(a&&ub.has(a))throw await S3(t,{params:r,url:n,route:{id:i.id}});let o;if(t instanceof ng)o=await S3(t,{params:r,url:n,route:{id:i.id}});else{if(await S2.check())return await _4(),await g4(n);o=await S3(t,{params:r,url:n,route:{id:i.id}})}return d3({i:e,branch:v,errors:s,error:o,url:n,params:r,route:i})}else v.push(void 0);return o?.type===`error`?d3({i:u.length,branch:v,errors:s,error:o.error,status:o.status,url:n,params:r,route:i}):r3({url:n,params:r,branch:v,errors:s,error:null,route:i,status:o?.status,form:o?.type===`success`||o?.type===`failure`?o.data??null:t?void 0:null})}async function u3(e,t,n){for(let{error:r,idx:i}of f4(e,t,n))try{return t.slice(0,i).concat({node:await r(),loader:r,data:{},server:null,universal:null})}catch{}}async function d3({i:e,branch:t,errors:n,error:r,status:i,url:a,params:o,route:s}){let c=await u3(e,t,n);return c?r3({url:a,params:o,branch:c,errors:n,error:r,status:i,route:s}):b3(a,{id:s.id},r)}async function f3({error:e,url:t,route:n}){let r={};try{return r3({url:t,params:r,branch:[await i3({loader:d6,url:t,params:r,route:n,parent:()=>Promise.resolve({}),server_data_node:s3(null)}),{node:await f6(),loader:f6,universal:null,server:null,data:null}],error:e,errors:[],route:null})}catch(e){if(e instanceof ig){await T4(new URL(e.location,location.href));return}let i=await h6.get_error_template(),a=await S3(e,{url:t,params:r,route:n}),o=String(a?.message??``).replace(/&/g,`&amp;`).replace(/</g,`&lt;`).replace(/>/g,`&gt;`),s=i({status:a.status,message:o}),c=new DOMParser().parseFromString(s,`text/html`);throw document.documentElement.replaceChild(document.adoptNode(c.head),document.head),document.documentElement.replaceChild(document.adoptNode(c.body),document.body),e}}async function p3(e){let t=e.href,n;if(b6.has(t))return b6.get(t);try{let r=(async()=>{let t=await h6.hooks.reroute({url:new URL(e),fetch:async(t,n)=>a3(t,n,e).promise})??e;if(typeof t==`string`){let n=new URL(e);h6.hash?n.hash=t:n.pathname=t,t=n}return t})();b6.set(t,r),n=await r}catch{b6.delete(t);return}return n}async function m3(e,t){if(e&&!dy(e,Sv,h6.hash)){let n=await p3(e);if(!n)return;let r=function(e){return(h6.hash?e.hash.replace(/^#/,``).replace(/[?#].+/,``):e.pathname.slice(Sv.length)).split(`%25`).map(decodeURI).join(`%25`)||`/`}(n);for(let n of u6){let i=n.exec(r);if(i)return{id:h3(e),invalidating:t,route:n,params:i,url:e}}}}function h3(e){return(h6.hash?e.hash.replace(/^#/,``):e.pathname)+e.search}function g3({url:e,type:t,intent:n,delta:r,event:i,scroll:a,shallow:o=!1,target:s}){let c=!1,l=r6(w6,n,e,t,a??null,o,s);l.navigation.type===`popstate`&&r!==void 0&&(l.navigation.delta=r),i!==void 0&&(l.navigation.event=i);let u={...l.navigation,cancel:()=>{c=!0,l.reject(Error(`navigation cancelled`))}};return tb||x6.forEach(e=>e(u)),c?null:l}async function _3({type:e,url:t,popped:n,reset:r=!0,replace_state:i,state:a={},persist_state:o=!1,redirect_count:s=0,nav_token:c={},accept:l=s2,block:u=s2,event:d,intent:f,action_result:p}){let m=cb,h=lb;cb=lb=c,f??=await m3(t,!1);let g=e===`enter`?r6(w6,f,t,e):g3({url:t,type:e,delta:n?.delta,intent:f,scroll:n?.scroll,shallow:!!n?.shallow,target:n?.shallow??void 0,event:d});if(!g){u(),cb===c&&(cb=m),lb===c&&(lb=h);return}let _=ab,v=ob,y=Cy();l(),tb=!0,E6&&g.navigation.type!==`enter`&&m2(g.navigation);let b=f&&await l3({...f,action_result:p});if(!b){let e=dy(t,Sv,h6.hash),n=e&&!1;if(e&&!n)return await g4(t,i);b=await b3(t,{id:null},await S3(new ag(404,`Not Found`,`Not found: ${t.pathname}${n?` (did you forget the hash?)`:``}`),{url:t,params:{},route:{id:null}}),i)}if(t=f?.url||t,cb!==c){g.reject(Error(`navigation aborted`));return}if(!b)return;if(b.type===`redirect`){if(s<20){y6?.id===f?.id&&v4(),await _3({type:e,url:new URL(b.location,t),popped:n,reset:r,replace_state:i,state:a,persist_state:o,redirect_count:s+1,nav_token:c}),g.fulfil(void 0);return}if(!(b=await f3({error:await S3(function(e){try{e()}catch(e){return e}}(()=>function(e){throw Error(`https://svelte.dev/e/kit/redirect_loop`)}({url:t.href})),{url:t,params:{},route:{id:null}}),url:t,route:{id:null}})))return}else if(b.props.page.status>=400&&await S2.check())return await _4(),await g4(t,i);if(v6.length=0,ib=!1,eb=!0,E6&&!n&&(p4(_),S4(v),i?Ey(_):wy(_)),b.props.page.url.pathname!==t.pathname&&(t.pathname=b.props.page.url.pathname),n)a=n.state;else{let n=p0(a);a=m0(n);let s=+!i;e!==`enter`&&r&&(sb+=1);let c={[ty]:{historyIndex:ab+=s,navigationIndex:ob+=s,state:n,persistState:o,resetIndex:sb}};(i?history.replaceState:history.pushState).call(history,c,``,t),m4(ab,c[ty]),i||h4(ab,ob)}let x=f&&y6?.id===f.id?y6.fork:null,S;if(y6?.fork&&!x?v4():(y6=null,pb={element:void 0,href:void 0}),b.props.page.state=a,b.props.page.shallow=n?.shallow??null,E6){await v3(g.navigation);let e=n?.shallow?{params:b.state.params,route:{id:b.state.route?.id??null},url:b.state.url}:g.navigation.to;w6={...b.state,nav:{params:e.params,route:e.route,url:e.url}},b.props.page&&(b.props.page.url=t),gy(r);let i=x&&await x;if(i){S=i.commit();for(let e of o6)e();o6.clear()}else i6(b),S=cl().then(()=>{for(let e of o6)e();o6.clear()});rb=!0}else await n3(b,m6,!1);await y3(g,c,t,n?.scroll,r,S)&&(e===`popstate`&&C4(ob),Ty(ab,y),m2(null),eb=!1)}async function v3(e){let t=(await Promise.all(Array.from(S6,t=>t(e)))).filter(e=>typeof e==`function`);t.length>0&&(t.push(function(){t.forEach(e=>C6.delete(e))}),t.forEach(e=>C6.add(e)))}async function y3(e,t,n,r,i,a){return await a,cb===t?(yy(n,i,r),i&&document.activeElement===document.body&&_y(n),tb=!1,e.fulfil(void 0),e.navigation.to&&(e.navigation.to.scroll=ay()),C6.forEach(t=>t(e.navigation)),!0):(e.reject(Error(`navigation aborted`)),!1)}async function b3(e,t,n,r){return e.origin===py&&e.pathname===location.pathname&&!T6?await f3({error:n,url:e,route:t}):await g4(e,r)}function x3(){let e,t,n;function r(){clearTimeout(e),t?.removeEventListener(`mousemove`,i),t?.removeEventListener(`mouseleave`,r),t=void 0}function i(){clearTimeout(e),e=setTimeout(()=>{t&&s(t,ny.hover)},20)}p6.addEventListener(`mouseover`,e=>{if(!(e.target instanceof Element))return;let n=cy(e.target,p6);if(!n||n===t)return;r(),t=n;let a=uy(n);a.preload_code<ny.hover&&a.preload_data<ny.hover||(n.addEventListener(`mousemove`,i),n.addEventListener(`mouseleave`,r,{once:!0}),i())});function a(e){if(e.defaultPrevented)return;let t=cy(e.composedPath()[0],p6);t&&s(t,ny.tap)}p6.addEventListener(`mousedown`,a),p6.addEventListener(`touchstart`,a,{passive:!0});let o=new IntersectionObserver(e=>{for(let t of e)t.isIntersecting&&(t3(new URL(t.target.href)),o.unobserve(t.target))},{threshold:0});async function s(e,t){let r=e===pb.element&&e?.href===pb.href&&t>=n;if(!e||r)return;let{url:i,external:a,download:o}=ly(e,Sv,h6.hash);if(a||o)return;let s=uy(e),c=i&&h3(w6.url)===h3(i);if(!(s.reload||c)){if(t<=s.preload_data){pb={element:e,href:e.href},n=ny.tap;let t=await m3(i,!1);if(!t)return;E4(t).catch(s2)}else t<=s.preload_code&&(pb={element:e,href:e.href},n=t,t3(i))}}function c(){o.disconnect();for(let e of p6.querySelectorAll(`a`)){let{url:t,external:n,download:r}=ly(e,Sv,h6.hash);if(n||r)continue;let i=uy(e);i.reload||(i.preload_code===ny.viewport&&o.observe(e),i.preload_code===ny.eager&&t3(t))}}C6.add(c),c()}async function S3(e,t){if(e instanceof rg)return e.body;let n;n=e instanceof ng?{kind:`app`,error:e.body}:e instanceof ag?{kind:`framework`,error:{status:e.status,message:e.text}}:{kind:`unknown`,error:e};let r=n.kind===`unknown`?{status:500,message:`Internal Error`}:n.error,i={...n,event:t},a=await h6.hooks.handleError(i);return{...r,...a}}async function C3(e,t){let n=new URL(iy(e));n.origin!==py&&function(e){throw Error(`https://svelte.dev/e/kit/navigation_external_url`)}({caller:t,url:String(e)});let r=await m3(n,!1);return r||function(e){throw Error(`https://svelte.dev/e/kit/navigation_route_missing`)}({caller:t,url:String(e)}),r}async function w3(e,t={}){let n=t.replace??t.replaceState??!1,r=await C3(e,`goto`);return t.shallow?E3(r,t.state??{},{replace:n,persist_state:t.persistState??!1,reset:t.reset??!1},`goto`):T4(r.url,{...t,replace:n,refreshAll:t.refreshAll??t.invalidateAll},0,{},r)}function T3(e){if(typeof e==`function`)v6.push(e);else{let{href:t}=new URL(e,location.href);v6.push(e=>e.href===t)}}async function E3(e,t,{replace:n,persist_state:r,reset:i},a){let o=e.url,s=Cy(),c=a===`goto`?g3({url:o,type:`goto`,intent:e,shallow:!0}):void 0;if(!c&&a===`goto`)return;let l={};c&&(cb=lb=l,tb=!0,m2(c.navigation),eb=!0),n?Ey(ab):(p4(ab),wy(ab)),i&&(sb+=1);let u=p0(t);t=m0(u);let d={[ty]:{historyIndex:ab+=+!n,navigationIndex:ob,pageUrl:g2.url.href,state:u,persistState:r,resetIndex:sb}};(n?history.replaceState:history.pushState).call(history,d,``,o),m4(ab,d[ty]),n||(rb=!0,h4(ab,ob)),c&&await v3(c.navigation),gy(i),p2({state:t,shallow:{params:e?.params??null,route:e?{id:e.route.id}:null,url:o}}),(!c||await y3(c,l,o,null,i,cl()))&&(Ty(ab,s),c&&(m2(null),eb=!1))}function e6(){history.scrollRestoration=`manual`,addEventListener(`beforeunload`,e=>{let t=!1;if(w4(),!tb){let e=r6(w6,void 0,null,`leave`),n={...e.navigation,cancel:()=>{t=!0,e.reject(Error(`navigation cancelled`))}};x6.forEach(e=>e(n))}t&&(e.preventDefault(),e.returnValue=``)}),addEventListener(`visibilitychange`,()=>{document.visibilityState===`hidden`?w4():S2.check()}),addEventListener(`focus`,()=>{S2.check()}),navigator.connection?.saveData||x3(),p6.addEventListener(`click`,async t=>{if(t.button||t.metaKey||t.ctrlKey||t.shiftKey||t.altKey||t.defaultPrevented)return;let n=cy(t.composedPath()[0],p6);if(!n)return;let{url:r,external:i,target:a,download:o}=ly(n,Sv,h6.hash);if(!r)return;if(a===`_parent`||a===`_top`){if(window.parent!==window)return}else if(a&&a!==`_self`)return;let s=uy(n);if(!(n instanceof SVGAElement)&&r.protocol!==location.protocol&&r.protocol!==`https:`&&r.protocol!==`http:`||o)return;let[c,l]=(h6.hash?r.hash.replace(/^#/,``):r.href).split(`#`),u=c===fg(location);if(i||s.reload&&(!u||!l)){g3({url:r,type:`link`,event:t})?tb=!0:t.preventDefault();return}if(l!==void 0&&u){let[,i]=w6.url.href.split(`#`);if(i===l){if(t.preventDefault(),l===``||l===`top`&&n.ownerDocument.getElementById(`top`)===null)scrollTo({top:0});else{let e=n.ownerDocument.getElementById(decodeURIComponent(l));e&&(e.scrollIntoView(),e.focus())}return}if(nb={...y4(),resetIndex:sb+ +!!s.reset},p4(ab),e(r),!s.replace_state)return;nb=null}t.preventDefault(),await new Promise(e=>{requestAnimationFrame(()=>{setTimeout(e,0)}),setTimeout(e,100)});let d=r.href!==location.href;await T4(r,{type:`link`,reset:s.reset,replace:s.replace_state??!d,refreshAll:!d,event:t})}),p6.addEventListener(`submit`,e=>{if(e.defaultPrevented)return;let t=HTMLFormElement.prototype.cloneNode.call(e.target),n=e.submitter;if((n?.formTarget||t.target)===`_blank`||(n?.formMethod||t.method)!==`get`)return;let r=new URL(n?.hasAttribute(`formaction`)&&n?.formAction||t.action);if(dy(r,Sv,!1))return;let i=e.target,a=uy(i);if(a.reload)return;e.preventDefault(),e.stopPropagation();let o=new FormData(i,n);r.search=new URLSearchParams(o).toString(),_3({type:`form`,url:r,reset:a.reset,replace_state:a.replace_state??r.href===location.href,event:e})}),addEventListener(`popstate`,async t=>{let n=y4(t.state);if(n?.historyIndex){let r=n.historyIndex,i=s6[ab];if(r===ab)return;cb=lb={};let a=r-ab,o=n.resetIndex,s=o!==(i?.resetIndex??sb),c=s6[r]?.scroll,l=m0(n.state),u=new URL(n.pageUrl??location.href),d=n.navigationIndex,f=w6.url&&(location.href+w6.url.href).includes(`#`)?fg(location)===fg(w6.url):!1,p=d===ob&&(rb&&(n.pageUrl===void 0||n.pageUrl===location.href)||f),m=n.pageUrl?new URL(location.href):null,h=ab,g=ob,_=sb;p4(h),p||S4(g),wy(h),ab=r,ob=d,sb=o,m4(ab,n);let v=cb,y=m?await m3(m,!1):void 0;if(cb!==v)return;let b=m?{params:y?.params??null,route:y?{id:y.route.id}:null,url:m}:null;if(p){gy(s),p2({state:l,shallow:b}),e(u),s&&c&&scrollTo(c.x,c.y),Ty(ab,Cy()),tb=!1,m2(null);return}await _3({type:`popstate`,url:u,reset:s,popped:{state:l,scroll:c,delta:a,shallow:b},block:()=>{ab=h,ob=g,sb=_,history.go(-a)},nav_token:v,event:t})}else nb||(e(new URL(location.href)),h6.hash&&location.reload())}),addEventListener(`hashchange`,()=>{if(nb){let e=nb;nb=null,sb=e.resetIndex,history.replaceState({...history.state,[ty]:{...e,historyIndex:++ab,navigationIndex:ob}},``,location.href),m4(ab,e)}});for(let e of document.querySelectorAll(`link`))a6.has(e.rel)&&(e.href=e.href);addEventListener(`pageshow`,e=>{if(e.persisted){m2(null);let e=s6[ab]?.scroll;e&&scrollTo(e.x,e.y)}});function e(e){w6.url=e,p2({url:e})}}async function t6(e,{status:t,error:n,node_ids:r,params:i,route:a,server_route:o,data:s,form:c}){T6=!0;let l=new URL(location.href),u;({params:i={},route:a={id:null}}=await m3(l,!1)||{}),u=u6.find(({id:e})=>e===a.id);let d,f=!0;try{let e=r.map(async(t,n)=>{let r=s[n];return r?.uses&&(r.uses=n6(r.uses)),i3({loader:h6.nodes[t],url:l,params:i,route:a,parent:async()=>{let t={};for(let r=0;r<n;r+=1)Object.assign(t,(await e[r]).data);return t},server_data_node:s3(r)})}),o=await Promise.all(e);if(u){let e=u.layouts;for(let t=0;t<e.length;t++)e[t]||o.splice(t,0,void 0)}d=await r3({url:l,params:i,branch:o,status:t,error:n,errors:u?.errors,form:c,route:u??null})}catch(t){if(t instanceof ig)return await g4(new URL(t.location,location.href));d=await f3({error:await S3(t,{url:l,params:i,route:a}),url:l,route:a}),e.textContent=``,f=!1}if(d){if(d.props.page){let e=y4();d.props.page.state=e?.persistState?m0(e.state):{}}await n3(d,e,f)}}function n6(e){return{dependencies:new Set(e?.dependencies??[]),params:new Set(e?.params??[]),parent:!!e?.parent,route:!!e?.route,url:!!e?.url,search_params:new Set(e?.search_params??[])}}function r6(e,t,n,r,i=null,a=!1,o){let s,c,l=new Promise((e,t)=>{s=e,c=t});return l.catch(s2),{navigation:{from:r===`enter`?null:{params:e.params,route:{id:e.route?.id??null},url:e.url,scroll:ay()},to:n&&{params:o?o.params:t?.params??null,route:{id:o?o.route?.id??null:t?.route?.id??null},url:o?.url??n,scroll:i},willUnload:!a&&!t,type:r,shallow:a,complete:l},fulfil:s,reject:c}}function i6(e){p2(e.props.page),l6.tree.data=e.props.tree.data,l6.tree.child=e.props.tree.child,`form`in e.props&&(l6.form=e.props.form),`error`in e.props&&(l6.error=e.props.error)}var a6,o6,s6,c6,l6,u6,d6,f6,p6,m6,h6,g6,_6,v6,y6,b6,x6,S6,C6,w6,T6,E6,eb,tb,nb,rb,ib,ab,ob,sb,cb,lb,ub,db,fb,pb,mb=o((()=>{m(),tg(),cg(),pg(),nv(),_v(),vy(),xy(),hy(),wv(),ry(),n2(),a2(),o2(),c2(),C0(),C2(),xv(),T2(),s4(),u4(),y0(),Sy(),lg(),a6=new Set([`icon`,`shortcut icon`,`apple-touch-icon`]),o6=new Set,s6=vv(`sveltekit:history-info`)??{},c6=vv(`sveltekit:snapshot`)??{},g6={},_6={},v6=[],y6=null,b6=new Map,x6=new Set,S6=new Set,C6=new Set,w6={branch:[],error:null,url:null,nav:null},tb=E6=T6=!1,nb=null,ib=rb=!1,ub=new Set,db=new Map,fb=new Map,Promise.resolve(),pb={element:void 0,href:void 0}}));mb();var hb=({url:e})=>/^(?:\/join\/[\w-]+|\/studio\/?)$/.test(e.pathname)?`/`:e.pathname,gb={},_b=`modulepreload`,vb=function(e,t){return new URL(e,t).href},yb={},bb={},xb=function(e){return e.pathname.endsWith(`.css`)},Sb=function(e,t,n){if(t in e)return e[t];let r=n();if(!r){e[t]=void 0;return}let i=r.then(()=>{e[t]=void 0},n=>{throw delete e[t],n});return e[t]=i,i},Cb=function(e,t,n){let r=Promise.resolve();if(t&&t.length>0){let e,i=document.querySelector(`meta[property=csp-nonce]`),a=i?.nonce||i?.getAttribute(`nonce`);r=function(e){return Promise.all(e.map(e=>Promise.resolve(e).then(e=>({status:`fulfilled`,value:e}),e=>({status:`rejected`,reason:e}))))}(t.map(t=>{var r;t=vb(t,n);let i=(r=t,import.meta.resolve?new URL(import.meta.resolve(r)):new URL(r,import.meta.url)),o=xb(i);return Sb(yb,i.href,()=>{if(e===void 0){e={all:new Set,styles:new Set};let t=document.getElementsByTagName(`link`);for(let n=t.length-1;n>=0;n--){let r=t[n];e.all.add(r.href),r.rel===`stylesheet`&&e.styles.add(r.href)}}let t=o?e.styles:e.all,n=o?bb[i.href]:void 0;if(!n&&t.has(i.href))return;let r=document.createElement(`link`);if(r.rel=o?`stylesheet`:_b,o||(r.as=`script`),r.crossOrigin=``,r.href=i.href,a&&r.setAttribute(`nonce`,a),n&&delete bb[i.href],n?.isConnected?n.replaceWith(r):document.head.appendChild(r),o)return new Promise((e,t)=>{let n=a=>{r.removeEventListener(`load`,n),r.removeEventListener(`error`,n),a.type===`error`?(bb[i.href]=r,t(Error(`Unable to preload CSS for ${i}`))):e(a)};r.addEventListener(`load`,n),r.addEventListener(`error`,n)})})}).filter(e=>e!==void 0))}function i(e){let t=new Event(`vite:preloadError`,{cancelable:!0});if(t.payload=e,window.dispatchEvent(t),!t.defaultPrevented)throw e}return r.then(t=>{for(let e of t||[])e.status===`rejected`&&i(e.reason);return e().catch(i)})},wb=c({ssr:()=>!1}),Tb=o((()=>{}));function Eb(e,t){var n=fd();mp(la(n),()=>t.children),J(e,n)}var e8=o((()=>{E2(),t4(),Th()})),t8=c({component:()=>Eb,universal:()=>wb}),n8=o((()=>{Tb(),e8()})),r8=o((()=>{C2()}));function i8(e,t){an(t,!0);var n=a8(),r=la(n),i=H(r,!0),a=H(U(r,2),!0);W(()=>{Y(i,g2.status),Y(a,g2.error?.message)}),J(e,n),on()}var a8,o8=o((()=>{E2(),t4(),Th(),r8(),a8=q(`<h1> </h1> <p> </p>`,1)})),s8=c({component:()=>i8}),c8=o((()=>{o8()}));function l8(e,t,n){return(t[0]-e[0])*(n[1]-e[1])-(t[1]-e[1])*(n[0]-e[0])}function u8(e){let t=0;for(let n=1;n<e.length-1;n++)t+=l8(e[0],e[n],e[n+1]);return t/2}function d8([e,t],n){let r=!1;for(let i=0,a=n.length-1;i<n.length;a=i++){let o=n[i],s=n[a];o[1]>t!=s[1]>t&&e<(s[0]-o[0])*(t-o[1])/(s[1]-o[1])+o[0]&&(r=!r)}return r}function f8(e,t,n){let r=n[0]-t[0],i=n[1]-t[1],a=e[0]-t[0],o=e[1]-t[1],s=Math.min(1,Math.max(0,(a*r+o*i)/(r*r+i*i||1)));return(a-s*r)**2+(o-s*i)**2}function p8(e,t){let n=1/0;for(let r=0,i=t.length-1;r<t.length;i=r++)n=Math.min(n,f8(e,t[i],t[r]));return n}function m8(e,t){if(!e.length||e.length>1+t.maxChildren)throw Error(t.forest?`Use 1 to 24 closed contours.`:`Use one outline and up to `+t.maxChildren+` inner loops.`);let n=e.map(e=>{let t=function(e){let t=e.filter((t,n)=>!n||h8(t,e[n-1])>1e-6);return t.length>1&&h8(t[0],t[t.length-1])<1e-6&&t.pop(),t}(e.pointsMm);if(t.length<3||t.some(([e,t])=>!(e>=25&&e<=272&&t>=25&&t<=185)))throw Error(`Keep closed loops inside the drawing area.`);return{...e,pointsMm:t,areaMm2:Math.abs(u8(t))}}),r=n.filter(e=>e.parentId===null);if(!t.forest&&r.length!==1||new Set(n.map(e=>e.id)).size!==n.length)throw Error(`Draw one outer outline.`);for(let[e,i]of n.entries()){let a=i.pointsMm;for(let r=0;r<a.length;r++){let i=a[r],o=a[(r+1)%a.length],s=a[(r+2)%a.length];if(f8(i,o,s)<1e-12||f8(s,i,o)<1e-12)throw Error(`Remove doubled strokes.`);for(let a=0;a<=e;a++){let s=n[a].pointsMm;for(let n=0;n<s.length;n++){if(e===a&&(n<=r+1||r===0&&n===s.length-1))continue;let c=s[n],l=s[(n+1)%s.length],u=Math.min(f8(i,c,l),f8(o,c,l),f8(c,i,o),f8(l,i,o));if(u<1e-12||l8(i,o,c)*l8(i,o,l)<0&&l8(c,l,i)*l8(c,l,o)<0)throw Error(`Separate crossing or touching strokes.`);if(a!==e&&u<t.gap**2)throw Error(`Leave at least `+t.gap+` mm between loops.`)}}}if(!t.forest&&i!==r[0]&&(i.parentId!==r[0].id||!d8(a[0],r[0].pointsMm)||n.some(e=>e!==i&&e!==r[0]&&d8(a[0],e.pointsMm))))throw Error(`Keep separate loops inside one outline.`);if(i.areaMm2<(!t.forest&&i===r[0]?t.minRoot:t.minChild))throw Error(`Draw a larger loop.`)}if(t.forest){for(let e of n){let r=n.filter(t=>t.areaMm2>e.areaMm2&&d8(e.pointsMm[0],t.pointsMm)).sort((e,t)=>e.areaMm2-t.areaMm2)[0];if(e.parentId=r?.id??null,!r&&e.areaMm2<t.minRoot)throw Error(`Draw a larger contour.`)}return n}return[r[0],...n.filter(e=>e!==r[0])]}var h8,g8=o((()=>{h8=(e,t)=>Math.hypot(e[0]-t[0],e[1]-t[1])}));function _8([e,t,n,r],i=15,a=15,o=267,s=180){let c=e[0]-t[0]+n[0]-r[0],l=e[1]-t[1]+n[1]-r[1],u=l8(n,t,r),d=(c*(r[1]-n[1])-l*(r[0]-n[0]))/u,f=((t[0]-n[0])*l-(t[1]-n[1])*c)/u,p=t[0]*(1+d)-e[0],m=r[0]*(1+f)-e[0],h=t[1]*(1+d)-e[1],g=r[1]*(1+f)-e[1];return(t,n,r=[0,0])=>{let c=(t-i)/o,l=(n-a)/s,u=1/(1+d*c+f*l);return r[0]=(e[0]+c*p+l*m)*u,r[1]=(e[1]+c*h+l*g)*u,r}}var v8,y8,b8=o((()=>{g8(),v8=1188,y8=[[15,15],[282,15],[282,195],[15,195]]}));function x8(e){let t=document.createElement(`canvas`);t.width=v8,t.height=840;let n=t.getContext(`2d`);n.scale(4,4),n.fillStyle=`#fffdfa`,n.fillRect(0,0,297,210),n.strokeStyle=n.fillStyle=`#15181b`,n.lineWidth=1.5;for(let[e,t]of y8)n.strokeRect(e-3.75,t-3.75,7.5,7.5);n.fillRect(13.75,13.75,2.5,2.5),n.lineWidth=.85,n.lineJoin=`round`,n.strokeStyle=n.fillStyle=`#162941`;let r=e=>n.stroke(new Path2D(e)),i=(e,t,r)=>{n.font=`bold 8px Arial`,n.textAlign=`center`,n.letterSpacing=`1.3px`,n.fillText(e,t,r)},a=(e,t,r)=>{n.beginPath(),n.arc(e,t,r,0,Math.PI*2),n.stroke()};return e?(i(`PLAN`,68,61),r(`M36 81Q36 71 46 71H88Q100 71 100 83V115Q100 125 90 125H46Q36 125 36 115Z`),n.strokeRect(58,88,17,16),i(`ELEVATION`,153,36),r(`M119 171 C125 105 148 94 134 46 H175 C191 102 166 123 183 171 Z`),i(`FACADE`,232,58),n.strokeRect(209,68,47,63),r(`M216 124 V96 C216 71 249 71 249 96 V124 Z`),i(`BAY 3600`,232,147),i(`H 120`,66,151)):(i(`PLAN`,98,39),r(`M34 89 C34 39 89 48 116 57 C166 69 174 123 146 147 C91 182 33 144 34 89Z`),a(64,91,9),a(136,116,8),n.strokeRect(78,111,32,8),i(`BENCH`,94,104),n.strokeRect(84,76,24,7),i(`DESK`,96,70),i(`PLANKS`,219,38),r(`M197 47 H241 M197 63 H241`),i(`SECTION`,219,83),r(`M180 122 Q218 76 258 122 Z`),i(`DETAIL`,191,144),n.strokeRect(176,151,30,24),a(191,163,5),i(`ROD 20`,237,166)),t.toDataURL()}var S8=o((()=>{b8()}));function C8(e,t,n,r,i=1,a=``){return{label:e,min:t,max:n,initial:r,step:i,unit:a}}function w8(e,t,n,r,i=100){return{title:e,hint:t,a:n,b:r,scale:i}}function T8(e){return Object.hasOwn(nx,e)}function E8(e){let t=nx[e];return{kind:e,a:t.a.initial,b:t.b.initial}}function ex(e){return e.boards!==void 0&&(e.kind!==`loft`||!Number.isInteger(e.boards)||e.boards!==0&&e.boards<12||e.boards>88)?!1:[`a`,`b`].every(t=>{let{min:n,max:r,step:i}=nx[e.kind][t];return Number.isFinite(e[t])&&e[t]>=n&&e[t]<=r&&(i!==1||Number.isInteger(e[t]))})}function tx(e){return e===`tower`?500:e&&T8(e)?nx[e].scale:100}var nx,rx=o((()=>{nx={revolution:w8(`Revolved objects`,`Draw a vertical axis and a separate open profile on its right. Or draw a closed silhouette alone.`,C8(`Sweep`,30,360,360,5,`°`),C8(`Height scale`,.3,2,1,.1,`×`),10),loft:w8(`Loft`,`Cross an open rail with short ticks. Label ticks and closed sections A–F. Without a rail, draw sections left to right.`,C8(`Length scale`,.3,2,1,.1,`×`),C8(`Twist`,-180,180,0,5,`°`),10),minimal:w8(`Minimal surface`,`Draw two nested rings, or two loops side by side. The smaller ring rises above the first.`,C8(`Separation`,.2,6,2.4,.1,` m`),C8(`Relaxation`,0,200,120,5)),growth:w8(`Differential growth`,`Draw a closed seed. Add a larger outline around it to limit its growth.`,C8(`Growth steps`,5,100,70,5),C8(`Layer rise`,1,12,6,1,` cm`)),voronoi:w8(`Voronoi subdivision`,`Draw a convex boundary. Place small closed circles inside it to locate the cell centres.`,C8(`Joint width`,0,60,12,1,` cm`),C8(`Cell height`,.1,3,.8,.1,` m`)),furniture:w8(`Parametric furniture`,`Draw a tabletop in plan. Each loop inside it becomes the cross-section of a leg.`,C8(`Table height`,35,120,74,1,` cm`),C8(`Top thickness`,2,15,5,1,` cm`),10),structures:w8(`Structural form finding`,`Draw two or more support circles in a row. Add separate downward arrows above the spans for loads.`,C8(`Support height`,3,12,7,.5,` m`),C8(`Load factor`,.1,2,1,.1,`×`)),urban:w8(`Urban massing`,`Draw separate building footprints. Add small rings inside to raise individual blocks.`,C8(`Base storeys`,1,20,3),C8(`Storeys per ring`,1,12,3),500),reconstruction:w8(`Architectural reconstruction`,`Draw a plan on the left and a closed front view on the right. Add a side view to shape the roof.`,C8(`Height scale`,.3,2,1,.1,`×`),C8(`Depth scale`,.3,2,1,.1,`×`)),algorithm:w8(`Algorithm generation`,`Draw two successive shapes from left to right. Repeat their change in size and angle up a stack.`,C8(`Repetitions`,2,32,16),C8(`Step height`,.2,2,.7,.1,` m`))}})),ix,ax,ox=o((()=>{ix={minRoot:400,minChild:20,maxChildren:8,gap:2},ax={...ix,minRoot:40,maxChildren:23,forest:!0}}));function sx(e){if(e&&T8(e.kind)&&ex(e))return;let t=(e,t,n)=>Number.isFinite(e)&&e>=t&&e<=n;if(!(e?.kind===`topography`&&t(e.interval,.1,5)&&t(e.summit,0,1))){if(e?.kind===`tower`&&Number.isInteger(e.storeys)&&t(e.storeys,1,80)&&t(e.rise,2.5,6)&&(e.facade===void 0||[`auto`,`grid`,`off`].includes(e.facade))&&(e.pitch===void 0||t(e.pitch,2,10))&&(e.reveal===void 0||t(e.reveal,5,100))){let t=[e.plan,e.front,e.side,e.bay].filter(e=>e!==void 0);if(t.every(e=>typeof e==`string`&&e.length&&e.length<=128)&&new Set(t).size===t.length)return}throw Error(`Invalid study settings.`)}}function cx(e){let t=e.pointsMm.map(e=>e[0]),n=e.pointsMm.map(e=>e[1]),r=Math.min(...t),i=Math.max(...t),a=Math.min(...n),o=Math.max(...n);return{left:r,right:i,top:a,bottom:o,w:i-r,h:o-a,x:(r+i)/2,y:(a+o)/2}}function lx(e,t){return e.parentId===null?0:1+lx(t.find(t=>t.id===e.parentId),t)}function ux(e,t){let n=e.filter(e=>!e.parentId),r=e=>n.some(t=>t.id===e),i=t=>{let{h:n,w:r}=cx(t);return(e.some(e=>e.parentId===t.id)?-.35:0)+Math.abs(Math.log(n/r))},a=r(t.bay)?t.bay:void 0,o=r(t.plan)?t.plan:n.filter(e=>e.id!==a).sort((e,t)=>i(e)-i(t))[0]?.id,s=r(t.front)&&t.front!==o?t.front:void 0,c=r(t.side)&&t.side!==o?t.side:void 0,l=n.filter(e=>![o,s,c,a].includes(e.id)).sort((e,t)=>cx(e).x-cx(t).x);return s??=l.shift()?.id,c??=l.shift()?.id,{...t,plan:o,front:s,side:c,bay:a}}function dx(e,t,n){let r=[`plan`,`front`,`side`,`bay`].find(t=>e[t]===n),i={...e,[t]:n};return r&&(i[r]=e[t]),i}var fx,px,mx,hx=o((()=>{rx(),ox(),fx={pavilion:`Inflated pavilion`,topography:`Topography`,tower:`Parametric tower`,...Object.fromEntries(Object.entries(nx).map(([e,t])=>[e,t.title]))},px={kind:`topography`,interval:1,summit:.5},mx={kind:`tower`,storeys:30,rise:3.5,facade:`auto`,pitch:4,reveal:30}}));function gx(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}function _x(e){return ArrayBuffer.isView(e)&&!(e instanceof DataView)}function vx(e){return document.createElementNS(`http://www.w3.org/1999/xhtml`,e)}function yx(){let e=vx(`canvas`);return e.style.display=`block`,e}function bx(...e){let t=`THREE.`+e.shift();CC?CC(`log`,t,...e):console.log(t,...e)}function xx(e){let t=e[0];if(typeof t==`string`&&t.startsWith(`TSL:`)){let t=e[1];t&&t.isStackTrace?e[0]+=` `+t.getLocation():e[1]=`Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.`}return e}function Sx(...e){e=xx(e);let t=`THREE.`+e.shift();if(CC)CC(`warn`,t,...e);else{let n=e[0];n&&n.isStackTrace?console.warn(n.getError(t)):console.warn(t,...e)}}function Cx(...e){e=xx(e);let t=`THREE.`+e.shift();if(CC)CC(`error`,t,...e);else{let n=e[0];n&&n.isStackTrace?console.error(n.getError(t)):console.error(t,...e)}}function wx(...e){let t=e.join(` `);t in SC||(SC[t]=!0,Sx(...e))}function Tx(e,t,n){return new Promise(function(r,i){function a(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:i();break;case e.TIMEOUT_EXPIRED:setTimeout(a,n);break;default:r()}}setTimeout(a,n)})}function Ex(){let e=Math.random()*0xffffffff|0,t=Math.random()*0xffffffff|0,n=Math.random()*0xffffffff|0,r=Math.random()*0xffffffff|0;return(EC[e&255]+EC[e>>8&255]+EC[e>>16&255]+EC[e>>24&255]+`-`+EC[t&255]+EC[t>>8&255]+`-`+EC[t>>16&15|64]+EC[t>>24&255]+`-`+EC[n&63|128]+EC[n>>8&255]+`-`+EC[n>>16&255]+EC[n>>24&255]+EC[r&255]+EC[r>>8&255]+EC[r>>16&255]+EC[r>>24&255]).toLowerCase()}function e5(e,t,n){return Math.max(t,Math.min(n,e))}function t5(e,t){return(e%t+t)%t}function n5(e,t,n,r,i){return r+(e-t)*(i-r)/(n-t)}function r5(e,t,n){return e===t?0:(n-e)/(t-e)}function i5(e,t,n){return(1-n)*e+n*t}function a5(e,t,n,r){return i5(e,t,1-Math.exp(-n*r))}function o5(e,t=1){return t-Math.abs(t5(e,t*2)-t)}function s5(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t))*e*(3-2*e)}function c5(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t))*e*e*(e*(e*6-15)+10)}function l5(e,t){return e+Math.floor(Math.random()*(t-e+1))}function u5(e,t){return e+Math.random()*(t-e)}function d5(e){return e*(.5-Math.random())}function f5(e){e!==void 0&&(ew=e);let t=ew+=0x6d2b79f5;return t=Math.imul(t^t>>>15,t|1),(((t^=t+Math.imul(t^t>>>7,t|61))^t>>>14)>>>0)/4294967296}function p5(e){return e*tw}function m5(e){return e*nw}function h5(e){return e>0&&Number.isInteger(e)&&2**Math.round(Math.log2(e))===e}function g5(e){return 2**Math.ceil(Math.log(e)/Math.LN2)}function _5(e){return 2**Math.floor(Math.log(e)/Math.LN2)}function v5(e,t,n,r,i){let a=Math.cos,o=Math.sin,s=a(n/2),c=o(n/2),l=a((t+r)/2),u=o((t+r)/2),d=a((t-r)/2),f=o((t-r)/2),p=a((r-t)/2),m=o((r-t)/2);switch(i){case`XYX`:e.set(s*u,c*d,c*f,s*l);break;case`YZY`:e.set(c*f,s*u,c*d,s*l);break;case`ZXZ`:e.set(c*d,c*f,s*u,s*l);break;case`XZX`:e.set(s*u,c*m,c*p,s*l);break;case`YXY`:e.set(c*p,s*u,c*m,s*l);break;case`ZYZ`:e.set(c*m,c*p,s*u,s*l);break;default:Sx(`MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: `+i)}}function y5(e){switch(e.constructor){case Uint32Array:return 0xffffffff;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 0x7fffffff;case Int16Array:return 32767;case Int8Array:return 127}}function b5(e,t){if(t.constructor===Float32Array)return e;let n=y5(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.max(e/n,-1)}function x5(e,t){if(t.constructor===Float32Array)return e;let n=y5(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.round(e*n)}function S5(){let e={enabled:!0,workingColorSpace:gC,spaces:{},convert:function(e,t,n){return this.enabled===!1||t===n||!t||!n||(this.spaces[t].transfer===`srgb`&&(e.r=C5(e.r),e.g=C5(e.g),e.b=C5(e.b)),this.spaces[t].primaries!==this.spaces[n].primaries&&(e.applyMatrix3(this.spaces[t].toXYZ),e.applyMatrix3(this.spaces[n].fromXYZ)),this.spaces[n].transfer===`srgb`&&(e.r=w5(e.r),e.g=w5(e.g),e.b=w5(e.b))),e},workingToColorSpace:function(e,t){return this.convert(e,this.workingColorSpace,t)},colorSpaceToWorking:function(e,t){return this.convert(e,t,this.workingColorSpace)},getPrimaries:function(e){return this.spaces[e].primaries},getTransfer:function(e){return e===``?_C:this.spaces[e].transfer},getToneMappingMode:function(e){return this.spaces[e].outputColorSpaceConfig.toneMappingMode||`standard`},getLuminanceCoefficients:function(e,t=this.workingColorSpace){return e.fromArray(this.spaces[t].luminanceCoefficients)},define:function(e){Object.assign(this.spaces,e)},_getMatrix:function(e,t,n){return e.copy(this.spaces[n].fromXYZ).multiply(this.spaces[t].toXYZ)},_getDrawingBufferColorSpace:function(e){return this.spaces[e].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(e=this.workingColorSpace){return this.spaces[e].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],r=[.3127,.329];return e.define({[gC]:{primaries:t,whitePoint:r,transfer:_C,toXYZ:uw,fromXYZ:dw,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:hC},outputColorSpaceConfig:{drawingBufferColorSpace:hC}},[hC]:{primaries:t,whitePoint:r,transfer:vC,toXYZ:uw,fromXYZ:dw,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:hC}}}),e}function C5(e){return e<.04045?e*.0773993808:(e*.9478672986+.0521327014)**2.4}function w5(e){return e<.0031308?e*12.92:1.055*e**.41666-.055}function T5(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap?mw.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(Sx(`Texture: Unable to serialize Texture.`),{})}function E5(e,t,n){return n<0&&(n+=1),n>1&&--n,n<1/6?e+(t-e)*6*n:n<.5?t:n<2/3?e+(t-e)*6*(2/3-n):e}function e7(e,t,n,r,i){for(let a=0,o=e.length-3;a<=o;a+=3){cD.fromArray(e,a);let o=i.x*Math.abs(cD.x)+i.y*Math.abs(cD.y)+i.z*Math.abs(cD.z),s=t.dot(cD),c=n.dot(cD),l=r.dot(cD);if(Math.max(-Math.max(s,c,l),Math.min(s,c,l))>o)return!1}return!0}function t7(e,t,n,r,i,a,o,s){if((t.side===1?r.intersectTriangle(o,a,i,!0,s):r.intersectTriangle(i,a,o,t.side===0,s))===null)return null;CO.copy(s),CO.applyMatrix4(e.matrixWorld);let c=n.ray.origin.distanceTo(CO);return c<n.near||c>n.far?null:{distance:c,point:CO.clone(),object:e}}function n7(e,t,n,r,i,a,o,s,c,l){e.getVertexPosition(s,_O),e.getVertexPosition(c,vO),e.getVertexPosition(l,yO);let u=t7(e,t,n,r,_O,vO,yO,SO);if(u){let e=new Q;xE.getBarycoord(SO,_O,vO,yO,e),i&&(u.uv=xE.getInterpolatedAttribute(i,s,c,l,e,new iw)),a&&(u.uv1=xE.getInterpolatedAttribute(a,s,c,l,e,new iw)),o&&(u.normal=xE.getInterpolatedAttribute(o,s,c,l,e,new Q),u.normal.dot(r.direction)>0&&u.normal.multiplyScalar(-1));let t={a:s,b:c,c:l,normal:new Q,materialIndex:0};xE.getNormal(_O,vO,yO,t.normal),u.face=t,u.barycoord=e}return u}function r7(e,t,n,r,i,a,o){let s=e.geometry.attributes.position;if(ok.fromBufferAttribute(s,i),sk.fromBufferAttribute(s,a),n.distanceSqToSegment(ok,sk,dk,fk)>r)return;dk.applyMatrix4(e.matrixWorld);let c=t.ray.origin.distanceTo(dk);if(!(c<t.near||c>t.far))return{distance:c,point:fk.clone().applyMatrix4(e.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:e}}function i7(e){let t={};for(let n in e){t[n]={};for(let r in e[n]){let i=e[n][r];if(o7(i))i.isRenderTargetTexture?(Sx(`UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms().`),t[n][r]=null):t[n][r]=i.clone();else if(Array.isArray(i)){if(o7(i[0])){let e=[];for(let t=0,n=i.length;t<n;t++)e[t]=i[t].clone();t[n][r]=e}else t[n][r]=i.slice()}else t[n][r]=i}}return t}function a7(e){let t={};for(let n=0;n<e.length;n++){let r=i7(e[n]);for(let e in r)t[e]=r[e]}return t}function o7(e){return e&&(e.isColor||e.isMatrix3||e.isMatrix4||e.isVector2||e.isVector3||e.isVector4||e.isTexture||e.isQuaternion)}function s7(e){let t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}function c7(e){let t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:fw.workingColorSpace}function l7(e,t){return!e||e.constructor===t?e:typeof t.BYTES_PER_ELEMENT==`number`?new t(e):Array.prototype.slice.call(e)}function u7(e){return e!==void 0&&e.inTangents!==void 0&&e.outTangents!==void 0}function d7(e,t,n,r,i){let a=1-e;return a*a*a*t+3*a*a*e*n+3*a*e*e*r+e*e*e*i}function f7(e,t,n,r,i){let a=1-e;return 3*a*a*(n-t)+6*a*e*(r-n)+3*e*e*(i-r)}function p7(e,t,n,r,i){let a=(e-t)/(i-t);for(let o=0;o<8;o++){let o=d7(a,t,n,r,i)-e;if(Math.abs(o)<1e-10)break;let s=f7(a,t,n,r,i);if(Math.abs(s)<1e-10)break;a=Math.max(0,Math.min(1,a-o/s))}return a}function m7(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]+=t}function h7(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]*=t}function g7(e,t,n,r){let i=_7(r);switch(n){case h9:return e*t;case b9:case x9:return e*t/i.components*i.byteLength;case S9:case C9:return e*t*2/i.components*i.byteLength;case g9:return e*t*3/i.components*i.byteLength;case _9:case w9:return e*t*4/i.components*i.byteLength;case T9:case E9:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case eS:case tS:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case rS:case aS:return Math.max(e,16)*Math.max(t,8)/4;case nS:case iS:return Math.max(e,8)*Math.max(t,8)/2;case oS:case sS:case lS:case uS:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case cS:case dS:case fS:case pS:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case mS:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case hS:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case gS:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case _S:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case vS:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case yS:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case bS:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case xS:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case SS:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case CS:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case wS:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case TS:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case ES:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case eC:case tC:case nC:return Math.ceil(e/4)*Math.ceil(t/4)*16;case rC:case iC:return Math.ceil(e/4)*Math.ceil(t/4)*8;case aC:case oC:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw Error(`Unable to determine texture byte length for ${n} format.`)}function _7(e){switch(e){case n9:case r9:return{byteLength:1,components:1};case a9:case i9:case l9:return{byteLength:2,components:1};case u9:case d9:return{byteLength:2,components:4};case s9:case o9:case c9:return{byteLength:4,components:1};case p9:case m9:return{byteLength:4,components:3}}throw Error(`THREE.TextureUtils: Unknown texture type ${e}.`)}var v7,y7,b7,x7,S7,C7,w7,T7,E7,e9,t9,n9,r9,i9,a9,o9,s9,c9,l9,u9,d9,f9,p9,m9,h9,g9,_9,v9,y9,b9,x9,S9,C9,w9,T9,E9,eS,tS,nS,rS,iS,aS,oS,sS,cS,lS,uS,dS,fS,pS,mS,hS,gS,_S,vS,yS,bS,xS,SS,CS,wS,TS,ES,eC,tC,nC,rC,iC,aC,oC,sC,cC,lC,uC,dC,fC,pC,mC,hC,gC,_C,vC,yC,bC,xC,SC,CC,wC,TC,EC,ew,tw,nw,rw,iw,aw,Q,ow,sw,cw,lw,uw,dw,fw,pw,mw,hw,gw,_w,vw,yw,bw,xw,Sw,Cw,ww,Tw,Ew,eT,tT,nT,rT,iT,aT,oT,sT,cT,lT,uT,dT,fT,pT,mT,hT,gT,_T,vT,yT,bT,xT,ST,CT,wT,TT,ET,eE,tE,nE,rE,iE,aE,oE,sE,cE,lE,uE,dE,fE,pE,mE,hE,gE,_E,vE,yE,bE,xE,SE,CE,wE,TE,EE,eD,tD,nD,rD,iD,aD,oD,sD,cD,lD,uD,dD,fD,pD,mD,hD,gD,_D,vD,yD,bD,xD,SD,CD,wD,TD,ED,eO,tO,nO,rO,iO,aO,oO,sO,cO,lO,uO,dO,fO,pO,mO,hO,gO,_O,vO,yO,bO,xO,SO,CO,wO,TO,EO,ek,tk,nk,rk,ik,ak,ok,sk,ck,lk,uk,dk,fk,pk,mk,hk,gk,_k,vk,yk,bk,xk,Sk,Ck,wk,Tk,Ek,eA,tA,nA,rA,iA,aA,oA,sA,cA,lA,uA,dA,fA,pA,mA,hA,gA,_A,vA,yA,bA,xA,SA,CA,wA,TA,EA,ej,tj,nj,rj,ij,aj,oj,sj,cj,lj,uj,dj,fj,pj,mj,hj,gj,_j,vj,yj,bj,xj,Sj,Cj,wj,Tj,Ej,eM,tM,nM=o((()=>{v7={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},y7={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},b7=1e3,x7=1001,S7=1002,C7=1003,w7=1004,T7=1005,E7=1006,e9=1007,t9=1008,n9=1009,r9=1010,i9=1011,a9=1012,o9=1013,s9=1014,c9=1015,l9=1016,u9=1017,d9=1018,f9=1020,p9=35902,m9=35899,h9=1021,g9=1022,_9=1023,v9=1026,y9=1027,b9=1028,x9=1029,S9=1030,C9=1031,w9=1033,T9=33776,E9=33777,eS=33778,tS=33779,nS=35840,rS=35841,iS=35842,aS=35843,oS=36196,sS=37492,cS=37496,lS=37488,uS=37489,dS=37490,fS=37491,pS=37808,mS=37809,hS=37810,gS=37811,_S=37812,vS=37813,yS=37814,bS=37815,xS=37816,SS=37817,CS=37818,wS=37819,TS=37820,ES=37821,eC=36492,tC=36494,nC=36495,rC=36283,iC=36284,aC=36285,oC=36286,sC=2300,cC=2301,lC=2302,uC=2303,dC=2400,fC=2401,pC=2402,mC=3200,hC=`srgb`,gC=`srgb-linear`,_C=`linear`,vC=`srgb`,yC=7680,bC=35044,xC=2e3,SC={},CC=null,wC={0:0,2:6,4:4,3:5,1:1,6:2,7:7,5:3},TC=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n!==void 0&&n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let e=r.indexOf(t);e!==-1&&r.splice(e,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let t=n.slice(0);for(let n=0,r=t.length;n<r;n++)t[n].call(this,e);e.target=null}}},EC=`00.01.02.03.04.05.06.07.08.09.0a.0b.0c.0d.0e.0f.10.11.12.13.14.15.16.17.18.19.1a.1b.1c.1d.1e.1f.20.21.22.23.24.25.26.27.28.29.2a.2b.2c.2d.2e.2f.30.31.32.33.34.35.36.37.38.39.3a.3b.3c.3d.3e.3f.40.41.42.43.44.45.46.47.48.49.4a.4b.4c.4d.4e.4f.50.51.52.53.54.55.56.57.58.59.5a.5b.5c.5d.5e.5f.60.61.62.63.64.65.66.67.68.69.6a.6b.6c.6d.6e.6f.70.71.72.73.74.75.76.77.78.79.7a.7b.7c.7d.7e.7f.80.81.82.83.84.85.86.87.88.89.8a.8b.8c.8d.8e.8f.90.91.92.93.94.95.96.97.98.99.9a.9b.9c.9d.9e.9f.a0.a1.a2.a3.a4.a5.a6.a7.a8.a9.aa.ab.ac.ad.ae.af.b0.b1.b2.b3.b4.b5.b6.b7.b8.b9.ba.bb.bc.bd.be.bf.c0.c1.c2.c3.c4.c5.c6.c7.c8.c9.ca.cb.cc.cd.ce.cf.d0.d1.d2.d3.d4.d5.d6.d7.d8.d9.da.db.dc.dd.de.df.e0.e1.e2.e3.e4.e5.e6.e7.e8.e9.ea.eb.ec.ed.ee.ef.f0.f1.f2.f3.f4.f5.f6.f7.f8.f9.fa.fb.fc.fd.fe.ff`.split(`.`),ew=1234567,tw=Math.PI/180,nw=180/Math.PI,rw={DEG2RAD:tw,RAD2DEG:nw,generateUUID:Ex,clamp:e5,euclideanModulo:t5,mapLinear:n5,inverseLerp:r5,lerp:i5,damp:a5,pingpong:o5,smoothstep:s5,smootherstep:c5,randInt:l5,randFloat:u5,randFloatSpread:d5,seededRandom:f5,degToRad:p5,radToDeg:m5,isPowerOfTwo:h5,ceilPowerOfTwo:g5,floorPowerOfTwo:_5,setQuaternionFromProperEuler:v5,normalize:x5,denormalize:b5},iw=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw Error(`THREE.Vector2: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw Error(`THREE.Vector2: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=e5(this.x,e.x,t.x),this.y=e5(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=e5(this.x,e,t),this.y=e5(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(e5(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(e5(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),i=this.x-e.x,a=this.y-e.y;return this.x=i*n-a*r+e.x,this.y=i*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},aw=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,i,a,o){let s=n[r+0],c=n[r+1],l=n[r+2],u=n[r+3],d=i[a+0],f=i[a+1],p=i[a+2],m=i[a+3];if(u!==m||s!==d||c!==f||l!==p){let e=s*d+c*f+l*p+u*m;e<0&&(d=-d,f=-f,p=-p,m=-m,e=-e);let t=1-o;if(e<.9995){let n=Math.acos(e),r=Math.sin(n);t=Math.sin(t*n)/r,o=Math.sin(o*n)/r,s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o}else{s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o;let e=1/Math.sqrt(s*s+c*c+l*l+u*u);s*=e,c*=e,l*=e,u*=e}}e[t]=s,e[t+1]=c,e[t+2]=l,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,r,i,a){let o=n[r],s=n[r+1],c=n[r+2],l=n[r+3],u=i[a],d=i[a+1],f=i[a+2],p=i[a+3];return e[t]=o*p+l*u+s*f-c*d,e[t+1]=s*p+l*d+c*u-o*f,e[t+2]=c*p+l*f+o*d-s*u,e[t+3]=l*p-o*u-s*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,i=e._z,a=e._order,o=Math.cos,s=Math.sin,c=o(n/2),l=o(r/2),u=o(i/2),d=s(n/2),f=s(r/2),p=s(i/2);switch(a){case`XYZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`YXZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`ZXY`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`ZYX`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`YZX`:this._x=d*l*u+c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u-d*f*p;break;case`XZY`:this._x=d*l*u-c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u+d*f*p;break;default:Sx(`Quaternion: .setFromEuler() encountered an unknown order: `+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],i=t[8],a=t[1],o=t[5],s=t[9],c=t[2],l=t[6],u=t[10],d=n+o+u;if(d>0){let e=.5/Math.sqrt(d+1);this._w=.25/e,this._x=(l-s)*e,this._y=(i-c)*e,this._z=(a-r)*e}else if(n>o&&n>u){let e=2*Math.sqrt(1+n-o-u);this._w=(l-s)/e,this._x=.25*e,this._y=(r+a)/e,this._z=(i+c)/e}else if(o>u){let e=2*Math.sqrt(1+o-n-u);this._w=(i-c)/e,this._x=(r+a)/e,this._y=.25*e,this._z=(s+l)/e}else{let e=2*Math.sqrt(1+u-n-o);this._w=(a-r)/e,this._x=(i+c)/e,this._y=(s+l)/e,this._z=.25*e}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(e5(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x*=e,this._y*=e,this._z*=e,this._w*=e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=t._x,s=t._y,c=t._z,l=t._w;return this._x=n*l+a*o+r*c-i*s,this._y=r*l+a*s+i*o-n*c,this._z=i*l+a*c+n*s-r*o,this._w=a*l-n*o-r*s-i*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,r=-r,i=-i,a=-a,o=-o);let s=1-t;if(o<.9995){let e=Math.acos(o),c=Math.sin(e);s=Math.sin(s*e)/c,t=Math.sin(t*e)/c,this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this._onChangeCallback()}else this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),i=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),i*Math.sin(t),i*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Q=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw Error(`THREE.Vector3: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error(`THREE.Vector3: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(sw.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(sw.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6]*r,this.y=i[1]*t+i[4]*n+i[7]*r,this.z=i[2]*t+i[5]*n+i[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=e.elements,a=1/(i[3]*t+i[7]*n+i[11]*r+i[15]);return this.x=(i[0]*t+i[4]*n+i[8]*r+i[12])*a,this.y=(i[1]*t+i[5]*n+i[9]*r+i[13])*a,this.z=(i[2]*t+i[6]*n+i[10]*r+i[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,i=e.x,a=e.y,o=e.z,s=e.w,c=2*(a*r-o*n),l=2*(o*t-i*r),u=2*(i*n-a*t);return this.x=t+s*c+a*u-o*l,this.y=n+s*l+o*c-i*u,this.z=r+s*u+i*l-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[4]*n+i[8]*r,this.y=i[1]*t+i[5]*n+i[9]*r,this.z=i[2]*t+i[6]*n+i[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=e5(this.x,e.x,t.x),this.y=e5(this.y,e.y,t.y),this.z=e5(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=e5(this.x,e,t),this.y=e5(this.y,e,t),this.z=e5(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(e5(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,i=e.z,a=t.x,o=t.y,s=t.z;return this.x=r*s-i*o,this.y=i*a-n*s,this.z=n*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return ow.copy(this).projectOnVector(e),this.sub(ow)}reflect(e){return this.sub(ow.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(e5(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},ow=new Q,sw=new aw,cw=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,r,i,a,o,s,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c)}set(e,t,n,r,i,a,o,s,c){let l=this.elements;return l[0]=e,l[1]=r,l[2]=o,l[3]=t,l[4]=i,l[5]=s,l[6]=n,l[7]=a,l[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[3],s=n[6],c=n[1],l=n[4],u=n[7],d=n[2],f=n[5],p=n[8],m=r[0],h=r[3],g=r[6],_=r[1],v=r[4],y=r[7],b=r[2],x=r[5],S=r[8];return i[0]=a*m+o*_+s*b,i[3]=a*h+o*v+s*x,i[6]=a*g+o*y+s*S,i[1]=c*m+l*_+u*b,i[4]=c*h+l*v+u*x,i[7]=c*g+l*y+u*S,i[2]=d*m+f*_+p*b,i[5]=d*h+f*v+p*x,i[8]=d*g+f*y+p*S,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8];return t*a*l-t*o*c-n*i*l+n*o*s+r*i*c-r*a*s}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=l*a-o*c,d=o*s-l*i,f=c*i-a*s,p=t*u+n*d+r*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/p;return e[0]=u*m,e[1]=(r*c-l*n)*m,e[2]=(o*n-r*a)*m,e[3]=d*m,e[4]=(l*t-r*s)*m,e[5]=(r*i-o*t)*m,e[6]=f*m,e[7]=(n*s-c*t)*m,e[8]=(a*t-n*i)*m,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,i,a,o){let s=Math.cos(i),c=Math.sin(i);return this.set(n*s,n*c,-n*(s*a+c*o)+a+e,-r*c,r*s,-r*(-c*a+s*o)+o+t,0,0,1),this}scale(e,t){return wx(`Matrix3: .scale() is deprecated. Use .makeScale() instead.`),this.premultiply(lw.makeScale(e,t)),this}rotate(e){return wx(`Matrix3: .rotate() is deprecated. Use .makeRotation() instead.`),this.premultiply(lw.makeRotation(-e)),this}translate(e,t){return wx(`Matrix3: .translate() is deprecated. Use .makeTranslation() instead.`),this.premultiply(lw.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<9;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},lw=new cw,uw=new cw().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),dw=new cw().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715),fw=S5(),mw=class{static getDataURL(e,t=`image/png`){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>`u`)return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{pw===void 0&&(pw=vx(`canvas`)),pw.width=e.width,pw.height=e.height;let t=pw.getContext(`2d`);e instanceof ImageData?t.putImageData(e,0,0):t.drawImage(e,0,0,e.width,e.height),n=pw}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap){let t=vx(`canvas`);t.width=e.width,t.height=e.height;let n=t.getContext(`2d`);n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),i=r.data;for(let e=0;e<i.length;e++)i[e]=C5(i[e]/255)*255;return n.putImageData(r,0,0),t}if(e.data){let t=e.data.slice(0);for(let e=0;e<t.length;e++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[e]=Math.floor(C5(t[e]/255)*255):t[e]=C5(t[e]);return{data:t,width:e.width,height:e.height}}return Sx(`ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied.`),e}},hw=0,gw=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:hw++}),this.uuid=Ex(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<`u`&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<`u`&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t===null?e.set(0,0,0):e.set(t.width||0,t.height||0,t.depth||0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:``},r=this.data;if(r!==null){let e;if(Array.isArray(r)){e=[];for(let t=0,n=r.length;t<n;t++)r[t].isDataTexture?e.push(T5(r[t].image)):e.push(T5(r[t]))}else e=T5(r);n.url=e}return t||(e.images[this.uuid]=n),n}},_w=0,vw=new Q,yw=class e extends TC{constructor(t=e.DEFAULT_IMAGE,n=e.DEFAULT_MAPPING,r=x7,i=x7,a=E7,o=t9,s=_9,c=n9,l=e.DEFAULT_ANISOTROPY,u=``){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:_w++}),this.uuid=Ex(),this.name=``,this.source=new gw(t),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=r,this.wrapT=i,this.magFilter=a,this.minFilter=o,this.anisotropy=l,this.format=s,this.internalFormat=null,this.type=c,this.offset=new iw(0,0),this.repeat=new iw(1,1),this.center=new iw(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new cw,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(vw).x}get height(){return this.source.getSize(vw).y}get depth(){return this.source.getSize(vw).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){Sx(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?Sx(`Texture.setValues(): property '${t}' does not exist.`):r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:`Texture`,generator:`Texture.toJSON`},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:`dispose`})}transformUv(e){if(this.mapping!==300)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case b7:e.x-=Math.floor(e.x);break;case x7:e.x=e.x<0?0:1;break;case S7:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x-=Math.floor(e.x)}if(e.y<0||e.y>1)switch(this.wrapT){case b7:e.y-=Math.floor(e.y);break;case x7:e.y=e.y<0?0:1;break;case S7:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y-=Math.floor(e.y)}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}},yw.DEFAULT_IMAGE=null,yw.DEFAULT_MAPPING=300,yw.DEFAULT_ANISOTROPY=1,bw=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,r=1){this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw Error(`THREE.Vector4: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error(`THREE.Vector4: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w===void 0?1:e.w,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*i,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*i,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*i,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*i,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,r,i,a=.01,o=.1,s=e.elements,c=s[0],l=s[4],u=s[8],d=s[1],f=s[5],p=s[9],m=s[2],h=s[6],g=s[10];if(Math.abs(l-d)<a&&Math.abs(u-m)<a&&Math.abs(p-h)<a){if(Math.abs(l+d)<o&&Math.abs(u+m)<o&&Math.abs(p+h)<o&&Math.abs(c+f+g-3)<o)return this.set(1,0,0,0),this;t=Math.PI;let e=(c+1)/2,s=(f+1)/2,_=(g+1)/2,v=(l+d)/4,y=(u+m)/4,b=(p+h)/4;return e>s&&e>_?e<a?(n=0,i=r=.707106781):(n=Math.sqrt(e),r=v/n,i=y/n):s>_?s<a?(n=.707106781,r=0,i=.707106781):(r=Math.sqrt(s),n=v/r,i=b/r):_<a?(r=n=.707106781,i=0):(i=Math.sqrt(_),n=y/i,r=b/i),this.set(n,r,i,t),this}let _=Math.sqrt((h-p)*(h-p)+(u-m)*(u-m)+(d-l)*(d-l));return Math.abs(_)<.001&&(_=1),this.x=(h-p)/_,this.y=(u-m)/_,this.z=(d-l)/_,this.w=Math.acos((c+f+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=e5(this.x,e.x,t.x),this.y=e5(this.y,e.y,t.y),this.z=e5(this.z,e.z,t.z),this.w=e5(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=e5(this.x,e,t),this.y=e5(this.y,e,t),this.z=e5(this.z,e,t),this.w=e5(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(e5(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},xw=class extends TC{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:E7,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new bw(0,0,e,t),this.scissorTest=!1,this.viewport=new bw(0,0,e,t),this.textures=[];let r=n.count;for(let i=0;i<r;i++)this.textures[i]=new yw({width:e,height:t,depth:n.depth}),this.textures[i].isRenderTargetTexture=!0,this.textures[i].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:E7,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let e=0;e<this.textures.length;e++)this.textures[e].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,i=this.textures.length;r<i;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=n,this.textures[r].isData3DTexture!==!0&&(this.textures[r].isArrayTexture=this.textures[r].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let n=Object.assign({},e.textures[t].image);this.textures[t].source=new gw(n)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null){if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture}else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:`dispose`})}},Sw=class extends xw{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Cw=class extends yw{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=C7,this.minFilter=C7,this.wrapR=x7,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},ww=class extends yw{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=C7,this.minFilter=C7,this.wrapR=x7,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}},Tw=class e{static{this.prototype.isMatrix4=!0}constructor(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h)}set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=r,g[1]=i,g[5]=a,g[9]=o,g[13]=s,g[2]=c,g[6]=l,g[10]=u,g[14]=d,g[3]=f,g[7]=p,g[11]=m,g[15]=h,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new e().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,r=1/Ew.setFromMatrixColumn(e,0).length(),i=1/Ew.setFromMatrixColumn(e,1).length(),a=1/Ew.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*i,t[5]=n[5]*i,t[6]=n[6]*i,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,i=e.z,a=Math.cos(n),o=Math.sin(n),s=Math.cos(r),c=Math.sin(r),l=Math.cos(i),u=Math.sin(i);if(e.order===`XYZ`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=-s*u,t[8]=c,t[1]=n+r*c,t[5]=e-i*c,t[9]=-o*s,t[2]=i-e*c,t[6]=r+n*c,t[10]=a*s}else if(e.order===`YXZ`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e+i*o,t[4]=r*o-n,t[8]=a*c,t[1]=a*u,t[5]=a*l,t[9]=-o,t[2]=n*o-r,t[6]=i+e*o,t[10]=a*s}else if(e.order===`ZXY`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e-i*o,t[4]=-a*u,t[8]=r+n*o,t[1]=n+r*o,t[5]=a*l,t[9]=i-e*o,t[2]=-a*c,t[6]=o,t[10]=a*s}else if(e.order===`ZYX`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=r*c-n,t[8]=e*c+i,t[1]=s*u,t[5]=i*c+e,t[9]=n*c-r,t[2]=-c,t[6]=o*s,t[10]=a*s}else if(e.order===`YZX`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=i-e*u,t[8]=r*u+n,t[1]=u,t[5]=a*l,t[9]=-o*l,t[2]=-c*l,t[6]=n*u+r,t[10]=e-i*u}else if(e.order===`XZY`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=-u,t[8]=c*l,t[1]=e*u+i,t[5]=a*l,t[9]=n*u-r,t[2]=r*u-n,t[6]=o*l,t[10]=i*u+e}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(tT,e,nT)}lookAt(e,t,n){let r=this.elements;return aT.subVectors(e,t),aT.lengthSq()===0&&(aT.z=1),aT.normalize(),rT.crossVectors(n,aT),rT.lengthSq()===0&&(Math.abs(n.z)===1?aT.x+=1e-4:aT.z+=1e-4,aT.normalize(),rT.crossVectors(n,aT)),rT.normalize(),iT.crossVectors(aT,rT),r[0]=rT.x,r[4]=iT.x,r[8]=aT.x,r[1]=rT.y,r[5]=iT.y,r[9]=aT.y,r[2]=rT.z,r[6]=iT.z,r[10]=aT.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[4],s=n[8],c=n[12],l=n[1],u=n[5],d=n[9],f=n[13],p=n[2],m=n[6],h=n[10],g=n[14],_=n[3],v=n[7],y=n[11],b=n[15],x=r[0],S=r[4],C=r[8],w=r[12],T=r[1],E=r[5],D=r[9],O=r[13],k=r[2],A=r[6],j=r[10],ee=r[14],M=r[3],te=r[7],ne=r[11],re=r[15];return i[0]=a*x+o*T+s*k+c*M,i[4]=a*S+o*E+s*A+c*te,i[8]=a*C+o*D+s*j+c*ne,i[12]=a*w+o*O+s*ee+c*re,i[1]=l*x+u*T+d*k+f*M,i[5]=l*S+u*E+d*A+f*te,i[9]=l*C+u*D+d*j+f*ne,i[13]=l*w+u*O+d*ee+f*re,i[2]=p*x+m*T+h*k+g*M,i[6]=p*S+m*E+h*A+g*te,i[10]=p*C+m*D+h*j+g*ne,i[14]=p*w+m*O+h*ee+g*re,i[3]=_*x+v*T+y*k+b*M,i[7]=_*S+v*E+y*A+b*te,i[11]=_*C+v*D+y*j+b*ne,i[15]=_*w+v*O+y*ee+b*re,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[12],a=e[1],o=e[5],s=e[9],c=e[13],l=e[2],u=e[6],d=e[10],f=e[14],p=e[3],m=e[7],h=e[11],g=e[15],_=s*f-c*d,v=o*f-c*u,y=o*d-s*u,b=a*f-c*l,x=a*d-s*l,S=a*u-o*l;return t*(m*_-h*v+g*y)-n*(p*_-h*b+g*x)+r*(p*v-m*b+g*S)-i*(p*y-m*x+h*S)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[1],a=e[5],o=e[9],s=e[2],c=e[6],l=e[10];return t*(a*l-o*c)-n*(i*l-o*s)+r*(i*c-a*s)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=e[9],d=e[10],f=e[11],p=e[12],m=e[13],h=e[14],g=e[15],_=t*o-n*a,v=t*s-r*a,y=t*c-i*a,b=n*s-r*o,x=n*c-i*o,S=r*c-i*s,C=l*m-u*p,w=l*h-d*p,T=l*g-f*p,E=u*h-d*m,D=u*g-f*m,O=d*g-f*h,k=_*O-v*D+y*E+b*T-x*w+S*C;if(k===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/k;return e[0]=(o*O-s*D+c*E)*A,e[1]=(r*D-n*O-i*E)*A,e[2]=(m*S-h*x+g*b)*A,e[3]=(d*x-u*S-f*b)*A,e[4]=(s*T-a*O-c*w)*A,e[5]=(t*O-r*T+i*w)*A,e[6]=(h*y-p*S-g*v)*A,e[7]=(l*S-d*y+f*v)*A,e[8]=(a*D-o*T+c*C)*A,e[9]=(n*T-t*D-i*C)*A,e[10]=(p*x-m*y+g*_)*A,e[11]=(u*y-l*x-f*_)*A,e[12]=(o*w-a*E-s*C)*A,e[13]=(t*E-n*w+r*C)*A,e[14]=(m*v-p*b-h*_)*A,e[15]=(l*b-u*v+d*_)*A,this}scale(e){let t=this.elements,n=e.x,r=e.y,i=e.z;return t[0]*=n,t[4]*=r,t[8]*=i,t[1]*=n,t[5]*=r,t[9]*=i,t[2]*=n,t[6]*=r,t[10]*=i,t[3]*=n,t[7]*=r,t[11]*=i,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),i=1-n,a=e.x,o=e.y,s=e.z,c=i*a,l=i*o;return this.set(c*a+n,c*o-r*s,c*s+r*o,0,c*o+r*s,l*o+n,l*s-r*a,0,c*s-r*o,l*s+r*a,i*s*s+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,i,a){return this.set(1,n,i,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,i=t._x,a=t._y,o=t._z,s=t._w,c=i+i,l=a+a,u=o+o,d=i*c,f=i*l,p=i*u,m=a*l,h=a*u,g=o*u,_=s*c,v=s*l,y=s*u,b=n.x,x=n.y,S=n.z;return r[0]=(1-(m+g))*b,r[1]=(f+y)*b,r[2]=(p-v)*b,r[3]=0,r[4]=(f-y)*x,r[5]=(1-(d+g))*x,r[6]=(h+_)*x,r[7]=0,r[8]=(p+v)*S,r[9]=(h-_)*S,r[10]=(1-(d+m))*S,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let i=this.determinantAffine();if(i===0)return n.set(1,1,1),t.identity(),this;let a=Ew.set(r[0],r[1],r[2]).length(),o=Ew.set(r[4],r[5],r[6]).length(),s=Ew.set(r[8],r[9],r[10]).length();i<0&&(a=-a),eT.copy(this);let c=1/a,l=1/o,u=1/s;return eT.elements[0]*=c,eT.elements[1]*=c,eT.elements[2]*=c,eT.elements[4]*=l,eT.elements[5]*=l,eT.elements[6]*=l,eT.elements[8]*=u,eT.elements[9]*=u,eT.elements[10]*=u,t.setFromRotationMatrix(eT),n.x=a,n.y=o,n.z=s,this}makePerspective(e,t,n,r,i,a,o=xC,s=!1){let c=this.elements,l=2*i/(t-e),u=2*i/(n-r),d=(t+e)/(t-e),f=(n+r)/(n-r),p,m;if(s)p=i/(a-i),m=a*i/(a-i);else if(o===2e3)p=-(a+i)/(a-i),m=-2*a*i/(a-i);else if(o===2001)p=-a/(a-i),m=-a*i/(a-i);else throw Error(`THREE.Matrix4.makePerspective(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,i,a,o=xC,s=!1){let c=this.elements,l=2/(t-e),u=2/(n-r),d=-(t+e)/(t-e),f=-(n+r)/(n-r),p,m;if(s)p=1/(a-i),m=a/(a-i);else if(o===2e3)p=-2/(a-i),m=-(a+i)/(a-i);else if(o===2001)p=-1/(a-i),m=-i/(a-i);else throw Error(`THREE.Matrix4.makeOrthographic(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<16;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Ew=new Q,eT=new Tw,tT=new Q(0,0,0),nT=new Q(1,1,1),rT=new Q,iT=new Q,aT=new Q,oT=new Tw,sT=new aw,cT=class e{constructor(t=0,n=0,r=0,i=e.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=n,this._z=r,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,i=r[0],a=r[4],o=r[8],s=r[1],c=r[5],l=r[9],u=r[2],d=r[6],f=r[10];switch(t){case`XYZ`:this._y=Math.asin(e5(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-l,f),this._z=Math.atan2(-a,i)):(this._x=Math.atan2(d,c),this._z=0);break;case`YXZ`:this._x=Math.asin(-e5(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(s,c)):(this._y=Math.atan2(-u,i),this._z=0);break;case`ZXY`:this._x=Math.asin(e5(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(s,i));break;case`ZYX`:this._y=Math.asin(-e5(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(s,i)):(this._x=0,this._z=Math.atan2(-a,c));break;case`YZX`:this._z=Math.asin(e5(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(-l,c),this._y=Math.atan2(-u,i)):(this._x=0,this._y=Math.atan2(o,f));break;case`XZY`:this._z=Math.asin(-e5(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,i)):(this._x=Math.atan2(-l,f),this._y=0);break;default:Sx(`Euler: .setFromRotationMatrix() encountered an unknown order: `+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return oT.makeRotationFromQuaternion(e),this.setFromRotationMatrix(oT,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return sT.setFromEuler(this),this.setFromQuaternion(sT,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}},cT.DEFAULT_ORDER=`XYZ`,lT=class{constructor(){this.mask=1}set(e){this.mask=1<<e>>>0}enable(e){this.mask|=1<<e}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e}disable(e){this.mask&=~(1<<e)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return!!(this.mask&1<<e)}},uT=0,dT=new Q,fT=new aw,pT=new Tw,mT=new Q,hT=new Q,gT=new Q,_T=new aw,vT=new Q(1,0,0),yT=new Q(0,1,0),bT=new Q(0,0,1),xT={type:`added`},ST={type:`removed`},CT={type:`childadded`,child:null},wT={type:`childremoved`,child:null},TT=class e extends TC{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:uT++}),this.uuid=Ex(),this.name=``,this.type=`Object3D`,this.parent=null,this.children=[],this.up=e.DEFAULT_UP.clone();let t=new Q,n=new cT,r=new aw,i=new Q(1,1,1);n._onChange(function(){r.setFromEuler(n,!1)}),r._onChange(function(){n.setFromQuaternion(r,void 0,!1)}),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new Tw},normalMatrix:{value:new cw}}),this.matrix=new Tw,this.matrixWorld=new Tw,this.matrixAutoUpdate=e.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=e.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new lT,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return fT.setFromAxisAngle(e,t),this.quaternion.multiply(fT),this}rotateOnWorldAxis(e,t){return fT.setFromAxisAngle(e,t),this.quaternion.premultiply(fT),this}rotateX(e){return this.rotateOnAxis(vT,e)}rotateY(e){return this.rotateOnAxis(yT,e)}rotateZ(e){return this.rotateOnAxis(bT,e)}translateOnAxis(e,t){return dT.copy(e).applyQuaternion(this.quaternion),this.position.add(dT.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(vT,e)}translateY(e){return this.translateOnAxis(yT,e)}translateZ(e){return this.translateOnAxis(bT,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(pT.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?mT.copy(e):mT.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),hT.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?pT.lookAt(hT,mT,this.up):pT.lookAt(mT,hT,this.up),this.quaternion.setFromRotationMatrix(pT),r&&(pT.extractRotation(r.matrixWorld),fT.setFromRotationMatrix(pT),this.quaternion.premultiply(fT.invert()))}add(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return e===this?(Cx(`Object3D.add: object can't be added as a child of itself.`,e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(xT),CT.child=e,this.dispatchEvent(CT),CT.child=null):Cx(`Object3D.add: object not an instance of THREE.Object3D.`,e),this)}remove(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.remove(arguments[e]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(ST),wT.child=e,this.dispatchEvent(wT),wT.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),pT.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),pT.multiply(e.parent.matrixWorld)),e.applyMatrix4(pT),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(xT),CT.child=e,this.dispatchEvent(CT),CT.child=null,this}getObjectById(e){return this.getObjectByProperty(`id`,e)}getObjectByName(e){return this.getObjectByProperty(`name`,e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let i=0,a=r.length;i<a;i++)r[i].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(hT,e,gT),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(hT,_T,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,r=e.z,i=this.matrix.elements;i[12]+=t-i[0]*t-i[4]*n-i[8]*r,i[13]+=n-i[1]*t-i[5]*n-i[9]*r,i[14]+=r-i[2]*t-i[6]*n-i[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let e=this.children;for(let t=0,r=e.length;t<r;t++)e[t].updateWorldMatrix(!1,!0,n)}}toJSON(e){let t=e===void 0||typeof e==`string`,n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:`Object`,generator:`Object3D.toJSON`});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(r.type=`InstancedMesh`,r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type=`BatchedMesh`,r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(e=>({...e,boundingBox:e.boundingBox?e.boundingBox.toJSON():void 0,boundingSphere:e.boundingSphere?e.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(e=>({...e})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function i(t,n){return t[n.uuid]===void 0&&(t[n.uuid]=n.toJSON(e)),n.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=i(e.geometries,this.geometry);let t=this.geometry.parameters;if(t!==void 0&&t.shapes!==void 0){let n=t.shapes;if(Array.isArray(n))for(let t=0,r=n.length;t<r;t++){let r=n[t];i(e.shapes,r)}else i(e.shapes,n)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(i(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0){if(Array.isArray(this.material)){let t=[];for(let n=0,r=this.material.length;n<r;n++)t.push(i(e.materials,this.material[n]));r.material=t}else r.material=i(e.materials,this.material)}if(this.children.length>0){r.children=[];for(let t=0;t<this.children.length;t++)r.children.push(this.children[t].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let t=0;t<this.animations.length;t++){let n=this.animations[t];r.animations.push(i(e.animations,n))}}if(t){let t=a(e.geometries),r=a(e.materials),i=a(e.textures),o=a(e.images),s=a(e.shapes),c=a(e.skeletons),l=a(e.animations),u=a(e.nodes);t.length>0&&(n.geometries=t),r.length>0&&(n.materials=r),i.length>0&&(n.textures=i),o.length>0&&(n.images=o),s.length>0&&(n.shapes=s),c.length>0&&(n.skeletons=c),l.length>0&&(n.animations=l),u.length>0&&(n.nodes=u)}return n.object=r,n;function a(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot===null?null:e.pivot.clone(),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let t=0;t<e.children.length;t++){let n=e.children[t];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:`dispose`})}},TT.DEFAULT_UP=new Q(0,1,0),TT.DEFAULT_MATRIX_AUTO_UPDATE=!0,TT.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0,ET=class extends TT{constructor(){super(),this.isGroup=!0,this.type=`Group`}},eE={type:`move`},tE=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ET,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ET,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new Q,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new Q),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ET,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new Q,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new Q,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:`connected`,data:e}),this}disconnect(e){return this.dispatchEvent({type:`disconnected`,data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,i=null,a=null,o=this._targetRay,s=this._grip,c=this._hand;if(e&&t.session.visibilityState!==`visible-blurred`){if(c&&e.hand){a=!0;for(let r of e.hand.values()){let e=t.getJointPose(r,n),i=this._getHandJoint(c,r);e!==null&&(i.matrix.fromArray(e.transform.matrix),i.matrix.decompose(i.position,i.quaternion,i.scale),i.matrixWorldNeedsUpdate=!0,i.jointRadius=e.radius),i.visible=e!==null}let r=c.joints[`index-finger-tip`],i=c.joints[`thumb-tip`],o=r.position.distanceTo(i.position);c.inputState.pinching&&o>.025?(c.inputState.pinching=!1,this.dispatchEvent({type:`pinchend`,handedness:e.handedness,target:this})):!c.inputState.pinching&&o<=.015&&(c.inputState.pinching=!0,this.dispatchEvent({type:`pinchstart`,handedness:e.handedness,target:this}))}else s!==null&&e.gripSpace&&(i=t.getPose(e.gripSpace,n))!==null&&(s.matrix.fromArray(i.transform.matrix),s.matrix.decompose(s.position,s.quaternion,s.scale),s.matrixWorldNeedsUpdate=!0,i.linearVelocity?(s.hasLinearVelocity=!0,s.linearVelocity.copy(i.linearVelocity)):s.hasLinearVelocity=!1,i.angularVelocity?(s.hasAngularVelocity=!0,s.angularVelocity.copy(i.angularVelocity)):s.hasAngularVelocity=!1,s.eventsEnabled&&s.dispatchEvent({type:`gripUpdated`,data:e,target:this}));o!==null&&((r=t.getPose(e.targetRaySpace,n))===null&&i!==null&&(r=i),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(eE)))}return o!==null&&(o.visible=r!==null),s!==null&&(s.visible=i!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new ET;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},nE={aliceblue:0xf0f8ff,antiquewhite:0xfaebd7,aqua:65535,aquamarine:8388564,azure:0xf0ffff,beige:0xf5f5dc,bisque:0xffe4c4,black:0,blanchedalmond:0xffebcd,blue:255,blueviolet:9055202,brown:0xa52a2a,burlywood:0xdeb887,cadetblue:6266528,chartreuse:8388352,chocolate:0xd2691e,coral:0xff7f50,cornflowerblue:6591981,cornsilk:0xfff8dc,crimson:0xdc143c,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:0xb8860b,darkgray:0xa9a9a9,darkgreen:25600,darkgrey:0xa9a9a9,darkkhaki:0xbdb76b,darkmagenta:9109643,darkolivegreen:5597999,darkorange:0xff8c00,darkorchid:0x9932cc,darkred:9109504,darksalmon:0xe9967a,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:0xff1493,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:0xb22222,floralwhite:0xfffaf0,forestgreen:2263842,fuchsia:0xff00ff,gainsboro:0xdcdcdc,ghostwhite:0xf8f8ff,gold:0xffd700,goldenrod:0xdaa520,gray:8421504,green:32768,greenyellow:0xadff2f,grey:8421504,honeydew:0xf0fff0,hotpink:0xff69b4,indianred:0xcd5c5c,indigo:4915330,ivory:0xfffff0,khaki:0xf0e68c,lavender:0xe6e6fa,lavenderblush:0xfff0f5,lawngreen:8190976,lemonchiffon:0xfffacd,lightblue:0xadd8e6,lightcoral:0xf08080,lightcyan:0xe0ffff,lightgoldenrodyellow:0xfafad2,lightgray:0xd3d3d3,lightgreen:9498256,lightgrey:0xd3d3d3,lightpink:0xffb6c1,lightsalmon:0xffa07a,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:0xb0c4de,lightyellow:0xffffe0,lime:65280,limegreen:3329330,linen:0xfaf0e6,magenta:0xff00ff,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:0xba55d3,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:0xc71585,midnightblue:1644912,mintcream:0xf5fffa,mistyrose:0xffe4e1,moccasin:0xffe4b5,navajowhite:0xffdead,navy:128,oldlace:0xfdf5e6,olive:8421376,olivedrab:7048739,orange:0xffa500,orangered:0xff4500,orchid:0xda70d6,palegoldenrod:0xeee8aa,palegreen:0x98fb98,paleturquoise:0xafeeee,palevioletred:0xdb7093,papayawhip:0xffefd5,peachpuff:0xffdab9,peru:0xcd853f,pink:0xffc0cb,plum:0xdda0dd,powderblue:0xb0e0e6,purple:8388736,rebeccapurple:6697881,red:0xff0000,rosybrown:0xbc8f8f,royalblue:4286945,saddlebrown:9127187,salmon:0xfa8072,sandybrown:0xf4a460,seagreen:3050327,seashell:0xfff5ee,sienna:0xa0522d,silver:0xc0c0c0,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:0xfffafa,springgreen:65407,steelblue:4620980,tan:0xd2b48c,teal:32896,thistle:0xd8bfd8,tomato:0xff6347,turquoise:4251856,violet:0xee82ee,wheat:0xf5deb3,white:0xffffff,whitesmoke:0xf5f5f5,yellow:0xffff00,yellowgreen:0x9acd32},rE={h:0,s:0,l:0},iE={h:0,s:0,l:0},aE=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let t=e;t&&t.isColor?this.copy(t):typeof t==`number`?this.setHex(t):typeof t==`string`&&this.setStyle(t)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=hC){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,fw.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=fw.workingColorSpace){return this.r=e,this.g=t,this.b=n,fw.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=fw.workingColorSpace){if(e=t5(e,1),t=e5(t,0,1),n=e5(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,i=2*n-r;this.r=E5(i,r,e+1/3),this.g=E5(i,r,e),this.b=E5(i,r,e-1/3)}return fw.colorSpaceToWorking(this,r),this}setStyle(e,t=hC){function n(t){t!==void 0&&parseFloat(t)<1&&Sx(`Color: Alpha component of `+e+` will be ignored.`)}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let i,a=r[1],o=r[2];switch(a){case`rgb`:case`rgba`:if(i=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(255,parseInt(i[1],10))/255,Math.min(255,parseInt(i[2],10))/255,Math.min(255,parseInt(i[3],10))/255,t);if(i=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(100,parseFloat(i[1]))/100,Math.min(100,parseFloat(i[2]))/100,Math.min(100,parseFloat(i[3]))/100,t);break;case`hsl`:case`hsla`:if(i=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setHSL(parseFloat(i[1])/360,parseFloat(i[2])/100,parseFloat(i[3])/100,t);break;default:Sx(`Color: Unknown color model `+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let n=r[1],i=n.length;if(i===3)return this.setRGB(parseInt(n.charAt(0),16)/15,parseInt(n.charAt(1),16)/15,parseInt(n.charAt(2),16)/15,t);if(i===6)return this.setHex(parseInt(n,16),t);Sx(`Color: Invalid hex color `+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=hC){let n=nE[e.toLowerCase()];return n===void 0?Sx(`Color: Unknown color `+e):this.setHex(n,t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=C5(e.r),this.g=C5(e.g),this.b=C5(e.b),this}copyLinearToSRGB(e){return this.r=w5(e.r),this.g=w5(e.g),this.b=w5(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=hC){return fw.workingToColorSpace(oE.copy(this),e),Math.round(e5(oE.r*255,0,255))*65536+Math.round(e5(oE.g*255,0,255))*256+Math.round(e5(oE.b*255,0,255))}getHexString(e=hC){return(`000000`+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=fw.workingColorSpace){fw.workingToColorSpace(oE.copy(this),t);let n=oE.r,r=oE.g,i=oE.b,a=Math.max(n,r,i),o=Math.min(n,r,i),s,c,l=(o+a)/2;if(o===a)c=s=0;else{let e=a-o;switch(c=l<=.5?e/(a+o):e/(2-a-o),a){case n:s=(r-i)/e+(r<i?6:0);break;case r:s=(i-n)/e+2;break;case i:s=(n-r)/e+4}s/=6}return e.h=s,e.s=c,e.l=l,e}getRGB(e,t=fw.workingColorSpace){return fw.workingToColorSpace(oE.copy(this),t),e.r=oE.r,e.g=oE.g,e.b=oE.b,e}getStyle(e=hC){fw.workingToColorSpace(oE.copy(this),e);let t=oE.r,n=oE.g,r=oE.b;return e===`srgb`?`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`:`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`}offsetHSL(e,t,n){return this.getHSL(rE),this.setHSL(rE.h+e,rE.s+t,rE.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(rE),e.getHSL(iE);let n=i5(rE.h,iE.h,t),r=i5(rE.s,iE.s,t),i=i5(rE.l,iE.l,t);return this.setHSL(n,r,i),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,i=e.elements;return this.r=i[0]*t+i[3]*n+i[6]*r,this.g=i[1]*t+i[4]*n+i[7]*r,this.b=i[2]*t+i[5]*n+i[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},oE=new aE,aE.NAMES=nE,sE=class extends TT{constructor(){super(),this.isScene=!0,this.type=`Scene`,this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new cT,this.environmentIntensity=1,this.environmentRotation=new cT,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background===null?null:e.background.clone(),this.environment=e.environment===null?null:e.environment.clone(),this.fog=e.fog===null?null:e.fog.clone(),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial===null?null:e.overrideMaterial.clone(),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},cE=new Q,lE=new Q,uE=new Q,dE=new Q,fE=new Q,pE=new Q,mE=new Q,hE=new Q,gE=new Q,_E=new Q,vE=new bw,yE=new bw,bE=new bw,xE=class e{constructor(e=new Q,t=new Q,n=new Q){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),cE.subVectors(e,t),r.cross(cE);let i=r.lengthSq();return i>0?r.multiplyScalar(1/Math.sqrt(i)):r.set(0,0,0)}static getBarycoord(e,t,n,r,i){cE.subVectors(r,t),lE.subVectors(n,t),uE.subVectors(e,t);let a=cE.dot(cE),o=cE.dot(lE),s=cE.dot(uE),c=lE.dot(lE),l=lE.dot(uE),u=a*c-o*o;if(u===0)return i.set(0,0,0),null;let d=1/u,f=(c*s-o*l)*d,p=(a*l-o*s)*d;return i.set(1-f-p,p,f)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,dE)!==null&&dE.x>=0&&dE.y>=0&&dE.x+dE.y<=1}static getInterpolation(e,t,n,r,i,a,o,s){return this.getBarycoord(e,t,n,r,dE)===null?(s.x=0,s.y=0,`z`in s&&(s.z=0),`w`in s&&(s.w=0),null):(s.setScalar(0),s.addScaledVector(i,dE.x),s.addScaledVector(a,dE.y),s.addScaledVector(o,dE.z),s)}static getInterpolatedAttribute(e,t,n,r,i,a){return vE.setScalar(0),yE.setScalar(0),bE.setScalar(0),vE.fromBufferAttribute(e,t),yE.fromBufferAttribute(e,n),bE.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(vE,i.x),a.addScaledVector(yE,i.y),a.addScaledVector(bE,i.z),a}static isFrontFacing(e,t,n,r){return cE.subVectors(n,t),lE.subVectors(e,t),cE.cross(lE).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return cE.subVectors(this.c,this.b),lE.subVectors(this.a,this.b),cE.cross(lE).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return e.getNormal(this.a,this.b,this.c,t)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,n){return e.getBarycoord(t,this.a,this.b,this.c,n)}getInterpolation(t,n,r,i,a){return e.getInterpolation(t,this.a,this.b,this.c,n,r,i,a)}containsPoint(t){return e.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return e.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,i=this.c,a,o;fE.subVectors(r,n),pE.subVectors(i,n),hE.subVectors(e,n);let s=fE.dot(hE),c=pE.dot(hE);if(s<=0&&c<=0)return t.copy(n);gE.subVectors(e,r);let l=fE.dot(gE),u=pE.dot(gE);if(l>=0&&u<=l)return t.copy(r);let d=s*u-l*c;if(d<=0&&s>=0&&l<=0&&s-l>0)return a=s/(s-l),t.copy(n).addScaledVector(fE,a);_E.subVectors(e,i);let f=fE.dot(_E),p=pE.dot(_E);if(p>=0&&f<=p)return t.copy(i);let m=f*c-s*p;if(m<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(n).addScaledVector(pE,o);let h=l*p-f*u;if(h<=0&&u-l>=0&&f-p>=0)return mE.subVectors(i,r),o=(u-l)/(u-l+(f-p)),t.copy(r).addScaledVector(mE,o);let g=1/(h+m+d);return a=m*g,o=d*g,t.copy(n).addScaledVector(fE,a).addScaledVector(pE,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},SE=class{constructor(e=new Q(1/0,1/0,1/0),t=new Q(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(wE.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(wE.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=wE.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute(`position`);if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let t=0,n=r.count;t<n;t++)e.isMesh===!0?e.getVertexPosition(t,wE):wE.fromBufferAttribute(r,t),wE.applyMatrix4(e.matrixWorld),this.expandByPoint(wE);else e.boundingBox===void 0?(n.boundingBox===null&&n.computeBoundingBox(),TE.copy(n.boundingBox)):(e.boundingBox===null&&e.computeBoundingBox(),TE.copy(e.boundingBox)),TE.applyMatrix4(e.matrixWorld),this.union(TE)}let r=e.children;for(let e=0,n=r.length;e<n;e++)this.expandByObject(r[e],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,wE),wE.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(aD),oD.subVectors(this.max,aD),EE.subVectors(e.a,aD),eD.subVectors(e.b,aD),tD.subVectors(e.c,aD),nD.subVectors(eD,EE),rD.subVectors(tD,eD),iD.subVectors(EE,tD);let t=[0,-nD.z,nD.y,0,-rD.z,rD.y,0,-iD.z,iD.y,nD.z,0,-nD.x,rD.z,0,-rD.x,iD.z,0,-iD.x,-nD.y,nD.x,0,-rD.y,rD.x,0,-iD.y,iD.x,0];return!e7(t,EE,eD,tD,oD)||(t=[1,0,0,0,1,0,0,0,1],!e7(t,EE,eD,tD,oD))?!1:(sD.crossVectors(nD,rD),t=[sD.x,sD.y,sD.z],e7(t,EE,eD,tD,oD))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,wE).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(wE).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(CE[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),CE[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),CE[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),CE[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),CE[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),CE[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),CE[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),CE[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(CE)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},CE=[new Q,new Q,new Q,new Q,new Q,new Q,new Q,new Q],wE=new Q,TE=new SE,EE=new Q,eD=new Q,tD=new Q,nD=new Q,rD=new Q,iD=new Q,aD=new Q,oD=new Q,sD=new Q,cD=new Q,lD=new Q,uD=new iw,dD=0,fD=class extends TC{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw TypeError(`THREE.BufferAttribute: array should be a Typed Array.`);this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:dD++}),this.name=``,this.array=e,this.itemSize=t,this.count=e===void 0?0:e.length/t,this.normalized=n,this.usage=bC,this.updateRanges=[],this.gpuType=c9,this.version=0,this._normalizationScale=e===void 0?void 0:y5(e)}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,i=this.itemSize;r<i;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)uD.fromBufferAttribute(this,t),uD.applyMatrix3(e),this.setXY(t,uD.x,uD.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)lD.fromBufferAttribute(this,t),lD.applyMatrix3(e),this.setXYZ(t,lD.x,lD.y,lD.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)lD.fromBufferAttribute(this,t),lD.applyMatrix4(e),this.setXYZ(t,lD.x,lD.y,lD.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)lD.fromBufferAttribute(this,t),lD.applyNormalMatrix(e),this.setXYZ(t,lD.x,lD.y,lD.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)lD.fromBufferAttribute(this,t),lD.transformDirection(e),this.setXYZ(t,lD.x,lD.y,lD.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=i,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:`dispose`})}_denormalize(e){let t=this._normalizationScale;return t===void 0?b5(e,this.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?x5(e,this.array):Math.round(e*t)}},pD=class extends fD{constructor(e,t,n){super(new Uint16Array(e),t,n)}},mD=class extends fD{constructor(e,t,n){super(new Uint32Array(e),t,n)}},hD=class extends fD{constructor(e,t,n){super(new Float32Array(e),t,n)}},gD=new SE,_D=new Q,vD=new Q,yD=class{constructor(e=new Q,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t===void 0?gD.setFromPoints(e).getCenter(n):n.copy(t);let r=0;for(let t=0,i=e.length;t<i;t++)r=Math.max(r,n.distanceToSquared(e[t]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius*=e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;_D.subVectors(e,this.center);let t=_D.lengthSq();if(t>this.radius*this.radius){let e=Math.sqrt(t),n=(e-this.radius)*.5;this.center.addScaledVector(_D,n/e),this.radius+=n}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(vD.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(_D.copy(e.center).add(vD)),this.expandByPoint(_D.copy(e.center).sub(vD))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},bD=0,xD=new Tw,SD=new TT,CD=new Q,wD=new SE,TD=new SE,ED=new Q,eO=class e extends TC{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:bD++}),this.uuid=Ex(),this.name=``,this.type=`BufferGeometry`,this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return this.index=Array.isArray(e)?new(gx(e)?mD:pD)(e,1):e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let t=new cw().getNormalMatrix(e);n.applyNormalMatrix(t),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return xD.makeRotationFromQuaternion(e),this.applyMatrix4(xD),this}rotateX(e){return xD.makeRotationX(e),this.applyMatrix4(xD),this}rotateY(e){return xD.makeRotationY(e),this.applyMatrix4(xD),this}rotateZ(e){return xD.makeRotationZ(e),this.applyMatrix4(xD),this}translate(e,t,n){return xD.makeTranslation(e,t,n),this.applyMatrix4(xD),this}scale(e,t,n){return xD.makeScale(e,t,n),this.applyMatrix4(xD),this}lookAt(e){return SD.lookAt(e),SD.updateMatrix(),this.applyMatrix4(SD.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(CD).negate(),this.translate(CD.x,CD.y,CD.z),this}setFromPoints(e){let t=this.getAttribute(`position`);if(t===void 0){let t=[];for(let n=0,r=e.length;n<r;n++){let r=e[n];t.push(r.x,r.y,r.z||0)}this.setAttribute(`position`,new hD(t,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let n=e[r];t.setXYZ(r,n.x,n.y,n.z||0)}e.length>t.count&&Sx(`BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.`),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new SE);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)Cx(`BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.`,this),this.boundingBox.set(new Q(-1/0,-1/0,-1/0),new Q(1/0,1/0,1/0));else{if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];wD.setFromBufferAttribute(n),this.morphTargetsRelative?(ED.addVectors(this.boundingBox.min,wD.min),this.boundingBox.expandByPoint(ED),ED.addVectors(this.boundingBox.max,wD.max),this.boundingBox.expandByPoint(ED)):(this.boundingBox.expandByPoint(wD.min),this.boundingBox.expandByPoint(wD.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Cx(`BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.`,this)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new yD);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)Cx(`BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.`,this),this.boundingSphere.set(new Q,1/0);else if(e){let n=this.boundingSphere.center;if(wD.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];TD.setFromBufferAttribute(n),this.morphTargetsRelative?(ED.addVectors(wD.min,TD.min),wD.expandByPoint(ED),ED.addVectors(wD.max,TD.max),wD.expandByPoint(ED)):(wD.expandByPoint(TD.min),wD.expandByPoint(TD.max))}wD.getCenter(n);let r=0;for(let t=0,i=e.count;t<i;t++)ED.fromBufferAttribute(e,t),r=Math.max(r,n.distanceToSquared(ED));if(t)for(let i=0,a=t.length;i<a;i++){let a=t[i],o=this.morphTargetsRelative;for(let t=0,i=a.count;t<i;t++)ED.fromBufferAttribute(a,t),o&&(CD.fromBufferAttribute(e,t),ED.add(CD)),r=Math.max(r,n.distanceToSquared(ED))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&Cx(`BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.`,this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Cx(`BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)`);return}let n=t.position,r=t.normal,i=t.uv,a=this.getAttribute(`tangent`);(a===void 0||a.count!==n.count)&&(a=new fD(new Float32Array(4*n.count),4),this.setAttribute(`tangent`,a));let o=[],s=[],c=new Uint8Array(n.count);for(let e=0;e<n.count;e++)o[e]=new Q,s[e]=new Q;let l=new Q,u=new Q,d=new Q,f=new iw,p=new iw,m=new iw,h=new Q,g=new Q;function _(e,t,r){c[e]=c[t]=c[r]=1,l.fromBufferAttribute(n,e),u.fromBufferAttribute(n,t),d.fromBufferAttribute(n,r),f.fromBufferAttribute(i,e),p.fromBufferAttribute(i,t),m.fromBufferAttribute(i,r),u.sub(l),d.sub(l),p.sub(f),m.sub(f);let a=1/(p.x*m.y-m.x*p.y);isFinite(a)&&(h.copy(u).multiplyScalar(m.y).addScaledVector(d,-p.y).multiplyScalar(a),g.copy(d).multiplyScalar(p.x).addScaledVector(u,-m.x).multiplyScalar(a),o[e].add(h),o[t].add(h),o[r].add(h),s[e].add(g),s[t].add(g),s[r].add(g))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let t=0,n=v.length;t<n;++t){let n=v[t],r=n.start,i=n.count;for(let t=r,n=r+i;t<n;t+=3)_(e.getX(t+0),e.getX(t+1),e.getX(t+2))}let y=new Q,b=new Q,x=new Q,S=new Q;function C(e){x.fromBufferAttribute(r,e),S.copy(x);let t=o[e];y.copy(t),y.sub(x.multiplyScalar(x.dot(t))).normalize(),b.crossVectors(S,t);let n=b.dot(s[e])<0?-1:1;a.setXYZW(e,y.x,y.y,y.z,n)}for(let e=0,t=n.count;e<t;++e)c[e]&&C(e);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute(`position`);if(t!==void 0){let n=this.getAttribute(`normal`);if(n===void 0||n.count!==t.count)n=new fD(new Float32Array(t.count*3),3),this.setAttribute(`normal`,n);else for(let e=0,t=n.count;e<t;e++)n.setXYZ(e,0,0,0);let r=new Q,i=new Q,a=new Q,o=new Q,s=new Q,c=new Q,l=new Q,u=new Q;if(e)for(let d=0,f=e.count;d<f;d+=3){let f=e.getX(d+0),p=e.getX(d+1),m=e.getX(d+2);r.fromBufferAttribute(t,f),i.fromBufferAttribute(t,p),a.fromBufferAttribute(t,m),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),o.fromBufferAttribute(n,f),s.fromBufferAttribute(n,p),c.fromBufferAttribute(n,m),o.add(l),s.add(l),c.add(l),n.setXYZ(f,o.x,o.y,o.z),n.setXYZ(p,s.x,s.y,s.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let e=0,o=t.count;e<o;e+=3)r.fromBufferAttribute(t,e+0),i.fromBufferAttribute(t,e+1),a.fromBufferAttribute(t,e+2),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),n.setXYZ(e+0,l.x,l.y,l.z),n.setXYZ(e+1,l.x,l.y,l.z),n.setXYZ(e+2,l.x,l.y,l.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)ED.fromBufferAttribute(e,t),ED.normalize(),e.setXYZ(t,ED.x,ED.y,ED.z)}toNonIndexed(){function t(e,t){let n=e.array,r=e.itemSize,i=e.normalized,a=new n.constructor(t.length*r),o=0,s=0;for(let i=0,c=t.length;i<c;i++){o=e.isInterleavedBufferAttribute?t[i]*e.data.stride+e.offset:t[i]*r;for(let e=0;e<r;e++)a[s++]=n[o++]}return new fD(a,r,i)}if(this.index===null)return Sx(`BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed.`),this;let n=new e,r=this.index.array,i=this.attributes;for(let e in i){let a=t(i[e],r);n.setAttribute(e,a)}let a=this.morphAttributes;for(let e in a){let i=[],o=a[e];for(let e=0,n=o.length;e<n;e++){let n=t(o[e],r);i.push(n)}n.morphAttributes[e]=i}n.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let e=0,t=o.length;e<t;e++){let t=o[e];n.addGroup(t.start,t.count,t.materialIndex)}return n}toJSON(){let e={metadata:{version:4.7,type:`BufferGeometry`,generator:`BufferGeometry.toJSON`}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?`BufferGeometry`:this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let t=this.parameters;for(let n in t)t[n]!==void 0&&(e[n]=t[n]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let t in n){let r=n[t];e.data.attributes[t]=r.toJSON(e.data)}let r={},i=!1;for(let t in this.morphAttributes){let n=this.morphAttributes[t],a=[];for(let t=0,r=n.length;t<r;t++){let r=n[t];a.push(r.toJSON(e.data))}a.length>0&&(r[t]=a,i=!0)}i&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let e in r){let n=r[e];this.setAttribute(e,n.clone(t))}let i=e.morphAttributes;for(let e in i){let n=[],r=i[e];for(let e=0,i=r.length;e<i;e++)n.push(r[e].clone(t));this.morphAttributes[e]=n}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let e=0,t=a.length;e<t;e++){let t=a[e];this.addGroup(t.start,t.count,t.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let s=e.boundingSphere;return s!==null&&(this.boundingSphere=s.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:`dispose`})}},tO=new Q,nO=new Q,rO=new cw,iO=class{constructor(e=new Q(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=tO.subVectors(n,t).cross(nO.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let r=e.delta(tO),i=this.normal.dot(r);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/i;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(r,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||rO.getNormalMatrix(e),r=this.coplanarPoint(tO).applyMatrix4(e),i=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(i),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},aO=0,oO=class extends TC{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:aO++}),this.uuid=Ex(),this.name=``,this.type=`Material`,this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new aE(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=yC,this.stencilZFail=yC,this.stencilZPass=yC,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){Sx(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?Sx(`Material: '${t}' is not a property of THREE.${this.type}.`):r&&r.isColor?r.set(n):r&&r.isVector2&&n&&n.isVector2||r&&r.isEuler&&n&&n.isEuler||r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:`Material`,generator:`Material.toJSON`}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(e=>e.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}if(t){let t=r(e.textures),i=r(e.images);t.length>0&&(n.textures=t),i.length>0&&(n.images=i)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new aE().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(e=>new iO().fromJSON(e))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(this.vertexColors=typeof e.vertexColors==`number`?e.vertexColors>0:e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let t=e.normalScale;Array.isArray(t)===!1&&(t=[t,t]),this.normalScale=new iw().fromArray(t)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new iw().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let e=t.length;n=Array(e);for(let r=0;r!==e;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:`dispose`})}set needsUpdate(e){e===!0&&this.version++}},sO=new Q,cO=new Q,lO=new Q,uO=new Q,dO=class{constructor(e=new Q,t=new Q(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,sO)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=sO.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(sO.copy(this.origin).addScaledVector(this.direction,t),sO.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){cO.copy(e).add(t).multiplyScalar(.5),lO.copy(t).sub(e).normalize(),uO.copy(this.origin).sub(cO);let i=e.distanceTo(t)*.5,a=-this.direction.dot(lO),o=uO.dot(this.direction),s=-uO.dot(lO),c=uO.lengthSq(),l=Math.abs(1-a*a),u,d,f,p;if(l>0){if(u=a*s-o,d=a*o-s,p=i*l,u>=0){if(d>=-p){if(d<=p){let e=1/l;u*=e,d*=e,f=u*(u+a*d+2*o)+d*(a*u+d+2*s)+c}else d=i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d=-i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d<=-p?(u=Math.max(0,-(-a*i+o)),d=u>0?-i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c):d<=p?(u=0,d=Math.min(Math.max(-i,-s),i),f=d*(d+2*s)+c):(u=Math.max(0,-(a*i+o)),d=u>0?i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c)}else d=a>0?-i:i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(cO).addScaledVector(lO,d),f}intersectSphere(e,t){if(e.radius<0)return null;sO.subVectors(e.center,this.origin);let n=sO.dot(this.direction),r=sO.dot(sO)-n*n,i=e.radius*e.radius;if(r>i)return null;let a=Math.sqrt(i-r),o=n-a,s=n+a;return s<0?null:o<0?this.at(s,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,i,a,o,s,c=1/this.direction.x,l=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),l>=0?(i=(e.min.y-d.y)*l,a=(e.max.y-d.y)*l):(i=(e.max.y-d.y)*l,a=(e.min.y-d.y)*l),n>a||i>r||((i>n||isNaN(n))&&(n=i),(a<r||isNaN(r))&&(r=a),u>=0?(o=(e.min.z-d.z)*u,s=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,s=(e.min.z-d.z)*u),n>s||o>r)||((o>n||n!==n)&&(n=o),(s<r||r!==r)&&(r=s),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,sO)!==null}intersectTriangle(e,t,n,r,i){let a=this.origin,o=this.direction,s=o.x,c=o.y,l=o.z,u=e.x-a.x,d=e.y-a.y,f=e.z-a.z,p=t.x-a.x,m=t.y-a.y,h=t.z-a.z,g=n.x-a.x,_=n.y-a.y,v=n.z-a.z,y=Math.abs(s),b=Math.abs(c),x=Math.abs(l),S,C,w,T,E,D,O,k,A,j,ee,M;if(y>=b&&y>=x?(w=s,D=u,A=p,M=g,s>=0?(S=c,C=l,T=d,E=f,O=m,k=h,j=_,ee=v):(S=l,C=c,T=f,E=d,O=h,k=m,j=v,ee=_)):b>=x?(w=c,D=d,A=m,M=_,c>=0?(S=l,C=s,T=f,E=u,O=h,k=p,j=v,ee=g):(S=s,C=l,T=u,E=f,O=p,k=h,j=g,ee=v)):(w=l,D=f,A=h,M=v,l>=0?(S=s,C=c,T=u,E=d,O=p,k=m,j=g,ee=_):(S=c,C=s,T=d,E=u,O=m,k=p,j=_,ee=g)),w===0)return null;let te=S/w,ne=C/w,re=1/w,ie=T-te*D,ae=E-ne*D,oe=O-te*A,se=k-ne*A,ce=j-te*M,le=ee-ne*M,ue=ce*se-le*oe,de=ie*le-ae*ce,fe=oe*ae-se*ie;if(r){if(ue<0||de<0||fe<0)return null}else if((ue<0||de<0||fe<0)&&(ue>0||de>0||fe>0))return null;let pe=ue+de+fe;if(pe===0)return null;let me=re*(ue*D+de*A+fe*M);return(pe>0?me<0:me>0)?null:this.at(me/pe,i)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},fO=class extends oO{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type=`MeshBasicMaterial`,this.color=new aE(0xffffff),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new cT,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},pO=new Tw,mO=new dO,hO=new yD,gO=new Q,_O=new Q,vO=new Q,yO=new Q,bO=new Q,xO=new Q,SO=new Q,CO=new Q,wO=class extends TT{constructor(e=new eO,t=new fO){super(),this.isMesh=!0,this.type=`Mesh`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}getVertexPosition(e,t){let n=this.geometry,r=n.attributes.position,i=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(r,e);let o=this.morphTargetInfluences;if(i&&o){xO.set(0,0,0);for(let n=0,r=i.length;n<r;n++){let r=o[n],s=i[n];r!==0&&(bO.fromBufferAttribute(s,e),a?xO.addScaledVector(bO,r):xO.addScaledVector(bO.sub(t),r))}t.add(xO)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.material,i=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),hO.copy(n.boundingSphere),hO.applyMatrix4(i),mO.copy(e.ray).recast(e.near),hO.containsPoint(mO.origin)===!1&&(mO.intersectSphere(hO,gO)===null||mO.origin.distanceToSquared(gO)>(e.far-e.near)**2)||(pO.copy(i).invert(),mO.copy(e.ray).applyMatrix4(pO),(n.boundingBox===null||mO.intersectsBox(n.boundingBox)!==!1)&&this._computeIntersections(e,t,mO)))}_computeIntersections(e,t,n){let r,i=this.geometry,a=this.material,o=i.index,s=i.attributes.position,c=i.attributes.uv,l=i.attributes.uv1,u=i.attributes.normal,d=i.groups,f=i.drawRange;if(o!==null){if(Array.isArray(a))for(let i=0,s=d.length;i<s;i++){let s=d[i],p=a[s.materialIndex],m=Math.max(s.start,f.start),h=Math.min(o.count,Math.min(s.start+s.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=o.getX(i),d=o.getX(i+1),f=o.getX(i+2);(r=n7(this,p,e,n,c,l,u,a,d,f))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=s.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),s=Math.min(o.count,f.start+f.count);for(let d=i,f=s;d<f;d+=3){let i=o.getX(d),s=o.getX(d+1),f=o.getX(d+2);(r=n7(this,a,e,n,c,l,u,i,s,f))&&(r.faceIndex=Math.floor(d/3),t.push(r))}}}else if(s!==void 0){if(Array.isArray(a))for(let i=0,o=d.length;i<o;i++){let o=d[i],p=a[o.materialIndex],m=Math.max(o.start,f.start),h=Math.min(s.count,Math.min(o.start+o.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=i,s=i+1,d=i+2;(r=n7(this,p,e,n,c,l,u,a,s,d))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=o.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),o=Math.min(s.count,f.start+f.count);for(let s=i,d=o;s<d;s+=3){let i=s,o=s+1,d=s+2;(r=n7(this,a,e,n,c,l,u,i,o,d))&&(r.faceIndex=Math.floor(s/3),t.push(r))}}}}},TO=class extends yw{constructor(e=null,t=1,n=1,r,i,a,o,s,c=C7,l=C7,u,d){super(null,a,o,s,c,l,r,i,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},EO=new yD,ek=new iw(.5,.5),tk=new Q,nk=class{constructor(e=new iO,t=new iO,n=new iO,r=new iO,i=new iO,a=new iO){this.planes=[e,t,n,r,i,a]}set(e,t,n,r,i,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(i),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=xC,n=!1){let r=this.planes,i=e.elements,a=i[0],o=i[1],s=i[2],c=i[3],l=i[4],u=i[5],d=i[6],f=i[7],p=i[8],m=i[9],h=i[10],g=i[11],_=i[12],v=i[13],y=i[14],b=i[15];if(r[0].setComponents(c-a,f-l,g-p,b-_).normalize(),r[1].setComponents(c+a,f+l,g+p,b+_).normalize(),r[2].setComponents(c+o,f+u,g+m,b+v).normalize(),r[3].setComponents(c-o,f-u,g-m,b-v).normalize(),n)r[4].setComponents(s,d,h,y).normalize(),r[5].setComponents(c-s,f-d,g-h,b-y).normalize();else if(r[4].setComponents(c-s,f-d,g-h,b-y).normalize(),t===2e3)r[5].setComponents(c+s,f+d,g+h,b+y).normalize();else if(t===2001)r[5].setComponents(s,d,h,y).normalize();else throw Error(`THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: `+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),EO.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),EO.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(EO)}intersectsSprite(e){EO.center.set(0,0,0);let t=ek.distanceTo(e.center);return EO.radius=.7071067811865476+t,EO.applyMatrix4(e.matrixWorld),this.intersectsSphere(EO)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let e=0;e<6;e++)if(t[e].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(tk.x=r.normal.x>0?e.max.x:e.min.x,tk.y=r.normal.y>0?e.max.y:e.min.y,tk.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(tk)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},rk=new Tw,ik=class e{constructor(){this.coordinateSystem=xC,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let e=0;e<t.length;e++){let r=t[e];rk.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[e]===void 0&&(n[e]=new nk),n[e].setFromProjectionMatrix(rk,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new nk),t[r].copy(n[r]);return this._count=e._count,this}clone(){return new e().copy(this)}},ak=class extends oO{constructor(e){super(),this.isLineBasicMaterial=!0,this.type=`LineBasicMaterial`,this.color=new aE(0xffffff),this.map=null,this.linewidth=1,this.linecap=`round`,this.linejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},ok=new Q,sk=new Q,ck=new Tw,lk=new dO,uk=new yD,dk=new Q,fk=new Q,pk=class extends TT{constructor(e=new eO,t=new ak){super(),this.isLine=!0,this.type=`Line`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let e=1,r=t.count;e<r;e++)ok.fromBufferAttribute(t,e-1),sk.fromBufferAttribute(t,e),n[e]=n[e-1],n[e]+=ok.distanceTo(sk);e.setAttribute(`lineDistance`,new hD(n,1))}else Sx(`Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.`);return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.matrixWorld,i=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),uk.copy(n.boundingSphere),uk.applyMatrix4(r),uk.radius+=i,e.ray.intersectsSphere(uk)===!1)return;ck.copy(r).invert(),lk.copy(e.ray).applyMatrix4(ck);let o=i/((this.scale.x+this.scale.y+this.scale.z)/3),s=o*o,c=this.isLineSegments?2:1,l=n.index,u=n.attributes.position;if(l!==null){let n=Math.max(0,a.start),r=Math.min(l.count,a.start+a.count);for(let i=n,a=r-1;i<a;i+=c){let n=l.getX(i),r=l.getX(i+1),a=r7(this,e,lk,s,n,r,i);a&&t.push(a)}if(this.isLineLoop){let i=l.getX(r-1),a=l.getX(n),o=r7(this,e,lk,s,i,a,r-1);o&&t.push(o)}}else{let n=Math.max(0,a.start),r=Math.min(u.count,a.start+a.count);for(let i=n,a=r-1;i<a;i+=c){let n=r7(this,e,lk,s,i,i+1,i);n&&t.push(n)}if(this.isLineLoop){let i=r7(this,e,lk,s,r-1,n,r-1);i&&t.push(i)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}},mk=new Q,hk=new Q,gk=class extends pk{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type=`LineSegments`}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let e=0,r=t.count;e<r;e+=2)mk.fromBufferAttribute(t,e),hk.fromBufferAttribute(t,e+1),n[e]=e===0?0:n[e-1],n[e+1]=n[e]+mk.distanceTo(hk);e.setAttribute(`lineDistance`,new hD(n,1))}else Sx(`LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.`);return this}},_k=class extends yw{constructor(e=[],t=301,n,r,i,a,o,s,c,l){super(e,t,n,r,i,a,o,s,c,l),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},vk=class extends yw{constructor(e,t,n,r,i,a,o,s,c){super(e,t,n,r,i,a,o,s,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},yk=class extends yw{constructor(e,t,n=s9,r,i,a,o=C7,s=C7,c,l=v9,u=1){if(l!==1026&&l!==1027)throw Error(`THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat`);super({width:e,height:t,depth:u},r,i,a,o,s,l,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new gw(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},bk=class extends yk{constructor(e,t=s9,n=301,r,i,a=C7,o=C7,s,c=v9){let l={width:e,height:e,depth:1},u=[l,l,l,l,l,l];super(e,e,t,n,r,i,a,o,s,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},xk=class extends yw{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Sk=class e extends eO{constructor(e=1,t=1,n=1,r=1,i=1,a=1){super(),this.type=`BoxGeometry`,this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:i,depthSegments:a};let o=this;r=Math.floor(r),i=Math.floor(i),a=Math.floor(a);let s=[],c=[],l=[],u=[],d=0,f=0;p(`z`,`y`,`x`,-1,-1,n,t,e,a,i,0),p(`z`,`y`,`x`,1,-1,n,t,-e,a,i,1),p(`x`,`z`,`y`,1,1,e,n,t,r,a,2),p(`x`,`z`,`y`,1,-1,e,n,-t,r,a,3),p(`x`,`y`,`z`,1,-1,e,t,n,r,i,4),p(`x`,`y`,`z`,-1,-1,e,t,-n,r,i,5),this.setIndex(s),this.setAttribute(`position`,new hD(c,3)),this.setAttribute(`normal`,new hD(l,3)),this.setAttribute(`uv`,new hD(u,2));function p(e,t,n,r,i,a,p,m,h,g,_){let v=a/h,y=p/g,b=a/2,x=p/2,S=m/2,C=h+1,w=g+1,T=0,E=0,D=new Q;for(let a=0;a<w;a++){let o=a*y-x;for(let s=0;s<C;s++)D[e]=(s*v-b)*r,D[t]=o*i,D[n]=S,c.push(D.x,D.y,D.z),D[e]=0,D[t]=0,D[n]=m>0?1:-1,l.push(D.x,D.y,D.z),u.push(s/h),u.push(1-a/g),T+=1}for(let e=0;e<g;e++)for(let t=0;t<h;t++){let n=d+t+C*e,r=d+t+C*(e+1),i=d+(t+1)+C*(e+1),a=d+(t+1)+C*e;s.push(n,r,a),s.push(r,i,a),E+=6}o.addGroup(f,E,_),f+=E,d+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},Ck=class e extends eO{constructor(e=1,t=1,n=1,r=1){super(),this.type=`PlaneGeometry`,this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let i=e/2,a=t/2,o=Math.floor(n),s=Math.floor(r),c=o+1,l=s+1,u=e/o,d=t/s,f=[],p=[],m=[],h=[];for(let e=0;e<l;e++){let t=e*d-a;for(let n=0;n<c;n++){let r=n*u-i;p.push(r,-t,0),m.push(0,0,1),h.push(n/o),h.push(1-e/s)}}for(let e=0;e<s;e++)for(let t=0;t<o;t++){let n=t+c*e,r=t+c*(e+1),i=t+1+c*(e+1),a=t+1+c*e;f.push(n,r,a),f.push(r,i,a)}this.setIndex(f),this.setAttribute(`position`,new hD(p,3)),this.setAttribute(`normal`,new hD(m,3)),this.setAttribute(`uv`,new hD(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.widthSegments,t.heightSegments)}},wk={clone:i7,merge:a7},Tk=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Ek=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,eA=class extends oO{constructor(e){super(),this.isShaderMaterial=!0,this.type=`ShaderMaterial`,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Tk,this.fragmentShader=Ek,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=i7(e.uniforms),this.uniformsGroups=s7(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let n in this.uniforms){let r=this.uniforms[n].value;r&&r.isTexture?t.uniforms[n]={type:`t`,value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[n]={type:`c`,value:r.getHex()}:r&&r.isVector2?t.uniforms[n]={type:`v2`,value:r.toArray()}:r&&r.isVector3?t.uniforms[n]={type:`v3`,value:r.toArray()}:r&&r.isVector4?t.uniforms[n]={type:`v4`,value:r.toArray()}:r&&r.isMatrix3?t.uniforms[n]={type:`m3`,value:r.toArray()}:r&&r.isMatrix4?t.uniforms[n]={type:`m4`,value:r.toArray()}:t.uniforms[n]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let e in this.extensions)this.extensions[e]===!0&&(n[e]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let r=e.uniforms[n];switch(this.uniforms[n]={},r.type){case`t`:this.uniforms[n].value=t[r.value]||null;break;case`c`:this.uniforms[n].value=new aE().setHex(r.value);break;case`v2`:this.uniforms[n].value=new iw().fromArray(r.value);break;case`v3`:this.uniforms[n].value=new Q().fromArray(r.value);break;case`v4`:this.uniforms[n].value=new bw().fromArray(r.value);break;case`m3`:this.uniforms[n].value=new cw().fromArray(r.value);break;case`m4`:this.uniforms[n].value=new Tw().fromArray(r.value);break;default:this.uniforms[n].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let t in e.extensions)this.extensions[t]=e.extensions[t];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},tA=class extends eA{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type=`RawShaderMaterial`}},nA=class extends oO{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type=`MeshStandardMaterial`,this.defines={STANDARD:``},this.color=new aE(0xffffff),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new aE(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new iw(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new cT,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:``},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},rA=class extends oO{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type=`MeshDepthMaterial`,this.depthPacking=mC,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},iA=class extends oO{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type=`MeshDistanceMaterial`,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}},aA=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r===void 0?new t.constructor(n):r,this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],i=t[n-1];e:{t:{let a;n:{r:if(!(e<r)){for(let a=n+2;;){if(r===void 0){if(e<i)break r;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(i=r,r=t[++n],e<r)break t}a=t.length;break n}if(!(e>=i)){let o=t[1];e<o&&(n=2,i=o);for(let a=n-2;;){if(i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===a)break;if(r=i,i=t[--n-1],e>=i)break t}a=n,n=0;break n}break e}for(;n<a;){let r=n+a>>>1;e<t[r]?a=r:n=r+1}if(r=t[n],(i=t[n-1])===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,i,r)}return this.interpolate_(n,i,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,i=e*r;for(let e=0;e!==r;++e)t[e]=n[i+e];return t}interpolate_(){throw Error(`THREE.Interpolant: Call to abstract method.`)}intervalChanged_(){}},oA=class extends aA{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:dC,endingEnd:dC}}intervalChanged_(e,t,n){let r=this.parameterPositions,i=e-2,a=e+1,o=r[i],s=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case fC:i=e,o=2*t-n;break;case pC:i=r.length-2,o=t+r[i]-r[i+1];break;default:i=e,o=n}if(s===void 0)switch(this.getSettings_().endingEnd){case fC:a=e,s=2*n-t;break;case pC:a=1,s=n+r[1]-r[0];break;default:a=e-1,s=t}let c=(n-t)*.5,l=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(s-n),this._offsetPrev=i*l,this._offsetNext=a*l}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-t)/(r-t),m=p*p,h=m*p,g=-d*h+2*d*m-d*p,_=(1+d)*h+(-1.5-2*d)*m+(-.5+d)*p+1,v=(-1-f)*h+(1.5+f)*m+.5*p,y=f*h-f*m;for(let e=0;e!==o;++e)i[e]=g*a[l+e]+_*a[c+e]+v*a[s+e]+y*a[u+e];return i}},sA=class extends aA{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=(n-t)/(r-t),u=1-l;for(let e=0;e!==o;++e)i[e]=a[c+e]*u+a[s+e]*l;return i}},cA=class extends aA{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},lA=class extends aA{interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this.inTangents,u=this.outTangents;if(!l||!u){let e=(n-t)/(r-t),l=1-e;for(let t=0;t!==o;++t)i[t]=a[c+t]*l+a[s+t]*e;return i}let d=o*2,f=e-1;for(let p=0;p!==o;++p){let o=a[c+p],m=a[s+p],h=f*d+p*2,g=u[h],_=u[h+1],v=e*d+p*2,y=l[v],b=l[v+1],x=p7(n,t,g,y,r);i[p]=d7(x,o,_,b,m)}return i}},uA=class{constructor(e,t,n,r){if(e===void 0)throw Error(`THREE.KeyframeTrack: track name is undefined`);if(t===void 0||t.length===0)throw Error(`THREE.KeyframeTrack: no keyframes in track named `+e);this.name=e,this.times=l7(t,this.TimeBufferType),this.values=l7(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:l7(e.times,Array),values:l7(e.values,Array)};let t=e.getInterpolation();t!==e.DefaultInterpolation&&(n.interpolation=t),u7(e.settings)&&(n.settings={inTangents:l7(e.settings.inTangents,Array),outTangents:l7(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new cA(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new sA(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new oA(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new lA(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case sC:t=this.InterpolantFactoryMethodDiscrete;break;case cC:t=this.InterpolantFactoryMethodLinear;break;case lC:t=this.InterpolantFactoryMethodSmooth;break;case uC:t=this.InterpolantFactoryMethodBezier}if(t===void 0){let t=`unsupported interpolation for `+this.ValueTypeName+` keyframe track named `+this.name;if(this.createInterpolant===void 0){if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(t)}return Sx(`KeyframeTrack:`,t),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return sC;case this.InterpolantFactoryMethodLinear:return cC;case this.InterpolantFactoryMethodSmooth:return lC;case this.InterpolantFactoryMethodBezier:return uC}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e;u7(this.settings)&&(m7(this.settings.inTangents,e),m7(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e;u7(this.settings)&&(h7(this.settings.inTangents,e),h7(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,r=n.length,i=0,a=r-1;for(;i!==r&&n[i]<e;)++i;for(;a!==-1&&n[a]>t;)--a;if(++a,i!==0||a!==r){i>=a&&(a=Math.max(a,1),i=a-1);let e=this.getValueSize();this.times=n.slice(i,a),this.values=this.values.slice(i*e,a*e)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(Cx(`KeyframeTrack: Invalid value size in track.`,this),e=!1);let n=this.times,r=this.values,i=n.length;i===0&&(Cx(`KeyframeTrack: Track is empty.`,this),e=!1);let a=null;for(let t=0;t!==i;t++){let r=n[t];if(typeof r==`number`&&isNaN(r)){Cx(`KeyframeTrack: Time is not a valid number.`,this,t,r),e=!1;break}if(a!==null&&a>r){Cx(`KeyframeTrack: Out of order keys.`,this,t,r,a),e=!1;break}a=r}if(r!==void 0&&_x(r))for(let t=0,n=r.length;t!==n;++t){let n=r[t];if(isNaN(n)){Cx(`KeyframeTrack: Value is not a valid number.`,this,t,n),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===lC,i=e.length-1,a=1;for(let o=1;o<i;++o){let i=!1,s=e[o];if(s!==e[o+1]&&(o!==1||s!==e[0])){if(r)i=!0;else{let e=o*n,r=e-n,a=e+n;for(let o=0;o!==n;++o){let n=t[e+o];if(n!==t[r+o]||n!==t[a+o]){i=!0;break}}}}if(i){if(o!==a){e[a]=e[o];let r=o*n,i=a*n;for(let e=0;e!==n;++e)t[i+e]=t[r+e]}++a}}if(i>0){e[a]=e[i];for(let e=i*n,r=a*n,o=0;o!==n;++o)t[r+o]=t[e+o];++a}return a===e.length?(this.times=e,this.values=t):(this.times=e.slice(0,a),this.values=t.slice(0,a*n)),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=new this.constructor(this.name,e,t);return n.createInterpolant=this.createInterpolant,u7(this.settings)&&(n.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),n}},uA.prototype.ValueTypeName=``,uA.prototype.TimeBufferType=Float32Array,uA.prototype.ValueBufferType=Float32Array,uA.prototype.DefaultInterpolation=cC,dA=class extends uA{constructor(e,t,n){super(e,t,n)}},dA.prototype.ValueTypeName=`bool`,dA.prototype.ValueBufferType=Array,dA.prototype.DefaultInterpolation=sC,dA.prototype.InterpolantFactoryMethodLinear=void 0,dA.prototype.InterpolantFactoryMethodSmooth=void 0,fA=class extends uA{constructor(e,t,n,r){super(e,t,n,r)}},fA.prototype.ValueTypeName=`color`,pA=class extends uA{constructor(e,t,n,r){super(e,t,n,r)}},pA.prototype.ValueTypeName=`number`,mA=class extends aA{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=(n-t)/(r-t),c=e*o;for(let e=c+o;c!==e;c+=4)aw.slerpFlat(i,0,a,c-o,a,c,s);return i}},hA=class extends uA{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new mA(this.times,this.values,this.getValueSize(),e)}},hA.prototype.ValueTypeName=`quaternion`,hA.prototype.InterpolantFactoryMethodSmooth=void 0,gA=class extends uA{constructor(e,t,n){super(e,t,n)}},gA.prototype.ValueTypeName=`string`,gA.prototype.ValueBufferType=Array,gA.prototype.DefaultInterpolation=sC,gA.prototype.InterpolantFactoryMethodLinear=void 0,gA.prototype.InterpolantFactoryMethodSmooth=void 0,_A=class extends uA{constructor(e,t,n,r){super(e,t,n,r)}},_A.prototype.ValueTypeName=`vector`,vA=class{constructor(e,t,n){let r=this,i=!1,a=0,o=0,s,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(e){o++,i===!1&&r.onStart!==void 0&&r.onStart(e,a,o),i=!0},this.itemEnd=function(e){a++,r.onProgress!==void 0&&r.onProgress(e,a,o),a===o&&(i=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(e){r.onError!==void 0&&r.onError(e)},this.resolveURL=function(e){return e=e.normalize(`NFC`),s?s(e):e},this.setURLModifier=function(e){return s=e,this},this.addHandler=function(e,t){return c.push(e,t),this},this.removeHandler=function(e){let t=c.indexOf(e);return t!==-1&&c.splice(t,2),this},this.getHandler=function(e){for(let t=0,n=c.length;t<n;t+=2){let n=c[t],r=c[t+1];if(n.global&&(n.lastIndex=0),n.test(e))return r}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||=new AbortController,this._abortController}},yA=new vA,bA=class{constructor(e){this.manager=e===void 0?yA:e,this.crossOrigin=`anonymous`,this.withCredentials=!1,this.path=``,this.resourcePath=``,this.requestHeader={},this.priority=`auto`,this.cache=`default`,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(r,i){n.load(e,r,t,i)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}},bA.DEFAULT_MATERIAL_NAME=`__DEFAULT`,xA=class extends TT{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type=`Light`,this.color=new aE(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},SA=class extends xA{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type=`HemisphereLight`,this.position.copy(TT.DEFAULT_UP),this.updateMatrix(),this.groundColor=new aE(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},CA=new Tw,wA=new Q,TA=new Q,EA=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new iw(512,512),this.mapType=n9,this.map=null,this.mapPass=null,this.matrix=new Tw,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new nk,this._frameExtents=new iw(1,1),this._viewportCount=1,this._viewports=[new bw(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;wA.setFromMatrixPosition(e.matrixWorld),t.position.copy(wA),TA.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(TA),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,r){CA.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(CA,e.coordinateSystem,e.reversedDepth);let i=this._frameExtents,a=r?r.z/i.x:1,o=r?r.w/i.y:1,s=r?r.x/i.x:0,c=r?r.y/i.y:0;e.coordinateSystem===2001||e.reversedDepth?t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(CA)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},ej=new Q,tj=new aw,nj=new Q,rj=class extends TT{constructor(){super(),this.isCamera=!0,this.type=`Camera`,this.matrixWorldInverse=new Tw,this.projectionMatrix=new Tw,this.projectionMatrixInverse=new Tw,this.coordinateSystem=xC,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(ej,tj,nj),nj.x===1&&nj.y===1&&nj.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ej,tj,nj.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(ej,tj,nj),nj.x===1&&nj.y===1&&nj.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ej,tj,nj.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},ij=new Q,aj=new iw,oj=new iw,sj=class extends rj{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type=`PerspectiveCamera`,this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=nw*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(tw*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return nw*2*Math.atan(Math.tan(tw*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){ij.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(ij.x,ij.y).multiplyScalar(-e/ij.z),ij.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ij.x,ij.y).multiplyScalar(-e/ij.z)}getViewSize(e,t){return this.getViewBounds(e,aj,oj),t.subVectors(oj,aj)}setViewOffset(e,t,n,r,i,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(tw*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,i=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let e=a.fullWidth,o=a.fullHeight;i+=a.offsetX*r/e,t-=a.offsetY*n/o,r*=a.width/e,n*=a.height/o}let o=this.filmOffset;o!==0&&(i+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(i,i+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},cj=class extends rj{constructor(e=-1,t=1,n=1,r=-1,i=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type=`OrthographicCamera`,this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=i,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,i,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,i=n-e,a=n+e,o=r+t,s=r-t;if(this.view!==null&&this.view.enabled){let e=(this.right-this.left)/this.view.fullWidth/this.zoom,t=(this.top-this.bottom)/this.view.fullHeight/this.zoom;i+=e*this.view.offsetX,a=i+e*this.view.width,o-=t*this.view.offsetY,s=o-t*this.view.height}this.projectionMatrix.makeOrthographic(i,a,o,s,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},lj=class extends EA{constructor(){super(new cj(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},uj=class extends xA{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type=`DirectionalLight`,this.position.copy(TT.DEFAULT_UP),this.updateMatrix(),this.target=new TT,this.shadow=new lj}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}},dj=-90,fj=1,pj=class extends TT{constructor(e,t,n){super(),this.type=`CubeCamera`,this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new sj(dj,fj,e,t);r.layers=this.layers,this.add(r);let i=new sj(dj,fj,e,t);i.layers=this.layers,this.add(i);let a=new sj(dj,fj,e,t);a.layers=this.layers,this.add(a);let o=new sj(dj,fj,e,t);o.layers=this.layers,this.add(o);let s=new sj(dj,fj,e,t);s.layers=this.layers,this.add(s);let c=new sj(dj,fj,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,i,a,o,s]=t;for(let e of t)this.remove(e);if(e===2e3)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),i.up.set(0,0,-1),i.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),s.up.set(0,1,0),s.lookAt(0,0,-1);else if(e===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),i.up.set(0,0,1),i.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),s.up.set(0,-1,0),s.lookAt(0,0,-1);else throw Error(`THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: `+e);for(let e of t)this.add(e),e.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[i,a,o,s,c,l]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let m=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let h=!1;h=e.isWebGLRenderer===!0?e.state.buffers.depth.getReversed():e.reversedDepthBuffer,e.setRenderTarget(n,0,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,i),e.setRenderTarget(n,1,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(n,4,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=m,e.setRenderTarget(n,5,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(u,d,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},mj=class extends sj{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},hj=`\\[\\]\\.:\\/`,gj=RegExp(`[\\[\\]\\.:\\/]`,`g`),_j=`[^\\[\\]\\.:\\/]`,vj=`[^`+hj.replace(`\\.`,``)+`]`,yj=`((?:WC+[\\/:])*)`.replace(`WC`,_j),bj=`(WCOD+)?`.replace(`WCOD`,vj),xj=`(?:\\.(WC+)(?:\\[(.+)\\])?)?`.replace(`WC`,_j),Sj=`\\.(WC+)(?:\\[(.+)\\])?`.replace(`WC`,_j),Cj=RegExp(`^`+yj+bj+xj+Sj+`$`),wj=[`material`,`materials`,`bones`,`map`],Tj=class{constructor(e,t,n){let r=n||Ej.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,i=n.length;r!==i;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Ej=class e{constructor(t,n,r){this.path=n,this.parsedPath=r||e.parseTrackName(n),this.node=e.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,n,r){return t&&t.isAnimationObjectGroup?new e.Composite(t,n,r):new e(t,n,r)}static sanitizeNodeName(e){return e.replace(/\s/g,`_`).replace(gj,``)}static parseTrackName(e){let t=Cj.exec(e);if(t===null)throw Error(`THREE.PropertyBinding: Cannot parse trackName: `+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(`.`);if(r!==void 0&&r!==-1){let e=n.nodeName.substring(r+1);wj.indexOf(e)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=e)}if(n.propertyName===null||n.propertyName.length===0)throw Error(`THREE.PropertyBinding: can not parse propertyName from trackName: `+e);return n}static findNode(e,t){if(t===void 0||t===``||t===`.`||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(e){for(let r=0;r<e.length;r++){let i=e[r];if(i.name===t||i.uuid===t)return i;let a=n(i.children);if(a)return a}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let t=this.node,n=this.parsedPath,r=n.objectName,i=n.propertyName,a=n.propertyIndex;if(t||(t=e.findNode(this.rootNode,n.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Sx(`PropertyBinding: No target node found for track: `+this.path+`.`);return}if(r){let e=n.objectIndex;switch(r){case`materials`:if(!t.material){Cx(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.materials){Cx(`PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.`,this);return}t=t.material.materials;break;case`bones`:if(!t.skeleton){Cx(`PropertyBinding: Can not bind to bones as node does not have a skeleton.`,this);return}t=t.skeleton.bones;for(let n=0;n<t.length;n++)if(t[n].name===e){e=n;break}break;case`map`:if(`map`in t){t=t.map;break}if(!t.material){Cx(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.map){Cx(`PropertyBinding: Can not bind to material.map as node.material does not have a map.`,this);return}t=t.material.map;break;default:if(t[r]===void 0){Cx(`PropertyBinding: Can not bind to objectName of node undefined.`,this);return}t=t[r]}if(e!==void 0){if(t[e]===void 0){Cx(`PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.`,this,t);return}t=t[e]}}let o=t[i];if(o===void 0){Cx(`PropertyBinding: Trying to update property for track: `+n.nodeName+`.`+i+` but it wasn't found.`,t);return}let s=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?s=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(s=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(a!==void 0){if(i===`morphTargetInfluences`){if(!t.geometry){Cx(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.`,this);return}if(!t.geometry.morphAttributes){Cx(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.`,this);return}t.morphTargetDictionary[a]!==void 0&&(a=t.morphTargetDictionary[a])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=a}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][s]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}},Ej.Composite=Tj,Ej.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},Ej.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},Ej.prototype.GetterByBindingType=[Ej.prototype._getValue_direct,Ej.prototype._getValue_array,Ej.prototype._getValue_arrayElement,Ej.prototype._getValue_toArray],Ej.prototype.SetterByBindingTypeAndVersioning=[[Ej.prototype._setValue_direct,Ej.prototype._setValue_direct_setNeedsUpdate,Ej.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ej.prototype._setValue_array,Ej.prototype._setValue_array_setNeedsUpdate,Ej.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ej.prototype._setValue_arrayElement,Ej.prototype._setValue_arrayElement_setNeedsUpdate,Ej.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ej.prototype._setValue_fromArray,Ej.prototype._setValue_fromArray_setNeedsUpdate,Ej.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]],eM=class{constructor(e=1,t=0,n=0){this.radius=e,this.phi=t,this.theta=n}set(e,t,n){return this.radius=e,this.phi=t,this.theta=n,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){let e=1e-6;return this.phi=e5(this.phi,e,Math.PI-e),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,n){return this.radius=Math.sqrt(e*e+t*t+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,n),this.phi=Math.acos(e5(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}},class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,r){let i=this.elements;return i[0]=e,i[2]=t,i[1]=n,i[3]=r,this}},tM=class extends TC{constructor(e,t=null){super(),this.object=e,this.domElement=t,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(e){this.domElement!==null&&this.disconnect(),this.domElement=e}disconnect(){}dispose(){}update(){}},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`register`,{detail:{revision:`187`}})),typeof window<`u`&&(window.__THREE__?Sx(`WARNING: Multiple instances of Three.js being imported.`):window.__THREE__=`187`)}));function rM(){let e=null,t=!1,n=null,r=null;function i(t,a){r=e.requestAnimationFrame(i),n(t,a)}return{start:function(){t!==!0&&n!==null&&e!==null&&(r=e.requestAnimationFrame(i),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(e){n=e},setContext:function(t){e=t}}}function iM(e){let t=new WeakMap;function n(t,n){let r=t.array,i=t.usage,a=r.byteLength,o=e.createBuffer(),s;if(e.bindBuffer(n,o),e.bufferData(n,r,i),t.onUploadCallback(),r instanceof Float32Array)s=e.FLOAT;else if(typeof Float16Array<`u`&&r instanceof Float16Array)s=e.HALF_FLOAT;else if(r instanceof Uint16Array)s=t.isFloat16BufferAttribute?e.HALF_FLOAT:e.UNSIGNED_SHORT;else if(r instanceof Int16Array)s=e.SHORT;else if(r instanceof Uint32Array)s=e.UNSIGNED_INT;else if(r instanceof Int32Array)s=e.INT;else if(r instanceof Int8Array)s=e.BYTE;else if(r instanceof Uint8Array)s=e.UNSIGNED_BYTE;else if(r instanceof Uint8ClampedArray)s=e.UNSIGNED_BYTE;else throw Error(`THREE.WebGLAttributes: Unsupported buffer data format: `+r);return{buffer:o,type:s,bytesPerElement:r.BYTES_PER_ELEMENT,version:t.version,size:a}}function r(t,n,r){let i=n.array,a=n.updateRanges;if(e.bindBuffer(r,t),a.length===0)e.bufferSubData(r,0,i);else{a.sort((e,t)=>e.start-t.start);let t=0;for(let e=1;e<a.length;e++){let n=a[t],r=a[e];r.start<=n.start+n.count+1?n.count=Math.max(n.count,r.start+r.count-n.start):(++t,a[t]=r)}a.length=t+1;for(let t=0,n=a.length;t<n;t++){let n=a[t];e.bufferSubData(r,n.start*i.BYTES_PER_ELEMENT,i,n.start,n.count)}n.clearUpdateRanges()}n.onUploadCallback()}return{get:function(e){return e.isInterleavedBufferAttribute&&(e=e.data),t.get(e)},remove:function(n){n.isInterleavedBufferAttribute&&(n=n.data);let r=t.get(n);r&&(e.deleteBuffer(r.buffer),t.delete(n))},update:function(e,i){if(e.isInterleavedBufferAttribute&&(e=e.data),e.isGLBufferAttribute){let n=t.get(e);(!n||n.version<e.version)&&t.set(e,{buffer:e.buffer,type:e.type,bytesPerElement:e.elementSize,version:e.version});return}let a=t.get(e);if(a===void 0)t.set(e,n(e,i));else if(a.version<e.version){if(a.size!==e.array.byteLength)throw Error(`THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.`);r(a.buffer,e,i),a.version=e.version}}}}function aM(e,t,n,r,i,a){let o=new aE(0),s=i===!0?0:1,c,l,u=null,d=0,f=null;function p(e){let n=e.isScene===!0?e.background:null;if(n&&n.isTexture){let r=e.backgroundBlurriness>0;n=t.get(n,r)}return n}function m(t,r){t.getRGB(eI,c7(e)),n.buffers.color.setClear(eI.r,eI.g,eI.b,r,a)}return{getClearColor:function(){return o},setClearColor:function(e,t=1){o.set(e),s=t,m(o,s)},getClearAlpha:function(){return s},setClearAlpha:function(e){s=e,m(o,s)},render:function(t){let r=!1,i=p(t);i===null?m(o,s):i&&i.isColor&&(m(i,1),r=!0);let c=e.xr.getEnvironmentBlendMode();c===`additive`?n.buffers.color.setClear(0,0,0,1,a):c===`alpha-blend`&&n.buffers.color.setClear(0,0,0,0,a),(e.autoClear||r)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))},addToRenderList:function(t,n){let i=p(n);i&&i.isCubeTexture?(l===void 0&&(l=new wO(new Sk(1,1,1),new eA({name:`BackgroundCubeMaterial`,uniforms:i7(EF.backgroundCube.uniforms),vertexShader:EF.backgroundCube.vertexShader,fragmentShader:EF.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute(`normal`),l.geometry.deleteAttribute(`uv`),l.onBeforeRender=function(e,t,n){this.matrixWorld.copyPosition(n.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(l)),l.material.uniforms.envMap.value=i,l.material.uniforms.backgroundBlurriness.value=n.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(tI.makeRotationFromEuler(n.backgroundRotation)).transpose(),i.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(nI),l.material.toneMapped=fw.getTransfer(i.colorSpace)!==vC,(u!==i||d!==i.version||f!==e.toneMapping)&&(l.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),l.layers.enableAll(),t.unshift(l,l.geometry,l.material,0,0,null)):i&&i.isTexture&&(c===void 0&&(c=new wO(new Ck(2,2),new eA({name:`BackgroundMaterial`,uniforms:i7(EF.background.uniforms),vertexShader:EF.background.vertexShader,fragmentShader:EF.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute(`normal`),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=i,c.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,c.material.toneMapped=fw.getTransfer(i.colorSpace)!==vC,i.matrixAutoUpdate===!0&&i.updateMatrix(),c.material.uniforms.uvTransform.value.copy(i.matrix),(u!==i||d!==i.version||f!==e.toneMapping)&&(c.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),c.layers.enableAll(),t.unshift(c,c.geometry,c.material,0,0,null))},dispose:function(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}}}function oM(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},i=u(null),a=i,o=!1;function s(t){return e.bindVertexArray(t)}function c(t){return e.deleteVertexArray(t)}function l(t,n,i,a){let o=a.wireframe===!0,s=r[n.id];s===void 0&&(s={},r[n.id]=s);let c=t.isInstancedMesh===!0?t.id:0,l=s[c];l===void 0&&(l={},s[c]=l);let d=l[i.id];d===void 0&&(d={},l[i.id]=d);let f=d[o];return f===void 0&&(f=u(e.createVertexArray()),d[o]=f),f}function u(e){let t=[],r=[],i=[];for(let e=0;e<n;e++)t[e]=0,r[e]=0,i[e]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:t,enabledAttributes:r,attributeDivisors:i,object:e,attributes:{},index:null}}function d(e,t,n,r){let i=a.attributes,o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=i[t],r=o[t];if(r===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(r=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(r=e.instanceColor)),n===void 0||n.attribute!==r||r&&n.data!==r.data)return!0;s++}return a.attributesNum!==s||a.index!==r}function f(e,t,n,r){let i={},o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=o[t];n===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(n=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(n=e.instanceColor));let r={};r.attribute=n,n&&n.data&&(r.data=n.data),i[t]=r,s++}a.attributes=i,a.attributesNum=s,a.index=r}function p(){let e=a.newAttributes;for(let t=0,n=e.length;t<n;t++)e[t]=0}function m(e){h(e,0)}function h(t,n){let r=a.newAttributes,i=a.enabledAttributes,o=a.attributeDivisors;r[t]=1,i[t]===0&&(e.enableVertexAttribArray(t),i[t]=1),o[t]!==n&&(e.vertexAttribDivisor(t,n),o[t]=n)}function g(){let t=a.newAttributes,n=a.enabledAttributes;for(let r=0,i=n.length;r<i;r++)n[r]!==t[r]&&(e.disableVertexAttribArray(r),n[r]=0)}function _(t,n,r,i,a,o,s){s===!0?e.vertexAttribIPointer(t,n,r,a,o):e.vertexAttribPointer(t,n,r,i,a,o)}function v(n,r,i,a){p();let o=a.attributes,s=i.getAttributes(),c=r.defaultAttributeValues;for(let r in s){let i=s[r];if(i.location>=0){let s=o[r];if(s===void 0&&(r===`instanceMatrix`&&n.instanceMatrix&&(s=n.instanceMatrix),r===`instanceColor`&&n.instanceColor&&(s=n.instanceColor)),s!==void 0){let r=s.normalized,o=s.itemSize,c=t.get(s);if(c===void 0)continue;let l=c.buffer,u=c.type,d=c.bytesPerElement,f=u===e.INT||u===e.UNSIGNED_INT||s.gpuType===1013;if(s.isInterleavedBufferAttribute){let t=s.data,c=t.isInterleavedBuffer===!0?t.stride:t.itemSize,p=s.offset;if(t.isInstancedInterleavedBuffer||t.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)h(i.location+e,t.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=t.meshPerAttribute*t.count)}else for(let e=0;e<i.locationSize;e++)m(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)_(i.location+e,o/i.locationSize,u,r,c*d,(p+o/i.locationSize*e)*d,f)}else{if(s.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)h(i.location+e,s.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=s.meshPerAttribute*s.count)}else for(let e=0;e<i.locationSize;e++)m(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)_(i.location+e,o/i.locationSize,u,r,o*d,o/i.locationSize*e*d,f)}}else if(c!==void 0){let t=c[r];if(t!==void 0)switch(t.length){case 2:e.vertexAttrib2fv(i.location,t);break;case 3:e.vertexAttrib3fv(i.location,t);break;case 4:e.vertexAttrib4fv(i.location,t);break;default:e.vertexAttrib1fv(i.location,t)}}}}g()}function y(){b(),o=!0,a!==i&&(a=i,s(a.object))}function b(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:function(n,r,i,c,u){let p=!1,m=l(n,c,i,r);a!==m&&(a=m,s(a.object)),(p=d(n,c,i,u))&&f(n,c,i,u),u!==null&&t.update(u,e.ELEMENT_ARRAY_BUFFER),(p||o)&&(o=!1,v(n,r,i,c),u!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(u).buffer))},reset:y,resetDefaultState:b,dispose:function(){y();for(let e in r){let t=r[e];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e]}},releaseStatesOfGeometry:function(e){if(r[e.id]===void 0)return;let t=r[e.id];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e.id]},releaseStatesOfObject:function(e){for(let t in r){let n=r[t],i=e.isInstancedMesh===!0?e.id:0,a=n[i];if(a!==void 0){for(let e in a){let t=a[e];for(let e in t)c(t[e].object),delete t[e];delete a[e]}delete n[i],Object.keys(n).length===0&&delete r[t]}}},releaseStatesOfProgram:function(e){for(let t in r){let n=r[t];for(let t in n){let r=n[t];if(r[e.id]===void 0)continue;let i=r[e.id];for(let e in i)c(i[e].object),delete i[e];delete r[e.id]}}},initAttributes:p,enableAttribute:m,disableUnusedAttributes:g}}function sM(e,t,n){let r;this.setMode=function(e){r=e},this.render=function(t,i){e.drawArrays(r,t,i),n.update(i,r,1)},this.renderInstances=function(t,i,a){a!==0&&(e.drawArraysInstanced(r,t,i,a),n.update(i,r,a))},this.renderMultiDraw=function(e,i,a){if(a===0)return;t.get(`WEBGL_multi_draw`).multiDrawArraysWEBGL(r,e,0,i,0,a);let o=0;for(let e=0;e<a;e++)o+=i[e];n.update(o,r,1)}}function cM(e,t,n,r){let i;function a(t){if(t===`highp`){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return`highp`;t=`mediump`}return t===`mediump`&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?`mediump`:`lowp`}let o=n.precision===void 0?`highp`:n.precision,s=a(o);s!==o&&(Sx(`WebGLRenderer:`,o,`not supported, using`,s,`instead.`),o=s);let c=n.reversedDepthBuffer===!0&&t.has(`EXT_clip_control`),l=n.logarithmicDepthBuffer===!0&&c===!1;n.reversedDepthBuffer===!0&&c===!1&&Sx(`WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.`),n.logarithmicDepthBuffer===!0&&c===!0&&Sx(`WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.`);let u=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),d=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),f=e.getParameter(e.MAX_TEXTURE_SIZE),p=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),m=e.getParameter(e.MAX_VERTEX_ATTRIBS),h=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),g=e.getParameter(e.MAX_VARYING_VECTORS),_=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),v=e.getParameter(e.MAX_SAMPLES),y=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:function(){if(i!==void 0)return i;if(t.has(`EXT_texture_filter_anisotropic`)===!0){let n=t.get(`EXT_texture_filter_anisotropic`);i=e.getParameter(n.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i},getMaxPrecision:a,textureFormatReadable:function(t){return t===1023||r.convert(t)===e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT)},textureTypeReadable:function(n){let i=n===1016&&(t.has(`EXT_color_buffer_half_float`)||t.has(`EXT_color_buffer_float`));return!(n!==1009&&n!==1015&&!i&&r.convert(n)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))},precision:o,logarithmicDepthBuffer:l,reversedDepthBuffer:c,maxTextures:u,maxVertexTextures:d,maxTextureSize:f,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:h,maxVaryings:g,maxFragmentUniforms:_,maxSamples:v,samples:y}}function lM(e){let t=this,n=null,r=0,i=!1,a=!1,o=new iO,s=new cw,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(e,t){let n=e.length!==0||t||r!==0||i;return i=t,r=e.length,n},this.beginShadows=function(){a=!0,l(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(e,t){n=l(e,t,0)},this.setState=function(o,s,u){let d=o.clippingPlanes,f=o.clipIntersection,p=o.clipShadows,m=e.get(o);if(!i||d===null||d.length===0||a&&!p)a?l(null):(c.value!==n&&(c.value=n,c.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0);else{let e=a?0:r,t=e*4,i=m.clippingState||null;c.value=i,i=l(d,s,t,u);for(let e=0;e!==t;++e)i[e]=n[e];m.clippingState=i,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=e}};function l(e,n,r,i){let a=e===null?0:e.length,l=null;if(a!==0){if(l=c.value,i!==!0||l===null){let t=r+a*4,i=n.matrixWorldInverse;s.getNormalMatrix(i),(l===null||l.length<t)&&(l=new Float32Array(t));for(let t=0,n=r;t!==a;++t,n+=4)o.copy(e[t]).applyMatrix4(i,s),o.normal.toArray(l,n),l[n+3]=o.constant}c.value=l,c.needsUpdate=!0}return t.numPlanes=a,t.numIntersection=0,l}}function uM(e,t,n){return new rI(e,{minFilter:t9,generateMipmaps:t,type:l9,colorSpace:gC,depthBuffer:n})}function dM(e,t,n){return new eA({name:e,uniforms:t,vertexShader:TF.cube_vert,fragmentShader:n,side:1,blending:0,depthTest:!1,depthWrite:!1})}function fM(){return dM(`PMREMGGXConvolution`,{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${sI}u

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
	`)}function pM(){return dM(`PMREMGGXIntegration`,{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:cI}},`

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
	`)}function mM(){return dM(`PMREMSphericalGaussianBlur`,{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${oI}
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
	`)}function hM(){return dM(`PMREMEquirectangularToCubemap`,{envMap:{value:null}},`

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
	`)}function gM(){return dM(`PMREMCubemapToCubemap`,{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function _M(e){let t=new WeakMap,n=new WeakMap,r=null;function i(n){if(n&&n.isTexture){let r=n.mapping;if(r===303||r===304){if(t.has(n))return o(t.get(n).texture,n.mapping);{let r=n.image;if(r&&r.height>0){let i=new rI(r.height);return i.fromEquirectangularTexture(e,n),t.set(n,i),n.addEventListener(`dispose`,c),o(i.texture,n.mapping)}return null}}}return n}function a(t){if(t&&t.isTexture&&t.isPMREMTexture!==!0){let i=t.mapping,a=i===303||i===304,o=i===301||i===302;if(a||o){let i=n.get(t),c=i===void 0?0:i.texture.pmremVersion;if(t.isRenderTargetTexture&&t.pmremVersion!==c)return r===null&&(r=new fI(e)),i=a?r.fromEquirectangular(t,i):r.fromCubemap(t,i),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),i.texture;if(i!==void 0)return i.texture;{let c=t.image;return a&&c&&c.height>0||o&&c&&s(c)?(r===null&&(r=new fI(e)),i=a?r.fromEquirectangular(t):r.fromCubemap(t),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),t.addEventListener(`dispose`,l),i.texture):null}}}return t}function o(e,t){return t===303?e.mapping=301:t===304&&(e.mapping=302),e}function s(e){let t=0;for(let n=0;n<6;n++)e[n]!==void 0&&t++;return t===6}function c(e){let n=e.target;n.removeEventListener(`dispose`,c);let r=t.get(n);r!==void 0&&(t.delete(n),r.dispose())}function l(e){let t=e.target;t.removeEventListener(`dispose`,l);let r=n.get(t);r!==void 0&&(n.delete(t),r.dispose())}return{get:function(e,t=!1){return e==null?null:t?a(e):i(e)},dispose:function(){t=new WeakMap,n=new WeakMap,r!==null&&(r.dispose(),r=null)}}}function vM(e){let t={};function n(n){if(t[n]!==void 0)return t[n];let r=e.getExtension(n);return t[n]=r,r}return{has:function(e){return n(e)!==null},init:function(){n(`EXT_color_buffer_float`),n(`WEBGL_clip_cull_distance`),n(`OES_texture_float_linear`),n(`EXT_color_buffer_half_float`),n(`WEBGL_multisampled_render_to_texture`),n(`WEBGL_render_shared_exponent`)},get:function(e){let t=n(e);return t===null&&wx(`WebGLRenderer: `+e+` extension not supported.`),t}}}function yM(e,t,n,r){let i={},a=new WeakMap,o=new FinalizationRegistry(e=>delete i[e]);function s(e){c(e.target)}function c(e){e.index!==null&&t.remove(e.index);for(let n in e.attributes)t.remove(e.attributes[n]);e.removeEventListener(`dispose`,s),delete i[e.id],o.unregister(e);let c=a.get(e);c&&(t.remove(c),a.delete(e)),r.releaseStatesOfGeometry(e),e.isInstancedBufferGeometry===!0&&delete e._maxInstanceCount,n.memory.geometries--}function l(e){let n=e.index,r=e.attributes.position,i=0;if(r===void 0)return;let o=n===null?r.array.length/3-1:n.array.length,s=new(r.count>=65535?mD:pD)(Math.ceil(o/3)*6,1),c=s.array;if(n!==null){let e=n.array;i=n.version;for(let t=0,n=0;t<o;t+=3){let r=e[t+0],i=e[t+1],a=e[t+2];c[n++]=r,c[n++]=i,c[n++]=i,c[n++]=a,c[n++]=a,c[n++]=r}}else{i=r.version;for(let e=0,t=0;e<o;e+=3){let n=e+0,r=e+1,i=e+2;c[t++]=n,c[t++]=r,c[t++]=r,c[t++]=i,c[t++]=i,c[t++]=n}}s.version=i;let l=a.get(e);l&&t.remove(l),a.set(e,s)}return{get:function(e,t){return i[t.id]===void 0&&(t.addEventListener(`dispose`,s),i[t.id]=new WeakRef(t),o.register(t,t.id,t),n.memory.geometries++),t},update:function(n){let r=n.attributes;for(let n in r)t.update(r[n],e.ARRAY_BUFFER)},getWireframeAttribute:function(e){let t=a.get(e);if(t){let n=e.index;n!==null&&t.version<n.version&&l(e)}else l(e);return a.get(e)},dispose:function(){for(let e in i){let t=i[e].deref();t!==void 0&&c(t)}}}}function bM(e,t,n){let r,i,a;this.setMode=function(e){r=e},this.setIndex=function(e){i=e.type,a=e.bytesPerElement},this.render=function(t,o){e.drawElements(r,o,i,t*a),n.update(o,r,1)},this.renderInstances=function(t,o,s){s!==0&&(e.drawElementsInstanced(r,o,i,t*a,s),n.update(o,r,s))},this.renderMultiDraw=function(e,a,o){if(o===0)return;t.get(`WEBGL_multi_draw`).multiDrawElementsWEBGL(r,a,0,i,e,0,o);let s=0;for(let e=0;e<o;e++)s+=a[e];n.update(s,r,1)}}function xM(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};return{memory:t,render:n,programs:null,autoReset:!0,reset:function(){n.calls=0,n.triangles=0,n.points=0,n.lines=0},update:function(t,r,i){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=t/3*i;break;case e.LINES:n.lines+=t/2*i;break;case e.LINE_STRIP:n.lines+=i*(t-1);break;case e.LINE_LOOP:n.lines+=i*t;break;case e.POINTS:n.points+=i*t;break;default:Cx(`WebGLInfo: Unknown draw mode:`,r)}}}}function SM(e,t,n){let r=new WeakMap,i=new bw;return{update:function(a,o,s){let c=a.morphTargetInfluences,l=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=l===void 0?0:l.length,d=r.get(o);if(d===void 0||d.count!==u){d!==void 0&&d.texture.dispose();let e=o.morphAttributes.position!==void 0,n=o.morphAttributes.normal!==void 0,a=o.morphAttributes.color!==void 0,s=o.morphAttributes.position||[],c=o.morphAttributes.normal||[],l=o.morphAttributes.color||[],f=0;e===!0&&(f=1),n===!0&&(f=2),a===!0&&(f=3);let p=o.attributes.position.count*f,m=1;p>t.maxTextureSize&&(m=Math.ceil(p/t.maxTextureSize),p=t.maxTextureSize);let h=new Float32Array(p*m*4*u),g=new Cw(h,p,m,u);g.type=c9,g.needsUpdate=!0;let _=f*4;for(let t=0;t<u;t++){let r=s[t],o=c[t],u=l[t],d=p*m*4*t;for(let t=0;t<r.count;t++){let s=t*_;e===!0&&(i.fromBufferAttribute(r,t),h[d+s+0]=i.x,h[d+s+1]=i.y,h[d+s+2]=i.z,h[d+s+3]=0),n===!0&&(i.fromBufferAttribute(o,t),h[d+s+4]=i.x,h[d+s+5]=i.y,h[d+s+6]=i.z,h[d+s+7]=0),a===!0&&(i.fromBufferAttribute(u,t),h[d+s+8]=i.x,h[d+s+9]=i.y,h[d+s+10]=i.z,h[d+s+11]=u.itemSize===4?i.w:1)}}d={count:u,texture:g,size:new iw(p,m)},r.set(o,d);function v(){g.dispose(),r.delete(o),o.removeEventListener(`dispose`,v)}o.addEventListener(`dispose`,v)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)s.getUniforms().setValue(e,`morphTexture`,a.morphTexture,n);else{let t=0;for(let e=0;e<c.length;e++)t+=c[e];let n=o.morphTargetsRelative?1:1-t;s.getUniforms().setValue(e,`morphTargetBaseInfluence`,n),s.getUniforms().setValue(e,`morphTargetInfluences`,c)}s.getUniforms().setValue(e,`morphTargetsTexture`,d.texture,n),s.getUniforms().setValue(e,`morphTargetsTextureSize`,d.size)}}}function CM(e,t,n,r,i){let a=new WeakMap;function o(e){let t=e.target;t.removeEventListener(`dispose`,o),r.releaseStatesOfObject(t),n.remove(t.instanceMatrix),t.instanceColor!==null&&n.remove(t.instanceColor)}return{update:function(r){let s=i.render.frame,c=r.geometry,l=t.get(r,c);if(a.get(l)!==s&&(t.update(l),a.set(l,s)),r.isInstancedMesh&&(r.hasEventListener(`dispose`,o)===!1&&r.addEventListener(`dispose`,o),a.get(r)!==s&&(n.update(r.instanceMatrix,e.ARRAY_BUFFER),r.instanceColor!==null&&n.update(r.instanceColor,e.ARRAY_BUFFER),a.set(r,s))),r.isSkinnedMesh){let e=r.skeleton;a.get(e)!==s&&(e.update(),a.set(e,s))}return l},dispose:function(){a=new WeakMap}}}function wM(e,t,n,r,i,a){let o=new Sw(t,n,{type:e,depthBuffer:i,stencilBuffer:a,samples:r?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),s=null,c=null,l=null,u=new eO;u.setAttribute(`position`,new hD([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute(`uv`,new hD([0,2,0,0,2,0],2));let d=new tA({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new wO(u,d),p=new cj(-1,1,1,-1,0,1),m=null,h=null,g=!1,_,v=null,y=[],b=!1;this.setSize=function(e,t){o.setSize(e,t),s!==null&&s.setSize(e,t),c!==null&&c.setSize(e,t);for(let n=0;n<y.length;n++){let r=y[n];r.setSize&&r.setSize(e,t)}},this.setEffects=function(e){y=e,b=y.length>0&&y[0].isRenderPass===!0;let t=o.width,n=o.height;y.length>0&&s===null&&(s=new Sw(t,n,{type:l9,depthBuffer:!1,stencilBuffer:!1}),c=new Sw(t,n,{type:l9,depthBuffer:!1,stencilBuffer:!1}));let r=i===!0&&y.some(e=>e.needsDepthTexture===!0);r!==(o.depthTexture!==null)&&(r===!0&&l===null&&(l=new yk(t,n),a===!0&&(l.format=y9,l.type=f9)),o.dispose(),o.depthTexture=r?l:null,o.resolveDepthBuffer=r,o.storeMultisampledDepthBuffer=r);for(let e=0;e<y.length;e++){let i=y[e];i.setSize&&i.setSize(t,n),r&&i.needsDepthTexture===!0&&i.setDepthTexture&&i.setDepthTexture(l)}},this.begin=function(e,t){if(g||e.toneMapping===0&&y.length===0)return!1;if(v=t,t!==null){let e=t.width,n=t.height;(o.width!==e||o.height!==n)&&this.setSize(e,n)}return b===!1&&e.setRenderTarget(o),_=e.toneMapping,e.toneMapping=0,!0},this.hasRenderPass=function(){return b},this.end=function(e,t){e.toneMapping=_,g=!0;let n=o,r=s;for(let i=0;i<y.length;i++){let a=y[i];a.enabled!==!1&&(a.render(e,r,n,t),a.needsSwap!==!1&&(n=r,r=r===s?c:s))}if(m!==e.outputColorSpace||h!==e.toneMapping){m=e.outputColorSpace,h=e.toneMapping,d.defines={},fw.getTransfer(m)===`srgb`&&(d.defines.SRGB_TRANSFER=``);let t=pI[h];t&&(d.defines[t]=``),d.needsUpdate=!0}d.uniforms.tDiffuse.value=n.texture,e.setRenderTarget(v),e.render(f,p),v=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){o.dispose(),s!==null&&s.dispose(),c!==null&&c.dispose(),u.dispose(),d.dispose()}}function TM(e,t,n){let r=e[0];if(r<=0||r>0)return e;let i=t*n,a=bI[i];if(a===void 0&&(a=new Float32Array(i),bI[i]=a),t!==0){r.toArray(a,0);for(let r=1,i=0;r!==t;++r)i+=n,e[r].toArray(a,i)}return a}function EM(e,t){if(e.length!==t.length)return!1;for(let n=0,r=e.length;n<r;n++)if(e[n]!==t[n])return!1;return!0}function eN(e,t){for(let n=0,r=t.length;n<r;n++)e[n]=t[n]}function tN(e,t){let n=xI[t];n===void 0&&(n=new Int32Array(t),xI[t]=n);for(let r=0;r!==t;++r)n[r]=e.allocateTextureUnit();return n}function nN(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function rN(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(EM(n,t))return;e.uniform2fv(this.addr,t),eN(n,t)}}function iN(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(EM(n,t))return;e.uniform3fv(this.addr,t),eN(n,t)}}function aN(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(EM(n,t))return;e.uniform4fv(this.addr,t),eN(n,t)}}function oN(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(EM(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),eN(n,t)}else{if(EM(n,r))return;wI.set(r),e.uniformMatrix2fv(this.addr,!1,wI),eN(n,r)}}function sN(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(EM(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),eN(n,t)}else{if(EM(n,r))return;CI.set(r),e.uniformMatrix3fv(this.addr,!1,CI),eN(n,r)}}function cN(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(EM(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),eN(n,t)}else{if(EM(n,r))return;SI.set(r),e.uniformMatrix4fv(this.addr,!1,SI),eN(n,r)}}function lN(e,t){let n=this.cache;n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function uN(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(EM(n,t))return;e.uniform2iv(this.addr,t),eN(n,t)}}function dN(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(EM(n,t))return;e.uniform3iv(this.addr,t),eN(n,t)}}function fN(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(EM(n,t))return;e.uniform4iv(this.addr,t),eN(n,t)}}function pN(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function mN(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(EM(n,t))return;e.uniform2uiv(this.addr,t),eN(n,t)}}function hN(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(EM(n,t))return;e.uniform3uiv(this.addr,t),eN(n,t)}}function gN(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(EM(n,t))return;e.uniform4uiv(this.addr,t),eN(n,t)}}function _N(e){return e.version===0&&(e.compareFunction=519,e.needsUpdate=!0),e}function vN(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_2D_SHADOW?_N(hI):mI,n.setTexture2D(t||a,i)}function yN(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture3D(t||vI,i)}function bN(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_CUBE_SHADOW?_N(gI):yI,n.setTextureCube(t||a,i)}function xN(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture2DArray(t||_I,i)}function SN(e){switch(e){case 5126:return nN;case 35664:return rN;case 35665:return iN;case 35666:return aN;case 35674:return oN;case 35675:return sN;case 35676:return cN;case 5124:case 35670:return lN;case 35667:case 35671:return uN;case 35668:case 35672:return dN;case 35669:case 35673:return fN;case 5125:return pN;case 36294:return mN;case 36295:return hN;case 36296:return gN;case 35678:case 36198:case 36298:case 36306:case 35682:return vN;case 35679:case 36299:case 36307:return yN;case 35680:case 36300:case 36308:case 36293:return bN;case 36289:case 36303:case 36311:case 36292:return xN}}function CN(e,t){e.uniform1fv(this.addr,t)}function wN(e,t){let n=TM(t,this.size,2);e.uniform2fv(this.addr,n)}function TN(e,t){let n=TM(t,this.size,3);e.uniform3fv(this.addr,n)}function EN(e,t){let n=TM(t,this.size,4);e.uniform4fv(this.addr,n)}function eP(e,t){let n=TM(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function tP(e,t){let n=TM(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function nP(e,t){let n=TM(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function rP(e,t){e.uniform1iv(this.addr,t)}function iP(e,t){e.uniform2iv(this.addr,t)}function aP(e,t){e.uniform3iv(this.addr,t)}function oP(e,t){e.uniform4iv(this.addr,t)}function sP(e,t){e.uniform1uiv(this.addr,t)}function cP(e,t){e.uniform2uiv(this.addr,t)}function lP(e,t){e.uniform3uiv(this.addr,t)}function uP(e,t){e.uniform4uiv(this.addr,t)}function dP(e,t,n){let r=this.cache,i=t.length,a=tN(n,i),o;EM(r,a)||(e.uniform1iv(this.addr,a),eN(r,a)),o=this.type===e.SAMPLER_2D_SHADOW?_N(hI):mI;for(let e=0;e!==i;++e)n.setTexture2D(t[e]||o,a[e])}function fP(e,t,n){let r=this.cache,i=t.length,a=tN(n,i);EM(r,a)||(e.uniform1iv(this.addr,a),eN(r,a));for(let e=0;e!==i;++e)n.setTexture3D(t[e]||vI,a[e])}function pP(e,t,n){let r=this.cache,i=t.length,a=tN(n,i),o;EM(r,a)||(e.uniform1iv(this.addr,a),eN(r,a)),o=this.type===e.SAMPLER_CUBE_SHADOW?_N(gI):yI;for(let e=0;e!==i;++e)n.setTextureCube(t[e]||o,a[e])}function mP(e,t,n){let r=this.cache,i=t.length,a=tN(n,i);EM(r,a)||(e.uniform1iv(this.addr,a),eN(r,a));for(let e=0;e!==i;++e)n.setTexture2DArray(t[e]||_I,a[e])}function hP(e){switch(e){case 5126:return CN;case 35664:return wN;case 35665:return TN;case 35666:return EN;case 35674:return eP;case 35675:return tP;case 35676:return nP;case 5124:case 35670:return rP;case 35667:case 35671:return iP;case 35668:case 35672:return aP;case 35669:case 35673:return oP;case 5125:return sP;case 36294:return cP;case 36295:return lP;case 36296:return uP;case 35678:case 36198:case 36298:case 36306:case 35682:return dP;case 35679:case 36299:case 36307:return fP;case 35680:case 36300:case 36308:case 36293:return pP;case 36289:case 36303:case 36311:case 36292:return mP}}function gP(e,t){e.seq.push(t),e.map[t.id]=t}function _P(e,t,n){let r=e.name,i=r.length;for(tL.lastIndex=0;;){let a=tL.exec(r),o=tL.lastIndex,s=a[1],c=a[2]===`]`,l=a[3];if(c&&(s|=0),l===void 0||l===`[`&&o+2===i){gP(n,l===void 0?new TI(s,e,t):new EI(s,e,t));break}{let e=n.map[s];e===void 0&&(e=new eL(s),gP(n,e)),n=e}}}function vP(e,t,n){let r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),r}function yP(e,t){let n=e.split(`
`),r=[],i=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let e=i;e<a;e++){let i=e+1;r.push(`${i===t?`>`:` `} ${i}: ${n[e]}`)}return r.join(`
`)}function bP(e){fw._getMatrix(aL,fw.workingColorSpace,e);let t=`mat3( ${aL.elements.map(e=>e.toFixed(4))} )`;switch(fw.getTransfer(e)){case _C:return[t,`LinearTransferOETF`];case vC:return[t,`sRGBTransferOETF`];default:return Sx(`WebGLProgram: Unsupported color space: `,e),[t,`LinearTransferOETF`]}}function xP(e,t,n){let r=e.getShaderParameter(t,e.COMPILE_STATUS),i=(e.getShaderInfoLog(t)||``).trim();if(r&&i===``)return``;let a=/ERROR: 0:(\d+)/.exec(i);if(a){let r=parseInt(a[1]);return n.toUpperCase()+`

`+i+`

`+yP(e.getShaderSource(t),r)}return i}function SP(e){let t=[];for(let n in e){let r=e[n];r!==!1&&t.push(`#define `+n+` `+r)}return t.join(`
`)}function CP(e,t){let n={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let i=0;i<r;i++){let r=e.getActiveAttrib(t,i),a=r.name,o=1;r.type===e.FLOAT_MAT2&&(o=2),r.type===e.FLOAT_MAT3&&(o=3),r.type===e.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}function wP(e){return e!==``}function TP(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function EP(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}function eF(e){return e.replace(cL,tF)}function tF(e,t){let n=TF[t];if(n===void 0)throw Error(`THREE.WebGLProgram: Can not resolve #include <`+t+`>`);return eF(n)}function nF(e){return e.replace(lL,rF)}function rF(e,t,n,r){let i=``;for(let e=parseInt(t);e<parseInt(n);e++)i+=r.replace(/\[\s*i\s*\]/g,`[ `+e+` ]`).replace(/UNROLLED_LOOP_INDEX/g,e);return i}function iF(e){let t=`precision ${e.precision} float;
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
#define LOW_PRECISION`),t}function aF(e,t,n,r){let i=e.getContext(),a=n.defines,o=n.vertexShader,s=n.fragmentShader,c=function(e){return uL[e.shadowMapType]||`SHADOWMAP_TYPE_BASIC`}(n),l=n.envMapPMREM===!0?`ENVMAP_TYPE_PMREM`:`ENVMAP_TYPE_CUBE`,u=n.envMap===!1?`ENVMAP_MODE_REFLECTION`:dL[n.envMapMode]||`ENVMAP_MODE_REFLECTION`,d=n.envMap===!1?`ENVMAP_BLENDING_NONE`:fL[n.combine]||`ENVMAP_BLENDING_NONE`,f=[n.extensionClipCullDistance?`#extension GL_ANGLE_clip_cull_distance : require`:``,n.extensionMultiDraw?`#extension GL_ANGLE_multi_draw : require`:``].filter(wP).join(`
`),p=SP(a),m=i.createProgram(),h,g,_=n.glslVersion?`#version `+n.glslVersion+`
`:``;n.isRawShaderMaterial?((h=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(wP).join(`
`)).length>0&&(h+=`
`),(g=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(wP).join(`
`)).length>0&&(g+=`
`)):(h=[iF(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.extensionClipCullDistance?`#define USE_CLIP_DISTANCE`:``,n.batching?`#define USE_BATCHING`:``,n.batchingColor?`#define USE_BATCHING_COLOR`:``,n.instancing?`#define USE_INSTANCING`:``,n.instancingColor?`#define USE_INSTANCING_COLOR`:``,n.instancingMorph?`#define USE_INSTANCING_MORPH`:``,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.map?`#define USE_MAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+u:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.displacementMap?`#define USE_DISPLACEMENTMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.mapUv?`#define MAP_UV `+n.mapUv:``,n.alphaMapUv?`#define ALPHAMAP_UV `+n.alphaMapUv:``,n.lightMapUv?`#define LIGHTMAP_UV `+n.lightMapUv:``,n.aoMapUv?`#define AOMAP_UV `+n.aoMapUv:``,n.emissiveMapUv?`#define EMISSIVEMAP_UV `+n.emissiveMapUv:``,n.bumpMapUv?`#define BUMPMAP_UV `+n.bumpMapUv:``,n.normalMapUv?`#define NORMALMAP_UV `+n.normalMapUv:``,n.displacementMapUv?`#define DISPLACEMENTMAP_UV `+n.displacementMapUv:``,n.metalnessMapUv?`#define METALNESSMAP_UV `+n.metalnessMapUv:``,n.roughnessMapUv?`#define ROUGHNESSMAP_UV `+n.roughnessMapUv:``,n.anisotropyMapUv?`#define ANISOTROPYMAP_UV `+n.anisotropyMapUv:``,n.clearcoatMapUv?`#define CLEARCOATMAP_UV `+n.clearcoatMapUv:``,n.clearcoatNormalMapUv?`#define CLEARCOAT_NORMALMAP_UV `+n.clearcoatNormalMapUv:``,n.clearcoatRoughnessMapUv?`#define CLEARCOAT_ROUGHNESSMAP_UV `+n.clearcoatRoughnessMapUv:``,n.diffuseRoughnessMapUv?`#define DIFFUSE_ROUGHNESSMAP_UV `+n.diffuseRoughnessMapUv:``,n.iridescenceMapUv?`#define IRIDESCENCEMAP_UV `+n.iridescenceMapUv:``,n.iridescenceThicknessMapUv?`#define IRIDESCENCE_THICKNESSMAP_UV `+n.iridescenceThicknessMapUv:``,n.sheenColorMapUv?`#define SHEEN_COLORMAP_UV `+n.sheenColorMapUv:``,n.sheenRoughnessMapUv?`#define SHEEN_ROUGHNESSMAP_UV `+n.sheenRoughnessMapUv:``,n.specularMapUv?`#define SPECULARMAP_UV `+n.specularMapUv:``,n.specularColorMapUv?`#define SPECULAR_COLORMAP_UV `+n.specularColorMapUv:``,n.specularIntensityMapUv?`#define SPECULAR_INTENSITYMAP_UV `+n.specularIntensityMapUv:``,n.transmissionMapUv?`#define TRANSMISSIONMAP_UV `+n.transmissionMapUv:``,n.thicknessMapUv?`#define THICKNESSMAP_UV `+n.thicknessMapUv:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexNormals?`#define HAS_NORMAL`:``,n.vertexColors?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.flatShading?`#define FLAT_SHADED`:``,n.skinning?`#define USE_SKINNING`:``,n.morphTargets?`#define USE_MORPHTARGETS`:``,n.morphNormals&&n.flatShading===!1?`#define USE_MORPHNORMALS`:``,n.morphColors?`#define USE_MORPHCOLORS`:``,n.morphTargetsCount>0?`#define MORPHTARGETS_TEXTURE_STRIDE `+n.morphTextureStride:``,n.morphTargetsCount>0?`#define MORPHTARGETS_COUNT `+n.morphTargetsCount:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.sizeAttenuation?`#define USE_SIZEATTENUATION`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 modelMatrix;`,`uniform mat4 modelViewMatrix;`,`uniform mat4 projectionMatrix;`,`uniform mat4 viewMatrix;`,`uniform mat3 normalMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,`#ifdef USE_INSTANCING`,`	attribute mat4 instanceMatrix;`,`#endif`,`#ifdef USE_INSTANCING_COLOR`,`	attribute vec3 instanceColor;`,`#endif`,`#ifdef USE_INSTANCING_MORPH`,`	uniform sampler2D morphTexture;`,`#endif`,`attribute vec3 position;`,`attribute vec3 normal;`,`attribute vec2 uv;`,`#ifdef USE_UV1`,`	attribute vec2 uv1;`,`#endif`,`#ifdef USE_UV2`,`	attribute vec2 uv2;`,`#endif`,`#ifdef USE_UV3`,`	attribute vec2 uv3;`,`#endif`,`#ifdef USE_TANGENT`,`	attribute vec4 tangent;`,`#endif`,`#if defined( USE_COLOR_ALPHA )`,`	attribute vec4 color;`,`#elif defined( USE_COLOR )`,`	attribute vec3 color;`,`#endif`,`#ifdef USE_SKINNING`,`	attribute vec4 skinIndex;`,`	attribute vec4 skinWeight;`,`#endif`,`
`].filter(wP).join(`
`),g=[iF(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.alphaToCoverage?`#define ALPHA_TO_COVERAGE`:``,n.map?`#define USE_MAP`:``,n.matcap?`#define USE_MATCAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+l:``,n.envMap?`#define `+u:``,n.envMap?`#define `+d:``,n.envMapPMREM?`#define ENVMAP_MAX_LOD `+n.envMapMaxLod+`.0`:``,n.envMapPMREM?`#define ENVMAP_SIZE `+n.envMapSize+`.0`:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.packedNormalMap?`#define USE_PACKED_NORMALMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoat?`#define USE_CLEARCOAT`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughness?`#define USE_DIFFUSE_ROUGHNESS`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.dispersion?`#define USE_DISPERSION`:``,n.retroreflection?`#define USE_RETROREFLECTION`:``,n.iridescence?`#define USE_IRIDESCENCE`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaTest?`#define USE_ALPHATEST`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.sheen?`#define USE_SHEEN`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors||n.instancingColor?`#define USE_COLOR`:``,n.vertexAlphas||n.batchingColor?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.gradientMap?`#define USE_GRADIENTMAP`:``,n.flatShading?`#define FLAT_SHADED`:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.premultipliedAlpha?`#define PREMULTIPLIED_ALPHA`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.decodeVideoTexture?`#define DECODE_VIDEO_TEXTURE`:``,n.decodeVideoTextureEmissive?`#define DECODE_VIDEO_TEXTURE_EMISSIVE`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 viewMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,n.toneMapping===0?``:`#define TONE_MAPPING`,n.toneMapping===0?``:TF.tonemapping_pars_fragment,n.toneMapping===0?``:function(e,t){let n=oL[t];return n===void 0?(Sx(`WebGLProgram: Unsupported toneMapping:`,t),`vec3 toneMapping( vec3 color ) { return LinearToneMapping( color ); }`):`vec3 toneMapping( vec3 color ) { return `+n+`ToneMapping( color ); }`}(`toneMapping`,n.toneMapping),n.dithering?`#define DITHERING`:``,n.opaque?`#define OPAQUE`:``,TF.colorspace_pars_fragment,function(e,t){let n=bP(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,`}`].join(`
`)}(`linearToOutputTexel`,n.outputColorSpace),(fw.getLuminanceCoefficients(sL),[`float luminance( const in vec3 rgb ) {`,`	const vec3 weights = vec3( ${sL.x.toFixed(4)}, ${sL.y.toFixed(4)}, ${sL.z.toFixed(4)} );`,`	return dot( weights, rgb );`,`}`].join(`
`)),n.useDepthPacking?`#define DEPTH_PACKING `+n.depthPacking:``,`
`].filter(wP).join(`
`)),o=eF(o),o=TP(o,n),o=EP(o,n),s=eF(s),s=TP(s,n),s=EP(s,n),o=nF(o),s=nF(s),n.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,h=[f,`#define attribute in`,`#define varying out`,`#define texture2D texture`].join(`
`)+`
`+h,g=[`#define varying in`,n.glslVersion===`300 es`?``:`layout(location = 0) out highp vec4 pc_fragColor;`,n.glslVersion===`300 es`?``:`#define gl_FragColor pc_fragColor`,`#define gl_FragDepthEXT gl_FragDepth`,`#define texture2D texture`,`#define textureCube texture`,`#define texture2DProj textureProj`,`#define texture2DLodEXT textureLod`,`#define texture2DProjLodEXT textureProjLod`,`#define textureCubeLodEXT textureLod`,`#define texture2DGradEXT textureGrad`,`#define texture2DProjGradEXT textureProjGrad`,`#define textureCubeGradEXT textureGrad`].join(`
`)+`
`+g);let v=_+h+o,y=_+g+s,b=vP(i,i.VERTEX_SHADER,v),x=vP(i,i.FRAGMENT_SHADER,y);i.attachShader(m,b),i.attachShader(m,x),n.index0AttributeName===void 0?n.hasPositionAttribute===!0&&i.bindAttribLocation(m,0,`position`):i.bindAttribLocation(m,0,n.index0AttributeName),i.linkProgram(m);function S(t){if(e.debug.checkShaderErrors){let n=i.getProgramInfoLog(m)||``,r=i.getShaderInfoLog(b)||``,a=i.getShaderInfoLog(x)||``,o=n.trim(),s=r.trim(),c=a.trim(),l=!0,u=!0;if(i.getProgramParameter(m,i.LINK_STATUS)===!1){if(l=!1,typeof e.debug.onShaderError==`function`)e.debug.onShaderError(i,m,b,x);else{let e=xP(i,b,`vertex`),n=xP(i,x,`fragment`);Cx(`WebGLProgram: Shader Error `+i.getError()+` - VALIDATE_STATUS `+i.getProgramParameter(m,i.VALIDATE_STATUS)+`

Material Name: `+t.name+`
Material Type: `+t.type+`

Program Info Log: `+o+`
`+e+`
`+n)}}else o===``?(s===``||c===``)&&(u=!1):Sx(`WebGLProgram: Program Info Log:`,o);u&&(t.diagnostics={runnable:l,programLog:o,vertexShader:{log:s,prefix:h},fragmentShader:{log:c,prefix:g}})}i.deleteShader(b),i.deleteShader(x),C=new nL(i,m),w=CP(i,m)}let C;this.getUniforms=function(){return C===void 0&&S(this),C};let w;this.getAttributes=function(){return w===void 0&&S(this),w};let T=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=i.getProgramParameter(m,rL)),T},this.destroy=function(){r.releaseStatesOfProgram(this),i.deleteProgram(m),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=iL++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=b,this.fragmentShader=x,this}function oF(e,t,n,r,i,a){let o=new lT,s=new mL,c=new Set,l=[],u=new Map,d=r.logarithmicDepthBuffer,f={MeshDepthMaterial:`depth`,MeshDistanceMaterial:`distance`,MeshNormalMaterial:`normal`,MeshBasicMaterial:`basic`,MeshLambertMaterial:`lambert`,MeshPhongMaterial:`phong`,MeshToonMaterial:`toon`,MeshStandardMaterial:`physical`,MeshPhysicalMaterial:`physical`,MeshMatcapMaterial:`matcap`,LineBasicMaterial:`basic`,LineDashedMaterial:`dashed`,PointsMaterial:`points`,ShadowMaterial:`shadow`,SpriteMaterial:`sprite`};function p(e){return c.add(e),e===0?`uv`:`uv${e}`}function m(e,t){e.push(t.precision),e.push(t.outputColorSpace),e.push(t.envMapMode),e.push(t.envMapPMREM),e.push(t.envMapMaxLod),e.push(t.envMapSize),e.push(t.mapUv),e.push(t.alphaMapUv),e.push(t.lightMapUv),e.push(t.aoMapUv),e.push(t.bumpMapUv),e.push(t.normalMapUv),e.push(t.displacementMapUv),e.push(t.emissiveMapUv),e.push(t.metalnessMapUv),e.push(t.roughnessMapUv),e.push(t.anisotropyMapUv),e.push(t.clearcoatMapUv),e.push(t.clearcoatNormalMapUv),e.push(t.clearcoatRoughnessMapUv),e.push(t.diffuseRoughnessMapUv),e.push(t.iridescenceMapUv),e.push(t.iridescenceThicknessMapUv),e.push(t.sheenColorMapUv),e.push(t.sheenRoughnessMapUv),e.push(t.specularMapUv),e.push(t.specularColorMapUv),e.push(t.specularIntensityMapUv),e.push(t.transmissionMapUv),e.push(t.thicknessMapUv),e.push(t.combine),e.push(t.fogExp2),e.push(t.sizeAttenuation),e.push(t.morphTargetsCount),e.push(t.numSunLights),e.push(t.numDirLights),e.push(t.numPointLights),e.push(t.numSpotLights),e.push(t.numSpotLightMaps),e.push(t.numHemiLights),e.push(t.numRectAreaLights),e.push(t.numSunLightShadows),e.push(t.numDirLightShadows),e.push(t.numPointLightShadows),e.push(t.numSpotLightShadows),e.push(t.numSpotLightShadowsWithMaps),e.push(t.numLightProbes),e.push(t.numLightProbeGrids),e.push(t.shadowMapType),e.push(t.toneMapping),e.push(t.numClippingPlanes),e.push(t.numClipIntersection),e.push(t.depthPacking)}function h(e,t){o.disableAll(),t.instancing&&o.enable(0),t.instancingColor&&o.enable(1),t.instancingMorph&&o.enable(2),t.matcap&&o.enable(3),t.envMap&&o.enable(4),t.normalMapObjectSpace&&o.enable(5),t.normalMapTangentSpace&&o.enable(6),t.clearcoat&&o.enable(7),t.iridescence&&o.enable(8),t.alphaTest&&o.enable(9),t.vertexColors&&o.enable(10),t.vertexAlphas&&o.enable(11),t.vertexUv1s&&o.enable(12),t.vertexUv2s&&o.enable(13),t.vertexUv3s&&o.enable(14),t.vertexTangents&&o.enable(15),t.anisotropy&&o.enable(16),t.alphaHash&&o.enable(17),t.batching&&o.enable(18),t.dispersion&&o.enable(19),t.retroreflection&&o.enable(24),t.diffuseRoughness&&o.enable(25),t.batchingColor&&o.enable(20),t.gradientMap&&o.enable(21),t.packedNormalMap&&o.enable(22),t.vertexNormals&&o.enable(23),e.push(o.mask),o.disableAll(),t.fog&&o.enable(0),t.useFog&&o.enable(1),t.flatShading&&o.enable(2),t.logarithmicDepthBuffer&&o.enable(3),t.reversedDepthBuffer&&o.enable(4),t.skinning&&o.enable(5),t.morphTargets&&o.enable(6),t.morphNormals&&o.enable(7),t.morphColors&&o.enable(8),t.premultipliedAlpha&&o.enable(9),t.shadowMapEnabled&&o.enable(10),t.doubleSided&&o.enable(11),t.flipSided&&o.enable(12),t.useDepthPacking&&o.enable(13),t.dithering&&o.enable(14),t.transmission&&o.enable(15),t.sheen&&o.enable(16),t.opaque&&o.enable(17),t.pointsUvs&&o.enable(18),t.decodeVideoTexture&&o.enable(19),t.decodeVideoTextureEmissive&&o.enable(20),t.alphaToCoverage&&o.enable(21),t.numLightProbeGrids>0&&o.enable(22),t.hasPositionAttribute&&o.enable(23),e.push(o.mask)}return{getParameters:function(i,o,l,u,m,h){var g;let _=u.fog,v=m.geometry,y=i.isMeshStandardMaterial||i.isMeshLambertMaterial||i.isMeshPhongMaterial?u.environment:null,b=i.isMeshStandardMaterial||i.isMeshLambertMaterial&&!i.envMap||i.isMeshPhongMaterial&&!i.envMap,x=t.get(i.envMap||y,b),S=f[i.type],C=r.precision;i.precision!==null&&(C=r.getMaxPrecision(i.precision))!==i.precision&&Sx(`WebGLProgram.getParameters:`,i.precision,`not supported, using`,C,`instead.`);let w=v.morphAttributes.position||v.morphAttributes.normal||v.morphAttributes.color,T=w===void 0?0:w.length,E=0,D,O,k,A;if(v.morphAttributes.position!==void 0&&(E=1),v.morphAttributes.normal!==void 0&&(E=2),v.morphAttributes.color!==void 0&&(E=3),S){let e=EF[S];D=e.vertexShader,O=e.fragmentShader}else{D=i.vertexShader,O=i.fragmentShader;let e=s.getVertexShaderStage(i),t=s.getFragmentShaderStage(i);s.update(i,e,t),k=e.id,A=t.id}let j=e.getRenderTarget(),ee=e.state.buffers.depth.getReversed(),M=m.isInstancedMesh===!0,te=m.isBatchedMesh===!0,ne=!!i.map,re=!!i.matcap,ie=!!x,ae=ie&&x.isPMREMTexture===!0,oe=!!i.aoMap,se=!!i.lightMap,ce=!!i.bumpMap&&i.wireframe===!1,le=!!i.normalMap,ue=!!i.displacementMap,de=!!i.emissiveMap,fe=!!i.metalnessMap,pe=!!i.roughnessMap,me=i.anisotropy>0,he=i.clearcoat>0,ge=i.diffuseRoughness>0,_e=i.dispersion>0,ve=i.retroreflectivity>0,ye=i.iridescence>0,be=i.sheen>0,xe=i.transmission>0,Se=me&&!!i.anisotropyMap,Ce=he&&!!i.clearcoatMap,we=he&&!!i.clearcoatNormalMap,Te=he&&!!i.clearcoatRoughnessMap,N=ge&&!!i.diffuseRoughnessMap,Ee=ye&&!!i.iridescenceMap,et=ye&&!!i.iridescenceThicknessMap,tt=be&&!!i.sheenColorMap,P=be&&!!i.sheenRoughnessMap,nt=!!i.specularMap,F=!!i.specularColorMap,rt=!!i.specularIntensityMap,I=xe&&!!i.transmissionMap,it=xe&&!!i.thicknessMap,at=!!i.gradientMap,ot=!!i.alphaMap,L=i.alphaTest>0,st=!!i.alphaHash,ct=!!i.extensions,lt=0;i.toneMapped&&(j===null||j.isXRRenderTarget===!0)&&(lt=e.toneMapping);let ut=ae?x.isCompressedCubeTexture?x.image[0].mipmaps:x.mipmaps:null,dt={shaderID:S,shaderType:i.type,shaderName:i.name,vertexShader:D,fragmentShader:O,defines:i.defines,customVertexShaderID:k,customFragmentShaderID:A,isRawShaderMaterial:i.isRawShaderMaterial===!0,glslVersion:i.glslVersion,precision:C,batching:te,batchingColor:te&&m._colorsTexture!==null,instancing:M,instancingColor:M&&m.instanceColor!==null,instancingMorph:M&&m.morphTexture!==null,outputColorSpace:j===null?e.outputColorSpace:j.isXRRenderTarget===!0?j.texture.colorSpace:fw.workingColorSpace,alphaToCoverage:!!i.alphaToCoverage,map:ne,matcap:re,envMap:ie,envMapMode:ie&&x.mapping,envMapPMREM:ae,envMapMaxLod:ae?ut.length-1:null,envMapSize:ae?ut[0].width:null,aoMap:oe,lightMap:se,bumpMap:ce,normalMap:le,displacementMap:ue,emissiveMap:de,normalMapObjectSpace:le&&i.normalMapType===1,normalMapTangentSpace:le&&i.normalMapType===0,packedNormalMap:le&&i.normalMapType===0&&((g=i.normalMap.format)===1030||g===37490||g===36285),metalnessMap:fe,roughnessMap:pe,anisotropy:me,anisotropyMap:Se,clearcoat:he,clearcoatMap:Ce,clearcoatNormalMap:we,clearcoatRoughnessMap:Te,diffuseRoughness:ge,diffuseRoughnessMap:N,dispersion:_e,retroreflection:ve,iridescence:ye,iridescenceMap:Ee,iridescenceThicknessMap:et,sheen:be,sheenColorMap:tt,sheenRoughnessMap:P,specularMap:nt,specularColorMap:F,specularIntensityMap:rt,transmission:xe,transmissionMap:I,thicknessMap:it,gradientMap:at,opaque:i.transparent===!1&&i.blending===1&&i.alphaToCoverage===!1,alphaMap:ot,alphaTest:L,alphaHash:st,combine:i.combine,mapUv:ne&&p(i.map.channel),aoMapUv:oe&&p(i.aoMap.channel),lightMapUv:se&&p(i.lightMap.channel),bumpMapUv:ce&&p(i.bumpMap.channel),normalMapUv:le&&p(i.normalMap.channel),displacementMapUv:ue&&p(i.displacementMap.channel),emissiveMapUv:de&&p(i.emissiveMap.channel),metalnessMapUv:fe&&p(i.metalnessMap.channel),roughnessMapUv:pe&&p(i.roughnessMap.channel),anisotropyMapUv:Se&&p(i.anisotropyMap.channel),clearcoatMapUv:Ce&&p(i.clearcoatMap.channel),clearcoatNormalMapUv:we&&p(i.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Te&&p(i.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:N&&p(i.diffuseRoughnessMap.channel),iridescenceMapUv:Ee&&p(i.iridescenceMap.channel),iridescenceThicknessMapUv:et&&p(i.iridescenceThicknessMap.channel),sheenColorMapUv:tt&&p(i.sheenColorMap.channel),sheenRoughnessMapUv:P&&p(i.sheenRoughnessMap.channel),specularMapUv:nt&&p(i.specularMap.channel),specularColorMapUv:F&&p(i.specularColorMap.channel),specularIntensityMapUv:rt&&p(i.specularIntensityMap.channel),transmissionMapUv:I&&p(i.transmissionMap.channel),thicknessMapUv:it&&p(i.thicknessMap.channel),alphaMapUv:ot&&p(i.alphaMap.channel),vertexTangents:!!v.attributes.tangent&&(le||me),vertexNormals:!!v.attributes.normal,vertexColors:i.vertexColors,vertexAlphas:i.vertexColors===!0&&!!v.attributes.color&&v.attributes.color.itemSize===4,pointsUvs:m.isPoints===!0&&!!v.attributes.uv&&(ne||ot),fog:!!_,useFog:i.fog===!0,fogExp2:!!_&&_.isFogExp2,flatShading:i.wireframe===!1&&(i.flatShading===!0||v.attributes.normal===void 0&&le===!1&&(i.isMeshLambertMaterial||i.isMeshPhongMaterial||i.isMeshStandardMaterial||i.isMeshPhysicalMaterial)),sizeAttenuation:i.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:ee,skinning:m.isSkinnedMesh===!0,hasPositionAttribute:v.attributes.position!==void 0,morphTargets:v.morphAttributes.position!==void 0,morphNormals:v.morphAttributes.normal!==void 0,morphColors:v.morphAttributes.color!==void 0,morphTargetsCount:T,morphTextureStride:E,numSunLights:o.sun.length,numDirLights:o.directional.length,numPointLights:o.point.length,numSpotLights:o.spot.length,numSpotLightMaps:o.spotLightMap.length,numRectAreaLights:o.rectArea.length,numHemiLights:o.hemi.length,numSunLightShadows:o.sunShadowMap.length,numDirLightShadows:o.directionalShadowMap.length,numPointLightShadows:o.pointShadowMap.length,numSpotLightShadows:o.spotShadowMap.length,numSpotLightShadowsWithMaps:o.numSpotLightShadowsWithMaps,numLightProbes:o.numLightProbes,numLightProbeGrids:h.filter(e=>e.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:i.dithering,shadowMapEnabled:e.shadowMap.enabled&&l.length>0,shadowMapType:e.shadowMap.type,toneMapping:lt,decodeVideoTexture:ne&&i.map.isVideoTexture===!0&&fw.getTransfer(i.map.colorSpace)===`srgb`,decodeVideoTextureEmissive:de&&i.emissiveMap.isVideoTexture===!0&&fw.getTransfer(i.emissiveMap.colorSpace)===`srgb`,premultipliedAlpha:i.premultipliedAlpha,doubleSided:i.side===2,flipSided:i.side===1,useDepthPacking:i.depthPacking>=0,depthPacking:i.depthPacking||0,index0AttributeName:i.index0AttributeName,extensionClipCullDistance:ct&&i.extensions.clipCullDistance===!0&&n.has(`WEBGL_clip_cull_distance`),extensionMultiDraw:(ct&&i.extensions.multiDraw===!0||te)&&n.has(`WEBGL_multi_draw`),rendererExtensionParallelShaderCompile:n.has(`KHR_parallel_shader_compile`),customProgramCacheKey:i.customProgramCacheKey()};return dt.vertexUv1s=c.has(1),dt.vertexUv2s=c.has(2),dt.vertexUv3s=c.has(3),c.clear(),dt},getProgramCacheKey:function(t){let n=[];if(t.shaderID?n.push(t.shaderID):(n.push(t.customVertexShaderID),n.push(t.customFragmentShaderID)),t.defines!==void 0)for(let e in t.defines)n.push(e),n.push(t.defines[e]);return t.isRawShaderMaterial===!1&&(m(n,t),h(n,t),n.push(e.outputColorSpace)),n.push(t.customProgramCacheKey),n.join()},getUniforms:function(e){let t=f[e.type],n;if(t){let e=EF[t];n=wk.clone(e.uniforms)}else n=e.uniforms;return n},acquireProgram:function(t,n){let r=u.get(n);return r===void 0?(r=new aF(e,n,t,i),l.push(r),u.set(n,r)):++r.usedTimes,r},releaseProgram:function(e){if(--e.usedTimes===0){let t=l.indexOf(e);l[t]=l[l.length-1],l.pop(),u.delete(e.cacheKey),e.destroy()}},releaseShaderCache:function(e){s.remove(e)},programs:l,dispose:function(){s.dispose()}}}function sF(){let e=new WeakMap;return{has:function(t){return e.has(t)},get:function(t){let n=e.get(t);return n===void 0&&(n={},e.set(t,n)),n},remove:function(t){e.delete(t)},update:function(t,n,r){e.get(t)[n]=r},dispose:function(){e=new WeakMap}}}function cF(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.material.id===t.material.id?e.materialVariant===t.materialVariant?e.z===t.z?e.id-t.id:e.z-t.z:e.materialVariant-t.materialVariant:e.material.id-t.material.id:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function lF(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.z===t.z?e.id-t.id:t.z-e.z:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function uF(){let e=[],t=0,n=[],r=[],i=[];function a(e){let t=0;return e.isInstancedMesh&&(t+=2),e.isSkinnedMesh&&(t+=1),t}function o(n,r,i,o,s,c){let l=e[t];return l===void 0?(l={id:n.id,object:n,geometry:r,material:i,materialVariant:a(n),groupOrder:o,renderOrder:n.renderOrder,z:s,group:c},e[t]=l):(l.id=n.id,l.object=n,l.geometry=r,l.material=i,l.materialVariant=a(n),l.groupOrder=o,l.renderOrder=n.renderOrder,l.z=s,l.group=c),t++,l}return{opaque:n,transmissive:r,transparent:i,init:function(){t=0,n.length=0,r.length=0,i.length=0},push:function(e,t,a,s,c,l,u){u.reversedDepth===!0&&(c=-c);let d=o(e,t,a,s,c,l);a.transmission>0?r.push(d):a.transparent===!0?i.push(d):n.push(d)},unshift:function(e,t,a,s,c,l){let u=o(e,t,a,s,c,l);a.transmission>0?r.unshift(u):a.transparent===!0?i.unshift(u):n.unshift(u)},finish:function(){for(let n=t,r=e.length;n<r;n++){let t=e[n];if(t.id===null)break;t.id=null,t.object=null,t.geometry=null,t.material=null,t.group=null}},sort:function(e,t){n.length>1&&n.sort(e||cF),r.length>1&&r.sort(t||lF),i.length>1&&i.sort(t||lF)}}}function dF(){let e=new WeakMap;return{get:function(t,n){let r=e.get(t),i;return r===void 0?(i=new uF,e.set(t,[i])):n>=r.length?(i=new uF,r.push(i)):i=r[n],i},dispose:function(){e=new WeakMap}}}function fF(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:n={direction:new Q,color:new aE};break;case`SpotLight`:n={position:new Q,direction:new Q,color:new aE,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case`PointLight`:n={position:new Q,color:new aE,distance:0,decay:0};break;case`HemisphereLight`:n={direction:new Q,skyColor:new aE,groundColor:new aE};break;case`RectAreaLight`:n={color:new aE,position:new Q,halfWidth:new Q,halfHeight:new Q}}return e[t.id]=n,n}}}function pF(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:case`SpotLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new iw};break;case`PointLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new iw,shadowCameraNear:1,shadowCameraFar:1e3}}return e[t.id]=n,n}}}function mF(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+ +!!t.map-!!e.map}function hF(e){let t=new fF,n=pF(),r={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let e=0;e<9;e++)r.probe.push(new Q);let i=new Q,a=new Tw,o=new Tw;return{setup:function(i){let a=0,o=0,s=0;for(let e=0;e<9;e++)r.probe[e].set(0,0,0);let c=0,l=0,u=0,d=0,f=0,p=0,m=0,h=0,g=0,_=0,v=0,y=0,b=0,x=0;i.sort(mF);for(let e=0,S=i.length;e<S;e++){let S=i[e],C=S.color,w=S.intensity,T=S.distance,E=null;if(S.shadow&&S.shadow.map&&(E=S.shadow.map.texture.format===1030?S.shadow.map.texture:S.shadow.map.depthTexture||S.shadow.map.texture),S.isAmbientLight)a+=C.r*w,o+=C.g*w,s+=C.b*w;else if(S.isLightProbe){for(let e=0;e<9;e++)r.probe[e].addScaledVector(S.sh.coefficients[e],w);x++}else if(S.isSunLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize.copy(e.mapSize).multiply(e.getFrameExtents()),r.sunShadow[l]=t,r.sunShadowMap[l]=E;let i=e.getViewportCount();for(let t=0;t<i;t++)r.sunShadowMatrix[u+t]=e.getMatrix(t),r.sunShadowCascade[u+t]=e._cascadeData[t];u+=i,l++}r.sun[c]=e,c++}else if(S.isDirectionalLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,r.directionalShadow[d]=t,r.directionalShadowMap[d]=E,r.directionalShadowMatrix[d]=S.shadow.matrix,g++}r.directional[d]=e,d++}else if(S.isSpotLight){let e=t.get(S);e.position.setFromMatrixPosition(S.matrixWorld),e.color.copy(C).multiplyScalar(w),e.distance=T,e.coneCos=Math.cos(S.angle),e.penumbraCos=Math.cos(S.angle*(1-S.penumbra)),e.decay=S.decay,r.spot[p]=e;let i=S.shadow;if(S.map&&(r.spotLightMap[y]=S.map,y++,i.updateMatrices(S),S.castShadow&&b++),r.spotLightMatrix[p]=i.matrix,S.castShadow){let e=n.get(S);e.shadowIntensity=i.intensity,e.shadowBias=i.bias,e.shadowNormalBias=i.normalBias,e.shadowRadius=i.radius,e.shadowMapSize=i.mapSize,r.spotShadow[p]=e,r.spotShadowMap[p]=E,v++}p++}else if(S.isRectAreaLight){let e=t.get(S);e.color.copy(C).multiplyScalar(w),e.halfWidth.set(S.width*.5,0,0),e.halfHeight.set(0,S.height*.5,0),r.rectArea[m]=e,m++}else if(S.isPointLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),e.distance=S.distance,e.decay=S.decay,S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,t.shadowCameraNear=e.camera.near,t.shadowCameraFar=e.camera.far,r.pointShadow[f]=t,r.pointShadowMap[f]=E,r.pointShadowMatrix[f]=S.shadow.matrix,_++}r.point[f]=e,f++}else if(S.isHemisphereLight){let e=t.get(S);e.skyColor.copy(S.color).multiplyScalar(w),e.groundColor.copy(S.groundColor).multiplyScalar(w),r.hemi[h]=e,h++}}m>0&&(e.has(`OES_texture_float_linear`)===!0?(r.rectAreaLTC1=$.LTC_FLOAT_1,r.rectAreaLTC2=$.LTC_FLOAT_2):(r.rectAreaLTC1=$.LTC_HALF_1,r.rectAreaLTC2=$.LTC_HALF_2)),r.ambient[0]=a,r.ambient[1]=o,r.ambient[2]=s;let S=r.hash;(S.sunLength!==c||S.directionalLength!==d||S.pointLength!==f||S.spotLength!==p||S.rectAreaLength!==m||S.hemiLength!==h||S.numSunShadows!==l||S.numDirectionalShadows!==g||S.numPointShadows!==_||S.numSpotShadows!==v||S.numSpotMaps!==y||S.numLightProbes!==x)&&(r.sun.length=c,r.directional.length=d,r.spot.length=p,r.rectArea.length=m,r.point.length=f,r.hemi.length=h,r.sunShadow.length=l,r.sunShadowMap.length=l,r.sunShadowMatrix.length=u,r.sunShadowCascade.length=u,r.directionalShadow.length=g,r.directionalShadowMap.length=g,r.directionalShadowMatrix.length=g,r.pointShadow.length=_,r.pointShadowMap.length=_,r.pointShadowMatrix.length=_,r.spotShadow.length=v,r.spotShadowMap.length=v,r.spotLightMatrix.length=v+y-b,r.spotLightMap.length=y,r.numSpotLightShadowsWithMaps=b,r.numLightProbes=x,S.sunLength=c,S.directionalLength=d,S.pointLength=f,S.spotLength=p,S.rectAreaLength=m,S.hemiLength=h,S.numSunShadows=l,S.numDirectionalShadows=g,S.numPointShadows=_,S.numSpotShadows=v,S.numSpotMaps=y,S.numLightProbes=x,r.version=gL++)},setupView:function(e,t){let n=0,s=0,c=0,l=0,u=0,d=0,f=t.matrixWorldInverse;for(let t=0,p=e.length;t<p;t++){let p=e[t];if(p.isSunLight){let e=r.sun[n];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),n++}else if(p.isDirectionalLight){let e=r.directional[s];e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),s++}else if(p.isSpotLight){let e=r.spot[l];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),l++}else if(p.isRectAreaLight){let e=r.rectArea[u];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),o.identity(),a.copy(p.matrixWorld),a.premultiply(f),o.extractRotation(a),e.halfWidth.set(p.width*.5,0,0),e.halfHeight.set(0,p.height*.5,0),e.halfWidth.applyMatrix4(o),e.halfHeight.applyMatrix4(o),u++}else if(p.isPointLight){let e=r.point[c];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),c++}else if(p.isHemisphereLight){let e=r.hemi[d];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),d++}}},state:r}}function gF(e){let t=new hF(e),n=[],r=[],i=[],a={lightsArray:n,shadowsArray:r,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:function(e){a.camera=e,n.length=0,r.length=0,i.length=0},state:a,setupLights:function(){t.setup(n),i.sort((e,t)=>e.priority-t.priority||e.id-t.id)},setupLightsView:function(e){t.setupView(n,e)},pushLight:function(e){e.isLightProbeGrid?i.push(e):n.push(e)},pushShadow:function(e){r.push(e)}}}function _F(e){let t=new WeakMap;return{get:function(n,r=0){let i=t.get(n),a;return i===void 0?(a=new gF(e),t.set(n,[a])):r>=i.length?(a=new gF(e),i.push(a)):a=i[r],a},dispose:function(){t=new WeakMap}}}function vF(e,t,n){let r=new nk,i=new iw,a=new iw,o=new bw,s=new rA,c=new iA,l={},u=n.maxTextureSize,d={0:1,1:0,2:2},f=new eA({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new iw},radius:{value:4}},vertexShader:_L,fragmentShader:vL}),p=f.clone();p.defines.HORIZONTAL_PASS=1;let m=new eO;m.setAttribute(`position`,new fD(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let h=new wO(m,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let _=this.type;this.render=function(t,n,s){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||t.length===0)return;this.type===2&&(Sx(`WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead.`),this.type=1);let c=e.getRenderTarget(),l=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),f=e.state;f.setBlending(0),f.buffers.depth.getReversed()===!0?f.buffers.color.setClear(0,0,0,0):f.buffers.color.setClear(1,1,1,1),f.buffers.depth.setTest(!0),f.setScissorTest(!1);let p=_!==this.type;p&&n.traverse(function(e){e.material&&(Array.isArray(e.material)?e.material.forEach(e=>e.needsUpdate=!0):e.material.needsUpdate=!0)});for(let c=0,l=t.length;c<l;c++){let l=t[c],d=l.shadow;if(d===void 0){Sx(`WebGLShadowMap:`,l,`has no shadow.`);continue}if(d.autoUpdate===!1&&d.needsUpdate===!1)continue;i.copy(d.mapSize);let m=d.getFrameExtents();i.multiply(m),a.copy(d.mapSize),(i.x>u||i.y>u)&&(i.x>u&&(a.x=Math.floor(u/m.x),i.x=a.x*m.x,d.mapSize.x=a.x),i.y>u&&(a.y=Math.floor(u/m.y),i.y=a.y*m.y,d.mapSize.y=a.y));let h=e.state.buffers.depth.getReversed();if(d.camera._reversedDepth=h,d.map===null||p===!0){if(d.map!==null&&(d.map.depthTexture!==null&&(d.map.depthTexture.dispose(),d.map.depthTexture=null),d.map.dispose()),this.type===3){if(l.isPointLight){Sx(`WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.`);continue}d.map=new Sw(i.x,i.y,{format:S9,type:l9,minFilter:E7,magFilter:E7,generateMipmaps:!1}),d.map.texture.name=l.name+`.shadowMap`,d.map.depthTexture=new yk(i.x,i.y,c9),d.map.depthTexture.name=l.name+`.shadowMapDepth`,d.map.depthTexture.format=v9,d.map.depthTexture.compareFunction=null,d.map.depthTexture.minFilter=C7,d.map.depthTexture.magFilter=C7}else l.isPointLight?(d.map=new rI(i.x),d.map.depthTexture=new bk(i.x,s9)):(d.map=new Sw(i.x,i.y),d.map.depthTexture=new yk(i.x,i.y,s9)),d.map.depthTexture.name=l.name+`.shadowMap`,d.map.depthTexture.format=v9,this.type===1?(d.map.depthTexture.compareFunction=h?518:515,d.map.depthTexture.minFilter=E7,d.map.depthTexture.magFilter=E7):(d.map.depthTexture.compareFunction=null,d.map.depthTexture.minFilter=C7,d.map.depthTexture.magFilter=C7);d.camera.updateProjectionMatrix()}d.map.isWebGLCubeRenderTarget!==!0&&(d.map.width!==i.x||d.map.height!==i.y)&&d.map.setSize(i.x,i.y);let g=d.map.isWebGLCubeRenderTarget?6:d.getViewportCount();l.isPointLight!==!0&&d.updateMatrices(l,s);let _=d.camera.layers.mask&0xfffffffe?d.camera.layers:s.layers;for(let t=0;t<g;t++){let i=d.getCamera(t);if(l.isPointLight){let e=d.camera,n=d.matrix,r=l.distance||e.far;r!==e.far&&(e.far=r,e.updateProjectionMatrix()),SL.setFromMatrixPosition(l.matrixWorld),e.position.copy(SL),CL.copy(e.position),CL.add(yL[t]),e.up.copy(bL[t]),e.lookAt(CL),e.updateMatrixWorld(),n.makeTranslation(-SL.x,-SL.y,-SL.z),xL.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),d._frustum.setFromProjectionMatrix(xL,e.coordinateSystem,e.reversedDepth)}if(d.map.isWebGLCubeRenderTarget)e.setRenderTarget(d.map,t),e.clear();else{t===0&&(e.setRenderTarget(d.map),e.clear());let n=d.getViewport(t);o.set(a.x*n.x,a.y*n.y,a.x*n.z,a.y*n.w),f.viewport(o)}r=d.getFrustum(t),b(n,s,i,l,_,this.type)}d.isPointLightShadow!==!0&&this.type===3&&v(d,s),d.needsUpdate=!1}_=this.type,g.needsUpdate=!1,e.setRenderTarget(c,l,d)};function v(n,r){let a=t.update(h);f.defines.VSM_SAMPLES!==n.blurSamples&&(f.defines.VSM_SAMPLES=n.blurSamples,p.defines.VSM_SAMPLES=n.blurSamples,f.needsUpdate=!0,p.needsUpdate=!0),n.mapPass===null?n.mapPass=new Sw(i.x,i.y,{format:S9,type:l9}):(n.mapPass.width!==n.map.width||n.mapPass.height!==n.map.height)&&n.mapPass.setSize(n.map.width,n.map.height),f.uniforms.shadow_pass.value=n.map.depthTexture,f.uniforms.resolution.value.set(n.map.width,n.map.height),f.uniforms.radius.value=n.radius,e.setRenderTarget(n.mapPass),e.clear(),e.renderBufferDirect(r,null,a,f,h,null),p.uniforms.shadow_pass.value=n.mapPass.texture,p.uniforms.resolution.value.set(n.map.width,n.map.height),p.uniforms.radius.value=n.radius,e.setRenderTarget(n.map),e.clear(),e.renderBufferDirect(r,null,a,p,h,null)}function y(t,n,r,i){let a=null,o=r.isPointLight===!0?t.customDistanceMaterial:t.customDepthMaterial;if(o!==void 0)a=o;else if(a=r.isPointLight===!0?c:s,e.localClippingEnabled&&n.clipShadows===!0&&Array.isArray(n.clippingPlanes)&&n.clippingPlanes.length!==0||n.displacementMap&&n.displacementScale!==0||n.alphaMap&&n.alphaTest>0||n.map&&n.alphaTest>0||n.alphaToCoverage===!0){let e=a.uuid,t=n.uuid,r=l[e];r===void 0&&(r={},l[e]=r);let i=r[t];i===void 0&&(i=a.clone(),r[t]=i,n.addEventListener(`dispose`,x)),a=i}if(a.visible=n.visible,a.wireframe=n.wireframe,i===3?a.side=n.shadowSide===null?n.side:n.shadowSide:a.side=n.shadowSide===null?d[n.side]:n.shadowSide,a.alphaMap=n.alphaMap,a.alphaTest=n.alphaToCoverage===!0?.5:n.alphaTest,a.map=n.map,a.clipShadows=n.clipShadows,a.clippingPlanes=n.clippingPlanes,a.clipIntersection=n.clipIntersection,a.displacementMap=n.displacementMap,a.displacementScale=n.displacementScale,a.displacementBias=n.displacementBias,a.wireframeLinewidth=n.wireframeLinewidth,a.linewidth=n.linewidth,r.isPointLight===!0&&a.isMeshDistanceMaterial===!0){let t=e.properties.get(a);t.light=r}return a}function b(n,i,a,o,s,c){if(n.visible===!1)return;if(n.layers.test(s)&&(n.isMesh||n.isLine||n.isPoints)&&(n.castShadow||n.receiveShadow&&c===3)&&(!n.frustumCulled||n.intersectsFrustum(r))){n.modelViewMatrix.multiplyMatrices(a.matrixWorldInverse,n.matrixWorld);let r=t.update(n),s=n.material;if(Array.isArray(s)){let t=r.groups;for(let l=0,u=t.length;l<u;l++){let u=t[l],d=s[u.materialIndex];if(d&&d.visible){let t=y(n,d,o,c);n.onBeforeShadow(e,n,i,a,r,t,u),e.renderBufferDirect(a,null,r,t,n,u),n.onAfterShadow(e,n,i,a,r,t,u)}}}else if(s.visible){let t=y(n,s,o,c);n.onBeforeShadow(e,n,i,a,r,t,null),e.renderBufferDirect(a,null,r,t,n,null),n.onAfterShadow(e,n,i,a,r,t,null)}}let l=n.children;for(let e=0,t=l.length;e<t;e++)b(l[e],i,a,o,s,c)}function x(e){e.target.removeEventListener(`dispose`,x);for(let t in l){let n=l[t],r=e.target.uuid;r in n&&(n[r].dispose(),delete n[r])}}}function yF(e,t){let n=new function(){let t=!1,n=new bw,r=null,i=new bw(0,0,0,0);return{setMask:function(n){r!==n&&!t&&(e.colorMask(n,n,n,n),r=n)},setLocked:function(e){t=e},setClear:function(t,r,a,o,s){s===!0&&(t*=o,r*=o,a*=o),n.set(t,r,a,o),i.equals(n)===!1&&(e.clearColor(t,r,a,o),i.copy(n))},reset:function(){t=!1,r=null,i.set(-1,0,0,0)}}},r=new function(){let n=!1,r=!1,i=null,a=null,o=null;return{setReversed:function(e){if(r!==e){let n=t.get(`EXT_clip_control`);e?n.clipControlEXT(n.LOWER_LEFT_EXT,n.ZERO_TO_ONE_EXT):n.clipControlEXT(n.LOWER_LEFT_EXT,n.NEGATIVE_ONE_TO_ONE_EXT),r=e;let i=o;o=null,this.setClear(i)}},getReversed:function(){return r},setTest:function(t){t?ce(e.DEPTH_TEST):le(e.DEPTH_TEST)},setMask:function(t){i!==t&&!n&&(e.depthMask(t),i=t)},setFunc:function(t){if(r&&(t=wC[t]),a!==t){switch(t){case 0:e.depthFunc(e.NEVER);break;case 1:e.depthFunc(e.ALWAYS);break;case 2:e.depthFunc(e.LESS);break;case 3:e.depthFunc(e.LEQUAL);break;case 4:e.depthFunc(e.EQUAL);break;case 5:e.depthFunc(e.GEQUAL);break;case 6:e.depthFunc(e.GREATER);break;case 7:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}a=t}},setLocked:function(e){n=e},setClear:function(t){o!==t&&(o=t,r&&(t=1-t),e.clearDepth(t))},reset:function(){n=!1,i=null,a=null,o=null,r=!1}}},i=new function(){let t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null;return{setTest:function(n){t||(n?ce(e.STENCIL_TEST):le(e.STENCIL_TEST))},setMask:function(r){n!==r&&!t&&(e.stencilMask(r),n=r)},setFunc:function(t,n,o){(r!==t||i!==n||a!==o)&&(e.stencilFunc(t,n,o),r=t,i=n,a=o)},setOp:function(t,n,r){(o!==t||s!==n||c!==r)&&(e.stencilOp(t,n,r),o=t,s=n,c=r)},setLocked:function(e){t=e},setClear:function(t){l!==t&&(e.clearStencil(t),l=t)},reset:function(){t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null}}},a={},o=new WeakMap,s={},c={},l={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new aE(0,0,0),S=0,C=!1,w=null,T=null,E=null,D=null,O=null,k=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),A=!1,j=0,ee=e.getParameter(e.VERSION);ee.indexOf(`WebGL`)===-1?ee.indexOf(`OpenGL ES`)!==-1&&(j=parseFloat(/^OpenGL ES (\d)/.exec(ee)[1]),A=j>=2):(j=parseFloat(/^WebGL (\d)/.exec(ee)[1]),A=j>=1);let M=null,te={},ne=e.getParameter(e.SCISSOR_BOX),re=e.getParameter(e.VIEWPORT),ie=new bw().fromArray(ne),ae=new bw().fromArray(re);function oe(t,n,r,i){let a=new Uint8Array(4),o=e.createTexture();e.bindTexture(t,o),e.texParameteri(t,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(t,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let o=0;o<r;o++)t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY?e.texImage3D(n,0,e.RGBA,1,1,i,0,e.RGBA,e.UNSIGNED_BYTE,a):e.texImage2D(n+o,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,a);return o}let se={};se[e.TEXTURE_2D]=oe(e.TEXTURE_2D,e.TEXTURE_2D,1),se[e.TEXTURE_CUBE_MAP]=oe(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),se[e.TEXTURE_2D_ARRAY]=oe(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),se[e.TEXTURE_3D]=oe(e.TEXTURE_3D,e.TEXTURE_3D,1,1),n.setClear(0,0,0,1),r.setClear(1),i.setClear(0),ce(e.DEPTH_TEST),r.setFunc(3),pe(!1),me(1),ce(e.CULL_FACE),fe(0);function ce(t){s[t]!==!0&&(e.enable(t),s[t]=!0)}function le(t){s[t]!==!1&&(e.disable(t),s[t]=!1)}let ue={100:e.FUNC_ADD,101:e.FUNC_SUBTRACT,102:e.FUNC_REVERSE_SUBTRACT};ue[103]=e.MIN,ue[104]=e.MAX;let de={200:e.ZERO,201:e.ONE,202:e.SRC_COLOR,204:e.SRC_ALPHA,210:e.SRC_ALPHA_SATURATE,208:e.DST_COLOR,206:e.DST_ALPHA,203:e.ONE_MINUS_SRC_COLOR,205:e.ONE_MINUS_SRC_ALPHA,209:e.ONE_MINUS_DST_COLOR,207:e.ONE_MINUS_DST_ALPHA,211:e.CONSTANT_COLOR,212:e.ONE_MINUS_CONSTANT_COLOR,213:e.CONSTANT_ALPHA,214:e.ONE_MINUS_CONSTANT_ALPHA};function fe(t,n,r,i,a,o,s,c,l,u){if(t===0)p===!0&&(le(e.BLEND),p=!1);else if(p===!1&&(ce(e.BLEND),p=!0),t!==5){if(t!==m||u!==C){if((h!==100||v!==100)&&(e.blendEquation(e.FUNC_ADD),h=100,v=100),u)switch(t){case 1:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.ONE,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:Cx(`WebGLState: Invalid blending: `,t)}else switch(t){case 1:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case 3:Cx(`WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true`);break;case 4:Cx(`WebGLState: MultiplyBlending requires material.premultipliedAlpha = true`);break;default:Cx(`WebGLState: Invalid blending: `,t)}g=null,_=null,y=null,b=null,x.set(0,0,0),S=0,m=t,C=u}}else a||=n,o||=r,s||=i,(n!==h||a!==v)&&(e.blendEquationSeparate(ue[n],ue[a]),h=n,v=a),(r!==g||i!==_||o!==y||s!==b)&&(e.blendFuncSeparate(de[r],de[i],de[o],de[s]),g=r,_=i,y=o,b=s),(c.equals(x)===!1||l!==S)&&(e.blendColor(c.r,c.g,c.b,l),x.copy(c),S=l),m=t,C=!1}function pe(t){w!==t&&(t?e.frontFace(e.CW):e.frontFace(e.CCW),w=t)}function me(t){t===0?le(e.CULL_FACE):(ce(e.CULL_FACE),t!==T&&(t===1?e.cullFace(e.BACK):t===2?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))),T=t}function he(t,n,i){t?(ce(e.POLYGON_OFFSET_FILL),(D!==n||O!==i)&&(D=n,O=i,r.getReversed()&&(n=-n,i=-i),e.polygonOffset(n,i))):le(e.POLYGON_OFFSET_FILL)}return{buffers:{color:n,depth:r,stencil:i},enable:ce,disable:le,bindFramebuffer:function(t,n){return l[t]!==n&&(e.bindFramebuffer(t,n),l[t]=n,t===e.DRAW_FRAMEBUFFER&&(l[e.FRAMEBUFFER]=n),t===e.FRAMEBUFFER&&(l[e.DRAW_FRAMEBUFFER]=n),!0)},drawBuffers:function(t,n){let r=d,i=!1;if(t){(r=u.get(n))===void 0&&(r=[],u.set(n,r));let a=t.textures;if(r.length!==a.length||r[0]!==e.COLOR_ATTACHMENT0){for(let t=0,n=a.length;t<n;t++)r[t]=e.COLOR_ATTACHMENT0+t;r.length=a.length,i=!0}}else r[0]!==e.BACK&&(r[0]=e.BACK,i=!0);i&&e.drawBuffers(r)},useProgram:function(t){return f!==t&&(e.useProgram(t),f=t,!0)},setBlending:fe,setMaterial:function(t,a){t.side===2?le(e.CULL_FACE):ce(e.CULL_FACE);let o=t.side===1;a&&(o=!o),pe(o),t.blending===1&&t.transparent===!1?fe(0):fe(t.blending,t.blendEquation,t.blendSrc,t.blendDst,t.blendEquationAlpha,t.blendSrcAlpha,t.blendDstAlpha,t.blendColor,t.blendAlpha,t.premultipliedAlpha),r.setFunc(t.depthFunc),r.setTest(t.depthTest),r.setMask(t.depthWrite),n.setMask(t.colorWrite);let s=t.stencilWrite;i.setTest(s),s&&(i.setMask(t.stencilWriteMask),i.setFunc(t.stencilFunc,t.stencilRef,t.stencilFuncMask),i.setOp(t.stencilFail,t.stencilZFail,t.stencilZPass)),he(t.polygonOffset,t.polygonOffsetFactor,t.polygonOffsetUnits),t.alphaToCoverage===!0?ce(e.SAMPLE_ALPHA_TO_COVERAGE):le(e.SAMPLE_ALPHA_TO_COVERAGE)},setFlipSided:pe,setCullFace:me,setLineWidth:function(t){t!==E&&(A&&e.lineWidth(t),E=t)},setPolygonOffset:he,setScissorTest:function(t){t?ce(e.SCISSOR_TEST):le(e.SCISSOR_TEST)},activeTexture:function(t){t===void 0&&(t=e.TEXTURE0+k-1),M!==t&&(e.activeTexture(t),M=t)},bindTexture:function(t,n,r){r===void 0&&(r=M===null?e.TEXTURE0+k-1:M);let i=te[r];i===void 0&&(i={type:void 0,texture:void 0},te[r]=i),(i.type!==t||i.texture!==n)&&(M!==r&&(e.activeTexture(r),M=r),e.bindTexture(t,n||se[t]),i.type=t,i.texture=n)},unbindTexture:function(){let t=te[M];t!==void 0&&t.type!==void 0&&(e.bindTexture(t.type,null),t.type=void 0,t.texture=void 0)},compressedTexImage2D:function(){try{e.compressedTexImage2D(...arguments)}catch(e){Cx(`WebGLState:`,e)}},compressedTexImage3D:function(){try{e.compressedTexImage3D(...arguments)}catch(e){Cx(`WebGLState:`,e)}},texImage2D:function(){try{e.texImage2D(...arguments)}catch(e){Cx(`WebGLState:`,e)}},texImage3D:function(){try{e.texImage3D(...arguments)}catch(e){Cx(`WebGLState:`,e)}},pixelStorei:function(t,n){c[t]!==n&&(e.pixelStorei(t,n),c[t]=n)},getParameter:function(t){return c[t]===void 0?e.getParameter(t):c[t]},updateUBOMapping:function(t,n){let r=o.get(n);r===void 0&&(r=new WeakMap,o.set(n,r));let i=r.get(t);i===void 0&&(i=e.getUniformBlockIndex(n,t.name),e.uniformBlockBinding(n,i,i),r.set(t,i))},uniformBlockBinding:function(t,n,r){let i=o.get(n).get(t);a[i]!==r&&(e.bindBufferBase(e.UNIFORM_BUFFER,i,r),a[i]=r)},texStorage2D:function(){try{e.texStorage2D(...arguments)}catch(e){Cx(`WebGLState:`,e)}},texStorage3D:function(){try{e.texStorage3D(...arguments)}catch(e){Cx(`WebGLState:`,e)}},texSubImage2D:function(){try{e.texSubImage2D(...arguments)}catch(e){Cx(`WebGLState:`,e)}},texSubImage3D:function(){try{e.texSubImage3D(...arguments)}catch(e){Cx(`WebGLState:`,e)}},compressedTexSubImage2D:function(){try{e.compressedTexSubImage2D(...arguments)}catch(e){Cx(`WebGLState:`,e)}},compressedTexSubImage3D:function(){try{e.compressedTexSubImage3D(...arguments)}catch(e){Cx(`WebGLState:`,e)}},scissor:function(t){ie.equals(t)===!1&&(e.scissor(t.x,t.y,t.z,t.w),ie.copy(t))},viewport:function(t){ae.equals(t)===!1&&(e.viewport(t.x,t.y,t.z,t.w),ae.copy(t))},reset:function(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),r.setReversed(!1),e.clearDepth(1),e.stencilMask(0xffffffff),e.stencilFunc(e.ALWAYS,0,0xffffffff),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),s={},c={},M=null,te={},l={},a={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new aE(0,0,0),S=0,C=!1,w=null,T=null,E=null,D=null,O=null,ie.set(0,0,e.canvas.width,e.canvas.height),ae.set(0,0,e.canvas.width,e.canvas.height),n.reset(),r.reset(),i.reset()}}}function bF(e,t,n,r,i,a,o){let s=t.has(`WEBGL_multisampled_render_to_texture`)?t.get(`WEBGL_multisampled_render_to_texture`):null,c=typeof navigator>`u`?!1:/OculusBrowser/g.test(navigator.userAgent),l=new iw,u=new WeakMap,d=new Set,f,p=new WeakMap,m=new Set,h=new FinalizationRegistry(e=>m.delete(e)),g=!1;try{g=typeof OffscreenCanvas<`u`&&new OffscreenCanvas(1,1).getContext(`2d`)!==null}catch{}function _(e,t){return g?new OffscreenCanvas(e,t):vx(`canvas`)}function v(e,t,n){let r=1,i=Se(e);if((i.width>n||i.height>n)&&(r=n/Math.max(i.width,i.height)),r<1){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap||typeof VideoFrame<`u`&&e instanceof VideoFrame){let n=Math.floor(r*i.width),a=Math.floor(r*i.height);f===void 0&&(f=_(n,a));let o=t?_(n,a):f;return o.width=n,o.height=a,o.getContext(`2d`).drawImage(e,0,0,n,a),Sx(`WebGLRenderer: Texture has been resized from (`+i.width+`x`+i.height+`) to (`+n+`x`+a+`).`),o}return`data`in e&&Sx(`WebGLRenderer: Image in DataTexture is too big (`+i.width+`x`+i.height+`).`),e}return e}function y(e){return e.generateMipmaps}function b(t){e.generateMipmap(t)}function x(t){return t.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:t.isWebGL3DRenderTarget?e.TEXTURE_3D:t.isWebGLArrayRenderTarget||t.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function S(n,r,i,a,o,s=!1){if(n!==null){if(e[n]!==void 0)return e[n];Sx(`WebGLRenderer: Attempt to use non-existing WebGL internal format '`+n+`'`)}let c;a&&((c=t.get(`EXT_texture_norm16`))||Sx(`WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension`));let l=r;if(r===e.RED&&(i===e.FLOAT&&(l=e.R32F),i===e.HALF_FLOAT&&(l=e.R16F),i===e.UNSIGNED_BYTE&&(l=e.R8),i===e.UNSIGNED_SHORT&&c&&(l=c.R16_EXT),i===e.SHORT&&c&&(l=c.R16_SNORM_EXT)),r===e.RED_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.R8UI),i===e.UNSIGNED_SHORT&&(l=e.R16UI),i===e.UNSIGNED_INT&&(l=e.R32UI),i===e.BYTE&&(l=e.R8I),i===e.SHORT&&(l=e.R16I),i===e.INT&&(l=e.R32I)),r===e.RG&&(i===e.FLOAT&&(l=e.RG32F),i===e.HALF_FLOAT&&(l=e.RG16F),i===e.UNSIGNED_BYTE&&(l=e.RG8),i===e.UNSIGNED_SHORT&&c&&(l=c.RG16_EXT),i===e.SHORT&&c&&(l=c.RG16_SNORM_EXT)),r===e.RG_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RG8UI),i===e.UNSIGNED_SHORT&&(l=e.RG16UI),i===e.UNSIGNED_INT&&(l=e.RG32UI),i===e.BYTE&&(l=e.RG8I),i===e.SHORT&&(l=e.RG16I),i===e.INT&&(l=e.RG32I)),r===e.RGB_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGB8UI),i===e.UNSIGNED_SHORT&&(l=e.RGB16UI),i===e.UNSIGNED_INT&&(l=e.RGB32UI),i===e.BYTE&&(l=e.RGB8I),i===e.SHORT&&(l=e.RGB16I),i===e.INT&&(l=e.RGB32I)),r===e.RGBA_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGBA8UI),i===e.UNSIGNED_SHORT&&(l=e.RGBA16UI),i===e.UNSIGNED_INT&&(l=e.RGBA32UI),i===e.BYTE&&(l=e.RGBA8I),i===e.SHORT&&(l=e.RGBA16I),i===e.INT&&(l=e.RGBA32I)),r===e.RGB&&(i===e.UNSIGNED_SHORT&&c&&(l=c.RGB16_EXT),i===e.SHORT&&c&&(l=c.RGB16_SNORM_EXT),i===e.UNSIGNED_INT_5_9_9_9_REV&&(l=e.RGB9_E5),i===e.UNSIGNED_INT_10F_11F_11F_REV&&(l=e.R11F_G11F_B10F)),r===e.RGBA){let t=s?_C:fw.getTransfer(o);i===e.FLOAT&&(l=e.RGBA32F),i===e.HALF_FLOAT&&(l=e.RGBA16F),i===e.UNSIGNED_BYTE&&(l=t===`srgb`?e.SRGB8_ALPHA8:e.RGBA8),i===e.UNSIGNED_SHORT&&c&&(l=c.RGBA16_EXT),i===e.SHORT&&c&&(l=c.RGBA16_SNORM_EXT),i===e.UNSIGNED_SHORT_4_4_4_4&&(l=e.RGBA4),i===e.UNSIGNED_SHORT_5_5_5_1&&(l=e.RGB5_A1)}return(l===e.R16F||l===e.R32F||l===e.RG16F||l===e.RG32F||l===e.RGBA16F||l===e.RGBA32F)&&t.get(`EXT_color_buffer_float`),l}function C(t,n){let r;return t?n===null||n===1014||n===1020?r=e.DEPTH24_STENCIL8:n===1015?r=e.DEPTH32F_STENCIL8:n===1012&&(r=e.DEPTH24_STENCIL8,Sx(`DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.`)):n===null||n===1014||n===1020?r=e.DEPTH_COMPONENT24:n===1015?r=e.DEPTH_COMPONENT32F:n===1012&&(r=e.DEPTH_COMPONENT16),r}function w(e,t){return y(e)===!0||e.isFramebufferTexture&&e.minFilter!==1003&&e.minFilter!==1006?Math.log2(Math.max(t.width,t.height))+1:e.mipmaps.length>0?e.mipmaps.length:e.isCompressedTexture&&Array.isArray(e.image)?t.mipmaps.length:1}function T(e){let t=new WeakRef(e);r.get(e).__ref=t,m.add(t),h.register(e,t,t)}function E(e){let t=r.get(e).__ref;t!==void 0&&(m.delete(t),h.unregister(t))}function D(e){k(e.target)}function O(e){A(e.target)}function k(e){e.removeEventListener(`dispose`,D),E(e),j(e),e.isVideoTexture&&u.delete(e),e.isHTMLTexture&&d.delete(e)}function A(e){e.removeEventListener(`dispose`,O),E(e),M(e)}function j(e){let t=r.get(e);if(t.__webglInit===void 0)return;let n=e.source,i=p.get(n);if(i){let r=i[t.__cacheKey];r.usedTimes--,r.usedTimes===0&&ee(e),Object.keys(i).length===0&&p.delete(n)}r.remove(e)}function ee(t){let n=r.get(t);e.deleteTexture(n.__webglTexture);let i=t.source,a=p.get(i);delete a[n.__cacheKey],o.memory.textures--}function M(t){let n=r.get(t);n.__depthDisposeCallback&&n.__depthDisposeCallback();let i=t.depthTexture;if(i&&i.renderTarget===t&&k(i),t.isWebGLCubeRenderTarget)for(let t=0;t<6;t++){if(Array.isArray(n.__webglFramebuffer[t]))for(let r=0;r<n.__webglFramebuffer[t].length;r++)e.deleteFramebuffer(n.__webglFramebuffer[t][r]);else e.deleteFramebuffer(n.__webglFramebuffer[t]);n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer[t])}else{if(Array.isArray(n.__webglFramebuffer))for(let t=0;t<n.__webglFramebuffer.length;t++)e.deleteFramebuffer(n.__webglFramebuffer[t]);else e.deleteFramebuffer(n.__webglFramebuffer);if(n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer),n.__webglMultisampledFramebuffer&&e.deleteFramebuffer(n.__webglMultisampledFramebuffer),n.__webglColorRenderbuffer)for(let t=0;t<n.__webglColorRenderbuffer.length;t++)n.__webglColorRenderbuffer[t]&&e.deleteRenderbuffer(n.__webglColorRenderbuffer[t]);n.__webglDepthRenderbuffer&&e.deleteRenderbuffer(n.__webglDepthRenderbuffer)}let a=t.textures;for(let t=0,n=a.length;t<n;t++){let n=r.get(a[t]);n.__webglTexture&&(e.deleteTexture(n.__webglTexture),o.memory.textures--),r.remove(a[t])}r.remove(t)}let te=0;function ne(e){let t=[];return t.push(e.wrapS),t.push(e.wrapT),t.push(e.wrapR||0),t.push(e.magFilter),t.push(e.minFilter),t.push(e.anisotropy),t.push(e.internalFormat),t.push(e.format),t.push(e.type),t.push(e.generateMipmaps),t.push(e.mipmapsAutoUpdate),t.push(e.premultiplyAlpha),t.push(e.flipY),t.push(e.unpackAlignment),t.push(e.colorSpace),t.join()}function re(t,i){let a=r.get(t);if(t.isVideoTexture&&function(e){let t=o.render.frame;u.get(e)!==t&&(u.set(e,t),e.update())}(t),t.isRenderTargetTexture===!1&&t.isExternalTexture!==!0&&t.version>0&&a.__version!==t.version){let e=t.image;if(e===null)Sx(`WebGLRenderer: Texture marked for update but no image data found.`);else if(e.complete===!1)Sx(`WebGLRenderer: Texture marked for update but image is incomplete`);else{fe(a,t,i);return}}else t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null);n.bindTexture(e.TEXTURE_2D,a.__webglTexture,e.TEXTURE0+i)}function ie(t,i){let a=r.get(t);t.version>0&&a.__version!==t.version?pe(a,t,i):n.bindTexture(e.TEXTURE_CUBE_MAP,a.__webglTexture,e.TEXTURE0+i)}let ae={[b7]:e.REPEAT,[x7]:e.CLAMP_TO_EDGE,[S7]:e.MIRRORED_REPEAT},oe={[C7]:e.NEAREST,[w7]:e.NEAREST_MIPMAP_NEAREST,[T7]:e.NEAREST_MIPMAP_LINEAR,[E7]:e.LINEAR,[e9]:e.LINEAR_MIPMAP_NEAREST,[t9]:e.LINEAR_MIPMAP_LINEAR},se={512:e.NEVER,519:e.ALWAYS,513:e.LESS,515:e.LEQUAL,514:e.EQUAL,518:e.GEQUAL,516:e.GREATER,517:e.NOTEQUAL};function ce(n,a){if(a.type===1015&&t.has(`OES_texture_float_linear`)===!1&&(a.magFilter===1006||a.magFilter===1007||a.magFilter===1005||a.magFilter===1008||a.minFilter===1006||a.minFilter===1007||a.minFilter===1005||a.minFilter===1008)&&Sx(`WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device.`),e.texParameteri(n,e.TEXTURE_WRAP_S,ae[a.wrapS]),e.texParameteri(n,e.TEXTURE_WRAP_T,ae[a.wrapT]),(n===e.TEXTURE_3D||n===e.TEXTURE_2D_ARRAY)&&e.texParameteri(n,e.TEXTURE_WRAP_R,ae[a.wrapR]),e.texParameteri(n,e.TEXTURE_MAG_FILTER,oe[a.magFilter]),e.texParameteri(n,e.TEXTURE_MIN_FILTER,oe[a.minFilter]),a.compareFunction&&(e.texParameteri(n,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(n,e.TEXTURE_COMPARE_FUNC,se[a.compareFunction])),t.has(`EXT_texture_filter_anisotropic`)===!0){if(a.magFilter===1003||a.minFilter!==1005&&a.minFilter!==1008||a.type===1015&&t.has(`OES_texture_float_linear`)===!1)return;if(a.anisotropy>1||r.get(a).__currentAnisotropy){let o=t.get(`EXT_texture_filter_anisotropic`);e.texParameterf(n,o.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(a.anisotropy,i.getMaxAnisotropy())),r.get(a).__currentAnisotropy=a.anisotropy}}}function le(t,n){let r=!1;t.__webglInit===void 0&&(t.__webglInit=!0,n.addEventListener(`dispose`,D),T(n));let i=n.source,a=p.get(i);a===void 0&&(a={},p.set(i,a));let s=ne(n);if(s!==t.__cacheKey){a[s]===void 0&&(a[s]={texture:e.createTexture(),usedTimes:0},o.memory.textures++,r=!0),a[s].usedTimes++;let i=a[t.__cacheKey];i!==void 0&&(a[t.__cacheKey].usedTimes--,i.usedTimes===0&&ee(n)),t.__cacheKey=s,t.__webglTexture=a[s].texture}return r}function ue(e,t,n){return Math.floor(Math.floor(e/n)/t)}function de(t,r,i,a){let o=t.updateRanges;if(o.length===0)n.texSubImage2D(e.TEXTURE_2D,0,0,0,r.width,r.height,i,a,r.data);else{o.sort((e,t)=>e.start-t.start);let s=0;for(let e=1;e<o.length;e++){let t=o[s],n=o[e],i=t.start+t.count,a=ue(n.start,r.width,4),c=ue(t.start,r.width,4);n.start<=i+1&&a===c&&ue(n.start+n.count-1,r.width,4)===a?t.count=Math.max(t.count,n.start+n.count-t.start):(++s,o[s]=n)}o.length=s+1;let c=n.getParameter(e.UNPACK_ROW_LENGTH),l=n.getParameter(e.UNPACK_SKIP_PIXELS),u=n.getParameter(e.UNPACK_SKIP_ROWS);n.pixelStorei(e.UNPACK_ROW_LENGTH,r.width);for(let t=0,s=o.length;t<s;t++){let s=o[t],c=Math.floor(s.start/4),l=Math.ceil(s.count/4),u=c%r.width,d=Math.floor(c/r.width),f=l;n.pixelStorei(e.UNPACK_SKIP_PIXELS,u),n.pixelStorei(e.UNPACK_SKIP_ROWS,d),n.texSubImage2D(e.TEXTURE_2D,0,u,d,f,1,i,a,r.data)}t.clearUpdateRanges(),n.pixelStorei(e.UNPACK_ROW_LENGTH,c),n.pixelStorei(e.UNPACK_SKIP_PIXELS,l),n.pixelStorei(e.UNPACK_SKIP_ROWS,u)}}function fe(t,o,s){let c=e.TEXTURE_2D;(o.isDataArrayTexture||o.isCompressedArrayTexture)&&(c=e.TEXTURE_2D_ARRAY),o.isData3DTexture&&(c=e.TEXTURE_3D);let l=le(t,o),u=o.source;n.bindTexture(c,t.__webglTexture,e.TEXTURE0+s);let f=r.get(u);if(u.version!==f.__version||l===!0){if(n.activeTexture(e.TEXTURE0+s),!(typeof ImageBitmap<`u`&&o.image instanceof ImageBitmap)){let t=fw.getPrimaries(fw.workingColorSpace),r=o.colorSpace===``?null:fw.getPrimaries(o.colorSpace),i=o.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,i)}n.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment);let t=v(o.image,!1,i.maxTextureSize);t=xe(o,t);let r=a.convert(o.format,o.colorSpace),p=a.convert(o.type),m=S(o.internalFormat,r,p,o.normalized,o.colorSpace,o.isVideoTexture);ce(c,o);let h,g=o.mipmaps,_=o.isVideoTexture!==!0,x=f.__version===void 0||l===!0,T=u.dataReady,E=w(o,t);if(o.isDepthTexture)m=C(o.format===y9,o.type),x&&(_?n.texStorage2D(e.TEXTURE_2D,1,m,t.width,t.height):n.texImage2D(e.TEXTURE_2D,0,m,t.width,t.height,0,r,p,null));else if(o.isDataTexture){if(g.length>0){_&&x&&n.texStorage2D(e.TEXTURE_2D,E,m,g[0].width,g[0].height);for(let t=0,i=g.length;t<i;t++)h=g[t],_?T&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,r,p,h.data):n.texImage2D(e.TEXTURE_2D,t,m,h.width,h.height,0,r,p,h.data);o.generateMipmaps=!1}else _?(x&&n.texStorage2D(e.TEXTURE_2D,E,m,t.width,t.height),T&&de(o,t,r,p)):n.texImage2D(e.TEXTURE_2D,0,m,t.width,t.height,0,r,p,t.data)}else if(o.isCompressedTexture){if(o.isCompressedArrayTexture){_&&x&&n.texStorage3D(e.TEXTURE_2D_ARRAY,E,m,g[0].width,g[0].height,t.depth);for(let i=0,a=g.length;i<a;i++)if(h=g[i],o.format!==1023){if(r!==null){if(_){if(T){if(o.layerUpdates.size>0){let t=g7(h.width,h.height,o.format,o.type);for(let a of o.layerUpdates){let o=h.data.subarray(a*t/h.data.BYTES_PER_ELEMENT,(a+1)*t/h.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,i,0,0,a,h.width,h.height,1,r,o)}}else n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,i,0,0,0,h.width,h.height,t.depth,r,h.data)}}else n.compressedTexImage3D(e.TEXTURE_2D_ARRAY,i,m,h.width,h.height,t.depth,0,h.data,0,0)}else Sx(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`)}else _?T&&n.texSubImage3D(e.TEXTURE_2D_ARRAY,i,0,0,0,h.width,h.height,t.depth,r,p,h.data):n.texImage3D(e.TEXTURE_2D_ARRAY,i,m,h.width,h.height,t.depth,0,r,p,h.data);o.layerUpdates.size>0&&o.clearLayerUpdates()}else{_&&x&&n.texStorage2D(e.TEXTURE_2D,E,m,g[0].width,g[0].height);for(let t=0,i=g.length;t<i;t++)h=g[t],o.format===1023?_?T&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,r,p,h.data):n.texImage2D(e.TEXTURE_2D,t,m,h.width,h.height,0,r,p,h.data):r===null?Sx(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`):_?T&&n.compressedTexSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,r,h.data):n.compressedTexImage2D(e.TEXTURE_2D,t,m,h.width,h.height,0,h.data)}}else if(o.isDataArrayTexture){if(_){if(x&&n.texStorage3D(e.TEXTURE_2D_ARRAY,E,m,t.width,t.height,t.depth),T){if(o.layerUpdates.size>0){let i=g7(t.width,t.height,o.format,o.type);for(let a of o.layerUpdates){let o=t.data.subarray(a*i/t.data.BYTES_PER_ELEMENT,(a+1)*i/t.data.BYTES_PER_ELEMENT);n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,a,t.width,t.height,1,r,p,o)}o.clearLayerUpdates()}else n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,t.width,t.height,t.depth,r,p,t.data)}}else n.texImage3D(e.TEXTURE_2D_ARRAY,0,m,t.width,t.height,t.depth,0,r,p,t.data)}else if(o.isData3DTexture)_?(x&&n.texStorage3D(e.TEXTURE_3D,E,m,t.width,t.height,t.depth),T&&n.texSubImage3D(e.TEXTURE_3D,0,0,0,0,t.width,t.height,t.depth,r,p,t.data)):n.texImage3D(e.TEXTURE_3D,0,m,t.width,t.height,t.depth,0,r,p,t.data);else if(o.isFramebufferTexture){if(x){if(_)n.texStorage2D(e.TEXTURE_2D,E,m,t.width,t.height);else{let i=t.width,a=t.height;for(let t=0;t<E;t++)n.texImage2D(e.TEXTURE_2D,t,m,i,a,0,r,p,null),i>>=1,a>>=1}}}else if(o.isHTMLTexture){if(`texElementImage2D`in e){let n=e.canvas;if(n.hasAttribute(`layoutsubtree`)||n.setAttribute(`layoutsubtree`,`true`),t.parentNode!==n){n.appendChild(t),d.add(o),n.onpaint=e=>{let t=e.changedElements;for(let e of d)t.includes(e.image)&&(e.needsUpdate=!0)},n.requestPaint();return}if(e.texElementImage2D.length===3)e.texElementImage2D(e.TEXTURE_2D,e.RGBA8,t);else{let n=e.RGBA,r=e.RGBA,i=e.UNSIGNED_BYTE;e.texElementImage2D(e.TEXTURE_2D,0,n,r,i,t)}e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(g.length>0){if(_&&x){let t=Se(g[0]);n.texStorage2D(e.TEXTURE_2D,E,m,t.width,t.height)}for(let t=0,i=g.length;t<i;t++)h=g[t],_?T&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,r,p,h):n.texImage2D(e.TEXTURE_2D,t,m,r,p,h);o.generateMipmaps=!1}else if(_){if(x){let r=Se(t);n.texStorage2D(e.TEXTURE_2D,E,m,r.width,r.height)}T&&n.texSubImage2D(e.TEXTURE_2D,0,0,0,r,p,t)}else n.texImage2D(e.TEXTURE_2D,0,m,r,p,t);y(o)&&o.mipmapsAutoUpdate===!0&&b(c),f.__version=u.version,o.onUpdate&&o.onUpdate(o)}t.__version=o.version}function pe(t,o,s){if(o.image.length!==6)return;let c=le(t,o),l=o.source;n.bindTexture(e.TEXTURE_CUBE_MAP,t.__webglTexture,e.TEXTURE0+s);let u=r.get(l);if(l.version!==u.__version||c===!0){n.activeTexture(e.TEXTURE0+s);let t=fw.getPrimaries(fw.workingColorSpace),r=o.colorSpace===``?null:fw.getPrimaries(o.colorSpace),d=o.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),n.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,d);let f=o.isCompressedTexture||o.image[0].isCompressedTexture,p=o.image[0]&&o.image[0].isDataTexture,m=[];for(let e=0;e<6;e++)!f&&!p?m[e]=v(o.image[e],!0,i.maxCubemapSize):m[e]=p?o.image[e].image:o.image[e],m[e]=xe(o,m[e]);let h=m[0],g=a.convert(o.format,o.colorSpace),_=a.convert(o.type),x=S(o.internalFormat,g,_,o.normalized,o.colorSpace),T=o.isVideoTexture!==!0,E=u.__version===void 0||c===!0,D=l.dataReady,O=w(o,h),k;if(ce(e.TEXTURE_CUBE_MAP,o),o.isDepthTexture){if(x=C(o.format===y9,o.type),E){if(T)n.texStorage2D(e.TEXTURE_CUBE_MAP,1,x,h.width,h.height);else for(let t=0;t<6;t++)n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,x,h.width,h.height,0,g,_,null)}}else if(f){T&&E&&n.texStorage2D(e.TEXTURE_CUBE_MAP,O,x,h.width,h.height);for(let t=0;t<6;t++){k=m[t].mipmaps;for(let r=0;r<k.length;r++){let i=k[r];o.format===1023?T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,x,i.width,i.height,0,g,_,i.data):g===null?Sx(`WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()`):T?D&&n.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,i.data):n.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,x,i.width,i.height,0,i.data)}}}else{if(k=o.mipmaps,T&&E){k.length>0&&O++;let t=Se(m[0]);n.texStorage2D(e.TEXTURE_CUBE_MAP,O,x,t.width,t.height)}for(let t=0;t<6;t++)if(p){T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,m[t].width,m[t].height,g,_,m[t].data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,x,m[t].width,m[t].height,0,g,_,m[t].data);for(let r=0;r<k.length;r++){let i=k[r].image[t].image;T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,x,i.width,i.height,0,g,_,i.data)}}else{T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,g,_,m[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,x,g,_,m[t]);for(let r=0;r<k.length;r++){let i=k[r];T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,g,_,i.image[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,x,g,_,i.image[t])}}}y(o)&&o.mipmapsAutoUpdate===!0&&b(e.TEXTURE_CUBE_MAP),u.__version=l.version,o.onUpdate&&o.onUpdate(o)}t.__version=o.version}function me(t,i,o,c,l,u){let d=a.convert(o.format,o.colorSpace),f=a.convert(o.type),p=S(o.internalFormat,d,f,o.normalized,o.colorSpace),m=r.get(i),h=r.get(o);if(h.__renderTarget=i,!m.__hasExternalTextures){let t=Math.max(1,i.width>>u),r=Math.max(1,i.height>>u);l===e.TEXTURE_3D||l===e.TEXTURE_2D_ARRAY?n.texImage3D(l,u,p,t,r,i.depth,0,d,f,null):n.texImage2D(l,u,p,t,r,0,d,f,null)}n.bindFramebuffer(e.FRAMEBUFFER,t),be(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,c,l,h.__webglTexture,0,ye(i)):(l===e.TEXTURE_2D||l>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&l<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,c,l,h.__webglTexture,u),n.bindFramebuffer(e.FRAMEBUFFER,null)}function he(t,n,r){if(e.bindRenderbuffer(e.RENDERBUFFER,t),n.depthBuffer){let i=n.depthTexture,a=i&&i.isDepthTexture?i.type:null,o=C(n.stencilBuffer,a),c=n.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;be(n)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,ye(n),o,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,ye(n),o,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,o,n.width,n.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,c,e.RENDERBUFFER,t)}else{let t=n.textures;for(let i=0;i<t.length;i++){let o=t[i],c=a.convert(o.format,o.colorSpace),l=a.convert(o.type),u=S(o.internalFormat,c,l,o.normalized,o.colorSpace);be(n)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,ye(n),u,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,ye(n),u,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,u,n.width,n.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function ge(t,i,a){let o=i.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(e.FRAMEBUFFER,t),!(i.depthTexture&&i.depthTexture.isDepthTexture))throw Error(`THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.`);let c=r.get(i.depthTexture);c.__renderTarget=i;let l=o?i.depthTexture.image[0]:i.depthTexture.image;c.__webglTexture&&l.width===i.width&&l.height===i.height||(l.width=i.width,l.height=i.height,i.depthTexture.needsUpdate=!0),o?ie(i.depthTexture,0):re(i.depthTexture,0);let u=c.__webglTexture,d=ye(i),f=o?e.TEXTURE_CUBE_MAP_POSITIVE_X+a:e.TEXTURE_2D,p=i.depthTexture.format===1027?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(i.depthTexture.format===1026)be(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else if(i.depthTexture.format===1027)be(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else throw Error(`THREE.WebGLTextures: Unknown depthTexture format.`)}function _e(t){let i=r.get(t),a=t.isWebGLCubeRenderTarget===!0;if(i.__boundDepthTexture!==t.depthTexture){let e=t.depthTexture;if(i.__depthDisposeCallback&&i.__depthDisposeCallback(),e){let t=()=>{delete i.__boundDepthTexture,delete i.__depthDisposeCallback,e.removeEventListener(`dispose`,t)};e.addEventListener(`dispose`,t),i.__depthDisposeCallback=t}i.__boundDepthTexture=e}if(t.depthTexture&&!i.__autoAllocateDepthBuffer){if(a)for(let e=0;e<6;e++)ge(i.__webglFramebuffer[e],t,e);else t.texture.mipmaps.length>0?ge(i.__webglFramebuffer[0],t,0):ge(i.__webglFramebuffer,t,0)}else if(a){i.__webglDepthbuffer=[];for(let r=0;r<6;r++)if(n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[r]),i.__webglDepthbuffer[r]===void 0)i.__webglDepthbuffer[r]=e.createRenderbuffer(),he(i.__webglDepthbuffer[r],t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,a=i.__webglDepthbuffer[r];e.bindRenderbuffer(e.RENDERBUFFER,a),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,a)}}else if(t.texture.mipmaps.length>0?n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[0]):n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer),i.__webglDepthbuffer===void 0)i.__webglDepthbuffer=e.createRenderbuffer(),he(i.__webglDepthbuffer,t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,r=i.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,r),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,r)}n.bindFramebuffer(e.FRAMEBUFFER,null)}let ve=[];function ye(e){return Math.min(i.maxSamples,e.samples)}function be(e){let n=r.get(e);return e.samples>0&&t.has(`WEBGL_multisampled_render_to_texture`)===!0&&n.__useRenderToTexture!==!1}function xe(e,t){let n=e.colorSpace,r=e.format,i=e.type;return e.isCompressedTexture===!0||e.isVideoTexture===!0||n!==`srgb-linear`&&n!==``&&(fw.getTransfer(n)===`srgb`?(r!==1023||i!==1009)&&Sx(`WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.`):Cx(`WebGLTextures: Unsupported texture color space:`,n)),t}function Se(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement?(l.width=e.naturalWidth||e.width,l.height=e.naturalHeight||e.height):typeof VideoFrame<`u`&&e instanceof VideoFrame?(l.width=e.displayWidth,l.height=e.displayHeight):(l.width=e.width,l.height=e.height),l}this.allocateTextureUnit=function(){let e=te;return e>=i.maxTextures&&Sx(`WebGLTextures: Trying to use `+(e+1)+` texture units while this GPU supports only `+i.maxTextures),te+=1,e},this.resetTextureUnits=function(){te=0},this.getTextureUnits=function(){return te},this.setTextureUnits=function(e){te=e},this.setTexture2D=re,this.setTexture2DArray=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?fe(a,t,i):(t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null),n.bindTexture(e.TEXTURE_2D_ARRAY,a.__webglTexture,e.TEXTURE0+i))},this.setTexture3D=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?fe(a,t,i):n.bindTexture(e.TEXTURE_3D,a.__webglTexture,e.TEXTURE0+i)},this.setTextureCube=ie,this.rebindTextures=function(t,n,i){let a=r.get(t);n!==void 0&&me(a.__webglFramebuffer,t,t.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),i!==void 0&&_e(t)},this.setupRenderTarget=function(t){let i=t.texture,s=r.get(t),c=r.get(i);t.addEventListener(`dispose`,O),T(t);let l=t.textures,u=t.isWebGLCubeRenderTarget===!0,d=l.length>1;if(d||(c.__webglTexture===void 0&&(c.__webglTexture=e.createTexture()),c.__version=i.version,o.memory.textures++),u){s.__webglFramebuffer=[];for(let t=0;t<6;t++)if(i.mipmaps.length>0){s.__webglFramebuffer[t]=[];for(let n=0;n<i.mipmaps.length;n++)s.__webglFramebuffer[t][n]=e.createFramebuffer()}else s.__webglFramebuffer[t]=e.createFramebuffer()}else{if(i.mipmaps.length>0){s.__webglFramebuffer=[];for(let t=0;t<i.mipmaps.length;t++)s.__webglFramebuffer[t]=e.createFramebuffer()}else s.__webglFramebuffer=e.createFramebuffer();if(d)for(let t=0,n=l.length;t<n;t++){let n=r.get(l[t]);n.__webglTexture===void 0&&(n.__webglTexture=e.createTexture(),o.memory.textures++)}if(t.samples>0&&be(t)===!1){s.__webglMultisampledFramebuffer=e.createFramebuffer(),s.__webglColorRenderbuffer=[],n.bindFramebuffer(e.FRAMEBUFFER,s.__webglMultisampledFramebuffer);for(let n=0;n<l.length;n++){let r=l[n];s.__webglColorRenderbuffer[n]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,s.__webglColorRenderbuffer[n]);let i=a.convert(r.format,r.colorSpace),o=a.convert(r.type),c=S(r.internalFormat,i,o,r.normalized,r.colorSpace,t.isXRRenderTarget===!0),u=ye(t);e.renderbufferStorageMultisample(e.RENDERBUFFER,u,c,t.width,t.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+n,e.RENDERBUFFER,s.__webglColorRenderbuffer[n])}e.bindRenderbuffer(e.RENDERBUFFER,null),t.depthBuffer&&(s.__webglDepthRenderbuffer=e.createRenderbuffer(),he(s.__webglDepthRenderbuffer,t,!0)),n.bindFramebuffer(e.FRAMEBUFFER,null)}}if(u){n.bindTexture(e.TEXTURE_CUBE_MAP,c.__webglTexture),ce(e.TEXTURE_CUBE_MAP,i);for(let n=0;n<6;n++)if(i.mipmaps.length>0)for(let r=0;r<i.mipmaps.length;r++)me(s.__webglFramebuffer[n][r],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,r);else me(s.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,0);y(i)?b(e.TEXTURE_CUBE_MAP):i.mipmaps.length>0&&e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}else if(d){for(let i=0,a=l.length;i<a;i++){let a=l[i],o=r.get(a),c=e.TEXTURE_2D;(t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(c=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(c,o.__webglTexture),ce(c,a),me(s.__webglFramebuffer,t,a,e.COLOR_ATTACHMENT0+i,c,0),y(a)&&b(c)}n.unbindTexture()}else{let r=e.TEXTURE_2D;if((t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(r=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(r,c.__webglTexture),ce(r,i),i.mipmaps.length>0)for(let n=0;n<i.mipmaps.length;n++)me(s.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,r,n);else me(s.__webglFramebuffer,t,i,e.COLOR_ATTACHMENT0,r,0);y(i)?b(r):i.mipmaps.length>0&&e.texParameteri(r,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}t.depthBuffer&&_e(t)},this.updateRenderTargetMipmap=function(e){let t=e.textures;for(let i=0,a=t.length;i<a;i++){let a=t[i];if(y(a)&&a.mipmapsAutoUpdate===!0){let t=x(e),i=r.get(a).__webglTexture;n.bindTexture(t,i),b(t),n.unbindTexture()}}},this.updateMultisampleRenderTarget=function(t){if(t.samples>0){if(be(t)===!1){let i=t.textures,a=t.width,o=t.height,s=e.COLOR_BUFFER_BIT,l=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,u=r.get(t),d=i.length>1;if(d)for(let t=0;t<i.length;t++)n.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,null),n.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,null,0);n.bindFramebuffer(e.READ_FRAMEBUFFER,u.__webglMultisampledFramebuffer),t.texture.mipmaps.length>0?n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglFramebuffer[0]):n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglFramebuffer);for(let n=0;n<i.length;n++){if(t.resolveDepthBuffer&&(t.depthBuffer&&(s|=e.DEPTH_BUFFER_BIT),t.stencilBuffer&&t.resolveStencilBuffer&&(s|=e.STENCIL_BUFFER_BIT)),d){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,u.__webglColorRenderbuffer[n]);let t=r.get(i[n]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,t,0)}e.blitFramebuffer(0,0,a,o,0,0,a,o,s,e.NEAREST),c===!0&&(ve.length=0,ve.push(e.COLOR_ATTACHMENT0+n),t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&ve.push(l),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,ve))}if(n.bindFramebuffer(e.READ_FRAMEBUFFER,null),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),d)for(let t=0;t<i.length;t++){n.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,u.__webglColorRenderbuffer[t]);let a=r.get(i[t]).__webglTexture;n.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,a,0)}n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglMultisampledFramebuffer)}else if(t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&c){let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[n])}}},this.setupDepthRenderbuffer=_e,this.setupFrameBufferTexture=me,this.useMultisampledRTT=be,this.dispose=function(){for(let e of m){let t=e.deref();t!==void 0&&(t.isRenderTarget===!0?A(t):k(t))}m.clear(),d.clear()}}function xF(e,t){return{convert:function(n,r=``){let i,a=fw.getTransfer(r);if(n===1009)return e.UNSIGNED_BYTE;if(n===1017)return e.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return e.UNSIGNED_SHORT_5_5_5_1;if(n===35902)return e.UNSIGNED_INT_5_9_9_9_REV;if(n===35899)return e.UNSIGNED_INT_10F_11F_11F_REV;if(n===1010)return e.BYTE;if(n===1011)return e.SHORT;if(n===1012)return e.UNSIGNED_SHORT;if(n===1013)return e.INT;if(n===1014)return e.UNSIGNED_INT;if(n===1015)return e.FLOAT;if(n===1016)return e.HALF_FLOAT;if(n===1021)return e.ALPHA;if(n===1022)return e.RGB;if(n===1023)return e.RGBA;if(n===1026)return e.DEPTH_COMPONENT;if(n===1027)return e.DEPTH_STENCIL;if(n===1028)return e.RED;if(n===1029)return e.RED_INTEGER;if(n===1030)return e.RG;if(n===1031)return e.RG_INTEGER;if(n===1033)return e.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779){if(a===`srgb`){if((i=t.get(`WEBGL_compressed_texture_s3tc_srgb`))!==null){if(n===33776)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null}else if((i=t.get(`WEBGL_compressed_texture_s3tc`))!==null){if(n===33776)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null}if(n===35840||n===35841||n===35842||n===35843){if((i=t.get(`WEBGL_compressed_texture_pvrtc`))!==null){if(n===35840)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null}if(n===36196||n===37492||n===37496||n===37488||n===37489||n===37490||n===37491){if((i=t.get(`WEBGL_compressed_texture_etc`))!==null){if(n===36196||n===37492)return a===`srgb`?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(n===37496)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC;if(n===37488)return i.COMPRESSED_R11_EAC;if(n===37489)return i.COMPRESSED_SIGNED_R11_EAC;if(n===37490)return i.COMPRESSED_RG11_EAC;if(n===37491)return i.COMPRESSED_SIGNED_RG11_EAC}else return null}if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821){if((i=t.get(`WEBGL_compressed_texture_astc`))!==null){if(n===37808)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null}if(n===36492||n===36494||n===36495){if((i=t.get(`EXT_texture_compression_bptc`))!==null){if(n===36492)return a===`srgb`?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null}if(n===36283||n===36284||n===36285||n===36286){if((i=t.get(`EXT_texture_compression_rgtc`))!==null){if(n===36283)return i.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null}return n===1020?e.UNSIGNED_INT_24_8:e[n]===void 0?null:e[n]}}}function SF(e,t){function n(e,t){e.matrixAutoUpdate===!0&&e.updateMatrix(),t.value.copy(e.matrix)}function r(e,r){e.opacity.value=r.opacity,r.color&&e.diffuse.value.copy(r.color),r.emissive&&e.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(e.map.value=r.map,n(r.map,e.mapTransform)),r.alphaMap&&(e.alphaMap.value=r.alphaMap,n(r.alphaMap,e.alphaMapTransform)),r.bumpMap&&(e.bumpMap.value=r.bumpMap,n(r.bumpMap,e.bumpMapTransform),e.bumpScale.value=r.bumpScale,r.side===1&&(e.bumpScale.value*=-1)),r.normalMap&&(e.normalMap.value=r.normalMap,n(r.normalMap,e.normalMapTransform),e.normalScale.value.copy(r.normalScale),r.side===1&&e.normalScale.value.negate()),r.displacementMap&&(e.displacementMap.value=r.displacementMap,n(r.displacementMap,e.displacementMapTransform),e.displacementScale.value=r.displacementScale,e.displacementBias.value=r.displacementBias),r.emissiveMap&&(e.emissiveMap.value=r.emissiveMap,n(r.emissiveMap,e.emissiveMapTransform)),r.specularMap&&(e.specularMap.value=r.specularMap,n(r.specularMap,e.specularMapTransform)),r.alphaTest>0&&(e.alphaTest.value=r.alphaTest);let i=t.get(r),a=i.envMap,o=i.envMapRotation;a&&(e.envMap.value=a,e.envMapRotation.value.setFromMatrix4(tR.makeRotationFromEuler(o)).transpose(),a.isCubeTexture&&a.isRenderTargetTexture===!1&&e.envMapRotation.value.premultiply(nR),e.reflectivity.value=r.reflectivity,e.ior.value=r.ior,e.refractionRatio.value=r.refractionRatio),r.lightMap&&(e.lightMap.value=r.lightMap,e.lightMapIntensity.value=r.lightMapIntensity,n(r.lightMap,e.lightMapTransform)),r.aoMap&&(e.aoMap.value=r.aoMap,e.aoMapIntensity.value=r.aoMapIntensity,n(r.aoMap,e.aoMapTransform))}function i(e,t,r,i){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.size.value=t.size*r,e.scale.value=i*.5,t.map&&(e.map.value=t.map,n(t.map,e.uvTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function a(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.rotation.value=t.rotation,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function o(e,t){e.metalness.value=t.metalness,t.metalnessMap&&(e.metalnessMap.value=t.metalnessMap,n(t.metalnessMap,e.metalnessMapTransform)),e.roughness.value=t.roughness,t.roughnessMap&&(e.roughnessMap.value=t.roughnessMap,n(t.roughnessMap,e.roughnessMapTransform)),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)}function s(e,t,r){e.ior.value=t.ior,t.diffuseRoughness>0&&(e.diffuseRoughness.value=t.diffuseRoughness,t.diffuseRoughnessMap&&(e.diffuseRoughnessMap.value=t.diffuseRoughnessMap,n(t.diffuseRoughnessMap,e.diffuseRoughnessMapTransform))),t.sheen>0&&(e.sheenColor.value.copy(t.sheenColor).multiplyScalar(t.sheen),e.sheenRoughness.value=t.sheenRoughness,t.sheenColorMap&&(e.sheenColorMap.value=t.sheenColorMap,n(t.sheenColorMap,e.sheenColorMapTransform)),t.sheenRoughnessMap&&(e.sheenRoughnessMap.value=t.sheenRoughnessMap,n(t.sheenRoughnessMap,e.sheenRoughnessMapTransform))),t.clearcoat>0&&(e.clearcoat.value=t.clearcoat,e.clearcoatRoughness.value=t.clearcoatRoughness,t.clearcoatMap&&(e.clearcoatMap.value=t.clearcoatMap,n(t.clearcoatMap,e.clearcoatMapTransform)),t.clearcoatRoughnessMap&&(e.clearcoatRoughnessMap.value=t.clearcoatRoughnessMap,n(t.clearcoatRoughnessMap,e.clearcoatRoughnessMapTransform)),t.clearcoatNormalMap&&(e.clearcoatNormalMap.value=t.clearcoatNormalMap,n(t.clearcoatNormalMap,e.clearcoatNormalMapTransform),e.clearcoatNormalScale.value.copy(t.clearcoatNormalScale),t.side===1&&e.clearcoatNormalScale.value.negate())),t.dispersion>0&&(e.dispersion.value=t.dispersion),t.retroreflectivity>0&&(e.retroreflectivity.value=t.retroreflectivity),t.iridescence>0&&(e.iridescence.value=t.iridescence,e.iridescenceIOR.value=t.iridescenceIOR,e.iridescenceThicknessMinimum.value=t.iridescenceThicknessMinimum,e.iridescenceThicknessMaximum.value=t.iridescenceThicknessMaximum,t.iridescenceMap&&(e.iridescenceMap.value=t.iridescenceMap,n(t.iridescenceMap,e.iridescenceMapTransform)),t.iridescenceThicknessMap&&(e.iridescenceThicknessMap.value=t.iridescenceThicknessMap,n(t.iridescenceThicknessMap,e.iridescenceThicknessMapTransform))),t.transmission>0&&(e.transmission.value=t.transmission,e.transmissionSamplerMap.value=r.texture,e.transmissionSamplerSize.value.set(r.width,r.height),t.transmissionMap&&(e.transmissionMap.value=t.transmissionMap,n(t.transmissionMap,e.transmissionMapTransform)),e.thickness.value=t.thickness,t.thicknessMap&&(e.thicknessMap.value=t.thicknessMap,n(t.thicknessMap,e.thicknessMapTransform)),e.attenuationDistance.value=t.attenuationDistance,e.attenuationColor.value.copy(t.attenuationColor)),t.anisotropy>0&&(e.anisotropyVector.value.set(t.anisotropy*Math.cos(t.anisotropyRotation),t.anisotropy*Math.sin(t.anisotropyRotation)),t.anisotropyMap&&(e.anisotropyMap.value=t.anisotropyMap,n(t.anisotropyMap,e.anisotropyMapTransform))),e.specularIntensity.value=t.specularIntensity,e.specularColor.value.copy(t.specularColor),t.specularColorMap&&(e.specularColorMap.value=t.specularColorMap,n(t.specularColorMap,e.specularColorMapTransform)),t.specularIntensityMap&&(e.specularIntensityMap.value=t.specularIntensityMap,n(t.specularIntensityMap,e.specularIntensityMapTransform))}return{refreshFogUniforms:function(t,n){n.color.getRGB(t.fogColor.value,c7(e)),n.isFog?(t.fogNear.value=n.near,t.fogFar.value=n.far):n.isFogExp2&&(t.fogDensity.value=n.density)},refreshMaterialUniforms:function(e,c,l,u,d){c.isNodeMaterial?c.uniformsNeedUpdate=!1:c.isMeshBasicMaterial?r(e,c):c.isMeshLambertMaterial?(r(e,c),c.envMap&&(e.envMapIntensity.value=c.envMapIntensity)):c.isMeshToonMaterial?(r(e,c),function(e,t){t.gradientMap&&(e.gradientMap.value=t.gradientMap)}(e,c)):c.isMeshPhongMaterial?(r(e,c),function(e,t){e.specular.value.copy(t.specular),e.shininess.value=Math.max(t.shininess,1e-4)}(e,c),c.envMap&&(e.envMapIntensity.value=c.envMapIntensity)):c.isMeshStandardMaterial?(r(e,c),o(e,c),c.isMeshPhysicalMaterial&&s(e,c,d)):c.isMeshMatcapMaterial?(r(e,c),function(e,t){t.matcap&&(e.matcap.value=t.matcap)}(e,c)):c.isMeshDepthMaterial?r(e,c):c.isMeshDistanceMaterial?(r(e,c),function(e,n){let r=t.get(n).light;e.referencePosition.value.setFromMatrixPosition(r.matrixWorld),e.nearDistance.value=r.shadow.camera.near,e.farDistance.value=r.shadow.camera.far}(e,c)):c.isMeshNormalMaterial?r(e,c):c.isLineBasicMaterial?(function(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform))}(e,c),c.isLineDashedMaterial&&function(e,t){e.dashSize.value=t.dashSize,e.totalSize.value=t.dashSize+t.gapSize,e.scale.value=t.scale}(e,c)):c.isPointsMaterial?i(e,c,l,u):c.isSpriteMaterial?a(e,c):c.isShadowMaterial?(e.color.value.copy(c.color),e.opacity.value=c.opacity):c.isShaderMaterial&&(c.uniformsNeedUpdate=!1)}}}function CF(e,t,n,r){let i={},a={};function o(t){let n=i[t.id],r=t.uniforms,a=t.__cache;e.bindBuffer(e.UNIFORM_BUFFER,n);for(let e=0,t=r.length;e<t;e++){let t=r[e];if(Array.isArray(t))for(let n=0,r=t.length;n<r;n++)s(t[n],e,n,a);else s(t,e,0,a)}e.bindBuffer(e.UNIFORM_BUFFER,null)}function s(t,n,r,i){if(l(t,n,r,i)===!0){let n=t.__offset,r=t.value;if(Array.isArray(r)){let e=0;for(let n=0;n<r.length;n++){let i=r[n],a=f(i,!0);c(i,t.__data,e),e+=a.storage/Float32Array.BYTES_PER_ELEMENT}}else c(r,t.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,n,t.__data)}}function c(e,t,n){typeof e==`number`||typeof e==`boolean`?t[n]=e:e.isMatrix3?(t[n]=e.elements[0],t[n+1]=e.elements[1],t[n+2]=e.elements[2],t[n+3]=0,t[n+4]=e.elements[3],t[n+5]=e.elements[4],t[n+6]=e.elements[5],t[n+7]=0,t[n+8]=e.elements[6],t[n+9]=e.elements[7],t[n+10]=e.elements[8],t[n+11]=0):ArrayBuffer.isView(e)?t.set(e.subarray(0,t.length-n),n):e.toArray(t,n)}function l(e,t,n,r){let i=e.value,a=t+`_`+n;if(Array.isArray(i)){r[a]===void 0&&(r[a]=[]);let e=r[a],t=!1;for(let n=0;n<i.length;n++)u(i[n],e,n)===!0&&(t=!0);return t}return u(i,r,a)}function u(e,t,n){if(t[n]===void 0)return t[n]=typeof e==`number`||typeof e==`boolean`?e:ArrayBuffer.isView(e)?e.slice():e.clone(),!0;{let r=t[n];if(typeof e==`number`||typeof e==`boolean`){if(r!==e)return t[n]=e,!0}else if(ArrayBuffer.isView(e))return!0;else if(r.equals(e)===!1)return r.copy(e),!0}return!1}function d(e){let t=e.uniforms,n=0;for(let e=0,r=t.length;e<r;e++){let r=Array.isArray(t[e])?t[e]:[t[e]];for(let i=0,a=r.length;i<a;i++){let a=r[i],o=Array.isArray(a.value)?a.value:[a.value],s=Array.isArray(t[e])||Array.isArray(a.value),c=n;for(let e=0,t=o.length;e<t;e++){let t=f(o[e],s),r=n%16,i=r%t.boundary,a=r+i;n+=i,a!==0&&16-a<t.storage&&(n+=16-a),e===0&&(c=n),n+=t.storage}a.__data=new(a.type===`int`?Int32Array:a.type===`uint`?Uint32Array:Float32Array)((n-c)/Float32Array.BYTES_PER_ELEMENT),a.__offset=c}}let r=n%16;return r>0&&(n+=16-r),e.__size=n,e.__cache={},this}function f(e,t){let n={boundary:0,storage:0};return typeof e==`number`||typeof e==`boolean`?(n.boundary=4,n.storage=4):e.isVector2?(n.boundary=8,n.storage=8):e.isVector3||e.isColor?(n.boundary=16,n.storage=12):e.isVector4?(n.boundary=16,n.storage=16):e.isMatrix3?(n.boundary=16,n.storage=48):e.isMatrix4?(n.boundary=16,n.storage=64):e.isTexture?Sx(`WebGLRenderer: Texture samplers can not be part of an uniforms group.`):ArrayBuffer.isView(e)?(n.boundary=16,n.storage=e.byteLength):Sx(`WebGLRenderer: Unsupported uniform value type.`,e),t===!0&&(n.boundary=16,n.storage=Math.ceil(n.storage/16)*16),n}function p(t){let n=t.target;n.removeEventListener(`dispose`,p),e.deleteBuffer(i[n.id]),delete i[n.id],delete a[n.id]}return{bind:function(e,t){let n=t.program;r.uniformBlockBinding(e,n,i[e.id])},update:function(n,s){let c=i[n.id];c===void 0&&(d(n),c=function(t){let n=e.createBuffer(),r=t.__size,i=t.usage;return e.bindBuffer(e.UNIFORM_BUFFER,n),e.bufferData(e.UNIFORM_BUFFER,r,i),e.bindBuffer(e.UNIFORM_BUFFER,null),n}(n),i[n.id]=c,n.addEventListener(`dispose`,p));let l=s.program;r.updateUBOMapping(n,l);let u=t.render.frame;a[n.id]!==u&&(o(n),a[n.id]=u)},dispose:function(){for(let t in i)e.deleteBuffer(i[t]);i={},a={}}}}function wF(){return iR===null&&(iR=new TO(rR,16,16,S9,l9),iR.name=`DFG_LUT`,iR.minFilter=E7,iR.magFilter=E7,iR.wrapS=x7,iR.wrapT=x7,iR.generateMipmaps=!1,iR.needsUpdate=!0),iR}var TF,$,EF,eI,tI,nI,rI,iI,aI,oI,sI,cI,lI,uI,dI,fI,pI,mI,hI,gI,_I,vI,yI,bI,xI,SI,CI,wI,TI,EI,eL,tL,nL,rL,iL,aL,oL,sL,cL,lL,uL,dL,fL,pL,mL,hL,gL,_L,vL,yL,bL,xL,SL,CL,wL,TL,EL,eR,tR,nR,rR,iR,aR,oR=o((()=>{nM(),TF={alphahash_fragment:`#ifdef USE_ALPHAHASH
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
}`},$={common:{diffuse:{value:new aE(0xffffff)},opacity:{value:1},map:{value:null},mapTransform:{value:new cw},alphaMap:{value:null},alphaMapTransform:{value:new cw},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new cw}},envmap:{envMap:{value:null},envMapRotation:{value:new cw},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new cw}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new cw}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new cw},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new cw},normalScale:{value:new iw(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new cw},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new cw}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new cw}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new cw}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new aE(0xffffff)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new aE(0xffffff)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new cw},alphaTest:{value:0},uvTransform:{value:new cw}},sprite:{diffuse:{value:new aE(0xffffff)},opacity:{value:1},center:{value:new iw(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new cw},alphaMap:{value:null},alphaMapTransform:{value:new cw},alphaTest:{value:0}}},EF={basic:{uniforms:a7([$.common,$.specularmap,$.envmap,$.aomap,$.lightmap,$.fog]),vertexShader:TF.meshbasic_vert,fragmentShader:TF.meshbasic_frag},lambert:{uniforms:a7([$.common,$.specularmap,$.envmap,$.aomap,$.lightmap,$.emissivemap,$.bumpmap,$.normalmap,$.displacementmap,$.fog,$.lights,{emissive:{value:new aE(0)},envMapIntensity:{value:1}}]),vertexShader:TF.meshlambert_vert,fragmentShader:TF.meshlambert_frag},phong:{uniforms:a7([$.common,$.specularmap,$.envmap,$.aomap,$.lightmap,$.emissivemap,$.bumpmap,$.normalmap,$.displacementmap,$.fog,$.lights,{emissive:{value:new aE(0)},specular:{value:new aE(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:TF.meshphong_vert,fragmentShader:TF.meshphong_frag},standard:{uniforms:a7([$.common,$.envmap,$.aomap,$.lightmap,$.emissivemap,$.bumpmap,$.normalmap,$.displacementmap,$.roughnessmap,$.metalnessmap,$.fog,$.lights,{emissive:{value:new aE(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:TF.meshphysical_vert,fragmentShader:TF.meshphysical_frag},toon:{uniforms:a7([$.common,$.aomap,$.lightmap,$.emissivemap,$.bumpmap,$.normalmap,$.displacementmap,$.gradientmap,$.fog,$.lights,{emissive:{value:new aE(0)}}]),vertexShader:TF.meshtoon_vert,fragmentShader:TF.meshtoon_frag},matcap:{uniforms:a7([$.common,$.bumpmap,$.normalmap,$.displacementmap,$.fog,{matcap:{value:null}}]),vertexShader:TF.meshmatcap_vert,fragmentShader:TF.meshmatcap_frag},points:{uniforms:a7([$.points,$.fog]),vertexShader:TF.points_vert,fragmentShader:TF.points_frag},dashed:{uniforms:a7([$.common,$.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:TF.linedashed_vert,fragmentShader:TF.linedashed_frag},depth:{uniforms:a7([$.common,$.displacementmap]),vertexShader:TF.depth_vert,fragmentShader:TF.depth_frag},normal:{uniforms:a7([$.common,$.bumpmap,$.normalmap,$.displacementmap,{opacity:{value:1}}]),vertexShader:TF.meshnormal_vert,fragmentShader:TF.meshnormal_frag},sprite:{uniforms:a7([$.sprite,$.fog]),vertexShader:TF.sprite_vert,fragmentShader:TF.sprite_frag},background:{uniforms:{uvTransform:{value:new cw},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:TF.background_vert,fragmentShader:TF.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new cw}},vertexShader:TF.backgroundCube_vert,fragmentShader:TF.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:TF.cube_vert,fragmentShader:TF.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:TF.equirect_vert,fragmentShader:TF.equirect_frag},distance:{uniforms:a7([$.common,$.displacementmap,{referencePosition:{value:new Q},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:TF.distance_vert,fragmentShader:TF.distance_frag},shadow:{uniforms:a7([$.lights,$.fog,{color:{value:new aE(0)},opacity:{value:1}}]),vertexShader:TF.shadow_vert,fragmentShader:TF.shadow_frag}},EF.physical={uniforms:a7([EF.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new cw},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new cw},clearcoatNormalScale:{value:new iw(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new cw},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new cw},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new cw},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new cw},sheen:{value:0},sheenColor:{value:new aE(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new cw},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new cw},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new cw},transmissionSamplerSize:{value:new iw},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new cw},attenuationDistance:{value:0},attenuationColor:{value:new aE(0)},specularColor:{value:new aE(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new cw},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new cw},anisotropyVector:{value:new iw},anisotropyMap:{value:null},anisotropyMapTransform:{value:new cw}}]),vertexShader:TF.meshphysical_vert,fragmentShader:TF.meshphysical_frag},eI={r:0,b:0,g:0},tI=new Tw,(nI=new cw).set(-1,0,0,0,1,0,0,0,1),rI=class extends Sw{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new _k(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new Sk(5,5,5),i=new eA({name:`CubemapFromEquirect`,uniforms:i7(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});i.uniforms.tEquirect.value=t;let a=new wO(r,i),o=t.minFilter;return t.minFilter===1008&&(t.minFilter=E7),new pj(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let i=e.getRenderTarget();for(let i=0;i<6;i++)e.setRenderTarget(this,i),e.clear(t,n,r);e.setRenderTarget(i)}},iI=256,aI=3,oI=20,sI=256,cI=16,lI=3,uI=new Q,dI=new aE,fI=class e{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new pj(1,10,null),this._boxMesh=new wO(new Sk(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,r=100,i={}){let{size:a=256,position:o=uI}=i,s=this._renderer;this._setSize(a);let c=this._allocateTarget(),l=this._getSourceTarget(!0);t>0&&(l.texture.mipmapsAutoUpdate=!1);let u=s.autoClear,d=s.autoClearColor,f=s.autoClearDepth,p=s.autoClearStencil,m=e.background;s.autoClear=!0,s.autoClearColor=!0,s.autoClearDepth=!0,s.autoClearStencil=!0,m===null&&(e.background=s.getClearColor(dI));let h=new pj(n,r,l);return h.position.copy(o),h.update(s,e),s.autoClear=u,s.autoClearColor=d,s.autoClearDepth=f,s.autoClearStencil=p,e.background=m,t>0&&(l.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=gM(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=hM(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(iI,_5(e))}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?iI:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=uM(e,!1,!1),n=Math.log2(e)-aI;for(let r=0;r<=n;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name=`PMREM`,t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=uM(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,n){let r=this._boxMesh,i=this._cubeCamera;r.material=n,i.renderTarget=e,i.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),i.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===301||e.mapping===302?(this._cubemapMaterial===null&&(this._cubemapMaterial=gM()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=hM()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=fM(),this._integrationMaterial=pM());let n=this._cubeSize,r=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(n/cI);for(let o=0;o<=r;o++){let s=e.lodToRoughness(o,r);if(o>r-lI)a.roughness.value=s,this._renderCube(t,o,this._integrationMaterial);else{let e=s>0?Math.log2(n)+.5*Math.log2(6/(sI*s**4))+.5:0;i.roughness.value=s,i.lodBias.value=e,this._renderCube(t,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=mM());let n=this._blurMaterial,r=n.uniforms,i=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=i.texture,this._renderCube(e,0,n),r.envMap.value=e.texture,this._renderCube(i,0,n)}},pI={1:`LINEAR_TONE_MAPPING`,2:`REINHARD_TONE_MAPPING`,3:`CINEON_TONE_MAPPING`,4:`ACES_FILMIC_TONE_MAPPING`,6:`AGX_TONE_MAPPING`,7:`NEUTRAL_TONE_MAPPING`,5:`CUSTOM_TONE_MAPPING`},mI=new yw,hI=new yk(1,1),gI=new bk(1),_I=new Cw,vI=new ww,yI=new _k,bI=[],xI=[],SI=new Float32Array(16),CI=new Float32Array(9),wI=new Float32Array(4),TI=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=SN(t.type)}},EI=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=hP(t.type)}},eL=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let i=0,a=r.length;i!==a;++i){let a=r[i];a.setValue(e,t[a.id],n)}}},tL=/(\w+)(\])?(\[|\.)?/g,nL=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let n=e.getActiveUniform(t,r);_P(n,e.getUniformLocation(t,n.name),this)}let r=[],i=[];for(let t of this.seq)t.type===e.SAMPLER_2D_SHADOW||t.type===e.SAMPLER_CUBE_SHADOW||t.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(t):i.push(t);r.length>0&&(this.seq=r.concat(i))}setValue(e,t,n,r){let i=this.map[t];i!==void 0&&i.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let i=0,a=t.length;i!==a;++i){let a=t[i],o=n[a.id];o.needsUpdate!==!1&&a.setValue(e,o.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,i=e.length;r!==i;++r){let i=e[r];i.id in t&&n.push(i)}return n}},rL=37297,iL=0,aL=new cw,oL={1:`Linear`,2:`Reinhard`,3:`Cineon`,4:`ACESFilmic`,6:`AgX`,7:`Neutral`,5:`Custom`},sL=new Q,cL=/^[ \t]*#include +<([\w\d./]+)>/gm,lL=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g,uL={1:`SHADOWMAP_TYPE_PCF`,3:`SHADOWMAP_TYPE_VSM`},dL={302:`ENVMAP_MODE_REFRACTION`},fL={0:`ENVMAP_BLENDING_MULTIPLY`,1:`ENVMAP_BLENDING_MIX`,2:`ENVMAP_BLENDING_ADD`},pL=0,mL=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let e of t)e.usedTimes--,e.usedTimes===0&&this.shaderCache.delete(e.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new hL(e),t.set(e,n)),n}},hL=class{constructor(e){this.id=pL++,this.code=e,this.usedTimes=0}},gL=0,_L=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,vL=`uniform sampler2D shadow_pass;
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
}`,yL=[new Q(1,0,0),new Q(-1,0,0),new Q(0,1,0),new Q(0,-1,0),new Q(0,0,1),new Q(0,0,-1)],bL=[new Q(0,-1,0),new Q(0,-1,0),new Q(0,0,1),new Q(0,0,-1),new Q(0,-1,0),new Q(0,-1,0)],xL=new Tw,SL=new Q,CL=new Q,wL=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,TL=`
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

}`,EL=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new xk(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new eA({vertexShader:wL,fragmentShader:TL,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new wO(new Ck(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},eR=class extends TC{constructor(e,t){super();let n=this,r=null,i=1,a=null,o=`local-floor`,s=1,c=null,l=null,u=null,d=null,f=null,p=null,m=typeof XRWebGLBinding<`u`,h=new EL,g={},_=t.getContextAttributes(),v=null,y=null,b=[],x=[],S=new iw,C=null,w=null,T=new sj;T.viewport=new bw;let E=new sj;E.viewport=new bw;let D=[T,E],O=new mj,k=null,A=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(e){let t=b[e];return t===void 0&&(t=new tE,b[e]=t),t.getTargetRaySpace()},this.getControllerGrip=function(e){let t=b[e];return t===void 0&&(t=new tE,b[e]=t),t.getGripSpace()},this.getHand=function(e){let t=b[e];return t===void 0&&(t=new tE,b[e]=t),t.getHandSpace()};function j(e){let t=x.indexOf(e.inputSource);if(t===-1)return;let n=b[t];n!==void 0&&(n.update(e.inputSource,e.frame,c||a),n.dispatchEvent({type:e.type,data:e.inputSource}))}function ee(){r.removeEventListener(`select`,j),r.removeEventListener(`selectstart`,j),r.removeEventListener(`selectend`,j),r.removeEventListener(`squeeze`,j),r.removeEventListener(`squeezestart`,j),r.removeEventListener(`squeezeend`,j),r.removeEventListener(`end`,ee),r.removeEventListener(`inputsourceschange`,M);for(let e=0;e<b.length;e++){let t=x[e];t!==null&&(x[e]=null,b[e].disconnect(t))}k=null,A=null,h.reset();for(let e in g)delete g[e];if(e.setRenderTarget(v),f=null,d=null,u=null,r=null,y=null,ie.stop(),n.isPresenting=!1,e.setPixelRatio(C),e.setSize(S.width,S.height,!1),w!==null){let e=w.camera;e.fov=w.fov,e.zoom=w.zoom,e.updateProjectionMatrix(),w=null}n.dispatchEvent({type:`sessionend`})}this.setFramebufferScaleFactor=function(e){i=e,n.isPresenting===!0&&Sx(`WebXRManager: Cannot change framebuffer scale while presenting.`)},this.setReferenceSpaceType=function(e){o=e,n.isPresenting===!0&&Sx(`WebXRManager: Cannot change reference space type while presenting.`)},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(e){c=e},this.getBaseLayer=function(){return d===null?f:d},this.getBinding=function(){return u===null&&m&&(u=new XRWebGLBinding(r,t)),u},this.getFrame=function(){return p},this.getSession=function(){return r},this.setSession=async function(l){if((r=l)!==null){if(v=e.getRenderTarget(),r.addEventListener(`select`,j),r.addEventListener(`selectstart`,j),r.addEventListener(`selectend`,j),r.addEventListener(`squeeze`,j),r.addEventListener(`squeezestart`,j),r.addEventListener(`squeezeend`,j),r.addEventListener(`end`,ee),r.addEventListener(`inputsourceschange`,M),_.xrCompatible!==!0&&await t.makeXRCompatible(),C=e.getPixelRatio(),e.getSize(S),m&&`createProjectionLayer`in XRWebGLBinding.prototype){let n=null,a=null,o=null;_.depth&&(o=_.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,n=_.stencil?y9:v9,a=_.stencil?f9:s9);let s={colorFormat:t.RGBA8,depthFormat:o,scaleFactor:i};u=this.getBinding(),d=u.createProjectionLayer(s),r.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),y=new Sw(d.textureWidth,d.textureHeight,{format:_9,type:n9,depthTexture:new yk(d.textureWidth,d.textureHeight,a,void 0,void 0,void 0,void 0,void 0,void 0,n),stencilBuffer:_.stencil,colorSpace:e.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let n={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:i};f=new XRWebGLLayer(r,t,n),r.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),y=new Sw(f.framebufferWidth,f.framebufferHeight,{format:_9,type:n9,colorSpace:e.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(s),c=null,a=await r.requestReferenceSpace(o),ie.setContext(r),ie.start(),n.isPresenting=!0,n.dispatchEvent({type:`sessionstart`})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return h.getDepthTexture()};function M(e){for(let t=0;t<e.removed.length;t++){let n=e.removed[t],r=x.indexOf(n);r>=0&&(x[r]=null,b[r].disconnect(n))}for(let t=0;t<e.added.length;t++){let n=e.added[t],r=x.indexOf(n);if(r===-1){for(let e=0;e<b.length;e++)if(e>=x.length){x.push(n),r=e;break}else if(x[e]===null){x[e]=n,r=e;break}if(r===-1)break}let i=b[r];i&&i.connect(n)}}function te(e,t){t===null?e.matrixWorld.copy(e.matrix):e.matrixWorld.multiplyMatrices(t.matrixWorld,e.matrix),e.matrixWorldInverse.copy(e.matrixWorld).invert()}this.updateCamera=function(e){if(r===null)return;let t=e.near,n=e.far;h.texture!==null&&(h.depthNear>0&&(t=h.depthNear),h.depthFar>0&&(n=h.depthFar)),O.near=E.near=T.near=t,O.far=E.far=T.far=n,(k!==O.near||A!==O.far)&&(r.updateRenderState({depthNear:O.near,depthFar:O.far}),k=O.near,A=O.far),O.layers.mask=e.layers.mask|6,T.layers.mask=O.layers.mask&-5,E.layers.mask=O.layers.mask&-3;let i=e.parent,a=O.cameras;te(O,i);for(let e=0;e<a.length;e++)te(a[e],i);O.projectionMatrix.copy(T.projectionMatrix),O.projectionMatrixInverse.copy(T.projectionMatrixInverse),w===null&&e.isPerspectiveCamera&&(w={camera:e,fov:e.fov,zoom:e.zoom}),ne(e,O,i)};function ne(e,t,n){n===null?e.matrix.copy(t.matrixWorld):(e.matrix.copy(n.matrixWorld),e.matrix.invert(),e.matrix.multiply(t.matrixWorld)),e.matrix.decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse),e.isPerspectiveCamera&&(e.fov=nw*2*Math.atan(1/e.projectionMatrix.elements[5]),e.zoom=1)}this.getCamera=function(){return O},this.getFoveation=function(){if(d!==null||f!==null)return s},this.setFoveation=function(e){s=e,d!==null&&(d.fixedFoveation=e),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=e)},this.hasDepthSensing=function(){return h.texture!==null},this.getDepthSensingMesh=function(){return h.getMesh(O)},this.getCameraTexture=function(e){return g[e]};let re=null,ie=new rM;ie.setAnimationLoop(function(t,i){if(l=i.getViewerPose(c||a),p=i,l!==null){let t=l.views;f!==null&&(e.setRenderTargetFramebuffer(y,f.framebuffer),e.setRenderTarget(y));let i=!1;t.length!==O.cameras.length&&(O.cameras.length=0,i=!0);for(let n=0;n<t.length;n++){let r=t[n],a=null;if(f!==null)a=f.getViewport(r);else{let t=u.getViewSubImage(d,r);a=t.viewport,n===0&&(e.setRenderTargetTextures(y,t.colorTexture,t.depthStencilTexture),e.setRenderTarget(y))}let o=D[n];o===void 0&&(o=new sj,o.layers.enable(n),o.viewport=new bw,D[n]=o),o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.projectionMatrix.fromArray(r.projectionMatrix),o.projectionMatrixInverse.copy(o.projectionMatrix).invert(),o.viewport.set(a.x,a.y,a.width,a.height),n===0&&(O.matrix.copy(o.matrix),O.matrix.decompose(O.position,O.quaternion,O.scale)),i===!0&&O.cameras.push(o)}let a=r.enabledFeatures;if(a&&a.includes(`depth-sensing`)&&r.depthUsage==`gpu-optimized`&&m){u=n.getBinding();let e=u.getDepthInformation(t[0]);e&&e.isValid&&e.texture&&h.init(e,r.renderState)}if(a&&a.includes(`camera-access`)&&m){e.state.unbindTexture(),u=n.getBinding();for(let e=0;e<t.length;e++){let n=t[e].camera;if(n){let e=g[n];e||(e=new xk,g[n]=e);let t=u.getCameraImage(n);e.sourceTexture=t}}}}for(let e=0;e<b.length;e++){let t=x[e],n=b[e];t!==null&&n!==void 0&&n.update(t,i,c||a)}re&&re(t,i),i.detectedPlanes&&n.dispatchEvent({type:`planesdetected`,data:i}),p=null}),this.setAnimationLoop=function(e){re=e},this.dispose=function(){}}},tR=new Tw,(nR=new cw).set(-1,0,0,0,1,0,0,0,1),rR=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),iR=null,aR=class{constructor(e={}){let{canvas:t=yx(),context:n=null,depth:r=!0,stencil:i=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:s=!0,preserveDrawingBuffer:c=!1,powerPreference:l=`default`,failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:f=n9}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<`u`&&n instanceof WebGLRenderingContext)throw Error(`THREE.WebGLRenderer: WebGL 1 is not supported since r163.`);p=n.getContextAttributes().alpha}else p=a;let m=f,h=new Set([w9,C9,x9]),g=new Set([n9,s9,a9,f9,u9,d9]),_=new Uint32Array(4),v=new Int32Array(4),y={textures:[],min:[],max:[],resolution:[]},b=null,x=null,S=[],C=[],w=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let T=this,E=!1,D=null,O=null,k=null,A=null;this._outputColorSpace=hC;let j=0,ee=0,M=null,te=-1,ne=null,re=new bw,ie=new bw,ae=null,oe=new aE(0),se=0,ce=t.width,le=t.height,ue=1,de=null,fe=null,pe=new bw(0,0,ce,le),me=new bw(0,0,ce,le),he=!1,ge=new nk,_e=new ik,ve=!1,ye=!1,be=new Tw,xe=new Q,Se=new bw,Ce={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},we=!1;function Te(){return M===null?ue:1}let N=n;function Ee(e,n){return t.getContext(e,n)}let et,tt,P,nt,F,rt,I,it,at,ot,L,st,ct,lt,ut,dt,ft,pt,mt,ht,gt,_t,vt;try{let e={alpha:!0,depth:r,stencil:i,antialias:o,premultipliedAlpha:s,preserveDrawingBuffer:c,powerPreference:l,failIfMajorPerformanceCaveat:u};if(`setAttribute`in t&&t.setAttribute(`data-engine`,`three.js r187`),t.addEventListener(`webglcontextlost`,xt,!1),t.addEventListener(`webglcontextrestored`,St,!1),t.addEventListener(`webglcontextcreationerror`,Ct,!1),N===null){let t=`webgl2`;if((N=Ee(t,e))===null)throw Ee(t)?Error(`THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.`):Error(`THREE.WebGLRenderer: Error creating WebGL context.`)}yt()}catch(e){throw t.removeEventListener(`webglcontextlost`,xt,!1),t.removeEventListener(`webglcontextrestored`,St,!1),t.removeEventListener(`webglcontextcreationerror`,Ct,!1),Cx(`WebGLRenderer: `+e.message),e}function yt(){et=new vM(N),et.init(),gt=new xF(N,et),tt=new cM(N,et,e,gt),P=new yF(N,et),tt.reversedDepthBuffer&&d&&P.buffers.depth.setReversed(!0),O=N.createFramebuffer(),k=N.createFramebuffer(),A=N.createFramebuffer(),nt=new xM(N),F=new sF,rt=new bF(N,et,P,F,tt,gt,nt),I=new _M(T),it=new iM(N),_t=new oM(N,it),at=new yM(N,it,nt,_t),ot=new CM(N,at,it,_t,nt),pt=new SM(N,tt,rt),ut=new lM(F),L=new oF(T,I,et,tt,_t,ut),st=new SF(T,F),ct=new dF,lt=new _F(et),ft=new aM(T,I,P,ot,p,s),dt=new vF(T,ot,tt),vt=new CF(N,nt,tt,P),mt=new sM(N,et,nt),ht=new bM(N,et,nt),nt.programs=L.programs,T.capabilities=tt,T.extensions=et,T.properties=F,T.renderLists=ct,T.shadowMap=dt,T.state=P,T.info=nt}m!==1009&&(w=new wM(m,t.width,t.height,o,r,i));let bt=new eR(T,N);this.xr=bt,this.getContext=function(){return N},this.getContextAttributes=function(){return N.getContextAttributes()},this.forceContextLoss=function(){let e=et.get(`WEBGL_lose_context`);e&&e.loseContext()},this.forceContextRestore=function(){let e=et.get(`WEBGL_lose_context`);e&&e.restoreContext()},this.getPixelRatio=function(){return ue},this.setPixelRatio=function(e){e!==void 0&&(ue=e,this.setSize(ce,le,!1))},this.getSize=function(e){return e.set(ce,le)},this.setSize=function(e,n,r=!0){bt.isPresenting?Sx(`WebGLRenderer: Can't change size while VR device is presenting.`):(ce=e,le=n,t.width=Math.floor(e*ue),t.height=Math.floor(n*ue),r===!0&&(t.style.width=e+`px`,t.style.height=n+`px`),w!==null&&w.setSize(t.width,t.height),this.setViewport(0,0,e,n))},this.getDrawingBufferSize=function(e){return e.set(ce*ue,le*ue).floor()},this.setDrawingBufferSize=function(e,n,r){ce=e,le=n,ue=r,t.width=Math.floor(e*r),t.height=Math.floor(n*r),this.setViewport(0,0,e,n)},this.setEffects=function(e){if(m===1009)Cx(`WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.`);else{if(e){for(let t=0;t<e.length;t++)if(e[t].isOutputPass===!0){Sx(`WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.`);break}}w.setEffects(e||[])}},this.getCurrentViewport=function(e){return e.copy(re)},this.getViewport=function(e){return e.copy(pe)},this.setViewport=function(e,t,n,r){e.isVector4?pe.set(e.x,e.y,e.z,e.w):pe.set(e,t,n,r),P.viewport(re.copy(pe).multiplyScalar(Te()).round())},this.getScissor=function(e){return e.copy(me)},this.setScissor=function(e,t,n,r){e.isVector4?me.set(e.x,e.y,e.z,e.w):me.set(e,t,n,r),P.scissor(ie.copy(me).multiplyScalar(Te()).round())},this.getScissorTest=function(){return he},this.setScissorTest=function(e){P.setScissorTest(he=e)},this.setOpaqueSort=function(e){de=e},this.setTransparentSort=function(e){fe=e},this.getClearColor=function(e){return e.copy(ft.getClearColor())},this.setClearColor=function(){ft.setClearColor(...arguments)},this.getClearAlpha=function(){return ft.getClearAlpha()},this.setClearAlpha=function(){ft.setClearAlpha(...arguments)},this.clear=function(e=!0,t=!0,n=!0){let r=0;if(e){let e=!1;if(M!==null){let t=M.texture.format;e=h.has(t)}if(e){let e=M.texture.type,t=g.has(e),n=ft.getClearColor(),r=ft.getClearAlpha(),i=n.r,a=n.g,o=n.b;t?(_[0]=i,_[1]=a,_[2]=o,_[3]=r,N.clearBufferuiv(N.COLOR,0,_)):(v[0]=i,v[1]=a,v[2]=o,v[3]=r,N.clearBufferiv(N.COLOR,0,v))}else r|=N.COLOR_BUFFER_BIT}t&&(r|=N.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),n&&(r|=N.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(0xffffffff)),r!==0&&N.clear(r)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(e){e.setRenderer(this),D=e},this.dispose=function(){t.removeEventListener(`webglcontextlost`,xt,!1),t.removeEventListener(`webglcontextrestored`,St,!1),t.removeEventListener(`webglcontextcreationerror`,Ct,!1),ft.dispose(),ct.dispose(),lt.dispose(),rt.dispose(),F.dispose(),I.dispose(),ot.dispose(),at.dispose(),_t.dispose(),vt.dispose(),L.dispose(),bt.dispose(),bt.removeEventListener(`sessionstart`,en),bt.removeEventListener(`sessionend`,tn),nn.stop()};function xt(e){e.preventDefault(),bx(`WebGLRenderer: Context Lost.`),E=!0}function St(){bx(`WebGLRenderer: Context Restored.`),E=!1;let e=nt.autoReset,t=dt.enabled,n=dt.autoUpdate,r=dt.needsUpdate,i=dt.type;yt(),nt.autoReset=e,dt.enabled=t,dt.autoUpdate=n,dt.needsUpdate=r,dt.type=i}function Ct(e){Cx(`WebGLRenderer: A WebGL context could not be created. Reason: `,e.statusMessage)}function wt(e){let t=e.target;t.removeEventListener(`dispose`,wt),function(e){(function(e){let t=F.get(e).programs;t!==void 0&&(t.forEach(function(e){L.releaseProgram(e)}),e.isShaderMaterial&&L.releaseShaderCache(e))})(e),F.remove(e)}(t)}this.renderBufferDirect=function(e,t,n,r,i,a){t===null&&(t=Ce);let o=i.isMesh&&i.matrixWorld.determinantAffine()<0,s=pn(e,t,n,r,i);P.setMaterial(r,o);let c=n.index,l=1;if(r.wireframe===!0){if((c=at.getWireframeAttribute(n))===void 0)return;l=2}let u=n.drawRange,d=n.attributes.position,f=u.start*l,p=(u.start+u.count)*l;a!==null&&(f=Math.max(f,a.start*l),p=Math.min(p,(a.start+a.count)*l)),c===null?d!=null&&(f=Math.max(f,0),p=Math.min(p,d.count)):(f=Math.max(f,0),p=Math.min(p,c.count));let m=p-f;if(m<0||m===1/0)return;_t.setup(i,r,s,n,c);let h,g=mt;if(c!==null&&(h=it.get(c),(g=ht).setIndex(h)),i.isMesh)r.wireframe===!0?(P.setLineWidth(r.wireframeLinewidth*Te()),g.setMode(N.LINES)):g.setMode(N.TRIANGLES);else if(i.isLine){let e=r.linewidth;e===void 0&&(e=1),P.setLineWidth(e*Te()),i.isLineSegments?g.setMode(N.LINES):i.isLineLoop?g.setMode(N.LINE_LOOP):g.setMode(N.LINE_STRIP)}else i.isPoints?g.setMode(N.POINTS):i.isSprite&&g.setMode(N.TRIANGLES);if(i.isBatchedMesh){if(et.get(`WEBGL_multi_draw`))g.renderMultiDraw(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount);else{let e=i._multiDrawStarts,t=i._multiDrawCounts,n=i._multiDrawCount,a=c?it.get(c).bytesPerElement:1,o=F.get(r).currentProgram.getUniforms();for(let r=0;r<n;r++)o.setValue(N,`_gl_DrawID`,r),g.render(e[r]/a,t[r])}}else if(i.isInstancedMesh)g.renderInstances(f,m,i.count);else if(n.isInstancedBufferGeometry){let e=n._maxInstanceCount===void 0?1/0:n._maxInstanceCount,t=Math.min(n.instanceCount,e);g.renderInstances(f,m,t)}else g.render(f,m)};function Tt(e,t,n,r){D!==null&&e.isNodeMaterial&&D.setObject(r,e),ve===!0&&ut.setState(e,n,!1),e.transparent===!0&&e.side===2&&e.forceSinglePass===!1?(e.side=1,e.needsUpdate=!0,un(e,t,r),e.side=0,e.needsUpdate=!0,un(e,t,r),e.side=2):un(e,t,r)}this.compile=function(e,t,n=null){n===null&&(n=e),D!==null&&D.renderStart(e,t,n),x=lt.get(n),x.init(t),C.push(x),n.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(x.pushLight(e),e.castShadow&&x.pushShadow(e))}),e!==n&&e.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(x.pushLight(e),e.castShadow&&x.pushShadow(e))}),x.setupLights(),D!==null&&D.updateLights(x.state.lightsArray),ye=this.localClippingEnabled,(ve=ut.init(this.clippingPlanes,ye))===!0&&ut.setGlobalState(this.clippingPlanes,t),D!==null&&dt.render(x.state.shadowsArray,n,t);let r=new Set;return e.traverse(function(e){if(!(e.isMesh||e.isPoints||e.isLine||e.isSprite))return;let i=e.material;if(i){if(Array.isArray(i))for(let a=0;a<i.length;a++){let o=i[a];Tt(o,n,t,e),r.add(o)}else Tt(i,n,t,e),r.add(i)}}),x=C.pop(),D!==null&&D.renderEnd(),r},this.compileAsync=function(e,t,n=null){let r=this.compile(e,t,n);return new Promise(t=>{function n(){r.forEach(function(e){let t=F.get(e).currentProgram;(t===void 0||t.isReady())&&r.delete(e)}),r.size===0?t(e):setTimeout(n,10)}et.get(`KHR_parallel_shader_compile`)===null?setTimeout(n,10):n()})};let Et=null;function en(){nn.stop()}function tn(){nn.start()}let nn=new rM;nn.setAnimationLoop(function(e){Et&&Et(e)}),typeof self<`u`&&nn.setContext(self),this.setAnimationLoop=function(e){Et=e,bt.setAnimationLoop(e),e===null?nn.stop():nn.start()},bt.addEventListener(`sessionstart`,en),bt.addEventListener(`sessionend`,tn),this.render=function(e,t){if(t!==void 0&&t.isCamera!==!0){Cx(`WebGLRenderer.render: camera is not an instance of THREE.Camera.`);return}if(E===!0)return;D!==null&&D.renderStart(e,t);let n=bt.enabled===!0&&bt.isPresenting===!0,r=w!==null&&(M===null||n)&&w.begin(T,M);if(e.matrixWorldAutoUpdate===!0&&e.updateMatrixWorld(),t.parent===null&&t.matrixWorldAutoUpdate===!0&&t.updateMatrixWorld(),bt.enabled===!0&&bt.isPresenting===!0&&(w===null||w.isCompositing()===!1)&&(bt.cameraAutoUpdate===!0&&bt.updateCamera(t),t=bt.getCamera()),e.isScene===!0&&e.onBeforeRender(T,e,t,M),x=lt.get(e,C.length),x.init(t),x.state.textureUnits=rt.getTextureUnits(),C.push(x),be.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),t.isArrayCamera?_e.setFromArrayCamera(t):ge.setFromProjectionMatrix(be,xC,t.reversedDepth),ye=this.localClippingEnabled,ve=ut.init(this.clippingPlanes,ye),b=ct.get(e,S.length),b.init(),S.push(b),this.info.render.frame++,bt.enabled===!0&&bt.isPresenting===!0){let e=T.xr.getDepthSensingMesh();e!==null&&rn(e,t,-1/0,T.sortObjects)}rn(e,t,0,T.sortObjects),b.finish(),D!==null&&D.updateLights(x.state.lightsArray),T.sortObjects===!0&&b.sort(de,fe),(we=bt.enabled===!1||bt.isPresenting===!1||bt.hasDepthSensing()===!1)&&ft.addToRenderList(b,e),this.info.autoReset===!0&&this.info.reset(),ve===!0&&ut.beginShadows();let i=x.state.shadowsArray;if(dt.render(i,e,t),ve===!0&&ut.endShadows(),(r&&w.hasRenderPass())===!1){let n=b.opaque,r=b.transmissive;if(x.setupLights(),t.isArrayCamera){let i=t.cameras;if(r.length>0)for(let t=0,a=i.length;t<a;t++)on(n,r,e,i[t]);we&&ft.render(e);for(let t=0,n=i.length;t<n;t++){let n=i[t];an(b,e,n,n.viewport)}}else r.length>0&&on(n,r,e,t),we&&ft.render(e),an(b,e,t)}M!==null&&ee===0&&(rt.updateMultisampleRenderTarget(M),rt.updateRenderTargetMipmap(M)),r&&w.end(T),e.isScene===!0&&e.onAfterRender(T,e,t),_t.resetDefaultState(),te=-1,ne=null,C.pop(),C.length>0?(x=C[C.length-1],rt.setTextureUnits(x.state.textureUnits),ve===!0&&ut.setGlobalState(T.clippingPlanes,x.state.camera)):x=null,S.pop(),b=S.length>0?S[S.length-1]:null,D!==null&&D.renderEnd()};function rn(e,t,n,r){if(e.visible===!1)return;if(e.layers.test(t.layers)){if(e.isGroup)n=e.renderOrder;else if(e.isLOD)e.autoUpdate===!0&&e.update(t);else if(e.isLight)x.pushLight(e),e.castShadow&&x.pushShadow(e);else if(e.isSprite){let i=t.isArrayCamera?_e:ge;if(!e.frustumCulled||e.intersectsFrustum(i)){r&&Se.setFromMatrixPosition(e.matrixWorld).applyMatrix4(be);let i=ot.update(e),a=e.material;a.visible&&b.push(e,i,a,n,Se.z,null,t)}}else if(e.isMesh||e.isLine||e.isPoints){let i=t.isArrayCamera?_e:ge;if(!e.frustumCulled||e.intersectsFrustum(i)){let i=ot.update(e),a=e.material;if(r&&(e.boundingSphere===void 0?(i.boundingSphere===null&&i.computeBoundingSphere(),Se.copy(i.boundingSphere.center)):(e.boundingSphere===null&&e.computeBoundingSphere(),Se.copy(e.boundingSphere.center)),Se.applyMatrix4(e.matrixWorld).applyMatrix4(be)),Array.isArray(a)){let r=i.groups;for(let o=0,s=r.length;o<s;o++){let s=r[o],c=a[s.materialIndex];c&&c.visible&&b.push(e,i,c,n,Se.z,s,t)}}else a.visible&&b.push(e,i,a,n,Se.z,null,t)}}}let i=e.children;for(let e=0,a=i.length;e<a;e++)rn(i[e],t,n,r)}function an(e,t,n,r){let{opaque:i,transmissive:a,transparent:o}=e;x.setupLightsView(n),ve===!0&&ut.setGlobalState(T.clippingPlanes,n),r&&P.viewport(re.copy(r)),i.length>0&&sn(i,t,n),a.length>0&&sn(a,t,n),o.length>0&&sn(o,t,n),P.buffers.depth.setTest(!0),P.buffers.depth.setMask(!0),P.buffers.color.setMask(!0),P.setPolygonOffset(!1)}function on(e,t,n,r){if((n.isScene===!0?n.overrideMaterial:null)!==null)return;if(x.state.transmissionRenderTarget[r.id]===void 0){let e=et.has(`EXT_color_buffer_half_float`)||et.has(`EXT_color_buffer_float`);x.state.transmissionRenderTarget[r.id]=new Sw(1,1,{generateMipmaps:!0,type:e?l9:n9,minFilter:t9,samples:Math.max(4,tt.samples),stencilBuffer:i,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:fw.workingColorSpace})}let a=x.state.transmissionRenderTarget[r.id],o=r.viewport||re;a.setSize(o.z*T.transmissionResolutionScale,o.w*T.transmissionResolutionScale);let s=T.getRenderTarget(),c=T.getActiveCubeFace(),l=T.getActiveMipmapLevel();T.setRenderTarget(a),T.getClearColor(oe),(se=T.getClearAlpha())<1&&T.setClearColor(0xffffff,.5),T.clear(),we&&ft.render(n);let u=T.toneMapping;T.toneMapping=0;let d=r.viewport;if(r.viewport!==void 0&&(r.viewport=void 0),x.setupLightsView(r),ve===!0&&ut.setGlobalState(T.clippingPlanes,r),sn(e,n,r),rt.updateMultisampleRenderTarget(a),rt.updateRenderTargetMipmap(a),et.has(`WEBGL_multisampled_render_to_texture`)===!1){let e=!1;for(let i=0,a=t.length;i<a;i++){let{object:a,geometry:o,material:s,group:c}=t[i];if(s.side===2&&a.layers.test(r.layers)){let t=s.side;s.side=1,s.needsUpdate=!0,cn(a,n,r,o,s,c),s.side=t,s.needsUpdate=!0,e=!0}}e===!0&&(rt.updateMultisampleRenderTarget(a),rt.updateRenderTargetMipmap(a))}T.setRenderTarget(s,c,l),T.setClearColor(oe,se),d!==void 0&&(r.viewport=d),T.toneMapping=u}function sn(e,t,n){let r=t.isScene===!0?t.overrideMaterial:null;for(let i=0,a=e.length;i<a;i++){let a=e[i],{object:o,geometry:s,group:c}=a,l=a.material;l.allowOverride===!0&&r!==null&&(l=r),o.layers.test(n.layers)&&cn(o,t,n,s,l,c)}}function cn(e,t,n,r,i,a){D!==null&&i.isNodeMaterial&&D.setObject(e,i),e.onBeforeRender(T,t,n,r,i,a),e.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse,e.matrixWorld),e.normalMatrix.getNormalMatrix(e.modelViewMatrix),i.onBeforeRender(T,t,n,r,e,a),i.transparent===!0&&i.side===2&&i.forceSinglePass===!1?(i.side=1,i.needsUpdate=!0,T.renderBufferDirect(n,t,r,i,e,a),i.side=0,i.needsUpdate=!0,T.renderBufferDirect(n,t,r,i,e,a),i.side=2):T.renderBufferDirect(n,t,r,i,e,a),e.onAfterRender(T,t,n,r,i,a)}function ln(e){let t=0;for(let n of e)n.texture!==null&&t++;return t}function un(e,t,n){t.isScene!==!0&&(t=Ce);let r=F.get(e),i=x.state.lights,a=x.state.shadowsArray,o=i.state.version,s=L.getParameters(e,i.state,a,t,n,x.state.lightProbeGridArray),c=L.getProgramCacheKey(s),l=r.programs;r.environment=e.isMeshStandardMaterial||e.isMeshLambertMaterial||e.isMeshPhongMaterial?t.environment:null,r.fog=t.fog;let u=e.isMeshStandardMaterial||e.isMeshLambertMaterial&&!e.envMap||e.isMeshPhongMaterial&&!e.envMap;r.envMap=I.get(e.envMap||r.environment,u),r.envMapRotation=r.environment!==null&&e.envMap===null?t.environmentRotation:e.envMapRotation,l===void 0&&(e.addEventListener(`dispose`,wt),l=new Map,r.programs=l,r.programVariants=new Map);let d=l.get(c);if(d!==void 0){if(r.currentProgram===d&&r.lightsStateVersion===o)return fn(e,s),d}else s.uniforms=L.getUniforms(e),D!==null&&e.isNodeMaterial&&D.build(e,n,s),e.onBeforeCompile(s,T),d=L.acquireProgram(s,c),l.set(c,d),r.uniforms=s.uniforms;let f=r.uniforms;return(!e.isShaderMaterial&&!e.isRawShaderMaterial||e.clipping===!0)&&(f.clippingPlanes=ut.uniform),fn(e,s),r.needsLights=e.isMeshLambertMaterial||e.isMeshToonMaterial||e.isMeshPhongMaterial||e.isMeshStandardMaterial||e.isShadowMaterial||e.isShaderMaterial&&e.lights===!0,r.lightsStateVersion=o,r.needsLights&&(f.ambientLightColor.value=i.state.ambient,f.lightProbe.value=i.state.probe,f.sunLights.value=i.state.sun,f.sunLightShadows.value=i.state.sunShadow,f.directionalLights.value=i.state.directional,f.directionalLightShadows.value=i.state.directionalShadow,f.spotLights.value=i.state.spot,f.spotLightShadows.value=i.state.spotShadow,f.rectAreaLights.value=i.state.rectArea,f.ltc_1.value=i.state.rectAreaLTC1,f.ltc_2.value=i.state.rectAreaLTC2,f.pointLights.value=i.state.point,f.pointLightShadows.value=i.state.pointShadow,f.hemisphereLights.value=i.state.hemi,f.sunShadowMatrix.value=i.state.sunShadowMatrix,f.sunShadowCascade.value=i.state.sunShadowCascade,f.directionalShadowMatrix.value=i.state.directionalShadowMatrix,f.spotLightMatrix.value=i.state.spotLightMatrix,f.spotLightMap.value=i.state.spotLightMap,f.pointShadowMatrix.value=i.state.pointShadowMatrix),r.numLightProbeGrids=ln(x.state.lightProbeGridArray),r.currentProgram=d,r.uniformsList=null,d}function R(e,t,n,r,i){let a=F.get(e),o=a.currentProgram.id+`,`+r+`,`+i,s=a.programVariants.get(o);return s===void 0?(s=un(e,t,n),a.programVariants.set(o,s)):(a.currentProgram=s,a.uniformsList=null,a.outputColorSpace=r,a.toneMapping=i),s}function dn(e){if(e.uniformsList===null){let t=e.currentProgram.getUniforms();e.uniformsList=nL.seqWithValue(t.seq,e.uniforms)}return e.uniformsList}function fn(e,t){let n=F.get(e);n.outputColorSpace=t.outputColorSpace,n.batching=t.batching,n.batchingColor=t.batchingColor,n.instancing=t.instancing,n.instancingColor=t.instancingColor,n.instancingMorph=t.instancingMorph,n.skinning=t.skinning,n.morphTargets=t.morphTargets,n.morphNormals=t.morphNormals,n.morphColors=t.morphColors,n.morphTargetsCount=t.morphTargetsCount,n.numClippingPlanes=t.numClippingPlanes,n.numIntersection=t.numClipIntersection,n.vertexAlphas=t.vertexAlphas,n.vertexTangents=t.vertexTangents,n.toneMapping=t.toneMapping}function pn(e,t,n,r,i){t.isScene!==!0&&(t=Ce),rt.resetTextureUnits();let a=t.fog,o=r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial?t.environment:null,s=M===null?T.outputColorSpace:M.isXRRenderTarget===!0?M.texture.colorSpace:fw.workingColorSpace,c=r.isMeshStandardMaterial||r.isMeshLambertMaterial&&!r.envMap||r.isMeshPhongMaterial&&!r.envMap,l=I.get(r.envMap||o,c),u=r.vertexColors===!0&&!!n.attributes.color&&n.attributes.color.itemSize===4,d=!!n.attributes.tangent&&(!!r.normalMap||r.anisotropy>0),f=!!n.morphAttributes.position,p=!!n.morphAttributes.normal,m=!!n.morphAttributes.color,h=0;r.toneMapped&&(M===null||M.isXRRenderTarget===!0)&&(h=T.toneMapping);let g=n.morphAttributes.position||n.morphAttributes.normal||n.morphAttributes.color,_=g===void 0?0:g.length,v=F.get(r),b=x.state.lights;if(ve===!0&&(ye===!0||e!==ne)){let t=e===ne&&r.id===te;ut.setState(r,e,t)}let S=!1,C=!1;r.version===v.__version?v.needsLights&&v.lightsStateVersion!==b.state.version||i.isBatchedMesh&&v.batching===!1||!i.isBatchedMesh&&v.batching===!0||i.isBatchedMesh&&v.batchingColor===!0&&i._colorsTexture===null||i.isBatchedMesh&&v.batchingColor===!1&&i._colorsTexture!==null||i.isInstancedMesh&&v.instancing===!1||!i.isInstancedMesh&&v.instancing===!0||i.isSkinnedMesh&&v.skinning===!1||!i.isSkinnedMesh&&v.skinning===!0||i.isInstancedMesh&&v.instancingColor===!0&&i.instanceColor===null||i.isInstancedMesh&&v.instancingColor===!1&&i.instanceColor!==null||i.isInstancedMesh&&v.instancingMorph===!0&&i.morphTexture===null||i.isInstancedMesh&&v.instancingMorph===!1&&i.morphTexture!==null?S=!0:v.envMap===l?r.fog===!0&&v.fog!==a||v.numClippingPlanes!==void 0&&(v.numClippingPlanes!==ut.numPlanes||v.numIntersection!==ut.numIntersection)?S=!0:v.vertexAlphas===u&&v.vertexTangents===d&&v.morphTargets===f&&v.morphNormals===p&&v.morphColors===m&&v.morphTargetsCount===_&&v.numLightProbeGrids===ln(x.state.lightProbeGridArray)?(v.outputColorSpace!==s||v.toneMapping!==h)&&(C=!0):S=!0:S=!0:(S=!0,v.__version=r.version);let w=v.currentProgram;(S===!0||C===!0)&&(w=C===!0?R(r,t,i,s,h):un(r,t,i),D&&r.isNodeMaterial&&D.onUpdateProgram(r,w,v));let E=!1,O=!1,k=!1,A=w.getUniforms(),j=v.uniforms;if(P.useProgram(w.program)&&(k=O=E=!0),r.id!==te&&(te=r.id,O=!0),E||ne!==e){P.buffers.depth.getReversed()&&e.reversedDepth!==!0&&(e._reversedDepth=!0,e.updateProjectionMatrix()),A.setValue(N,`projectionMatrix`,e.projectionMatrix),A.setValue(N,`viewMatrix`,e.matrixWorldInverse);let t=A.map.cameraPosition;t!==void 0&&t.setValue(N,xe.setFromMatrixPosition(e.matrixWorld)),tt.logarithmicDepthBuffer&&A.setValue(N,`logDepthBufFC`,2/(Math.log(e.far+1)/Math.LN2)),(r.isMeshPhongMaterial||r.isMeshToonMaterial||r.isMeshLambertMaterial||r.isMeshBasicMaterial||r.isMeshStandardMaterial||r.isShaderMaterial)&&A.setValue(N,`isOrthographic`,e.isOrthographicCamera===!0),ne!==e&&(ne=e,k=O=!0)}if(v.needsLights&&(b.state.sunShadowMap.length>0&&A.setValue(N,`sunShadowMap`,b.state.sunShadowMap,rt),b.state.directionalShadowMap.length>0&&A.setValue(N,`directionalShadowMap`,b.state.directionalShadowMap,rt),b.state.spotShadowMap.length>0&&A.setValue(N,`spotShadowMap`,b.state.spotShadowMap,rt),b.state.pointShadowMap.length>0&&A.setValue(N,`pointShadowMap`,b.state.pointShadowMap,rt)),i.isSkinnedMesh){A.setOptional(N,i,`bindMatrix`),A.setOptional(N,i,`bindMatrixInverse`);let e=i.skeleton;e&&(e.boneTexture===null&&e.computeBoneTexture(),A.setValue(N,`boneTexture`,e.boneTexture,rt))}i.isBatchedMesh&&(A.setOptional(N,i,`batchingTexture`),A.setValue(N,`batchingTexture`,i._matricesTexture,rt),A.setOptional(N,i,`batchingIdTexture`),A.setValue(N,`batchingIdTexture`,i._indirectTexture,rt),A.setOptional(N,i,`batchingColorTexture`),i._colorsTexture!==null&&A.setValue(N,`batchingColorTexture`,i._colorsTexture,rt));let ee=n.morphAttributes;if((ee.position!==void 0||ee.normal!==void 0||ee.color!==void 0)&&pt.update(i,n,w),(O||v.receiveShadow!==i.receiveShadow)&&(v.receiveShadow=i.receiveShadow,A.setValue(N,`receiveShadow`,i.receiveShadow)),(r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial)&&r.envMap===null&&t.environment!==null&&(j.envMapIntensity.value=t.environmentIntensity),j.dfgLUT!==void 0&&(j.dfgLUT.value=wF()),O){if(A.setValue(N,`toneMappingExposure`,T.toneMappingExposure),v.needsLights&&mn(j,k),a&&r.fog===!0&&st.refreshFogUniforms(j,a),st.refreshMaterialUniforms(j,r,ue,le,x.state.transmissionRenderTarget[e.id]),v.needsLights&&v.numLightProbeGrids>0){let e=y,t=0;for(let n of x.state.lightProbeGridArray)n.texture!==null&&(e.textures[t]=n.texture,e.min[t]=n.boundingBox.min,e.max[t]=n.boundingBox.max,e.resolution[t]=n.resolution,t++);for(let n in e)e[n].length=t;j.probesSH.value=e.textures,j.probesMin.value=e.min,j.probesMax.value=e.max,j.probesResolution.value=e.resolution}nL.upload(N,dn(v),j,rt)}if(r.isShaderMaterial&&r.uniformsNeedUpdate===!0&&(nL.upload(N,dn(v),j,rt),r.uniformsNeedUpdate=!1),r.isSpriteMaterial&&A.setValue(N,`center`,i.center),A.setValue(N,`modelViewMatrix`,i.modelViewMatrix),A.setValue(N,`normalMatrix`,i.normalMatrix),A.setValue(N,`modelMatrix`,i.matrixWorld),r.uniformsGroups!==void 0){let e=r.uniformsGroups;for(let t=0,n=e.length;t<n;t++){let n=e[t];vt.update(n,w),vt.bind(n,w)}}return w}function mn(e,t){e.ambientLightColor.needsUpdate=t,e.lightProbe.needsUpdate=t,e.sunLights.needsUpdate=t,e.sunLightShadows.needsUpdate=t,e.directionalLights.needsUpdate=t,e.directionalLightShadows.needsUpdate=t,e.pointLights.needsUpdate=t,e.pointLightShadows.needsUpdate=t,e.spotLights.needsUpdate=t,e.spotLightShadows.needsUpdate=t,e.rectAreaLights.needsUpdate=t,e.hemisphereLights.needsUpdate=t}this.getActiveCubeFace=function(){return j},this.getActiveMipmapLevel=function(){return ee},this.getRenderTarget=function(){return M},this.setRenderTargetTextures=function(e,t,n){let r=F.get(e);r.__autoAllocateDepthBuffer=e.resolveDepthBuffer===!1,r.__autoAllocateDepthBuffer===!1&&(r.__useRenderToTexture=!1),F.get(e.texture).__webglTexture=t,F.get(e.depthTexture).__webglTexture=r.__autoAllocateDepthBuffer?void 0:n,r.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(e,t){let n=F.get(e);n.__webglFramebuffer=t,n.__useDefaultFramebuffer=t===void 0},this.setRenderTarget=function(e,t=0,n=0){M=e,j=t,ee=n;let r=null,i=!1,a=!1;if(e){let o=F.get(e);if(o.__useDefaultFramebuffer!==void 0){P.bindFramebuffer(N.FRAMEBUFFER,o.__webglFramebuffer),re.copy(e.viewport),ie.copy(e.scissor),ae=e.scissorTest,P.viewport(re),P.scissor(ie),P.setScissorTest(ae),te=-1;return}if(o.__webglFramebuffer===void 0)rt.setupRenderTarget(e);else if(o.__hasExternalTextures)rt.rebindTextures(e,F.get(e.texture).__webglTexture,F.get(e.depthTexture).__webglTexture);else if(e.depthBuffer){let t=e.depthTexture;if(o.__boundDepthTexture!==t){if(t!==null&&F.has(t)&&(e.width!==t.image.width||e.height!==t.image.height))throw Error(`THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.`);rt.setupDepthRenderbuffer(e)}}let s=e.texture;(s.isData3DTexture||s.isDataArrayTexture||s.isCompressedArrayTexture)&&(a=!0);let c=F.get(e).__webglFramebuffer;e.isWebGLCubeRenderTarget?(r=Array.isArray(c[t])?c[t][n]:c[t],i=!0):r=e.samples>0&&rt.useMultisampledRTT(e)===!1?F.get(e).__webglMultisampledFramebuffer:Array.isArray(c)?c[n]:c,re.copy(e.viewport),ie.copy(e.scissor),ae=e.scissorTest}else re.copy(pe).multiplyScalar(ue).floor(),ie.copy(me).multiplyScalar(ue).floor(),ae=he;if(n!==0&&(r=O),P.bindFramebuffer(N.FRAMEBUFFER,r)&&P.drawBuffers(e,r),P.viewport(re),P.scissor(ie),P.setScissorTest(ae),i){let r=F.get(e.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_CUBE_MAP_POSITIVE_X+t,r.__webglTexture,n)}else if(a){let r=t;for(let t=0;t<e.textures.length;t++){let i=F.get(e.textures[t]);N.framebufferTextureLayer(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0+t,i.__webglTexture,n,r)}}else if(e!==null&&n!==0){let t=F.get(e.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,t.__webglTexture,n)}te=-1};function hn(e){let t=F.get(e);return(t.__readFormat!==e.format||t.__readType!==e.type)&&(t.__readFormat=e.format,t.__readType=e.type,t.__formatReadable=tt.textureFormatReadable(e.format),t.__typeReadable=tt.textureTypeReadable(e.type)),t}this.readRenderTargetPixels=function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget)){Cx(`WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);return}let c=F.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o],Array.isArray(c)&&(c=c[0])),c){P.bindFramebuffer(N.FRAMEBUFFER,c);try{let o=e.textures[s],c=o.format,l=o.type;e.textures.length>1&&N.readBuffer(N.COLOR_ATTACHMENT0+s);let u=hn(o);if(u.__formatReadable===!1){Cx(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.`);return}if(u.__typeReadable===!1){Cx(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.`);return}t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i&&N.readPixels(t,n,r,i,gt.convert(c),gt.convert(l),a)}finally{let e=M===null?null:F.get(M).__webglFramebuffer;P.bindFramebuffer(N.FRAMEBUFFER,e)}}},this.readRenderTargetPixelsAsync=async function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget))throw Error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);let c=F.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o],Array.isArray(c)&&(c=c[0])),c){if(t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i){P.bindFramebuffer(N.FRAMEBUFFER,c);let o=e.textures[s],l=o.format,u=o.type;e.textures.length>1&&N.readBuffer(N.COLOR_ATTACHMENT0+s);let d=hn(o);if(d.__formatReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.`);if(d.__typeReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.`);let f=N.createBuffer();N.bindBuffer(N.PIXEL_PACK_BUFFER,f),N.bufferData(N.PIXEL_PACK_BUFFER,a.byteLength,N.STREAM_READ),N.readPixels(t,n,r,i,gt.convert(l),gt.convert(u),0),N.bindBuffer(N.PIXEL_PACK_BUFFER,null);let p=M===null?null:F.get(M).__webglFramebuffer;P.bindFramebuffer(N.FRAMEBUFFER,p);let m=N.fenceSync(N.SYNC_GPU_COMMANDS_COMPLETE,0);return N.flush(),await Tx(N,m,4),N.bindBuffer(N.PIXEL_PACK_BUFFER,f),N.getBufferSubData(N.PIXEL_PACK_BUFFER,0,a),N.bindBuffer(N.PIXEL_PACK_BUFFER,null),N.deleteBuffer(f),N.deleteSync(m),a}throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.`)}},this.copyFramebufferToTexture=function(e,t=null,n=0){let r=2**-n,i=Math.floor(e.image.width*r),a=Math.floor(e.image.height*r),o=t===null?0:t.x,s=t===null?0:t.y;rt.setTexture2D(e,0),N.copyTexSubImage2D(N.TEXTURE_2D,n,0,0,o,s,i,a),P.unbindTexture()},this.copyTextureToTexture=function(e,t,n=null,r=null,i=0,a=0){let o,s,c,l,u,d,f,p,m,h=e.isCompressedTexture?e.mipmaps[a]:e.image;if(n!==null)o=n.max.x-n.min.x,s=n.max.y-n.min.y,c=n.isBox3?n.max.z-n.min.z:1,l=n.min.x,u=n.min.y,d=n.isBox3?n.min.z:0;else{let t=2**-i;o=Math.floor(h.width*t),s=Math.floor(h.height*t),c=e.isDataArrayTexture?h.depth:e.isData3DTexture?Math.floor(h.depth*t):1,d=u=l=0}r===null?m=p=f=0:(f=r.x,p=r.y,m=r.z);let g=gt.convert(t.format),_=gt.convert(t.type),v;t.isData3DTexture?(rt.setTexture3D(t,0),v=N.TEXTURE_3D):t.isDataArrayTexture||t.isCompressedArrayTexture?(rt.setTexture2DArray(t,0),v=N.TEXTURE_2D_ARRAY):(rt.setTexture2D(t,0),v=N.TEXTURE_2D),P.activeTexture(N.TEXTURE0),P.pixelStorei(N.UNPACK_FLIP_Y_WEBGL,t.flipY),P.pixelStorei(N.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),P.pixelStorei(N.UNPACK_ALIGNMENT,t.unpackAlignment);let y=P.getParameter(N.UNPACK_ROW_LENGTH),b=P.getParameter(N.UNPACK_IMAGE_HEIGHT),x=P.getParameter(N.UNPACK_SKIP_PIXELS),S=P.getParameter(N.UNPACK_SKIP_ROWS),C=P.getParameter(N.UNPACK_SKIP_IMAGES);P.pixelStorei(N.UNPACK_ROW_LENGTH,h.width),P.pixelStorei(N.UNPACK_IMAGE_HEIGHT,h.height),P.pixelStorei(N.UNPACK_SKIP_PIXELS,l),P.pixelStorei(N.UNPACK_SKIP_ROWS,u),P.pixelStorei(N.UNPACK_SKIP_IMAGES,d);let w=e.isDataArrayTexture||e.isData3DTexture,T=t.isDataArrayTexture||t.isData3DTexture;if(e.isDepthTexture){let n=F.get(e),r=F.get(t),h=F.get(n.__renderTarget),g=F.get(r.__renderTarget);P.bindFramebuffer(N.READ_FRAMEBUFFER,h.__webglFramebuffer),P.bindFramebuffer(N.DRAW_FRAMEBUFFER,g.__webglFramebuffer);for(let n=0;n<c;n++)w&&(N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,F.get(e).__webglTexture,i,d+n),N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,F.get(t).__webglTexture,a,m+n)),N.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,N.DEPTH_BUFFER_BIT,N.NEAREST);P.bindFramebuffer(N.READ_FRAMEBUFFER,null),P.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else if(i!==0||e.isRenderTargetTexture||F.has(e)){let n=F.get(e),r=F.get(t);P.bindFramebuffer(N.READ_FRAMEBUFFER,k),P.bindFramebuffer(N.DRAW_FRAMEBUFFER,A);for(let e=0;e<c;e++)w?N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,n.__webglTexture,i,d+e):N.framebufferTexture2D(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,n.__webglTexture,i),T?N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,r.__webglTexture,a,m+e):N.framebufferTexture2D(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,r.__webglTexture,a),i===0?T?N.copyTexSubImage3D(v,a,f,p,m+e,l,u,o,s):N.copyTexSubImage2D(v,a,f,p,l,u,o,s):N.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,N.COLOR_BUFFER_BIT,N.NEAREST);P.bindFramebuffer(N.READ_FRAMEBUFFER,null),P.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else T?e.isDataTexture||e.isData3DTexture?N.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h.data):t.isCompressedArrayTexture?N.compressedTexSubImage3D(v,a,f,p,m,o,s,c,g,h.data):N.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h):e.isDataTexture?N.texSubImage2D(N.TEXTURE_2D,a,f,p,o,s,g,_,h.data):e.isCompressedTexture?N.compressedTexSubImage2D(N.TEXTURE_2D,a,f,p,h.width,h.height,g,h.data):N.texSubImage2D(N.TEXTURE_2D,a,f,p,o,s,g,_,h);P.pixelStorei(N.UNPACK_ROW_LENGTH,y),P.pixelStorei(N.UNPACK_IMAGE_HEIGHT,b),P.pixelStorei(N.UNPACK_SKIP_PIXELS,x),P.pixelStorei(N.UNPACK_SKIP_ROWS,S),P.pixelStorei(N.UNPACK_SKIP_IMAGES,C),a===0&&t.generateMipmaps===!0&&t.mipmapsAutoUpdate===!0&&N.generateMipmap(v),P.unbindTexture()},this.initRenderTarget=function(e){F.get(e).__webglFramebuffer===void 0&&rt.setupRenderTarget(e)},this.initTexture=function(e){e.isCubeTexture?rt.setTextureCube(e,0):e.isData3DTexture?rt.setTexture3D(e,0):e.isDataArrayTexture||e.isCompressedArrayTexture?rt.setTexture2DArray(e,0):rt.setTexture2D(e,0),P.unbindTexture()},this.resetState=function(){j=0,ee=0,M=null,P.reset(),_t.reset()},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}get coordinateSystem(){return xC}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=fw._getDrawingBufferColorSpace(e),t.unpackColorSpace=fw._getUnpackColorSpace()}}})),sR,cR=o((()=>{sR={pattern:`contours`,pitch:.139,angle:38}}));function lR(e){if(!Array.isArray(e)||e.length>24||e.some(e=>!e||typeof e.id!=`string`||e.id.length>128||typeof e.name!=`string`||e.name.length>64||!yR.includes(e.role)||e.height!==void 0&&!(Number.isFinite(e.height)&&e.height>=.1&&e.height<=6)||e.manual!==void 0&&typeof e.manual!=`boolean`)||new Set(e.map(e=>e.id)).size!==e.length)throw Error(`Invalid drawing assignments.`)}function uR(e){if(!Array.isArray(e)||e.length>32||e.some(e=>!e||typeof e.text!=`string`||e.text.length>64||![e.x,e.y].every(Number.isFinite)||e.x<0||e.x>297||e.y<0||e.y>210))throw Error(`Invalid notes.`)}function dR(e,t,n){let r=`spellshape.role.`+(n?`tower.`:`pavilion.`)+e.toUpperCase().trim();try{return localStorage.setItem(r,t),!0}catch{return!1}}function fR(e,t){try{let n=localStorage.getItem(`spellshape.role.`+(t?`tower.`:`pavilion.`)+e);if(yR.includes(n))return n}catch{}return Object.hasOwn(xR,e)?xR[e]:void 0}function pR(e,t){function n(e){let n=cx(e),r=Math.hypot(t.x-n.x,Math.min(Math.abs(t.y-n.top),Math.abs(t.y-n.bottom)));return Math.min(r*.62,Math.sqrt(p8([t.x,t.y],e.pointsMm))+4)}return e.slice().sort((e,t)=>n(e)-n(t))[0]}function mR(e,t){return[`plan`,`front`,`side`,`bay`].find(n=>e[n]===t)??`reference`}function hR(e,t,n){return n===`front`||n===`plan`||n===`side`||n===`bay`?dx(e,n,t):e}function gR(e,t=[]){let n=e.loops.filter(e=>!e.parentId),r=t.find(e=>e.role===`plan`);return n.find(e=>e.id===r?.id)??n.filter(e=>!t.some(t=>t.id===e.id&&[`section`,`detail`,`reference`].includes(t.role))).sort((e,t)=>t.areaMm2-e.areaMm2)[0]}function _R(e,t,n){return n.study?.kind===`tower`?mR(n.study,e.id):e.id===gR(t,n.assignments)?.id?`plan`:n.assignments?.find(t=>t.id===e.id)?.role??(e.parentId?`support`:`reference`)}function vR(e,t,n){if(t.study?.kind===`loft`&&e.rail){let r=e=>e?.notes?.find(e=>/^(PLANKS|TIMBER|PITCH)( [0-9]+)?$/.test(e.text))?.text,i=r(e);if(r(n)!==i){let n=Number(i?.split(` `)[1]);if(i?.startsWith(`PITCH `)&&n>=25&&n<=100){let r=e.loops.reduce((e,t)=>e+t.pointsMm.reduce((e,[n,r],i)=>{let a=t.pointsMm[(i+1)%t.pointsMm.length];return e+Math.hypot(n-a[0],r-a[1])*10},0),0)/e.loops.length;return{...t,study:{...t.study,boards:Math.max(12,Math.min(88,Math.round(r/n)))}}}return{...t,study:{...t.study,boards:i?n>=12&&n<=88?n:42:0}}}}if(t.study&&t.study.kind!==`tower`)return t;let r=t.study?.kind===`tower`?ux(e.loops,t.study):void 0,i=e.notes??[],a=(t.assignments??[]).filter(t=>e.loops.some(e=>e.id===t.id)),o={...t},s=e=>n?.notes?.some(t=>t.text===e.text&&Math.hypot(t.x-e.x,t.y-e.y)<3),c=()=>o.timber??={...sR},l=new Map;for(let t of i){let u=t.text.match(/^(.+) (\d+)$/),d=u?.[1]??t.text,f=Number(u?.[2]),p=s(t);if(!p&&Number.isFinite(f)&&l.set(d,f),!r&&/^(TIMBER|PLANKS|STEAM|BENT|STEAMBENT|STEAMBENTPLANKS|PITCH|ROD)$/.test(d.replace(/\s/g,``))){if(p)continue;let e=c();d===`ROD`&&f>=6&&f<=48&&(o.timber={...e,rodMm:f}),d!==`ROD`&&f>=110&&f<=350&&(o.timber={...e,pattern:`contours`,pitch:f/1e3});continue}if(/^(H|HEIGHT|DEPTH|FLOORS|CORE)$/.test(d)||/^\d+$/.test(d))continue;let m=d.replace(/\s+/g,``),h=/^(FACADEBAY|FACADEDETAIL)$/.test(m)?`FACADE`:m===`FLOORPLAN`?`PLAN`:m===`FRONTELEVATION`?`FRONT`:m===`SIDEELEVATION`?`SIDE`:/^SECTION[A-Z]{1,2}$/.test(m)?`SECTION`:d,g=fR(t.text,!!r)??fR(h,!!r),_=pR(e.loops.filter(e=>r||g===`plan`||g===`section`||g===`detail`?!e.parentId:g===`support`||g===`seat`||g===`solid`?!!e.parentId:!0),t);if(!_||p8([t.x,t.y],_.pointsMm)>1024||p&&a.some(e=>e.name===d||e.id===_.id)||p&&n?.loops.some(e=>e.id===_.id))continue;let v=a.findIndex(e=>e.id===_.id);if(a[v]?.manual)continue;if(r){if(u&&d===`BAY`&&i.some(e=>e.text===`FACADE`))continue;g&&(r=hR(r,_.id,g)),g=mR(r,_.id)}else{if(g??=_.parentId?`solid`:_.id===gR(e,a)?.id?`plan`:`reference`,!_.parentId&&![`plan`,`section`,`detail`,`reference`].includes(g)&&(g=`reference`),_.parentId&&![`support`,`seat`,`solid`,`reference`].includes(g)&&(g=`solid`),g===`plan`)for(let e of a)e.role===`plan`&&e.id!==_.id&&(a[a.indexOf(e)]={...e,role:`reference`});(g===`seat`||g===`detail`)&&c()}let y={id:_.id,role:g,name:u&&d===`BAY`?d:t.text};v>=0?a[v]=y:a.push(y)}if(r){let e=l.get(`FLOORS`);e&&e<=80&&(r.storeys=e);let t=l.get(`H`)??l.get(`HEIGHT`);t&&t/r.storeys>=2.5&&t/r.storeys<=6&&(r.rise=t/r.storeys);let n=l.get(`BAY`);n&&n>=2e3&&n<=1e4&&(r.pitch=n/1e3);let i=l.get(`DEPTH`);i&&i>=50&&i<=1e3&&(r.reveal=i/10),o.study=r}else{let r=a.find(e=>e.role===`detail`),s=r&&e.loops.find(e=>e.parentId===r.id);if(s&&!i.some(e=>e.text.startsWith(`ROD `))){let e=e=>Math.round(cx(e).w+cx(e).h),i=n?.loops.find(e=>e.id===s.id);(!i||e(i)!==e(s)||!t.assignments?.some(e=>e.id===r.id&&e.role===`detail`))&&e(s)>=6&&e(s)<=48&&(o.timber={...c(),rodMm:e(s)})}}return(a.length||t.assignments)&&(o.assignments=a.length?a:void 0),o}var yR,bR,xR,SR=o((()=>{hx(),cR(),g8(),yR=[`plan`,`front`,`side`,`bay`,`support`,`seat`,`solid`,`section`,`detail`,`reference`],bR={plan:`Plan`,front:`Elevation`,side:`Side`,bay:`Façade bay`,support:`Support`,seat:`Seating`,solid:`Solid`,section:`Section`,detail:`Rod detail`,reference:`Reference`},xR={PLAN:`plan`,ROOF:`plan`,ELEVATION:`front`,ELEV:`front`,FRONT:`front`,SIDE:`side`,BAY:`bay`,FACADE:`bay`,WINDOW:`bay`,MODULE:`bay`,SECTION:`section`,CUT:`section`,DETAIL:`detail`,JOINT:`detail`,CONNECTION:`detail`,SUPPORT:`support`,COLUMN:`support`,BENCH:`seat`,SEAT:`seat`,SEATING:`seat`,STOOL:`seat`}}));function CR(e){let t=document.createElement(`canvas`);t.width=v8,t.height=840;let n=t.getContext(`2d`);n.scale(4,4),n.fillStyle=`#faf9f6`,n.fillRect(0,0,297,210),n.strokeStyle=n.fillStyle=`#222`,n.lineWidth=1.5;for(let[e,t]of y8)n.strokeRect(e-3.75,t-3.75,7.5,7.5);n.fillRect(13.75,13.75,2.5,2.5),n.lineWidth=.85,n.lineJoin=`round`,n.strokeStyle=`#243856`;let r=[],i=()=>r.push(...Array(13).fill(t.toDataURL()));if(e===`topography`){function e(e,t,r,i,a){n.beginPath();for(let o=0;o<120;o++){let s=o*Math.PI/60,c=1+.07*Math.cos(3*s+a)+.045*Math.sin(5*s-a);n.lineTo(e+r*c*Math.cos(s),t+i*c*Math.sin(s)-.17*r*Math.cos(s))}n.closePath(),n.stroke()}e(147,107,103,63,.35),i(),e(148,107,84,48,.5),i(),e(119,112,39,32,.7),i(),e(118,110,24,20,1.4),i(),e(193,97,23,19,2),i()}else if(e===`tower`)n.stroke(new Path2D(`M42 94 Q43 80 56 79 L99 78 Q110 79 110 91 L108 123 Q108 134 97 135 L68 135 Q62 135 60 128 L56 120 Q55 117 51 117 Q42 117 42 108 Z`)),i(),n.strokeRect(76,96,12,12),i(),n.stroke(new Path2D(`M128 172 C134 116 155 95 144 38 L185 38 C192 94 173 111 187 172 Z`)),i(),n.stroke(new Path2D(`M207 172 L209 122 L220 65 L218 38 L246 38 L258 172 Z`)),i(),n.stroke(new Path2D(`M150 104 V82 C150 67 172 67 172 82 V104 Z`)),i();else{let t=e=>n.stroke(new Path2D(e)),r=(e,t,r,i=r)=>{n.beginPath(),n.ellipse(e,t,r,i,0,0,2*Math.PI),n.stroke()};switch(e){case`minimal`:r(148,109,88,62),i(),r(160,101,42,33);break;case`growth`:r(151,105,54,39),i(),r(148,105,100,70);break;case`voronoi`:t(`M45 80L108 39L220 45L255 110L190 167L68 160Z`),i();for(let[e,t]of[[80,80],[140,67],[201,76],[108,118],[153,109],[205,128],[160,147]])r(e,t,5);break;case`furniture`:t(`M69 61 H225 Q241 61 241 77 V133 Q241 149 225 149 H69 Q53 149 53 133 V77 Q53 61 69 61 Z`),i();for(let e of[70,222])for(let t of[78,132])r(e,t,6);break;case`revolution`:t(`M112 40V170`),i(),t(`M142 40 C133 84 190 89 174 129 Q166 149 151 170`);break;case`loft`:n.font=`bold 9px Arial`,n.textAlign=`center`,n.lineCap=`round`,t(`M32 83 C108 86 175 41 264 64`),t(`M55 74V89 M242 51V67`),n.fillText(`A`,55,69),n.fillText(`C`,242,46),n.fillText(`A`,62,120),t(`M39 132 Q39 125 47 127 Q62 131 77 127 Q85 125 85 132 L79 164 Q77 171 69 171 H55 Q47 171 45 164 Z`),n.fillText(`C`,233,120),t(`M211 132 Q211 125 218 127 Q232 132 247 127 Q256 125 255 132 L247 164 Q245 171 239 171 H226 Q220 171 218 164 Z`),i(),t(`M140 58V76`),n.fillText(`B`,140,53),n.fillText(`B`,148,104),t(`M115 115 Q115 107 120 112 L129 125 Q140 134 168 126 Q183 123 178 134 L165 160 Q162 166 153 166 H138 Q125 166 122 152 Z`),i(),n.letterSpacing=`1.3px`,n.fillText(`PLANKS`,211,92);break;case`algorithm`:n.strokeRect(46,83,82,44),i(),t(`M176 76 L251 94 L242 134 L167 116Z`);break;case`urban`:for(let e of[47,112,177])for(let t of[51,119])n.strokeRect(e,t,51,43);i();for(let[e,t]of[[60,70],[130,70],[150,70],[130,137],[189,63],[212,63],[200,81]])r(e,t,5);break;case`structures`:for(let e of[47,145,250])r(e,130,7);i();for(let[e,n]of[[80,60],[179,72],[225,45]])t(`M`+e+` `+n+` V100 M`+(e-8)+` 90 L`+e+` 100 l8 -10`);break;case`reconstruction`:t(`M36 60 H104 V146 H76 V119 H36Z`),i(),t(`M125 145 V99 L159 66 L193 99 V145 Z`),i(),t(`M208 145 V99 L233 66 L258 99 V145 Z`)}i()}return r}var wR=o((()=>{b8()}));function TR(e,t){if(t){for(var n=new ER(e.length),r=0;r<e.length;++r)n[r]=e.charCodeAt(r);return n}if(mB)return mB.encode(e);for(var i=e.length,a=new ER(e.length+(e.length>>1)),o=0,s=function(e){a[o++]=e},r=0;r<i;++r){if(o+5>a.length){var c=new ER(o+8+(i-r<<1));c.set(a),a=c}var l=e.charCodeAt(r);l<128||t?s(l):l<2048?(s(192|l>>6),s(128|l&63)):l>55295&&l<57344?(l=65536+((l&1023)<<10)|e.charCodeAt(++r)&1023,s(240|l>>18),s(128|l>>12&63),s(128|l>>6&63),s(128|l&63)):(s(224|l>>12),s(128|l>>6&63),s(128|l&63))}return bz(a,0,o)}var ER,ez,tz,nz,rz,iz,az,oz,sz,cz,lz,uz,dz,fz,pz,mz,hz,gz,_z,vz,yz,bz,xz,Sz,Cz,wz,Tz,Ez,eB,tB,nB,rB,iB,aB,oB,sB,cB,lB,uB,dB,fB,pB,mB,hB,gB,_B,vB,yB,bB,xB,SB,CB,wB,TB,EB=o((()=>{for(ER=Uint8Array,ez=Uint16Array,tz=Int32Array,nz=new ER([0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0,0,0,0]),rz=new ER([0,0,0,0,1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11,12,12,13,13,0,0]),iz=new ER([16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15]),az=function(e,t){for(var n=new ez(31),r=0;r<31;++r)n[r]=t+=1<<e[r-1];for(var i=new tz(n[30]),r=1;r<30;++r)for(var a=n[r];a<n[r+1];++a)i[a]=a-n[r]<<5|r;return{b:n,r:i}},oz=az(nz,2),sz=oz.b,cz=oz.r,sz[28]=258,cz[258]=28,(lz=az(rz,0)).b,uz=lz.r,dz=new ez(32768),fz=0;fz<32768;++fz)pz=(fz&43690)>>1|(fz&21845)<<1,pz=(pz&52428)>>2|(pz&13107)<<2,pz=(pz&61680)>>4|(pz&3855)<<4,dz[fz]=((pz&65280)>>8|(pz&255)<<8)>>1;for(mz=(function(e,t,n){for(var r=e.length,i=0,a=new ez(t);i<r;++i)e[i]&&++a[e[i]-1];var o=new ez(t);for(i=1;i<t;++i)o[i]=o[i-1]+a[i-1]<<1;var s;if(n){s=new ez(1<<t);var c=15-t;for(i=0;i<r;++i)if(e[i])for(var l=i<<4|e[i],u=t-e[i],d=o[e[i]-1]++<<u,f=d|(1<<u)-1;d<=f;++d)s[dz[d]>>c]=l}else for(s=new ez(r),i=0;i<r;++i)e[i]&&(s[i]=dz[o[e[i]-1]++]>>15-e[i]);return s}),hz=new ER(288),fz=0;fz<144;++fz)hz[fz]=8;for(fz=144;fz<256;++fz)hz[fz]=9;for(fz=256;fz<280;++fz)hz[fz]=7;for(fz=280;fz<288;++fz)hz[fz]=8;for(gz=new ER(32),fz=0;fz<32;++fz)gz[fz]=5;_z=mz(hz,9,0),vz=mz(gz,5,0),yz=function(e){return(e+7)/8|0},bz=function(e,t,n){return(t==null||t<0)&&(t=0),(n==null||n>e.length)&&(n=e.length),new ER(e.subarray(t,n))},xz=[`unexpected EOF`,`invalid block type`,`invalid length/literal`,`invalid distance`,`stream finished`,`no stream handler`,,`no callback`,`invalid UTF-8 data`,`invalid extra field`,`date not in range 1980-2099`,`filename too long`,`stream finishing`,`invalid zip data`,`comment too long`],Sz=function(e,t,n){var r=Error(t||xz[e]);if(r.code=e,Error.captureStackTrace&&Error.captureStackTrace(r,Sz),!n)throw r;return r},Cz=function(e,t,n){n<<=t&7;var r=t/8|0;e[r]|=n,e[r+1]|=n>>8},wz=function(e,t,n){n<<=t&7;var r=t/8|0;e[r]|=n,e[r+1]|=n>>8,e[r+2]|=n>>16},Tz=function(e,t){for(var n=[],r=0;r<e.length;++r)e[r]&&n.push({s:r,f:e[r]});var i=n.length,a=n.slice();if(i<=1){var o=i&&n[0].s,s=new ER(o+1);return s[o]=1,{t:s,l:1}}n.sort(function(e,t){return e.f-t.f}),n.push({s:-1,f:25001});var c=n[0],l=n[1],u=0,d=1,f=2;for(n[0]={s:-1,f:c.f+l.f,l:c,r:l};d!=i-1;)c=n[n[u].f<n[f].f?u++:f++],l=n[u!=d&&n[u].f<n[f].f?u++:f++],n[d++]={s:-1,f:c.f+l.f,l:c,r:l};for(var p=a[0].s,r=1;r<i;++r)a[r].s>p&&(p=a[r].s);var m=new ez(p+1),h=Ez(n[d-1],m,0);if(h>t){var r=0,g=0,_=h-t,v=1<<_;for(a.sort(function(e,t){return m[t.s]-m[e.s]||e.f-t.f});r<i;++r){var y=a[r].s;if(m[y]>t)g+=v-(1<<h-m[y]),m[y]=t;else break}for(g>>=_;g>0;){var b=a[r].s;m[b]<t?g-=1<<t-m[b]++-1:++r}for(;r>=0&&g;--r){var x=a[r].s;m[x]==t&&(--m[x],++g)}h=t}return{t:new ER(m),l:h}},Ez=function(e,t,n){return e.s==-1?Math.max(Ez(e.l,t,n+1),Ez(e.r,t,n+1)):t[e.s]=n},eB=function(e){for(var t=e.length;t&&!e[--t];);for(var n=new ez(++t),r=0,i=e[0],a=1,o=function(e){n[r++]=e},s=1;s<=t;++s)if(e[s]==i&&s!=t)++a;else{if(!i&&a>2){for(;a>138;a-=138)o(32754);a>2&&(o(a>10?a-11<<5|28690:a-3<<5|12305),a=0)}else if(a>3){for(o(i),--a;a>6;a-=6)o(8304);a>2&&(o(a-3<<5|8208),a=0)}for(;a--;)o(i);a=1,i=e[s]}return{c:n.subarray(0,r),n:t}},tB=function(e,t){for(var n=0,r=0;r<t.length;++r)n+=e[r]*t[r];return n},nB=function(e,t,n){var r=n.length,i=yz(t+2);e[i]=r,e[i+1]=r>>8,e[i+2]=e[i]^255,e[i+3]=e[i+1]^255;for(var a=0;a<r;++a)e[i+a+4]=n[a];return(i+4+r)*8},rB=function(e,t,n,r,i,a,o,s,c,l,u){Cz(t,u++,n),++i[256];for(var d=Tz(i,15),f=d.t,p=d.l,m=Tz(a,15),h=m.t,g=m.l,_=eB(f),v=_.c,y=_.n,b=eB(h),x=b.c,S=b.n,C=new ez(19),w=0;w<v.length;++w)++C[v[w]&31];for(var w=0;w<x.length;++w)++C[x[w]&31];for(var T=Tz(C,7),E=T.t,D=T.l,O=19;O>4&&!E[iz[O-1]];--O);var k=l+5<<3,A=tB(i,hz)+tB(a,gz)+o,j=tB(i,f)+tB(a,h)+o+14+3*O+tB(C,E)+2*C[16]+3*C[17]+7*C[18];if(c>=0&&k<=A&&k<=j)return nB(t,u,e.subarray(c,c+l));var ee,M,te,ne;if(Cz(t,u,1+(j<A)),u+=2,j<A){ee=mz(f,p,0),M=f,te=mz(h,g,0),ne=h;var re=mz(E,D,0);Cz(t,u,y-257),Cz(t,u+5,S-1),Cz(t,u+10,O-4),u+=14;for(var w=0;w<O;++w)Cz(t,u+3*w,E[iz[w]]);u+=3*O;for(var ie=[v,x],ae=0;ae<2;++ae)for(var oe=ie[ae],w=0;w<oe.length;++w){var se=oe[w]&31;Cz(t,u,re[se]),u+=E[se],se>15&&(Cz(t,u,oe[w]>>5&127),u+=oe[w]>>12)}}else ee=_z,M=hz,te=vz,ne=gz;for(var w=0;w<s;++w){var ce=r[w];if(ce>255){var se=ce>>18&31;wz(t,u,ee[se+257]),u+=M[se+257],se>7&&(Cz(t,u,ce>>23&31),u+=nz[se]);var le=ce&31;wz(t,u,te[le]),u+=ne[le],le>3&&(wz(t,u,ce>>5&8191),u+=rz[le])}else wz(t,u,ee[ce]),u+=M[ce]}return wz(t,u,ee[256]),u+M[256]},iB=new tz([65540,131080,131088,131104,262176,1048704,1048832,2114560,2117632]),aB=new ER(0),oB=function(e,t,n,r,i,a){var o=a.z==null?e.length:a.z,s=new ER(r+o+5*(1+Math.ceil(o/7e3))+i),c=s.subarray(r,s.length-i),l=a.l,u=(a.r||0)&7,d=a.w||0;if(t){u&&(c[0]=a.r>>3);for(var f=iB[t-1],p=f>>13,m=f&8191,h=(1<<n)-1,g=a.p||new ez(32768),_=a.h||new ez(h+1),v=Math.ceil(n/3),y=2*v,b=function(t){return(e[t]^e[t+1]<<v^e[t+2]<<y)&h},x=new tz(25e3),S=new ez(288),C=new ez(32),w=0,T=0,E=a.i||0,D=0,O=d;E+2<o;++E){var k=b(E),A=E&32767,j=_[k];if(g[A]=j,_[k]=A,d<=E){var ee=o-E;if((w>7e3||D>24576)&&(ee>423||!l)){u=rB(e,c,0,x,S,C,T,D,O,E-O,u),D=w=T=0,O=E;for(var M=0;M<286;++M)S[M]=0;for(var M=0;M<30;++M)C[M]=0}var te=2,ne=0,re=m,ie=A-j&32767;if(ee>2&&k==b(E-ie))for(var ae=Math.min(p,ee)-1,oe=Math.min(32767,E),se=Math.min(258,ee);ie<=oe&&--re&&A!=j;){if(e[E+te]==e[E+te-ie]){for(var ce=0;ce<se&&e[E+ce]==e[E+ce-ie];++ce);if(ce>te){if(te=ce,ne=ie,ce>ae)break;for(var le=Math.min(ie,ce-2),ue=0,M=0;M<le;++M){var de=E-ie+M&32767,fe=de-g[de]&32767;fe>ue&&(ue=fe,j=de)}}}A=j,j=g[A],ie+=A-j&32767}if(ne){x[D++]=268435456|cz[te]<<18|uz[ne];var pe=cz[te]&31,me=uz[ne]&31;T+=nz[pe]+rz[me],++S[257+pe],++C[me],d=E+te,++w}else x[D++]=e[E],++S[e[E]]}}for(E=Math.max(E,d);E<o;++E)x[D++]=e[E],++S[e[E]];u=rB(e,c,l,x,S,C,T,D,O,E-O,u),l||(a.r=u&7|c[u/8|0]<<3,u-=7,a.h=_,a.p=g,a.i=E)}else{for(var he=Math.max(o,d+l),E=d;E<he;E+=65535){var ge=E+65535;ge>=o&&(c[u/8|0]=l,ge=o),u=nB(c,u+1,e.subarray(E,ge))}a.i=o}return bz(s,0,r+yz(u)+i)},sB=(function(){for(var e=new Int32Array(256),t=0;t<256;++t){for(var n=t,r=9;--r;)n=(n&1&&-306674912)^n>>>1;e[t]=n}return e})(),cB=function(){var e=-1;return{p:function(t){for(var n=e,r=0;r<t.length;++r)n=sB[n&255^t[r]]^n>>>8;e=n},d:function(){return~e}}},lB=function(e,t,n,r,i){if(!i&&(i={l:1},t.dictionary)){var a=t.dictionary.subarray(-32768),o=new ER(a.length+e.length);o.set(a),o.set(e,a.length),e=o,i.w=a.length}return oB(e,t.level==null?6:t.level,t.mem==null?i.l?Math.ceil(Math.max(8,Math.min(13,Math.log(e.length)))*1.5):20:12+t.mem,n,r,i)},uB=function(e,t){var n={};for(var r in e)n[r]=e[r];for(var r in t)n[r]=t[r];return n},dB=function(e,t,n){for(;n;++t)e[t]=n,n>>>=8},fB=function(e,t,n){for(;n;++t)n-=e[t]=n%256,n/=256},pB=function(){function e(e,t){if(typeof e==`function`&&(t=e,e={}),this.ondata=t,this.o=e||{},this.s={l:0,z:0},this.b=new ER(98304),this.o.dictionary){var n=this.o.dictionary.subarray(-32768);this.b.set(n),this.s.z=this.s.w=n.length}}return e.prototype.p=function(e,t){this.ondata(lB(e,this.o,0,0,this.s),t)},e.prototype.push=function(e,t){this.ondata||Sz(5),this.s.l&&Sz(4);var n=e.length+this.s.z;if(n>this.b.length){if(n>2*this.b.length-32768){var r=new ER(n&-32768);r.set(this.b.subarray(0,this.s.z)),this.b=r}var i=this.b.length-this.s.z;this.b.set(e.subarray(0,i),this.s.z),this.s.z=this.b.length,this.p(this.b,!1),this.b.set(this.b.subarray(-32768)),this.b.set(e.subarray(i),32768),this.s.z=e.length-i+32768,this.s.i=32766,this.s.w=32768}else this.b.set(e,this.s.z),this.s.z+=e.length;this.s.l=t&1,(this.s.z>this.s.w+8191||t)&&(this.p(this.b,t||!1),this.s.w=this.s.i,this.s.i-=2),t&&(this.s=this.o={l:1},this.b=aB)},e.prototype.flush=function(e){if(this.ondata||Sz(5),this.s.l&&Sz(4),this.p(this.b,!1),this.s.w=this.s.i,this.s.i-=2,e){var t=new ER(6);t[0]=this.s.r>>3;var n=nB(t,(this.s.r&7)+1,aB);this.s.r=0,this.ondata(t.subarray(0,n>>3),!1)}},e}(),mB=typeof TextEncoder<`u`&&new TextEncoder,hB=typeof TextDecoder<`u`&&new TextDecoder;try{hB.decode(aB,{stream:!0})}catch{}gB=function(e){return e==1?3:e<6?2:+(e==9)},_B=function(e){var t=0;if(e)for(var n in e){var r=e[n].length;t+=r+4}return t>65535&&Sz(9),t},vB=function(e,t,n){return Math.max(e,t,n)>0xffffffff?n<0?20:28:0},yB=function(e,t,n,r,i,a,o,s){var c=r.length,l=s&&s.length,u=n.extra,d=n.size;u&&u[1]&&Sz(9),dB(e,t,o>=0?33639248:67324752),t+=4,o>=0&&(e[t++]=20,e[t++]=n.os),e[t]=20,t+=2,e[t++]=n.flag<<1|(a<0&&8),e[t++]=i&&8,e[t++]=n.compression,e[t++]=n.compression>>8;var f=new Date(n.mtime==null?Date.now():n.mtime),p=f.getFullYear()-1980;if((p<0||p>119)&&Sz(10),dB(e,t,p<<25|f.getMonth()+1<<21|f.getDate()<<16|f.getHours()<<11|f.getMinutes()<<5|f.getSeconds()>>1),t+=4,a>=0){var m=vB(d,a,o);if(m){var h=new ER(m-4);u=uB(u||{},{1:h}),fB(h,0,d),fB(h,8,a),o>=0&&(fB(h,16,o),o=0xffffffff),d=a=0xffffffff}dB(e,t,n.crc),dB(e,t+4,a),dB(e,t+8,d)}for(var g in dB(e,t+12,c),dB(e,t+14,_B(u)),t+=16,o>=0&&(dB(e,t,l),dB(e,t+6,n.attrs),dB(e,t+10,o),t+=14),e.set(r,t),t+=c,u){var _=u[g],v=_.length;dB(e,t,+g),dB(e,t+2,v),e.set(_,t+4),t+=4+v}return l&&(e.set(s,t),t+=l),t},bB=function(e,t){return e>65535||t>0xffffffff?98:22},xB=function(e,t,n,r,i,a){(r>65535||a>0xffffffff)&&(dB(e,t,0x6064b50),e[t+4]=44,e[t+12]=e[t+14]=45,fB(e,t+24,r),fB(e,t+32,r),fB(e,t+40,i),fB(e,t+48,a),dB(e,t+56,0x7064b50),fB(e,t+64,t+n),e[t+72]=1,r=65535,i=a=0xffffffff,t+=76),dB(e,t,0x6054b50),dB(e,t+8,r),dB(e,t+10,r),dB(e,t+12,i),dB(e,t+16,a)},SB=function(){function e(e){this.filename=e,this.c=cB(),this.size=0,this.compression=0}return e.prototype.process=function(e,t){this.ondata(null,e,t)},e.prototype.push=function(e,t){this.ondata||Sz(5),this.c.p(e),this.size+=e.length,t&&(this.crc=this.c.d()),this.process(e,t||!1)},e}(),CB=function(){function e(e,t){var n=this;t||={},SB.call(this,e),this.d=new pB(t,function(e,t){n.ondata(null,e,t)}),this.compression=8,this.flag=gB(t.level)}return e.prototype.process=function(e,t){try{this.d.push(e,t)}catch(e){this.ondata(e,null,null)}},e.prototype.push=function(e,t){SB.prototype.push.call(this,e,t)},e}(),wB=function(){function e(e){this.ondata=e,this.u=[],this.d=1}return e.prototype.add=function(e){var t=this;this.ondata||Sz(5);try{this.d&2&&Sz(4+(this.d&1)*8);var n=TR(e.filename),r=n.length,i=e.comment,a=i&&TR(i),o=a?a.length:0,s=r!=e.filename.length||a&&i.length!=o,c=r+_B(e.extra)+30;r>65535&&Sz(11),o>65535&&Sz(15);var l=new ER(c);yB(l,0,e,n,s,-1,-1);var u=[l],d=function(){for(var e=0,n=u;e<n.length;e++){var r=n[e];t.ondata(null,r,!1)}u=[]},f=this.d;this.d=0;var p=this.u.length,m=uB(e,{f:n,u:s,o:a,t:function(){e.terminate&&e.terminate()},r:function(){if(d(),f){var e=t.u[p+1];e?TB(e.r):t.d=1}f=1}}),h=0;e.ondata=function(n,r,i){if(n)t.ondata(n,r,i),t.terminate();else if(h+=r.length,u.push(r),i){var a=Math.max(h,e.size)>0xffffffff,o=new ER(a?24:16);dB(o,0,0x8074b50),dB(o,4,e.crc),fB(o,8,h),fB(o,a?16:12,e.size),u.push(o),m.c=h,m.b=c+h+o.length,m.crc=e.crc,m.size=e.size,f&&m.r(),f=1}else f&&d()},this.u.push(m)}catch(e){this.ondata(e,null,null)}},e.prototype.end=function(){var e=this;this.d&2?this.ondata(Sz(4+(this.d&1)*8,0,1),null,null):(this.d?this.e():this.u.push({r:function(){e.d&1&&(e.u.splice(-1,1),e.e())},t:function(){}}),this.d=3)},e.prototype.e=function(){for(var e=0,t=0,n=0,r=0,i=0,a=this.u;i<a.length;i++){var o=a[i];n+=46+o.f.length+_B(o.extra)+vB(o.size,o.c,r)+(o.o?o.o.length:0),r+=o.b}for(var s=new ER(n+bB(this.u.length,r)),c=0,l=this.u;c<l.length;c++){var o=l[c];e=yB(s,e,o,o.f,o.u,o.c,t,o.o),t+=o.b}xB(s,e,r,this.u.length,n,t),this.ondata(null,s,!0),this.d=2},e.prototype.terminate=function(){for(var e=0,t=this.u;e<t.length;e++)t[e].t();this.d=2},e}(),TB=typeof queueMicrotask==`function`?queueMicrotask:typeof setTimeout==`function`?setTimeout:function(e){e()}}));async function eV(e,t,n,r,i){let{entries:a}=e.files(t,n,r),o=[],s=new wB((e,t)=>{if(e)throw e;o.push(new Blob([t]))});if(r){let e=new SB(r.file);s.add(e);for(let t of i)e.push(new Uint8Array(await t.arrayBuffer()));e.push(new Uint8Array,!0)}function c(e,t){let n=new CB(e,{level:3});s.add(n),n.push(TR(t),!0)}for(let[e,t]of a)c(e,JSON.stringify(t));return c(`README.txt`,tV),s.end(),new Blob(o,{type:`application/zip`})}var tV,nV=o((()=>{EB(),tV=`Spellshape Studio session v1
This is a ZIP. All times are milliseconds on the receiving computer from record start.
Use the first decoded video PTS as zero. The video is silent and may have variable frame rate.
For editing, trim video and every data track by the same amount. No wall-clock timestamps.
timeline.json: accepted = stable sketch, firstSeenMs = start of the stable observation,
observedMs = final sampled frame, model = displayed
3D change. Select the last model or reset at or before playback time. Reset clears the form.
sketch indexes sketches.json. Each sketch holds absolute A4 mm coordinates, top-left origin.
For parameters.study or parameters.assignments, surface is -1. Rebuild from the sketch and study settings with the session reader.
Tower and urban plans use 1:500. Furniture, loft and revolution use 1:10. Other views use 1:100. For unlabelled pavilion models only,
surface indexes manifest.surfaces. xy is interleaved metres. triangles are zero-based triples.
For vertex i, z = edgeHeightM if i < rim, else 0 if i < fixed. All other vertices:
z = edgeHeightM * u[i-fixed] + inflationPerM * v[i-fixed]. Round xyz to float32.
Timber and steel use parameters.timber and the versioned Studio generator.
camera-path.json: time samples of the orbit camera and display. Quaternion XYZW. FOV degrees.
offset is the Three.js horizontal view offset in CSS pixels. scaleZ is growth animation.
drawIndices is the leading number of assembly indices to draw, or null for all.
calibration.json: marker centres in source pixels in target order, null if unlocked.
The source is uniformly contained and centred in the fixed recording frame.
Use the companion Spellshape session reader for offline geometry and OBJ export.
`})),rV,iV,aV,oV,sV=o((()=>{rx(),rV=`spellshape-session`,iV=`inflated-pavilion/1.1.0`,aV=`spellshape-studies/1.0.0`,oV=class{origin;events=[];sketches=[];surfaces=[];cameras=[];calibration=[];accepted=new Map;last=``;dataBytes=0;constructor(e){this.origin=e}ms(e=performance.now()){return Math.max(0,Math.round(e-this.origin))}id(e){let t=this.sketches.indexOf(e);return t<0?this.sketches.push(e)-1:t}accept(e,t,n=0){let r=this.id(e),i=this.ms(t),a=this.ms();this.accepted.set(r,{observedMs:i,acceptedMs:a}),this.events.push({tMs:a,type:`accepted`,sketch:r,observedMs:i,firstSeenMs:this.ms(t-n)})}model(e,t=!1){let n=t?0:this.ms(),{mesh:r,parameters:i}=e,a=this.id(e.sketch),o=this.surfaces.findIndex(e=>e.sketch===a&&e.spacingM===i.spacingM);if(i.study||i.assignments)o=-1;else if(o<0&&r.basis){let e=[];for(let t=0;t<r.xyz.length;t+=3)e.push(r.xyz[t],r.xyz[t+1]);let t={sketch:a,spacingM:i.spacingM,xy:e,triangles:Array.from(r.triangles),boundaries:Object.entries(r.boundaryByLoop).map(([e,t])=>[e,Array.from(t)]),fixed:r.basis.fixed,rim:r.basis.rim,u:Array.from(r.basis.u),v:Array.from(r.basis.v)};this.dataBytes+=JSON.stringify(t).length,o=this.surfaces.push(t)-1}let s=this.accepted.get(a);this.events.push({tMs:n,type:`model`,surface:o,sketch:a,parameters:i,observedMs:s?.observedMs??null,acceptedMs:s?.acceptedMs??null,supports:i.study?i.study.kind===`topography`?0:e.sketch.loops.filter(e=>e.parentId).length:Object.keys(r.boundaryByLoop).length-1,peakM:r.peak,areaM2:r.area,parts:r.assembly?.parts.length??r.parts?.length??0})}event(e,t){this.events.push({type:e,tMs:e===`start`?0:this.ms(),reason:t})}observe(e,t,n){e.time<this.origin||this.calibration.push({tMs:this.ms(e.time),size:[t,n],markers:e.locked?e.markers.map(e=>e.map(e=>Math.round(e*100)/100)):null})}view(e,t=!1){let n=JSON.stringify(e);this.last!==n&&(this.last=n,this.cameras.push({tMs:t?0:this.ms(),view:e}),this.dataBytes+=n.length)}files(e,t,n){let r=new Set(this.events.filter(e=>e.type===`model`).map(e=>tx(e.parameters.study?.kind))),i={format:rV,formatVersion:1,engine:this.events.some(e=>e.type===`model`&&(e.parameters.study||e.parameters.assignments))?aV:iV,profile:e,source:t,durationMs:this.events.at(-1)?.tMs??0,video:n,timebase:`Milliseconds from recording start on the receiving computer. Use video PTS relative to its first frame.`,units:{paper:`mm`,world:`m`,up:`Z`,scaleDenominator:r.size>1?null:Array.from(r)[0]??100},sheetMm:[297,210],targetsMm:[[15,15],[282,15],[282,195],[15,195]],surfaces:this.surfaces.map((e,t)=>`surfaces/`+t+`.json`),events:`timeline.json`,sketches:`sketches.json`,views:`camera-path.json`,calibration:`calibration.json`};return{manifest:i,entries:[[`manifest.json`,i],[`timeline.json`,this.events],[`sketches.json`,this.sketches],[`camera-path.json`,this.cameras],[`calibration.json`,this.calibration],...this.surfaces.map((e,t)=>[i.surfaces[t],e])]}}}}));function cV(e,t){let n=t===`high`,r=Math.min((n?1920:1280)/Math.max(e.videoWidth,e.videoHeight),(n?1080:720)/Math.min(e.videoWidth,e.videoHeight)),i=document.createElement(`canvas`);i.width=2*Math.floor(e.videoWidth*r/2),i.height=2*Math.floor(e.videoHeight*r/2);let a=i.getContext(`2d`,{alpha:!1}),o=()=>{if(!e.videoWidth||e.readyState<2)return;let t=Math.min(i.width/e.videoWidth,i.height/e.videoHeight),n=t*e.videoWidth,r=t*e.videoHeight;a.fillRect(0,0,i.width,i.height),a.drawImage(e,(i.width-n)/2,(i.height-r)/2,n,r)},s=n?45e5:24e5,c=i.captureStream(24),l=()=>c.getTracks().forEach(e=>e.stop());try{let e=[`video/webm;codecs=vp8`,`video/mp4`,`video/webm`].find(e=>MediaRecorder.isTypeSupported(e));if(!e)throw Error(`No supported video format`);return{encoder:new MediaRecorder(c,{mimeType:e,videoBitsPerSecond:s}),info:{file:e.startsWith(`video/mp4`)?`camera.mp4`:`camera.webm`,mime:e,width:i.width,height:i.height,bitrateTarget:s,fpsTarget:24,bytes:0,audio:!1},paint:o,close:l}}catch(e){throw l(),e}}var lV,uV,dV,fV,pV=o((()=>{Th(),nV(),sV(),lV=6e5,uV=18e7,dV=24e6,fV=class{#e=z(`standard`);get profile(){return G(this.#e)}set profile(e){B(this.#e,e,!0)}#t=z(`idle`);get state(){return G(this.#t)}set state(e){B(this.#t,e,!0)}#n=z(0);get seconds(){return G(this.#n)}set seconds(e){B(this.#n,e,!0)}#r=z(0);get bytes(){return G(this.#r)}set bytes(e){B(this.#r,e,!0)}#i=z(0);get changes(){return G(this.#i)}set changes(e){B(this.#i,e,!0)}#a=z(``);get notice(){return G(this.#a)}set notice(e){B(this.#a,e,!0)}#o=z(!1);get downloaded(){return G(this.#o)}set downloaded(e){B(this.#o,e,!0)}file;name=``;chunks=[];camera;world;clock=0;frame=0;source=``;log;get active(){return this.state===`recording`?this.log:void 0}warn=e=>{e.preventDefault(),e.returnValue=!0};hidden=()=>{document.hidden&&this.finish(`Recording stopped when Studio left the foreground.`)};start(e,t,n,r,i=!1){if(this.state===`idle`){if(this.notice=``,!e.videoWidth||e.readyState<2)this.notice=`Wait for live video, then record.`;else{this.changes=0,this.bytes=this.seconds=0,this.downloaded=!1,this.source=t?`paired-phone`:`local-camera`,this.name=`Spellshape-`+new Date().toISOString().slice(0,19).replaceAll(`:`,`-`)+`.spellshape-session`;try{let t=this.camera=this.profile===`history`?void 0:cV(e,this.profile),a=this.log=new oV(performance.now());t&&(t.encoder.ondataavailable=e=>{e.data.size&&(this.chunks.push(e.data),t.info.bytes+=e.data.size,this.bytes=t.info.bytes,this.bytes>=uV&&this.finish(`Video size limit reached.`))},t.encoder.onstop=()=>{this.state===`recording`&&this.finish(`Video encoder stopped.`,!0),t.info.mime=t.encoder.mimeType||t.info.mime,t.close(),this.package()},t.encoder.onerror=()=>this.finish(`Encoding interrupted. Check the partial take before discarding it.`),t.encoder.start(1e3),t.paint(),this.frame=window.setInterval(t.paint,1e3/t.info.fpsTarget)),this.state=`recording`,a.event(`start`),r&&a.model(r,!0),i&&a.event(`pause`),this.world=n,a.view(n.snapshot(),!0),n.onRender(()=>a.view(n.snapshot())),window.addEventListener(`beforeunload`,this.warn),document.addEventListener(`visibilitychange`,this.hidden),this.clock=window.setInterval(()=>{let e=a.ms();this.seconds=Math.floor(e/1e3),this.changes=a.events.filter(e=>e.type===`model`).length,(e>=lV||a.dataBytes>=dV)&&this.finish(`Session limit reached.`)},500)}catch{if(this.camera){let e=this.camera.encoder;e.onstop=e.onerror=e.ondataavailable=null,e.state!==`inactive`&&e.stop(),this.camera.close()}this.state=`failed`,this.clear(),this.notice=`Video recording unavailable. Try History only or another desktop browser.`}}}}finish(e=``,t=!1){this.state===`recording`&&this.log&&(this.state=`packing`,this.notice=e,this.log.event(`end`,e),this.seconds=Math.floor(this.log.ms()/1e3),this.changes=this.log.events.filter(e=>e.type===`model`).length,this.detach(),this.camera?!t&&this.camera.encoder.state!==`inactive`&&this.camera.encoder.stop():this.package())}detach(){this.world?.onRender(),this.world=void 0,window.clearInterval(this.clock),window.clearInterval(this.frame),document.removeEventListener(`visibilitychange`,this.hidden)}async package(){if(!this.log)return;let e=this.camera?.info;e&&!e.bytes&&(this.notice=`No video received. This take contains history only.`);try{this.file=await eV(this.log,e?.bytes?this.profile:`history`,this.source,e?.bytes?e:null,this.chunks),this.bytes=this.file.size,this.chunks=[],this.log=void 0,this.camera=void 0,this.state=`ready`}catch{this.notice=`Could not package the take. Retry before leaving Studio.`,this.state=`failed`}}retry(){this.state===`failed`&&(this.state=`packing`,this.package())}download(){if(!this.file)return;let e=document.createElement(`a`);e.href=URL.createObjectURL(this.file),e.download=this.name,e.click(),setTimeout(()=>URL.revokeObjectURL(e.href),3e4),this.downloaded=!0,window.removeEventListener(`beforeunload`,this.warn)}clear(){this.state!==`recording`&&this.state!==`packing`&&(this.detach(),window.removeEventListener(`beforeunload`,this.warn),this.file=void 0,this.camera=void 0,this.chunks=[],this.log=void 0,this.notice=``,this.state=`idle`)}}})),mV,hV=o((()=>{mV=new URL(`assets/00-blank.DscqHfBo.png`,import.meta.url).href})),gV,_V=o((()=>{gV=new URL(`assets/01-open-rim.DnkyPe_2.png`,import.meta.url).href})),vV,yV=o((()=>{vV=new URL(`assets/02-closed-rim.DJutA7c3.png`,import.meta.url).href})),bV,xV=o((()=>{bV=new URL(`assets/03-one.CJUNC5Fa.png`,import.meta.url).href})),SV,CV=o((()=>{SV=new URL(`assets/04-two.DVY1_pcB.png`,import.meta.url).href})),wV,TV=o((()=>{wV=new URL(`assets/05-three.HXPz6gX5.png`,import.meta.url).href})),EV,eH=o((()=>{EV=new URL(`assets/05-three.HXPz6gX5.png`,import.meta.url).href})),tH,nH=o((()=>{tH=new URL(`assets/07-partial.A0OtzTe1.png`,import.meta.url).href})),rH,iH=o((()=>{rH=new URL(`assets/08-occluded.DK3cZaSN.png`,import.meta.url).href})),aH,oH=o((()=>{aH=new URL(`assets/09-four.BBh-V-A4.png`,import.meta.url).href})),sH,cH=o((()=>{sH=new URL(`assets/10-crossing.CCwW0-h8.png`,import.meta.url).href})),lH,uH=o((()=>{lH=new URL(`assets/11-marker-lost.5eE5nnHH.png`,import.meta.url).href})),dH,fH=o((()=>{dH=new URL(`assets/12-recovered.Dbs-4sf4.png`,import.meta.url).href})),pH,mH=o((()=>{pH=new URL(`assets/13-erased.CsWo_8ha.png`,import.meta.url).href})),hH,gH=o((()=>{hH=new URL(`assets/14-pencil.CvBnGh7e.png`,import.meta.url).href})),_H,vH=o((()=>{_H=new URL(`assets/15-clear.RlxrNKt2.png`,import.meta.url).href})),yH,bH,xH=o((()=>{yH=[{frame:`frames/00-blank.png`,repeat:10},{frame:`frames/01-open-rim.png`,repeat:10},{frame:`frames/02-closed-rim.png`,repeat:12},{frame:`frames/03-one.png`,repeat:12},{frame:`frames/04-two.png`,repeat:12},{frame:`frames/05-three.png`,repeat:12},{frame:`frames/06-steady.png`,repeat:22},{frame:`frames/07-partial.png`,repeat:10},{frame:`frames/08-occluded.png`,repeat:12},{frame:`frames/09-four.png`,repeat:12},{frame:`frames/10-crossing.png`,repeat:12},{frame:`frames/11-marker-lost.png`,repeat:12},{frame:`frames/12-recovered.png`,repeat:15},{frame:`frames/13-erased.png`,repeat:18},{frame:`frames/14-pencil.png`,repeat:14},{frame:`frames/15-clear.png`,repeat:18}],bH={fps:10,sequence:yH}})),SH,CH,wH,TH,EH,eU=o((()=>{hV(),_V(),yV(),xV(),CV(),TV(),eH(),nH(),iH(),oH(),cH(),uH(),fH(),mH(),gH(),vH(),xH(),SH=Object.assign({"../../../fixtures/frames/00-blank.png":mV,"../../../fixtures/frames/01-open-rim.png":gV,"../../../fixtures/frames/02-closed-rim.png":vV,"../../../fixtures/frames/03-one.png":bV,"../../../fixtures/frames/04-two.png":SV,"../../../fixtures/frames/05-three.png":wV,"../../../fixtures/frames/06-steady.png":EV,"../../../fixtures/frames/07-partial.png":tH,"../../../fixtures/frames/08-occluded.png":rH,"../../../fixtures/frames/09-four.png":aH,"../../../fixtures/frames/10-crossing.png":sH,"../../../fixtures/frames/11-marker-lost.png":lH,"../../../fixtures/frames/12-recovered.png":dH,"../../../fixtures/frames/13-erased.png":pH,"../../../fixtures/frames/14-pencil.png":hH,"../../../fixtures/frames/15-clear.png":_H}),CH=bH.sequence.flatMap(({frame:e,repeat:t})=>Array(t).fill(SH[`../../../fixtures/`+e])),wH=1e3/bH.fps,TH=SH[`../../../fixtures/frames/05-three.png`],EH=class{canvas=document.createElement(`canvas`);ctx=this.canvas.getContext(`2d`,{willReadFrequently:!0});video=document.createElement(`video`);stream;src=``;img=new Image;last=-1;videoFrame=-1;handle=0;stopped=!1;disconnect;async open(e,t){if(!navigator.mediaDevices?.getUserMedia)throw Error(`Use localhost or HTTPS in a browser with camera access.`);let n=window.matchMedia(`(pointer: coarse)`).matches,r=t=>navigator.mediaDevices.getUserMedia({audio:!1,video:{width:{ideal:1920},height:{ideal:1080},...e?{deviceId:{exact:e}}:{facingMode:t?{exact:`environment`}:{ideal:`environment`}}}}),i=await r(n).catch(t=>{if(!e&&n&&!this.stopped&&[`OverconstrainedError`,`NotFoundError`].includes(t.name))return r(!1);throw t});this.stopped?i.getTracks().forEach(e=>e.stop()):await this.attach(i,t)}async attach(e,t,n){this.disconnect=n,this.stream=e,e.getVideoTracks()[0].onended=t;let r=this.video;if(r.playsInline=!0,r.muted=!0,r.autoplay=!0,r.style.cssText=`position:fixed;top:0;left:0;width:1px;height:1px;opacity:.01;pointer-events:none`,r.setAttribute(`aria-hidden`,`true`),document.body.appendChild(r),r.srcObject=e,await r.play(),r.requestVideoFrameCallback){let e=(t,n)=>{this.videoFrame=n.mediaTime,this.stopped||(this.handle=r.requestVideoFrameCallback(e))};this.handle=r.requestVideoFrameCallback(e)}}async photo(e){let t=URL.createObjectURL(e);try{let e=new Image;if(e.src=t,await e.decode(),this.stopped)throw Error(`Cancelled`);let n=Math.min(1,1920/Math.max(e.naturalWidth,e.naturalHeight)),r=this.canvas.width=Math.round(e.naturalWidth*n),i=this.canvas.height=Math.round(e.naturalHeight*n);return this.ctx.drawImage(e,0,0,r,i),{width:r,height:i,time:performance.now(),rgba:this.ctx.getImageData(0,0,r,i).data}}finally{URL.revokeObjectURL(t)}}async read(e,t){if(e&&e!==this.src&&(this.img.src=e,await this.img.decode(),this.src=e),this.stopped)return;let n=this.video,r=e?this.img:n;if(!e){let e=this.videoFrame<0?n.currentTime:this.videoFrame;if(e===this.last||n.readyState<2||!n.videoWidth)return;this.last=e}let i=e?this.img.naturalWidth:n.videoWidth,a=e?this.img.naturalHeight:n.videoHeight;return(this.canvas.width!==i||this.canvas.height!==a)&&(this.canvas.width=i,this.canvas.height=a),this.ctx.drawImage(r,0,0),{time:t,width:i,height:a,rgba:this.ctx.getImageData(0,0,i,a).data}}stop(){this.stopped=!0,this.handle&&this.video.cancelVideoFrameCallback(this.handle),this.stream?.getTracks().forEach(e=>{e.onended=null,e.stop()}),this.video.srcObject=null,this.disconnect?.(),this.disconnect=void 0,this.video.remove(),this.canvas.width=0}}})),tU=c({default:()=>rU,version:()=>nU}),nU,rU,iU=o((()=>{nU=`1.5.0`,rU={version:nU}})),aU=s(((e,t)=>{function n(e){return`(`+e.x+`;`+e.y+`)`}t.exports={toString:function(e){var t=e.toString();return t===`[object Object]`?n(e):t},toStringBase:n,compare:function(e,t){return e.y===t.y?e.x-t.x:e.y-t.y},equals:function(e,t){return e.x===t.x&&e.y===t.y}}})),oU=s(((e,t)=>{var n=aU(),r=function(e,t){this.name=`PointError`,this.points=t||=[],this.message=e||`Invalid Points!`;for(var r=0;r<t.length;r++)this.message+=` `+n.toString(t[r])};r.prototype=Error(),r.prototype.constructor=r,t.exports=r})),sU=s(((e,t)=>{var n=aU(),r=function(e,t){this.x=+e||0,this.y=+t||0,this._p2t_edge_list=null};r.prototype.toString=function(){return n.toStringBase(this)},r.prototype.toJSON=function(){return{x:this.x,y:this.y}},r.prototype.clone=function(){return new r(this.x,this.y)},r.prototype.set_zero=function(){return this.x=0,this.y=0,this},r.prototype.set=function(e,t){return this.x=+e||0,this.y=+t||0,this},r.prototype.negate=function(){return this.x=-this.x,this.y=-this.y,this},r.prototype.add=function(e){return this.x+=e.x,this.y+=e.y,this},r.prototype.sub=function(e){return this.x-=e.x,this.y-=e.y,this},r.prototype.mul=function(e){return this.x*=e,this.y*=e,this},r.prototype.length=function(){return Math.sqrt(this.x*this.x+this.y*this.y)},r.prototype.normalize=function(){var e=this.length();return this.x/=e,this.y/=e,e},r.prototype.equals=function(e){return this.x===e.x&&this.y===e.y},r.negate=function(e){return new r(-e.x,-e.y)},r.add=function(e,t){return new r(e.x+t.x,e.y+t.y)},r.sub=function(e,t){return new r(e.x-t.x,e.y-t.y)},r.mul=function(e,t){return new r(e*t.x,e*t.y)},r.cross=function(e,t){return typeof e==`number`?typeof t==`number`?e*t:new r(-e*t.y,e*t.x):typeof t==`number`?new r(t*e.y,-t*e.x):e.x*t.y-e.y*t.x},r.toString=n.toString,r.compare=n.compare,r.cmp=n.compare,r.equals=n.equals,r.dot=function(e,t){return e.x*t.x+e.y*t.y},t.exports=r})),cU=s(((e,t)=>{var n=aU(),r=function(e,t,n){this.points_=[e,t,n],this.neighbors_=[null,null,null],this.interior_=!1,this.constrained_edge=[!1,!1,!1],this.delaunay_edge=[!1,!1,!1]},i=n.toString;r.prototype.toString=function(){return`[`+i(this.points_[0])+i(this.points_[1])+i(this.points_[2])+`]`},r.prototype.getPoint=function(e){return this.points_[e]},r.prototype.GetPoint=r.prototype.getPoint,r.prototype.getPoints=function(){return this.points_},r.prototype.getNeighbor=function(e){return this.neighbors_[e]},r.prototype.containsPoint=function(e){var t=this.points_;return e===t[0]||e===t[1]||e===t[2]},r.prototype.containsEdge=function(e){return this.containsPoint(e.p)&&this.containsPoint(e.q)},r.prototype.containsPoints=function(e,t){return this.containsPoint(e)&&this.containsPoint(t)},r.prototype.isInterior=function(){return this.interior_},r.prototype.setInterior=function(e){return this.interior_=e,this},r.prototype.markNeighborPointers=function(e,t,n){var r=this.points_;if(e===r[2]&&t===r[1]||e===r[1]&&t===r[2])this.neighbors_[0]=n;else if(e===r[0]&&t===r[2]||e===r[2]&&t===r[0])this.neighbors_[1]=n;else if(e===r[0]&&t===r[1]||e===r[1]&&t===r[0])this.neighbors_[2]=n;else throw Error(`poly2tri Invalid Triangle.markNeighborPointers() call`)},r.prototype.markNeighbor=function(e){var t=this.points_;e.containsPoints(t[1],t[2])?(this.neighbors_[0]=e,e.markNeighborPointers(t[1],t[2],this)):e.containsPoints(t[0],t[2])?(this.neighbors_[1]=e,e.markNeighborPointers(t[0],t[2],this)):e.containsPoints(t[0],t[1])&&(this.neighbors_[2]=e,e.markNeighborPointers(t[0],t[1],this))},r.prototype.clearNeighbors=function(){this.neighbors_[0]=null,this.neighbors_[1]=null,this.neighbors_[2]=null},r.prototype.clearDelaunayEdges=function(){this.delaunay_edge[0]=!1,this.delaunay_edge[1]=!1,this.delaunay_edge[2]=!1},r.prototype.pointCW=function(e){var t=this.points_;return e===t[0]?t[2]:e===t[1]?t[0]:e===t[2]?t[1]:null},r.prototype.pointCCW=function(e){var t=this.points_;return e===t[0]?t[1]:e===t[1]?t[2]:e===t[2]?t[0]:null},r.prototype.neighborCW=function(e){return e===this.points_[0]?this.neighbors_[1]:e===this.points_[1]?this.neighbors_[2]:this.neighbors_[0]},r.prototype.neighborCCW=function(e){return e===this.points_[0]?this.neighbors_[2]:e===this.points_[1]?this.neighbors_[0]:this.neighbors_[1]},r.prototype.getConstrainedEdgeCW=function(e){return e===this.points_[0]?this.constrained_edge[1]:e===this.points_[1]?this.constrained_edge[2]:this.constrained_edge[0]},r.prototype.getConstrainedEdgeCCW=function(e){return e===this.points_[0]?this.constrained_edge[2]:e===this.points_[1]?this.constrained_edge[0]:this.constrained_edge[1]},r.prototype.getConstrainedEdgeAcross=function(e){return e===this.points_[0]?this.constrained_edge[0]:e===this.points_[1]?this.constrained_edge[1]:this.constrained_edge[2]},r.prototype.setConstrainedEdgeCW=function(e,t){e===this.points_[0]?this.constrained_edge[1]=t:e===this.points_[1]?this.constrained_edge[2]=t:this.constrained_edge[0]=t},r.prototype.setConstrainedEdgeCCW=function(e,t){e===this.points_[0]?this.constrained_edge[2]=t:e===this.points_[1]?this.constrained_edge[0]=t:this.constrained_edge[1]=t},r.prototype.getDelaunayEdgeCW=function(e){return e===this.points_[0]?this.delaunay_edge[1]:e===this.points_[1]?this.delaunay_edge[2]:this.delaunay_edge[0]},r.prototype.getDelaunayEdgeCCW=function(e){return e===this.points_[0]?this.delaunay_edge[2]:e===this.points_[1]?this.delaunay_edge[0]:this.delaunay_edge[1]},r.prototype.setDelaunayEdgeCW=function(e,t){e===this.points_[0]?this.delaunay_edge[1]=t:e===this.points_[1]?this.delaunay_edge[2]=t:this.delaunay_edge[0]=t},r.prototype.setDelaunayEdgeCCW=function(e,t){e===this.points_[0]?this.delaunay_edge[2]=t:e===this.points_[1]?this.delaunay_edge[0]=t:this.delaunay_edge[1]=t},r.prototype.neighborAcross=function(e){return e===this.points_[0]?this.neighbors_[0]:e===this.points_[1]?this.neighbors_[1]:this.neighbors_[2]},r.prototype.oppositePoint=function(e,t){var n=e.pointCW(t);return this.pointCW(n)},r.prototype.legalize=function(e,t){var n=this.points_;if(e===n[0])n[1]=n[0],n[0]=n[2],n[2]=t;else if(e===n[1])n[2]=n[1],n[1]=n[0],n[0]=t;else if(e===n[2])n[0]=n[2],n[2]=n[1],n[1]=t;else throw Error(`poly2tri Invalid Triangle.legalize() call`)},r.prototype.index=function(e){var t=this.points_;if(e===t[0])return 0;if(e===t[1])return 1;if(e===t[2])return 2;throw Error(`poly2tri Invalid Triangle.index() call`)},r.prototype.edgeIndex=function(e,t){var n=this.points_;if(e===n[0]){if(t===n[1])return 2;if(t===n[2])return 1}else if(e===n[1]){if(t===n[2])return 0;if(t===n[0])return 2}else if(e===n[2]){if(t===n[0])return 1;if(t===n[1])return 0}return-1},r.prototype.markConstrainedEdgeByIndex=function(e){this.constrained_edge[e]=!0},r.prototype.markConstrainedEdgeByEdge=function(e){this.markConstrainedEdgeByPoints(e.p,e.q)},r.prototype.markConstrainedEdgeByPoints=function(e,t){var n=this.points_;t===n[0]&&e===n[1]||t===n[1]&&e===n[0]?this.constrained_edge[2]=!0:t===n[0]&&e===n[2]||t===n[2]&&e===n[0]?this.constrained_edge[1]=!0:(t===n[1]&&e===n[2]||t===n[2]&&e===n[1])&&(this.constrained_edge[0]=!0)},t.exports=r})),lU=s(((e,t)=>{t.exports=function(e,t){if(!e)throw Error(t||`Assert Failed`)}})),uU=s(((e,t)=>{var n=function(e,t){this.point=e,this.triangle=t||null,this.next=null,this.prev=null,this.value=e.x},r=function(e,t){this.head_=e,this.tail_=t,this.search_node_=e};r.prototype.head=function(){return this.head_},r.prototype.setHead=function(e){this.head_=e},r.prototype.tail=function(){return this.tail_},r.prototype.setTail=function(e){this.tail_=e},r.prototype.search=function(){return this.search_node_},r.prototype.setSearch=function(e){this.search_node_=e},r.prototype.findSearchNode=function(){return this.search_node_},r.prototype.locateNode=function(e){var t=this.search_node_;if(e<t.value){for(;t=t.prev;)if(e>=t.value)return this.search_node_=t,t}else for(;t=t.next;)if(e<t.value)return this.search_node_=t.prev,t.prev;return null},r.prototype.locatePoint=function(e){var t=e.x,n=this.findSearchNode(t),r=n.point.x;if(t===r){if(e!==n.point){if(e===n.prev.point)n=n.prev;else if(e===n.next.point)n=n.next;else throw Error(`poly2tri Invalid AdvancingFront.locatePoint() call`)}}else if(t<r)for(;(n=n.prev)&&e!==n.point;);else for(;(n=n.next)&&e!==n.point;);return n&&(this.search_node_=n),n},t.exports=r,t.exports.Node=n})),dU=s((e=>{var t=1e-12;e.EPSILON=t;var n={CW:1,CCW:-1,COLLINEAR:0};e.Orientation=n,e.orient2d=function(e,r,i){var a=(e.x-i.x)*(r.y-i.y)-(e.y-i.y)*(r.x-i.x);return a>-t&&a<t?n.COLLINEAR:a>0?n.CCW:n.CW},e.inScanArea=function(e,n,r,i){return!((e.x-n.x)*(i.y-n.y)-(i.x-n.x)*(e.y-n.y)>=-t||(e.x-r.x)*(i.y-r.y)-(i.x-r.x)*(e.y-r.y)<=t)},e.isAngleObtuse=function(e,t,n){var r=t.x-e.x,i=t.y-e.y,a=n.x-e.x,o=n.y-e.y;return r*a+i*o<0}})),fU=s((e=>{var t=lU(),n=oU(),r=cU(),i=uU().Node,a=dU(),o=a.EPSILON,s=a.Orientation,c=a.orient2d,l=a.inScanArea,u=a.isAngleObtuse;function d(e){var t,n=e.pointCount();for(t=1;t<n;++t)for(var r=e.getPoint(t),i=f(e,r),a=r._p2t_edge_list,o=0;a&&o<a.length;++o)p(e,a[o],i)}function f(e,t){var n=e.locateNode(t),r=g(e,t,n);return t.x<=n.point.x+o&&_(e,n),v(e,r),r}function p(e,t,n){e.edge_event.constrained_edge=t,e.edge_event.right=t.p.x>t.q.x,h(n.triangle,t.p,t.q)||(function(e,t,n){e.edge_event.right?function(e,t,n){for(;n.next.point.x<t.p.x;)c(t.q,n.next.point,t.p)===s.CCW?w(e,t,n):n=n.next}(e,t,n):function(e,t,n){for(;n.prev.point.x>t.p.x;)c(t.q,n.prev.point,t.p)===s.CW?D(e,t,n):n=n.prev}(e,t,n)}(e,t,n),m(e,t.p,t.q,n.triangle,t.q))}function m(e,t,r,i,a){if(!h(i,t,r)){var o=i.pointCCW(a),l=c(r,o,t);if(l===s.COLLINEAR)throw new n(`poly2tri EdgeEvent: Collinear not supported!`,[r,o,t]);var u=i.pointCW(a),d=c(r,u,t);if(d===s.COLLINEAR)throw new n(`poly2tri EdgeEvent: Collinear not supported!`,[r,u,t]);l===d?(i=l===s.CW?i.neighborCCW(a):i.neighborCW(a),m(e,t,r,i,a)):A(e,t,r,i,a)}}function h(e,t,n){var r=e.edgeIndex(t,n);if(r!==-1){e.markConstrainedEdgeByIndex(r);var i=e.getNeighbor(r);return i&&i.markConstrainedEdgeByPoints(t,n),!0}return!1}function g(e,t,n){var a=new r(t,n.point,n.next.point);a.markNeighbor(n.triangle),e.addToMap(a);var o=new i(t);return o.next=n.next,o.prev=n,n.next.prev=o,n.next=o,y(e,a)||e.mapTriangleToNodes(a),o}function _(e,t){var n=new r(t.prev.point,t.point,t.next.point);n.markNeighbor(t.prev.triangle),n.markNeighbor(t.triangle),e.addToMap(n),t.prev.next=t.next,t.next.prev=t.prev,y(e,n)||e.mapTriangleToNodes(n)}function v(e,n){for(var r=n.next;r.next&&!u(r.point,r.next.point,r.prev.point);)_(e,r),r=r.next;for(r=n.prev;r.prev&&!u(r.point,r.next.point,r.prev.point);)_(e,r),r=r.prev;n.next&&n.next.next&&function(e){var n=e.point.x-e.next.next.point.x,r=e.point.y-e.next.next.point.y;return t(r>=0,`unordered y`),n>=0||Math.abs(n)<r}(n)&&S(e,n)}function y(e,t){for(var n=0;n<3;++n)if(!t.delaunay_edge[n]){var r=t.getNeighbor(n);if(r){var i=t.getPoint(n),a=r.oppositePoint(t,i),o=r.index(a);if(r.constrained_edge[o]||r.delaunay_edge[o]){t.constrained_edge[n]=r.constrained_edge[o];continue}if(b(i,t.pointCCW(i),t.pointCW(i),a)){t.delaunay_edge[n]=!0,r.delaunay_edge[o]=!0,x(t,i,r,a);var s=!y(e,t);return s&&e.mapTriangleToNodes(t),(s=!y(e,r))&&e.mapTriangleToNodes(r),t.delaunay_edge[n]=!1,r.delaunay_edge[o]=!1,!0}}}return!1}function b(e,t,n,r){var i=e.x-r.x,a=e.y-r.y,o=t.x-r.x,s=t.y-r.y,c=i*s-o*a;if(c<=0)return!1;var l=n.x-r.x,u=n.y-r.y,d=l*a-i*u;if(d<=0)return!1;var f=o*u,p=l*s,m=i*i+a*a,h=o*o+s*s,g=l*l+u*u;return m*(f-p)+h*d+g*c>0}function x(e,t,n,r){var i=e.neighborCCW(t),a=e.neighborCW(t),o=n.neighborCCW(r),s=n.neighborCW(r),c=e.getConstrainedEdgeCCW(t),l=e.getConstrainedEdgeCW(t),u=n.getConstrainedEdgeCCW(r),d=n.getConstrainedEdgeCW(r),f=e.getDelaunayEdgeCCW(t),p=e.getDelaunayEdgeCW(t),m=n.getDelaunayEdgeCCW(r),h=n.getDelaunayEdgeCW(r);e.legalize(t,r),n.legalize(r,t),n.setDelaunayEdgeCCW(t,f),e.setDelaunayEdgeCW(t,p),e.setDelaunayEdgeCCW(r,m),n.setDelaunayEdgeCW(r,h),n.setConstrainedEdgeCCW(t,c),e.setConstrainedEdgeCW(t,l),e.setConstrainedEdgeCCW(r,u),n.setConstrainedEdgeCW(r,d),e.clearNeighbors(),n.clearNeighbors(),i&&n.markNeighbor(i),a&&e.markNeighbor(a),o&&e.markNeighbor(o),s&&n.markNeighbor(s),e.markNeighbor(n)}function S(e,t){for(c(t.point,t.next.point,t.next.next.point)===s.CCW?e.basin.left_node=t.next.next:e.basin.left_node=t.next,e.basin.bottom_node=e.basin.left_node;e.basin.bottom_node.next&&e.basin.bottom_node.point.y>=e.basin.bottom_node.next.point.y;)e.basin.bottom_node=e.basin.bottom_node.next;if(e.basin.bottom_node!==e.basin.left_node){for(e.basin.right_node=e.basin.bottom_node;e.basin.right_node.next&&e.basin.right_node.point.y<e.basin.right_node.next.point.y;)e.basin.right_node=e.basin.right_node.next;e.basin.right_node!==e.basin.bottom_node&&(e.basin.width=e.basin.right_node.point.x-e.basin.left_node.point.x,e.basin.left_highest=e.basin.left_node.point.y>e.basin.right_node.point.y,C(e,e.basin.bottom_node))}}function C(e,t){if(!function(e,t){var n=e.basin.left_highest?e.basin.left_node.point.y-t.point.y:e.basin.right_node.point.y-t.point.y;return e.basin.width>n}(e,t)&&(_(e,t),t.prev!==e.basin.left_node||t.next!==e.basin.right_node)){if(t.prev===e.basin.left_node){if(c(t.point,t.next.point,t.next.next.point)===s.CW)return;t=t.next}else if(t.next===e.basin.right_node){if(c(t.point,t.prev.point,t.prev.prev.point)===s.CCW)return;t=t.prev}else t=t.prev.point.y<t.next.point.y?t.prev:t.next;C(e,t)}}function w(e,t,n){n.point.x<t.p.x&&(c(n.point,n.next.point,n.next.next.point)===s.CCW?T(e,t,n):(E(e,t,n),w(e,t,n)))}function T(e,t,n){_(e,n.next),n.next.point!==t.p&&c(t.q,n.next.point,t.p)===s.CCW&&c(n.point,n.next.point,n.next.next.point)===s.CCW&&T(e,t,n)}function E(e,t,n){c(n.next.point,n.next.next.point,n.next.next.next.point)===s.CCW?T(e,t,n.next):c(t.q,n.next.next.point,t.p)===s.CCW&&E(e,t,n.next)}function D(e,t,n){n.point.x>t.p.x&&(c(n.point,n.prev.point,n.prev.prev.point)===s.CW?k(e,t,n):(O(e,t,n),D(e,t,n)))}function O(e,t,n){c(n.prev.point,n.prev.prev.point,n.prev.prev.prev.point)===s.CW?k(e,t,n.prev):c(t.q,n.prev.prev.point,t.p)===s.CW&&O(e,t,n.prev)}function k(e,t,n){_(e,n.prev),n.prev.point!==t.p&&c(t.q,n.prev.point,t.p)===s.CW&&c(n.point,n.prev.point,n.prev.prev.point)===s.CW&&k(e,t,n)}function A(e,r,i,a,o){var s=a.neighborAcross(o);t(s,`FLIP failed due to missing triangle!`);var u=s.oppositePoint(a,o);if(a.getConstrainedEdgeAcross(o)){var d=a.index(o);throw new n(`poly2tri Intersecting Constraints`,[o,u,a.getPoint((d+1)%3),a.getPoint((d+2)%3)])}if(l(o,a.pointCCW(o),a.pointCW(o),u))x(a,o,s,u),e.mapTriangleToNodes(a),e.mapTriangleToNodes(s),o===i&&u===r?i===e.edge_event.constrained_edge.q&&r===e.edge_event.constrained_edge.p&&(a.markConstrainedEdgeByPoints(r,i),s.markConstrainedEdgeByPoints(r,i),y(e,a),y(e,s)):(a=j(e,c(i,u,r),a,s,o,u),A(e,r,i,a,o));else{var f=ee(r,i,s,u);M(e,r,i,a,s,f),m(e,r,i,a,o)}}function j(e,t,n,r,i,a){var o;return t===s.CCW?(o=r.edgeIndex(i,a),r.delaunay_edge[o]=!0,y(e,r),r.clearDelaunayEdges(),n):(o=n.edgeIndex(i,a),n.delaunay_edge[o]=!0,y(e,n),n.clearDelaunayEdges(),r)}function ee(e,t,r,i){var a=c(t,i,e);if(a===s.CW)return r.pointCCW(i);if(a===s.CCW)return r.pointCW(i);throw new n(`poly2tri [Unsupported] nextFlipPoint: opposing point on constrained edge!`,[t,i,e])}function M(e,n,r,i,a,o){var s=a.neighborAcross(o);t(s,`FLIP failed due to missing triangle`);var c=s.oppositePoint(a,o);l(r,i.pointCCW(r),i.pointCW(r),c)?A(e,r,c,s,c):M(e,n,r,i,s,ee(n,r,s,c))}e.triangulate=function(e){e.initTriangulation(),e.createAdvancingFront(),d(e),function(e){for(var t=e.front().head().next.triangle,n=e.front().head().next.point;!t.getConstrainedEdgeCW(n);)t=t.neighborCCW(n);e.meshClean(t)}(e)}})),pU=s(((e,t)=>{var n=oU(),r=sU(),i=cU(),a=fU(),o=uU(),s=o.Node,c=.3,l=function(e,t){if(this.p=e,this.q=t,e.y>t.y)this.q=e,this.p=t;else if(e.y===t.y){if(e.x>t.x)this.q=e,this.p=t;else if(e.x===t.x)throw new n(`poly2tri Invalid Edge constructor: repeated points!`,[e])}this.q._p2t_edge_list||(this.q._p2t_edge_list=[]),this.q._p2t_edge_list.push(this)},u=function(){this.left_node=null,this.bottom_node=null,this.right_node=null,this.width=0,this.left_highest=!1};u.prototype.clear=function(){this.left_node=null,this.bottom_node=null,this.right_node=null,this.width=0,this.left_highest=!1};var d=function(){this.constrained_edge=null,this.right=!1},f=function(e,t){t||={},this.triangles_=[],this.map_=[],this.points_=t.cloneArrays?e.slice(0):e,this.edge_list=[],this.pmin_=this.pmax_=null,this.front_=null,this.head_=null,this.tail_=null,this.af_head_=null,this.af_middle_=null,this.af_tail_=null,this.basin=new u,this.edge_event=new d,this.initEdges(this.points_)};f.prototype.addHole=function(e){this.initEdges(e);var t,n=e.length;for(t=0;t<n;t++)this.points_.push(e[t]);return this},f.prototype.AddHole=f.prototype.addHole,f.prototype.addHoles=function(e){var t,n=e.length;for(t=0;t<n;t++)this.initEdges(e[t]);return this.points_=this.points_.concat.apply(this.points_,e),this},f.prototype.addPoint=function(e){return this.points_.push(e),this},f.prototype.AddPoint=f.prototype.addPoint,f.prototype.addPoints=function(e){return this.points_=this.points_.concat(e),this},f.prototype.triangulate=function(){return a.triangulate(this),this},f.prototype.getBoundingBox=function(){return{min:this.pmin_,max:this.pmax_}},f.prototype.getTriangles=function(){return this.triangles_},f.prototype.GetTriangles=f.prototype.getTriangles,f.prototype.front=function(){return this.front_},f.prototype.pointCount=function(){return this.points_.length},f.prototype.head=function(){return this.head_},f.prototype.setHead=function(e){this.head_=e},f.prototype.tail=function(){return this.tail_},f.prototype.setTail=function(e){this.tail_=e},f.prototype.getMap=function(){return this.map_},f.prototype.initTriangulation=function(){var e=this.points_[0].x,t=this.points_[0].x,n=this.points_[0].y,i=this.points_[0].y,a,o=this.points_.length;for(a=1;a<o;a++){var s=this.points_[a];s.x>e&&(e=s.x),s.x<t&&(t=s.x),s.y>n&&(n=s.y),s.y<i&&(i=s.y)}this.pmin_=new r(t,i),this.pmax_=new r(e,n);var l=c*(e-t),u=c*(n-i);this.head_=new r(e+l,i-u),this.tail_=new r(t-l,i-u),this.points_.sort(r.compare)},f.prototype.initEdges=function(e){var t,n=e.length;for(t=0;t<n;++t)this.edge_list.push(new l(e[t],e[(t+1)%n]))},f.prototype.getPoint=function(e){return this.points_[e]},f.prototype.addToMap=function(e){this.map_.push(e)},f.prototype.locateNode=function(e){return this.front_.locateNode(e.x)},f.prototype.createAdvancingFront=function(){var e,t,n,r=new i(this.points_[0],this.tail_,this.head_);this.map_.push(r),e=new s(r.getPoint(1),r),t=new s(r.getPoint(0),r),n=new s(r.getPoint(2)),this.front_=new o(e,n),e.next=t,t.next=n,t.prev=e,n.prev=t},f.prototype.removeNode=function(e){},f.prototype.mapTriangleToNodes=function(e){for(var t=0;t<3;++t)if(!e.getNeighbor(t)){var n=this.front_.locatePoint(e.pointCW(e.getPoint(t)));n&&(n.triangle=e)}},f.prototype.removeFromMap=function(e){var t,n=this.map_,r=n.length;for(t=0;t<r;t++)if(n[t]===e){n.splice(t,1);break}},f.prototype.meshClean=function(e){for(var t=[e],n,r;n=t.pop();)if(!n.isInterior())for(n.setInterior(!0),this.triangles_.push(n),r=0;r<3;r++)n.constrained_edge[r]||t.push(n.getNeighbor(r))},t.exports=f})),mU=s((e=>{var t=globalThis.poly2tri;e.noConflict=function(){return globalThis.poly2tri=t,e},e.VERSION=(iU(),d(tU).default).version,e.PointError=oU(),e.Point=sU(),e.Triangle=cU(),e.SweepContext=pU();var n=fU();e.triangulate=n.triangulate,e.sweep={Triangulate:n.triangulate}})),hU=o((()=>{mU()}));function gU(e){if(e?.assignments!==void 0&&lR(e.assignments),e?.study!==void 0&&sx(e.study),!e||e.study&&e.timber||e.timber!==void 0&&(!e.timber||e.timber.rodMm!==void 0&&(!Number.isFinite(e.timber.rodMm)||e.timber.rodMm<6||e.timber.rodMm>48)||![`single`,`crossed`,`contours`].includes(e.timber.pattern)||!Number.isFinite(e.timber.pitch)||e.timber.pitch<(e.timber.pattern===`contours`?.11:.28)||e.timber.pitch>(e.timber.pattern===`contours`?.35:.9)||!Number.isFinite(e.timber.angle)||Math.abs(e.timber.angle)>90)||![.18,.3,.5].includes(e.spacingM)||!Number.isFinite(e.edgeHeightM)||e.edgeHeightM<0||e.edgeHeightM>6||!Number.isFinite(e.inflationPerM)||e.inflationPerM<0||e.inflationPerM>.8)throw Error(`Invalid pavilion settings.`)}var _U,vU=o((()=>{SR(),hx(),ox(),hU(),_U={edgeHeightM:3,inflationPerM:.32,spacingM:.3}}));function yU(e){if(!e||!Array.isArray(e.points)||e.points.length<3||e.points.length>300||!e.points.every((t,n)=>Array.isArray(t)&&t.length===2&&t.every(Number.isFinite)&&t[0]>=0&&t[0]<=297&&t[1]>=0&&t[1]<=210&&(!n||h8(t,e.points[n-1])<=4))||!Array.isArray(e.cuts)||e.cuts.length<2||e.cuts.length>6||!e.cuts.every((t,n)=>Number.isInteger(t)&&t>0&&t<e.points.length-1&&(!n||t-e.cuts[n-1]>=4)))throw Error(`Use 2–6 short crossings, at least 12 mm apart and away from the ends.`)}function bU(e,t){let n=new Set(t.filter(e=>/^[A-F]$/.test(e.text)));return{cuts:e.cuts.map(t=>{let r=e.points[t],i=[...n].filter(e=>h8(r,[e.x,e.y])<25).sort((e,t)=>h8(r,[e.x,e.y])-h8(r,[t.x,t.y]))[0];return i&&n.delete(i),{i:t,pos:r,name:i?.text}}),labels:n}}function xU(e,t){if(!e||!t)return e===t;let n=(e,t)=>{let n=(e.points.length-1)*t,r=Math.floor(n),i=e.points[r],a=e.points[r+1]??i;return[i[0]+(a[0]-i[0])*(n-r),i[1]+(a[1]-i[1])*(n-r)]};if(e.cuts.length!==t.cuts.length||e.cuts.some((n,r)=>h8(e.points[n],t.points[t.cuts[r]])>2.7))return!1;for(let r=0;r<=24;r++)if(h8(n(e,r/24),n(t,r/24))>1.6)return!1;return!0}var SU=o((()=>{g8(),hx()}));function CU(e){let t=[];return e.forEach((n,r)=>{let i=e[(r+1)%e.length],a=Math.ceil(h8(n,i)/2);for(let e=0;e<a;e++)t.push([n[0]+(i[0]-n[0])*e/a,n[1]+(i[1]-n[1])*e/a])}),t}function wU(e,t){let n=[...CU(e.pointsMm).map(e=>p8(e,t.pointsMm)),...CU(t.pointsMm).map(t=>p8(t,e.pointsMm))];return Math.sqrt(n.reduce((e,t)=>e+t,0)/n.length)}function TU(e,t){let n=new Set(t);return e.map(e=>{let t,r=1/0;for(let i of n){if(e.parentId===null!=(i.parentId===null))continue;let n=wU(e,i),a=Math.max(e.areaMm2/i.areaMm2,i.areaMm2/e.areaMm2);if(n<eW.jitter){t=i;break}n<Math.sqrt(i.areaMm2)*.37&&a<3&&n*a<r&&(t=i,r=n*a)}return t&&n.delete(t),t})}function EU(e,t){return e.length===t.length&&TU(e,t).every((t,n)=>!!t&&wU(e[n],t)<=eW.jitter)}var eW,tW,nW=o((()=>{SU(),g8(),eW={stable:350,erasure:800,continuity:250,jitter:.5},tW=class{policy;accepted;anchor;last=-1/0;markers=[];counter=0;constructor(e,t){this.policy=e,this.accepted=t}interrupt(){this.anchor=void 0,this.markers=[]}observe({time:e,markers:t,reason:n,paths:r,rail:i,notes:a=[]},o=`stream`){let s=e=>(this.anchor=void 0,{reason:e,stable:0,change:void 0});(e-this.last>eW.continuity||e<=this.last)&&this.interrupt(),this.last=e;let c=t.some((e,t)=>this.markers[t]&&h8(this.markers[t],e)>6),l;if(this.markers=t,n||c&&o===`stream`)return s(n||`Hold the sheet still.`);if(!r.length)return s(this.accepted?`Outline missing. Restore it or reset.`:`Draw a closed outline.`);try{l=m8(r.map((e,t)=>({id:String(t),pointsMm:e,parentId:t?`0`:null,areaMm2:Math.abs(u8(e))})),this.policy)}catch(e){return s(e.message)}let u=this.accepted?.loops||[],d=(e=[])=>e.length===a.length&&a.every((t,n)=>t.text===e[n].text&&Math.hypot(t.x-e[n].x,t.y-e[n].y)<2.5);if(xU(i,this.accepted?.rail)&&EU(l,u)&&d(this.accepted?.notes))return s(``);this.anchor&&xU(i,this.anchor.rail)&&d(this.anchor.notes)&&EU(l,this.anchor.loops)||(this.anchor={rail:i,notes:a,loops:l,start:e,count:0});let f=e-this.anchor.start,p=TU(l,u),m=u.some(e=>!p.includes(e));if(o===`stream`&&(++this.anchor.count<3||f<(m?eW.erasure:eW.stable)))return{reason:m?`Checking the erased area…`:`Reading the sketch…`,stable:f,change:void 0};let h=new Set(u.map(e=>e.id)),g=()=>{let e;do e=`L`+ ++this.counter;while(h.has(e));return e},_=new Map(l.map((e,t)=>[e.id,p[t]?.id??g()]));return this.accepted={...i?{rail:i}:{},...a.length?{notes:a}:{},revision:(this.accepted?.revision||0)+1,sheetMm:[297,210],loops:l.map(e=>({...e,id:_.get(e.id),parentId:e.parentId===null?null:_.get(e.parentId)}))},this.anchor=void 0,{reason:``,stable:f,change:this.accepted}}}})),rW,iW=o((()=>{rW=class{epoch=0;job=0;edit=0;invalidate(){this.epoch++}next(e){return{epoch:this.epoch,revision:e,job:++this.job,edit:++this.edit}}current(e){return e.epoch===this.epoch&&e.job===this.job&&e.edit===this.edit}}}));function aW(e,t,n,r,i,a,o,s){let c=!(!t?.width||!n||i!==`Raw`&&n.locked),l=e.getContext(`2d`);e.width=v8,e.height=840,l.fillStyle=`#faf9f6`,l.fillRect(0,0,v8,840);let u=(e,t)=>[e*4,t*4],d=t?v8/t.width:1,f=t?840/t.height:1;if(c&&t&&n){let e=Math.min(d,f),r=(v8-t.width*e)/2,i=(840-t.height*e)/2;l.drawImage(t,r,i,t.width*e,t.height*e);let o=n.markers.map(([t,n])=>[t*e+r,n*e+i]);if(a)for(let[e,t]of o)l.strokeStyle=n.locked?`#008277`:`#b96600`,l.lineWidth=6,l.strokeRect(e-26,t-26,52,52);if(a&&n.missing){let t=n.missing[0]*e+r,a=n.missing[1]*e+i;l.save(),l.lineWidth=6,l.setLineDash([13,9]),l.strokeStyle=`#2863ff`,l.strokeRect(t-42,a-42,84,84),l.restore()}if(!n.locked)return;u=_8(o)}else if(n?.page){let e=l.createImageData(v8,840),t=i===`Ink`;for(let r=0;r<v8*840;r++){let i=t?n.mask[r]?25:255:n.page[r];e.data[r*4]=e.data[r*4+1]=e.data[r*4+2]=i,e.data[r*4+3]=255}l.putImageData(e,0,0)}function p(e,t,n,r=!1){l.beginPath();for(let[t,n]of e)l.lineTo(...u(t,n));l.closePath(),l.strokeStyle=t,l.lineWidth=n,l.lineJoin=`round`,l.setLineDash(r?[16,11]:[]),l.stroke()}if(!a&&n)return;p([[25,25],[272,25],[272,185],[25,185]],`#71747780`,2,!0);let m=o?.kind===`loft`?n?n.rail:r?.rail:void 0;if(m&&i!==`Ink`){l.beginPath(),l.setLineDash([]),l.lineWidth=5,l.strokeStyle=`#225aff`;for(let e of m.points)l.lineTo(...u(...e));l.stroke();let{cuts:e,labels:t}=bU(m,n?.notes??r?.notes??[]);for(let n of e){let[e,r]=u(...n.pos);l.beginPath(),l.arc(e,r,18,0,Math.PI*2),l.fillStyle=n.name&&[...t].some(e=>e.text===n.name)?`#007a68`:`#b66000`,l.fill(),l.font=`bold 25px sans-serif`,l.textAlign=`center`,l.textBaseline=`middle`,l.fillStyle=`white`,l.fillText(n.name??`?`,e,r)}for(let e of t){let[t,n]=u(e.x,e.y);l.fillStyle=`#1c54e6`,l.fillRect(t-13,n+18,26,3)}}if(!n?.reason)for(let e of r?.loops||[])p(e.pointsMm,`#007c72`,6);if(n?.reason||!r)for(let e of n?.paths||[])p(e,`#b86a06`,5,!0);if(!m&&(o||s?.assignments||r?.notes?.length||!o&&r?.loops.some(e=>e.parentId===null&&e!==r.loops[0]))&&r&&!n?.reason&&i!==`Ink`){l.font=`600 32px -apple-system, sans-serif`,l.textAlign=`center`,l.textBaseline=`middle`,l.setLineDash([]);for(let e of r.loops){let t=cx(e),n=!o&&s?e.id+` `+(e.parentId&&r.loops.find(t=>t.id===e.parentId)?.id===s.assignments?.find(e=>e.role===`detail`)?.id?`Rod`:bR[_R(e,r,s)]):o?o.kind===`topography`?(lx(e,r.loops)*o.interval).toFixed(1)+` m`:o.kind===`tower`?e.id===o.plan?`Plan`:e.id===o.front?`Front`:e.id===o.bay?`Façade`:e.id===o.side?`Side`:e.parentId===o.plan?`Core`:e.parentId?`Bay`:`?`:o.kind===`urban`&&!e.parentId?o.a+o.b*r.loops.filter(t=>t.parentId===e.id).length+` fl`:e.id:e.id,[i,a]=u(t.x,t.top+(r.notes?.length?3:0)),c=l.measureText(n).width+26;l.fillStyle=`#ffffffed`,l.beginPath(),l.roundRect(i-c/2,a-25,c,48,10),l.fill(),l.fillStyle=`#174eca`,l.fillText(n,i,a)}}for(let e of n?.strokes||[])p(e,`#b86a06`,6,!0)}var oW=o((()=>{SU(),SR(),hx(),b8()}));function sW({sketch:e,parameters:t}){let n=t.study?.kind??uW.environment.id;return JSON.stringify({...uW,environment:{...uW.environment,id:n},scaleDenominator:tx(n),sketch:e,parameters:t},null,2)}function cW(e){if(e.length>1e6)throw Error(`Open a project under 1 MB.`);let t;try{t=JSON.parse(e)}catch{throw Error(`Choose a valid Spellshape JSON project.`)}if(t?.format!==uW.format||t.formatVersion!==1||!t.environment||t.environment.id!==(t.parameters?.study?.kind??uW.environment.id)||t.environment.version!==uW.environment.version)throw Error(`Unsupported project or environment version.`);if(t.units?.paper!==`mm`||t.units?.world!==`m`||t.units?.up!==`Z`||t.scaleDenominator!==tx(t.environment.id))throw Error(`Expected the correct drawing scale in metres, Z up.`);let n=t.sketch,r=t.parameters;if(gU(r),!Number.isSafeInteger(n?.revision)||n.revision<0||JSON.stringify(n.sheetMm)!==`[297,210]`||!Array.isArray(n.loops))throw Error(`Invalid sketch.`);let i=0,a=m8(n.loops.map(e=>{if(typeof e?.id!=`string`||!e.id.length||e.id.length>128||!Array.isArray(e.pointsMm)||(i+=e.pointsMm.length)>2500||!e.pointsMm.every(e=>Array.isArray(e)&&e.length===2&&e.every(Number.isFinite)))throw Error(`Invalid loop or more than 2,500 points.`);return{id:e.id,parentId:e.parentId,pointsMm:e.pointsMm,areaMm2:0}}),r.study||r.assignments?ax:ix);if(r.study?.kind===`tower`&&[r.study.plan,r.study.front,r.study.side,r.study.bay].some(e=>e!==void 0&&!a.some(t=>t.id===e&&t.parentId===null)))throw Error(`Invalid drawing reference.`);if(n.rail!==void 0&&yU(n.rail),n.notes!==void 0&&uR(n.notes),r.assignments?.some(e=>!a.some(t=>t.id===e.id)))throw Error(`Unknown drawing.`);let{edgeHeightM:o,inflationPerM:s,spacingM:c}=r;return{sketch:{revision:n.revision,sheetMm:[297,210],loops:a,...n.rail?{rail:n.rail}:{},...n.notes?{notes:n.notes}:{}},parameters:{...r.assignments?{assignments:r.assignments}:{},...r.study?{study:r.study}:{},edgeHeightM:o,inflationPerM:s,spacingM:c,...r.timber?{timber:{rodMm:r.timber.rodMm,pattern:r.timber.pattern,pitch:r.timber.pitch,angle:r.timber.angle}}:{}}}}function*lW(e){let{xyz:t,triangles:n}=e.assembly??e,r=[`# Spellshape | metres | Z up`];!e.assembly&&!e.parts&&r.push(e.kind===`topography`?`o Topography`:`o Inflated_pavilion`);for(let e=0;e<t.length;e+=3)r.push(`v `+t[e]+` `+t[e+1]+` `+t[e+2]),r.length>=4096&&(yield r.join(`
`)+`
`,r.length=0);let i=0;for(let t=0;t<n.length;t+=3){let a=e.assembly?.parts??e.parts;a?.[i]?.start===t&&r.push(`o `+a[i++].name),r.push(`f `+(n[t]+1)+` `+(n[t+1]+1)+` `+(n[t+2]+1)),r.length>=4096&&(yield r.join(`
`)+`
`,r.length=0)}if(e.objects){let n=e.objects,i=t.length/3;for(let e=0;e<n.xyz.length;e+=3)r.push(`v `+n.xyz[e]+` `+n.xyz[e+1]+` `+n.xyz[e+2]);let a=0;for(let e=0;e<n.triangles.length;e+=3)n.parts[a]?.start===e&&r.push(`o `+n.parts[a++].name),r.push(`f `+(n.triangles[e]+1+i)+` `+(n.triangles[e+1]+1+i)+` `+(n.triangles[e+2]+1+i))}r.length&&(yield r.join(`
`)+`
`)}var uW,dW=o((()=>{SU(),SR(),rx(),g8(),ox(),vU(),uW={format:`spellshape-project`,formatVersion:1,environment:{id:`inflated-pavilion`,version:`1.0.0`},units:{paper:`mm`,world:`m`,up:`Z`},scaleDenominator:100}}));function fW(){let e=document.createElement(`canvas`);e.width=512,e.height=128;let t=e.getContext(`2d`);t.fillStyle=`#fff6e6`,t.fillRect(0,0,512,128);for(let e=0;e<135;e++){let n=e*1.13-10;t.strokeStyle=`rgba(117,57,8,`+(.07+.06*Math.sin(123*e))+`)`,t.lineWidth=.6+.48*Math.cos(27*e),t.beginPath();for(let e=0;e<=128;e++){let r=e*Math.PI/64;t.lineTo(e*4,n+3*Math.sin(r+n*.05)+1.4*Math.sin(2*r+.1*n)+.25*Math.cos(r*7+n))}t.stroke()}let n=new vk(e);return n.colorSpace=hC,n.wrapS=b7,n.repeat.x=.45,n.anisotropy=4,n}function pW(e){let t=new eO;t.setIndex(new fD(e.triangles,1)),t.setAttribute(`position`,new fD(e.xyz,3)),t.setAttribute(`uv`,new fD(e.uv,2)),t.addGroup(0,e.rodStart,0),e.rods&&t.addGroup(e.rodStart,e.triangles.length-e.rodStart,1);let n=new Float32Array(e.xyz.length);return e.parts.forEach(({first:t,layer:r},i)=>{let a=new aE([0xbb814e,0xe2ab6e,0xb77442,0xe1af80,0x9c5232,4666930][r]).multiplyScalar(.93+.1*Math.sin((r===3?Math.floor(i/4):i)*17)),o=t,s=e.parts[i+1],c=s?s.first:e.xyz.length/3;for(let t=o;t<c;t++){let r=(.67+.33*Math.min(1,e.xyz[3*t+2]/2))*(t%4<2?.78:1);n[3*t]=a.r*r,n[3*t+1]=a.g*r,n[3*t+2]=a.b*r}}),t.setAttribute(`color`,new fD(n,3)),t}var mW=o((()=>{oR()}));function hW(e){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(e.pointerId),this.domElement.ownerDocument.addEventListener(`pointermove`,this._onPointerMove),this.domElement.ownerDocument.addEventListener(`pointerup`,this._onPointerUp)),this._isTrackingPointer(e)||(this._addPointer(e),e.pointerType===`touch`?this._onTouchStart(e):this._onMouseDown(e),this._cursorStyle===`grab`&&(this.domElement.style.cursor=`grabbing`)))}function gW(e){this.enabled!==!1&&(e.pointerType===`touch`?this._onTouchMove(e):this._onMouseMove(e))}function _W(e){switch(this._removePointer(e),this._pointers.length){case 0:this.domElement.releasePointerCapture(e.pointerId),this.domElement.ownerDocument.removeEventListener(`pointermove`,this._onPointerMove),this.domElement.ownerDocument.removeEventListener(`pointerup`,this._onPointerUp),this.dispatchEvent(nG),this.state=cG.NONE,this._cursorStyle===`grab`&&(this.domElement.style.cursor=`grab`);break;case 1:let t=this._pointers[0],n=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:n.x,pageY:n.y})}}function vW(e){let t;switch(e.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break;default:t=-1}switch(t){case v7.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(e),this.state=cG.DOLLY;break;case v7.ROTATE:if(e.ctrlKey||e.metaKey||e.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(e),this.state=cG.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(e),this.state=cG.ROTATE}break;case v7.PAN:if(e.ctrlKey||e.metaKey||e.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(e),this.state=cG.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(e),this.state=cG.PAN}break;default:this.state=cG.NONE}this.state!==cG.NONE&&this.dispatchEvent(tG)}function yW(e){switch(this.state){case cG.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(e);break;case cG.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(e);break;case cG.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(e)}}function bW(e){this.enabled!==!1&&this.enableZoom!==!1&&this.state===cG.NONE&&(e.preventDefault(),this.dispatchEvent(tG),this._handleMouseWheel(this._customWheelEvent(e)),this.dispatchEvent(nG))}function xW(e){this.enabled!==!1&&this._handleKeyDown(e)}function SW(e){switch(this._trackPointer(e),this._pointers.length){case 1:switch(this.touches.ONE){case y7.ROTATE:if(this.enableRotate===!1){this.state=cG.NONE;break}this._handleTouchStartRotate(e),this.state=cG.TOUCH_ROTATE;break;case y7.PAN:if(this.enablePan===!1){this.state=cG.NONE;break}this._handleTouchStartPan(e),this.state=cG.TOUCH_PAN;break;default:this.state=cG.NONE}break;case 2:switch(this.touches.TWO){case y7.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(e),this.state=cG.TOUCH_DOLLY_PAN;break;case y7.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(e),this.state=cG.TOUCH_DOLLY_ROTATE;break;default:this.state=cG.NONE}break;default:this.state=cG.NONE}this.state!==cG.NONE&&this.dispatchEvent(tG)}function CW(e){switch(this._trackPointer(e),this.state){case cG.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(e),this.update();break;case cG.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(e),this.update();break;case cG.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(e),this.update();break;case cG.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(e),this.update();break;default:this.state=cG.NONE}}function wW(e){this.enabled!==!1&&e.preventDefault()}function TW(e){e.key===`Control`&&(this._controlActive=!0,this.domElement.ownerDocument.addEventListener(`keyup`,this._interceptControlUp,{passive:!0,capture:!0}))}function EW(e){e.key===`Control`&&(this._controlActive=!1,this.domElement.ownerDocument.removeEventListener(`keyup`,this._interceptControlUp,{passive:!0,capture:!0}))}var eG,tG,nG,rG,iG,aG,oG,sG,cG,lG,uG,dG=o((()=>{oR(),eG={type:`change`},tG={type:`start`},nG={type:`end`},rG=new dO,iG=new iO,aG=Math.cos(70*rw.DEG2RAD),oG=new Q,sG=2*Math.PI,cG={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},lG=1e-6,uG=class extends tM{constructor(e,t=null){super(e,t),this.state=cG.NONE,this.target=new Q,this.cursor=new Q,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:`ArrowLeft`,UP:`ArrowUp`,RIGHT:`ArrowRight`,BOTTOM:`ArrowDown`},this.mouseButtons={LEFT:v7.ROTATE,MIDDLE:v7.DOLLY,RIGHT:v7.PAN},this.touches={ONE:y7.ROTATE,TWO:y7.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._cursorStyle=`auto`,this._domElementKeyEvents=null,this._lastPosition=new Q,this._lastQuaternion=new aw,this._lastTargetPosition=new Q,this._quat=new aw().setFromUnitVectors(e.up,new Q(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new eM,this._sphericalDelta=new eM,this._scale=1,this._panOffset=new Q,this._rotateStart=new iw,this._rotateEnd=new iw,this._rotateDelta=new iw,this._panStart=new iw,this._panEnd=new iw,this._panDelta=new iw,this._dollyStart=new iw,this._dollyEnd=new iw,this._dollyDelta=new iw,this._dollyDirection=new Q,this._mouse=new iw,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=gW.bind(this),this._onPointerDown=hW.bind(this),this._onPointerUp=_W.bind(this),this._onContextMenu=wW.bind(this),this._onMouseWheel=bW.bind(this),this._onKeyDown=xW.bind(this),this._onTouchStart=SW.bind(this),this._onTouchMove=CW.bind(this),this._onMouseDown=vW.bind(this),this._onMouseMove=yW.bind(this),this._interceptControlDown=TW.bind(this),this._interceptControlUp=EW.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}set cursorStyle(e){this._cursorStyle=e,e===`grab`?this.domElement.style.cursor=`grab`:this.domElement.style.cursor=`auto`}get cursorStyle(){return this._cursorStyle}connect(e){super.connect(e),this.domElement.addEventListener(`pointerdown`,this._onPointerDown),this.domElement.addEventListener(`pointercancel`,this._onPointerUp),this.domElement.addEventListener(`contextmenu`,this._onContextMenu),this.domElement.addEventListener(`wheel`,this._onMouseWheel,{passive:!1}),this.domElement.ownerDocument.addEventListener(`keydown`,this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction=`none`}disconnect(){this.state=cG.NONE,this.domElement.removeEventListener(`pointerdown`,this._onPointerDown),this.domElement.ownerDocument.removeEventListener(`pointermove`,this._onPointerMove),this.domElement.ownerDocument.removeEventListener(`pointerup`,this._onPointerUp),this.domElement.removeEventListener(`pointercancel`,this._onPointerUp),this.domElement.removeEventListener(`wheel`,this._onMouseWheel),this.domElement.removeEventListener(`contextmenu`,this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.ownerDocument.removeEventListener(`keydown`,this._interceptControlDown,{capture:!0}),this.domElement.ownerDocument.removeEventListener(`keyup`,this._interceptControlUp,{capture:!0}),this._controlActive=!1,this._pointers.length=0,this._pointerPositions={},this.domElement.style.touchAction=``,this.domElement.style.cursor=`auto`}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(e){e.addEventListener(`keydown`,this._onKeyDown),this._domElementKeyEvents=e}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener(`keydown`,this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(eG),this.update(),this.state=cG.NONE}pan(e,t){this._pan(e,t),this.update()}dollyIn(e){this._dollyIn(e),this.update()}dollyOut(e){this._dollyOut(e),this.update()}rotateLeft(e){this._rotateLeft(e),this.update()}rotateUp(e){this._rotateUp(e),this.update()}update(e=null){let t=this.object.position;oG.copy(t).sub(this.target),oG.applyQuaternion(this._quat),this._spherical.setFromVector3(oG),this.autoRotate&&this.state===cG.NONE&&this._rotateLeft(this._getAutoRotationAngle(e)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,r=this.maxAzimuthAngle;isFinite(n)&&isFinite(r)&&(n<-Math.PI?n+=sG:n>Math.PI&&(n-=sG),r<-Math.PI?r+=sG:r>Math.PI&&(r-=sG),n<=r?this._spherical.theta=Math.max(n,Math.min(r,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+r)/2?Math.max(n,this._spherical.theta):Math.min(r,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let i=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let e=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),i=e!=this._spherical.radius}if(oG.setFromSpherical(this._spherical),oG.applyQuaternion(this._quatInverse),t.copy(this.target).add(oG),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let e=null;if(this.object.isPerspectiveCamera){let t=oG.length();e=this._clampDistance(t*this._scale);let n=t-e;this.object.position.addScaledVector(this._dollyDirection,n),this.object.updateMatrixWorld(),i=!!n}else if(this.object.isOrthographicCamera){let t=new Q(this._mouse.x,this._mouse.y,0);t.unproject(this.object);let n=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),i=n!==this.object.zoom;let r=new Q(this._mouse.x,this._mouse.y,0);r.unproject(this.object),this.object.position.sub(r).add(t),this.object.updateMatrixWorld(),e=oG.length()}else console.warn(`WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled.`),this.zoomToCursor=!1;e!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(e).add(this.object.position):(rG.origin.copy(this.object.position),rG.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(rG.direction))<aG?this.object.lookAt(this.target):(iG.setFromNormalAndCoplanarPoint(this.object.up,this.target),rG.intersectPlane(iG,this.target))))}else if(this.object.isOrthographicCamera){let e=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),e!==this.object.zoom&&(this.object.updateProjectionMatrix(),i=!0)}return this._scale=1,this._performCursorZoom=!1,i||this._lastPosition.distanceToSquared(this.object.position)>lG||8*(1-this._lastQuaternion.dot(this.object.quaternion))>lG||this._lastTargetPosition.distanceToSquared(this.target)>lG?(this.dispatchEvent(eG),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(e){return e===null?sG/60/60*this.autoRotateSpeed:sG/60*this.autoRotateSpeed*e}_getZoomScale(e){let t=Math.abs(e*.01);return .95**(this.zoomSpeed*t)}_rotateLeft(e){this._sphericalDelta.theta-=e}_rotateUp(e){this._sphericalDelta.phi-=e}_panLeft(e,t){oG.setFromMatrixColumn(t,0),oG.multiplyScalar(-e),this._panOffset.add(oG)}_panUp(e,t){this.screenSpacePanning===!0?oG.setFromMatrixColumn(t,1):(oG.setFromMatrixColumn(t,0),oG.crossVectors(this.object.up,oG)),oG.multiplyScalar(e),this._panOffset.add(oG)}_pan(e,t){let n=this.domElement;if(this.object.isPerspectiveCamera){let r=this.object.position;oG.copy(r).sub(this.target);let i=oG.length();i*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*e*i/n.clientHeight,this.object.matrix),this._panUp(2*t*i/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(e*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(t*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn(`WARNING: OrbitControls.js encountered an unknown camera type - pan disabled.`),this.enablePan=!1)}_dollyOut(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=e:(console.warn(`WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled.`),this.enableZoom=!1)}_dollyIn(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=e:(console.warn(`WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled.`),this.enableZoom=!1)}_updateZoomParameters(e,t){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let n=this.domElement.getBoundingClientRect(),r=e-n.left,i=t-n.top,a=n.width,o=n.height;this._mouse.x=r/a*2-1,this._mouse.y=-(i/o)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(e){return Math.max(this.minDistance,Math.min(this.maxDistance,e))}_handleMouseDownRotate(e){this._rotateStart.set(e.clientX,e.clientY)}_handleMouseDownDolly(e){this._updateZoomParameters(e.clientX,e.clientY),this._dollyStart.set(e.clientX,e.clientY)}_handleMouseDownPan(e){this._panStart.set(e.clientX,e.clientY)}_handleMouseMoveRotate(e){this._rotateEnd.set(e.clientX,e.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(sG*this._rotateDelta.x/t.clientHeight),this._rotateUp(sG*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(e){this._dollyEnd.set(e.clientX,e.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.zoomToCursor&&(this._performCursorZoom=!0,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()),this.update()}_handleMouseMovePan(e){this._panEnd.set(e.clientX,e.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(e){this._updateZoomParameters(e.clientX,e.clientY),e.deltaY<0?this._dollyIn(this._getZoomScale(e.deltaY)):e.deltaY>0&&this._dollyOut(this._getZoomScale(e.deltaY)),this.update()}_handleKeyDown(e){let t=!1;switch(e.code){case this.keys.UP:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(sG*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),t=!0;break;case this.keys.BOTTOM:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(-sG*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),t=!0;break;case this.keys.LEFT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(sG*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),t=!0;break;case this.keys.RIGHT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(-sG*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),t=!0}t&&(e.preventDefault(),this.update())}_handleTouchStartRotate(e){if(this._pointers.length===1)this._rotateStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),r=.5*(e.pageY+t.y);this._rotateStart.set(n,r)}}_handleTouchStartPan(e){if(this._pointers.length===1)this._panStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),r=.5*(e.pageY+t.y);this._panStart.set(n,r)}}_handleTouchStartDolly(e){let t=this._getSecondPointerPosition(e),n=e.pageX-t.x,r=e.pageY-t.y,i=Math.sqrt(n*n+r*r);this._dollyStart.set(0,i)}_handleTouchStartDollyPan(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enablePan&&this._handleTouchStartPan(e)}_handleTouchStartDollyRotate(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enableRotate&&this._handleTouchStartRotate(e)}_handleTouchMoveRotate(e){if(this._pointers.length==1)this._rotateEnd.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),r=.5*(e.pageY+t.y);this._rotateEnd.set(n,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(sG*this._rotateDelta.x/t.clientHeight),this._rotateUp(sG*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(e){if(this._pointers.length===1)this._panEnd.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),r=.5*(e.pageY+t.y);this._panEnd.set(n,r)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(e){let t=this._getSecondPointerPosition(e),n=e.pageX-t.x,r=e.pageY-t.y,i=Math.sqrt(n*n+r*r);this._dollyEnd.set(0,i),this._dollyDelta.set(0,(this._dollyEnd.y/this._dollyStart.y)**+this.zoomSpeed),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let a=(e.pageX+t.x)*.5,o=(e.pageY+t.y)*.5;this._updateZoomParameters(a,o)}_handleTouchMoveDollyPan(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enablePan&&this._handleTouchMovePan(e)}_handleTouchMoveDollyRotate(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enableRotate&&this._handleTouchMoveRotate(e)}_addPointer(e){this._pointers.push(e.pointerId)}_removePointer(e){delete this._pointerPositions[e.pointerId];for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId){this._pointers.splice(t,1);return}}_isTrackingPointer(e){for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId)return!0;return!1}_trackPointer(e){let t=this._pointerPositions[e.pointerId];t===void 0&&(t=new iw,this._pointerPositions[e.pointerId]=t),t.set(e.pageX,e.pageY)}_getSecondPointerPosition(e){let t=e.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[t]}_customWheelEvent(e){let t=e.deltaMode,n={clientX:e.clientX,clientY:e.clientY,deltaY:e.deltaY};switch(t){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100}return e.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}}}));function fG(e,t){let n=document.createElement(`canvas`);n.width=v8,n.height=840;let r=n.getContext(`2d`);if(t?.page){let e=r.createImageData(v8,840);for(let n=0;n<v8*840;n++){let r=t.page[n],i=t.mask?.[n]?Math.min(90,r):r<135?r:251-(255-r)*.21;e.data[4*n]=e.data[4*n+1]=i,e.data[4*n+2]=i-2,e.data[4*n+3]=255}r.putImageData(e,0,0)}else{r.fillStyle=`#fbfbf9`,r.fillRect(0,0,v8,840),r.strokeStyle=r.fillStyle=`#383e43`,r.lineWidth=6;for(let[e,t]of y8)r.strokeRect(e*4-15,t*4-15,30,30);r.fillRect(55,55,10,10),r.textAlign=`center`,r.textBaseline=`middle`,r.font=`bold 22px sans-serif`;for(let t of e.notes??[])r.fillText(t.text,t.x*4,t.y*4);if(r.lineWidth=4,r.lineJoin=`round`,e.rail){r.beginPath();for(let[t,n]of e.rail.points)r.lineTo(t*4,n*4);r.stroke();for(let t of e.rail.cuts){let[n,i]=e.rail.points[t];r.beginPath(),r.arc(n*4,i*4,7,0,Math.PI*2),r.fill()}}for(let t of e.loops){r.beginPath();for(let[e,n]of t.pointsMm)r.lineTo(4*e,4*n);r.closePath(),r.stroke()}}r.lineWidth=3,r.strokeStyle=`#c7c7c3`,r.strokeRect(0,0,v8,840);let i=new vk(n);return i.colorSpace=hC,i.anisotropy=4,i}function pG(e){let t=document.createElement(`canvas`);t.width=t.height=1024;let n=t.getContext(`2d`),r=tx(e.kind)/100,i=t=>{n.beginPath();for(let i of t)n.lineTo(512+e.xyz[i*3]*25.6/r,512-e.xyz[i*3+1]*25.6/r);n.closePath()};n.fillStyle=`#2d2a24`,n.strokeStyle=`#2d2a24`;let a=Object.values(e.boundaryByLoop),o=a.reduce((e,t)=>s(e)>s(t)?e:t);function s(t){let n=0;return t.forEach((r,i)=>{let a=t[(i+1)%t.length];n+=e.xyz[r*3]*e.xyz[a*3+1]-e.xyz[r*3+1]*e.xyz[a*3]}),Math.abs(n)}if(e.assembly){let{xyz:t,parts:r}=e.assembly;n.lineJoin=`round`,n.lineWidth=4;for(let e=0;e<r.length;e++){let i=r[e+1]?.first??t.length/3;if(!(r[e].layer===5||r[e].layer===3&&r[e].ply!==1)){n.lineWidth=r[e].layer>=3?1.7:4,n.beginPath();for(let a=r[e].first;a<i;a+=4){let e=(t[3*a]+t[3*a+6])*.5,r=(t[3*a+1]+t[3*a+7])*.5,i=t[3*a+2];n.lineTo(512+e*25.6+i*8,512-r*25.6-i*5)}r[e].layer===2&&n.closePath(),n.globalAlpha=r[e].layer===2?.15:.085,n.stroke()}}}if(n.shadowColor=`#302d26`,n.shadowOffsetX=1200,n.translate(-1200,0),n.globalAlpha=e.assembly?.07:.17,n.shadowBlur=68,n.save(),n.translate(20,-12),e.kind===`topography`)for(let t of a)e.xyz[t[0]*3+2]===0&&(i(t),n.fill());else i(o),n.fill();n.restore();for(let t of a)t!==o&&!e.kind&&(i(t),n.globalAlpha=.32,n.shadowBlur=24,n.lineWidth=14,n.stroke(),n.shadowBlur=6,n.lineWidth=4,n.globalAlpha=.5,n.stroke());return new vk(t)}function mG(e){let t=new aR({canvas:e,antialias:!0,alpha:!0}),n=new sE,r=new sj(31,1,.05,5e3);r.up.set(0,0,1),r.position.set(8,-25,14);let i=new uG(r,e);i.enableDamping=!0,i.dampingFactor=.12,i.maxPolarAngle=Math.PI*.499,i.minDistance=1,i.maxDistance=1200;let a=new SA(0xfffdfa,9869983,1.65);a.position.set(0,0,1);let o=new uj(0xfffdf6,2.05);o.position.set(-7,-4,9);let s=new uj(0xe3efff,.55);s.position.set(5,5,3);let c=new wO(new Ck(160,160),new eA({transparent:!0,depthWrite:!1,uniforms:{focus:{value:new iw},paper:{value:!1}},vertexShader:`varying vec2 p;void main(){p=position.xy;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,fragmentShader:`varying vec2 p;uniform vec2 focus;uniform bool paper;
 void main(){
 vec2 d=abs(fract(p-.5)-.5)/max(fwidth(p),vec2(.00001));
 float grid=1.-min(min(d.x,d.y),1.);
 float fade=1.-smoothstep(4.,18.,length(p-focus));
 if(paper){
   // Clip analytically so far views never show grid lines through the sheet.
   vec2 outside=abs(p)-vec2(14.85,10.5);
   if(max(outside.x,outside.y)<0.) discard;
   float edge=length(max(outside,vec2(0.)));
   gl_FragColor=vec4(.21,.19,.17,.15*exp(-edge*5.5));
 }else{
   gl_FragColor=vec4(.33,.32,.31,grid*fade*.14);
 }
 }`}));c.position.z=-.034;let l=new wO(new Ck(v8/40,21),new fO);l.position.z=-.024,l.visible=!1;let u=!0;function d(e,t){l.material.map?.dispose(),l.material.map=e?fG(e,t):null,l.material.needsUpdate=!0,l.visible=!!e&&u,O()}let f=new wO(new Ck(40,40),new fO({transparent:!0,depthWrite:!1}));f.position.z=-.012,f.visible=!1;let p=new wO(new eO,new nA({color:0xf6f4ee,roughness:.91,side:2,vertexColors:!0,polygonOffset:!0,polygonOffsetFactor:1,polygonOffsetUnits:1})),m=new wO(p.geometry,new fO({wireframe:!0,transparent:!0,opacity:.27,color:2634547})),h=new gk(new eO,new ak({color:3881263,transparent:!0,opacity:.75})),g=new nA({map:fW(),vertexColors:!0,flatShading:!0,roughness:.76,side:2}),_=new nA({color:6386821,flatShading:!0,metalness:.48,roughness:.32,side:2}),v=new wO(new eO,[g,_]),y,b=0;function x(){y&&!matchMedia(`(prefers-reduced-motion: reduce)`).matches&&(b=performance.now(),v.geometry.setDrawRange(0,0),O())}let S=new ET,C=new wO(new eO,new nA({color:0xb47644,flatShading:!0,side:2}));S.add(p,m,h,v,C),S.visible=!1,m.visible=!1,n.add(l,c,a,o,s,S,f);let w=!0,T=0,E=0,D=!0;function O(){w=!0}i.addEventListener(`change`,O);function k(e){if(T=requestAnimationFrame(k),i.update(),E){let t=Math.min(1,Math.max(0,(e-E)/870));S.scale.z=.01+.99*(1-(1-t)**3),w=!0,t===1&&(E=0)}if(b&&y){let t=Math.min(1,Math.max(0,(e-b)/1650)),n=y.parts,r=n[Math.floor(t*(n.length-1))];v.geometry.setDrawRange(0,r.start+r.count),t===1&&(b=0),w=!0}w&&=(c.material.uniforms.paper.value=l.visible,t.render(n,r),A?.(),!1)}let A,j=0,ee=new ResizeObserver(()=>{let n=e.clientWidth,i=e.clientHeight;n&&i&&(t.setPixelRatio(Math.min(devicePixelRatio,2)),t.setSize(n,i,!1),r.aspect=n/i,r.setViewOffset(n,i,n>1100?-27:0,0,n,i),r.updateProjectionMatrix(),j&&Math.abs(n/j-1)>.32&&M(),j=n,O())});ee.observe(e),T=requestAnimationFrame(k);function M(t=!1){if(!S.visible)return;let n=p.geometry.boundingBox,a=n.getSize(new Q),o=n.getCenter(new Q);t||(o.z=n.max.z*.5);let s=e.clientWidth,c=s>1100?Math.max(.39,1-640/s):s>900?.46:.8,l=Math.max(a.x,a.y)*1.09,u=Math.max(l/(r.aspect*c),(t?a.y:a.y*.55+a.z+.15*a.x)/.71)/(2*Math.tan(r.fov*Math.PI/360));r.position.copy(o).addScaledVector(t?new Q(0,-1e-5,1):new Q(-.54,-1,.73).normalize(),t?u+a.z*.5:u),i.target.copy(o),i.update(),O()}return{fit:M,snapshot:function(){let t=e=>e.map(e=>Math.round(e*1e7)/1e7);return{position:t(r.position.toArray()),target:t(i.target.toArray()),quaternion:t(r.quaternion.toArray()),fov:r.fov,aspect:r.aspect,offset:r.view?.offsetX??0,width:e.clientWidth,height:e.clientHeight,wire:m.visible,paper:u,inspectRods:g.transparent,scaleZ:S.visible?S.scale.z:1,drawIndices:b?v.geometry.drawRange.count:null}},onRender(e){A=e},assemble:x,show:function(e,t=!1){if(C.geometry.dispose(),C.visible=!!e?.objects,e?.objects){let t=new eO;t.setAttribute(`position`,new fD(e.objects.xyz,3)),t.setIndex(new fD(e.objects.triangles,1)),t.computeVertexNormals(),C.geometry=t}let n=!!e?.assembly&&!y;if(y=e?.assembly,b=0,v.geometry.dispose(),v.geometry=y?pW(y):new eO,v.visible=!!y,p.visible=h.visible=!y,y&&(n||t)&&x(),S.visible=f.visible=!!e,O(),!e){d(),D=!0;return}let r=tx(e.kind)/100;for(let e of[l,f,c])e.scale.set(r,r,1);let i=new eO;i.setAttribute(`position`,new fD(e.xyz,3)),i.setIndex(new fD(e.triangles,1)),i.computeVertexNormals(),i.computeBoundingBox();let a=new Float32Array(e.xyz.length);for(let t=0;t<a.length;t+=3){let n=e.xyz[t+2],r=.6+.4*(1-Math.exp(-Math.max(0,n)*.85));if(a[t]=r,a[t+1]=r,a[t+2]=r,e.kind===`loft`&&e.parts?.[0]?.name===`Plank_1`)a[t]=r,a[t+1]=.49*r,a[t+2]=.21*r;else if(e.kind===`topography`){let r=n/Math.max(.001,e.peak);a[t]=.14+.76*r,a[t+1]=.35+.52*r,a[t+2]=.29+.32*r}else if(e.kind===`tower`){if(e.facade&&t/3>=e.facade.start){let n=t/3<e.facade.trim;a[t]=n?.09:.8,a[t+1]=n?.23:.68,a[t+2]=n?.39:.5;continue}let n=t/3>=(e.coreStart??1/0);a[t]=n?.67:.85,a[t+1]=n?.33:.92,a[t+2]=n?.16:.99}}i.setAttribute(`color`,new fD(a,3)),p.geometry.dispose(),p.geometry=m.geometry=i;let o=[];p.material.flatShading=e.kind===`loft`&&e.parts?.[0]?.name===`Plank_1`||[`tower`,`furniture`,`urban`,`voronoi`,`algorithm`,`reconstruction`].includes(e.kind??``),p.material.needsUpdate=!0,h.material.color.setHex(e.kind===`topography`?2380611:e.kind===`tower`?4412264:3881263),h.material.opacity=e.kind===`tower`?.42:.75;for(let t of e.outlines??Object.values(e.boundaryByLoop))t.forEach((n,r)=>{let i=t[(r+1)%t.length];for(let t of[n,i])o.push(e.xyz[t*3],e.xyz[t*3+1],e.xyz[t*3+2])});h.geometry.dispose(),h.geometry=new eO().setAttribute(`position`,new hD(o,3));let s=i.boundingBox.getCenter(new Q);c.material.uniforms.focus.value.set(s.x/r,s.y/r),f.material.map?.dispose(),f.material.map=pG(e),f.material.needsUpdate=!0,E=t&&!matchMedia(`(prefers-reduced-motion: reduce)`).matches?performance.now():0,S.scale.z=E?.01:1,D&&=(M(),!1)},paper:d,inspectRods(e){g.transparent=e,g.opacity=e?.14:1,g.depthWrite=!e,g.needsUpdate=!0,_.color.setHex(e?1661930:6386821),_.emissive.setHex(e?535723:0),O()},showPaper(e){u=e,l.visible=e&&!!l.material.map,O()},fitSheet(){if(!S.visible||!l.visible)return;let t=e.clientWidth,n=t>1100?Math.max(.38,1-665/t):t>900?.43:.88,a=Math.max(33/(r.aspect*n),25/.76)/(2*Math.tan(r.fov*Math.PI/360));if(l.scale.x===5){let e=p.geometry.boundingBox.max.z;i.target.set(0,0,e/2),r.position.copy(i.target).addScaledVector(new Q(0,-.85,1).normalize(),a*5+e*1.4),i.update(),O()}else i.target.set(0,0,0),r.position.copy(new Q(0,-.72,1).normalize()).multiplyScalar((a+6.5)*l.scale.x),i.update(),O()},mesh(e){m.visible=e,O()},dispose(){cancelAnimationFrame(T),ee.disconnect(),i.dispose(),f.material.map?.dispose(),g.map?.dispose(),g.dispose(),_.dispose(),v.geometry.dispose();for(let e of[l,c,f,p,h,m,C])e.geometry.dispose(),e.material.dispose();l.material.map?.dispose(),t.dispose()}}}var hG=o((()=>{rx(),oR(),mW(),dG(),b8()})),gG,_G=o((()=>{Th(),S8(),SR(),rx(),wR(),ox(),hx(),pV(),eU(),vU(),nW(),iW(),oW(),dW(),hG(),gG=class{recorder=new fV;record(){this.capture&&this.source===`Live`&&this.ready&&this.view&&this.recorder.start(this.capture.video,this.phone,this.view,this.model,this.paused)}#e=z(`Preview`);get source(){return G(this.#e)}set source(e){B(this.#e,e,!0)}#t=z(!1);get paused(){return G(this.#t)}set paused(e){B(this.#t,e,!0)}#n=z(!1);get busy(){return G(this.#n)}set busy(e){B(this.#n,e,!0)}#r=z(!1);get ready(){return G(this.#r)}set ready(e){B(this.#r,e,!0)}#i=z(!1);get phone(){return G(this.#i)}set phone(e){B(this.#i,e,!0)}#a=z(!1);get resetGuard(){return G(this.#a)}set resetGuard(e){B(this.#a,e,!0)}#o=z(``);get error(){return G(this.#o)}set error(e){B(this.#o,e,!0)}#s=z(``);get failure(){return G(this.#s)}set failure(e){B(this.#s,e,!0)}#c=z(`Reading the example…`);get reason(){return G(this.#c)}set reason(e){B(this.#c,e,!0)}#l=z(0);get stable(){return G(this.#l)}set stable(e){B(this.#l,e,!0)}#u=z([]);get devices(){return G(this.#u)}set devices(e){B(this.#u,e)}#d=z(``);get device(){return G(this.#d)}set device(e){B(this.#d,e,!0)}#f=z(``);get size(){return G(this.#f)}set size(e){B(this.#f,e,!0)}#p=z(0);get index(){return G(this.#p)}set index(e){B(this.#p,e,!0)}#m=z({..._U});get parameters(){return G(this.#m)}set parameters(e){B(this.#m,e)}#h=z(CH);get sequence(){return G(this.#h)}set sequence(e){B(this.#h,e)}#g=_n(()=>this.source===`Example`&&this.index===this.sequence.length);get complete(){return G(this.#g)}set complete(e){B(this.#g,e)}#_=_n(()=>this.parameters.study?.kind??`pavilion`);get environment(){return G(this.#_)}set environment(e){B(this.#_,e)}#v=_n(()=>fx[this.environment]);get title(){return G(this.#v)}set title(e){B(this.#v,e)}#y=z();get drawing(){return G(this.#y)}set drawing(e){B(this.#y,e)}#b=_n(()=>this.parameters.assignments?.length&&this.environment===`pavilion`?`Check Drawings & labels to change a name or role.`:this.environment===`loft`&&this.drawing?.rail?`Pair each tick with its profile. Write PLANKS separately for timber.`:T8(this.environment)?nx[this.environment].hint:this.environment===`topography`?`Draw a closed contour. Nest more lines inside to raise the terrain.`:this.environment===`tower`?`Draw a plan and an elevation. Label a separate bay FACADE. Check Drawings & labels for details.`:`Draw a closed outline. Add loops inside for ground supports.`);get instructions(){return G(this.#b)}set instructions(e){B(this.#b,e)}savedParams=new Map;get rules(){return ax}selectEnvironment(e){if(e===this.environment||(this.boxes=[],this.savedParams.set(this.environment,this.parameters),this.parameters=this.savedParams.get(e)??{..._U,study:e===`tower`?mx:e===`topography`?px:T8(e)?E8(e):void 0},!this.view))return;if(this.source===`Preview`||this.source===`Example`){this.start(`Preview`);return}let t=this.tracker.accepted??this.model?.sketch;if(this.invalidate(),this.reason=this.failure=``,this.tracker=new tW(this.rules,t),this.source===`Photo`&&this.capture&&(e===`loft`||t?.rail))this.setBoxes([]);else{if(this.source===`Photo`&&this.obs?.locked&&!this.obs.reason&&this.obs.paths.length){let e=this.tracker.observe(this.obs,`photo`);if(e.reason){this.reason=e.reason,this.redraw();return}if(e.change){this.build({sketch:e.change,parameters:this.parameters},!0,!0,this.obs);return}}t?this.build({sketch:t,parameters:this.parameters},!0,!0,this.source===`Photo`&&this.obs?.locked&&!this.obs.reason?this.obs:void 0):this.obs&&this.source===`Photo`&&this.receive(this.obs),this.paused||this.tick()}}restore(){let e=this.parameters.study;this.adjust({..._U,timber:void 0,study:e?.kind===`tower`?{...e,...mx}:e?T8(e.kind)?E8(e.kind):px:void 0})}#x=z(`Paper`);get layer(){return G(this.#x)}set layer(e){B(this.#x,e,!0)}#S=z(!0);get overlay(){return G(this.#S)}set overlay(e){B(this.#S,e,!0)}#C=z();get obs(){return G(this.#C)}set obs(e){B(this.#C,e)}#w=z();get model(){return G(this.#w)}set model(e){B(this.#w,e)}#T=z([]);get history(){return G(this.#T)}set history(e){B(this.#T,e)}#E=z(!1);get wire(){return G(this.#E)}set wire(e){B(this.#E,e,!0)}#D=z(!0);get showPaper(){return G(this.#D)}set showPaper(e){B(this.#D,e,!0)}#O=_n(()=>!!this.model&&!!(this.busy||this.reason||this.error||this.failure||this.source===`Stopped`));get changed(){return G(this.#O)}set changed(e){B(this.#O,e)}#k=_n(()=>this.error||this.failure||(this.busy?`Updating the surface…`:this.resetGuard?`Clear the page or read this drawing.`:this.reason||(this.parameters.study||this.parameters.assignments?this.instructions:``)||(this.source===`Preview`?`Draw a closed outline. Add loops inside for ground supports.`:this.source===`Photo`?`Photo traced. Take another after editing the drawing.`:this.source===`Saved sketch`?`Edit the saved sketch or start a camera.`:this.paused?`Tracking paused.`:`Add or erase an inner loop.`)));get guidance(){return G(this.#k)}set guidance(e){B(this.#k,e)}view;capture;tracker=new tW(ix);frames=new rW;solves=new rW;solving=!1;queued;worker;timer=0;inFlight=!1;readAt=0;pending;editing=!1;disposeFlag=!1;sheet;opening=0;refreshDevices=async()=>{let e=this.capture;if(e?.stream)try{let t=await navigator.mediaDevices.enumerateDevices();e===this.capture&&(this.devices=t.filter(e=>e.kind===`videoinput`))}catch{e===this.capture&&(this.devices=[])}};init(e,t,n=!1){this.sheet=t;try{this.view=mG(e)}catch{this.error=`WebGL is unavailable. Enable hardware acceleration and reload.`;return}this.spawn(),this.start(n?`Live`:`Preview`)}spawn(){let e=this.worker=new Worker(new URL(new URL(`workers/compute.worker-DlI_mSmR.js`,import.meta.url).href,``+import.meta.url),{type:`module`});e.onmessage=({data:t})=>{if(this.worker!==e)return;if((t.kind===`solve`||t.kind===`error`&&t.stage===`solve`)&&(this.solving=!1,this.queued&&(e.postMessage(this.queued),this.queued=void 0,this.solving=!0)),t.kind===`error`){let e=t.stage===`frame`;if(!(e?this.frames:this.solves).current(t.token))return;e?(this.inFlight=!1,this.pause(),this.error=`Image processing stopped. Resume to retry.`):(this.busy=!1,this.recorder.active?.event(`failed`,t.error),this.failure=t.error,this.pending=void 0);return}if(t.kind===`frame`){if(!this.frames.current(t.token))return;this.inFlight=!1,this.receive(t.observation);return}if(!this.solves.current(t.token)||!this.pending)return;let{project:n,save:r,grow:i,sheet:a}=this.pending;r&&this.model&&(this.history=[...this.history.slice(-29),{sketch:this.model.sketch,parameters:this.model.parameters}]),(n.sketch!==this.model?.sketch||a)&&this.view?.paper(n.sketch,a);let o=this.model?.mesh.kind!==t.mesh.kind||t.mesh.kind&&T8(t.mesh.kind)&&n.sketch!==this.model?.sketch||t.mesh.kind===`tower`&&this.model?.mesh.peak!==t.mesh.peak||t.mesh.kind===`topography`&&t.mesh.peak>Math.max(6,(this.model?.mesh.peak??0)*1.2);this.model={...n,mesh:t.mesh},this.busy=!1,this.failure=``,this.pending=void 0,this.view?.show(t.mesh,i),this.recorder.active?.model(this.model),(o||(this.source===`Saved sketch`||this.source===`Photo`)&&i)&&this.view?.fit(),this.redraw()},e.onerror=t=>{t.preventDefault(),this.invalidate(),this.paused=!0,this.failure=`Computation interrupted. Retry or choose a source.`,this.solving=!1,e.terminate(),this.worker=void 0}}invalidate(){this.frames.invalidate(),this.solves.invalidate(),this.queued=void 0,this.tracker.interrupt(),this.inFlight=!1,this.busy=!1,this.pending=void 0,this.editing=!1,clearTimeout(this.timer)}release(){this.recorder.finish(`Camera stopped. Your take is ready to save.`),this.opening++,navigator.mediaDevices?.removeEventListener?.(`devicechange`,this.refreshDevices),this.invalidate(),this.phone=!1,this.capture?.stop(),this.capture=void 0,this.view?.paper(this.model?.sketch),this.obs=void 0,this.ready=!1,this.size=``,this.devices=[],this.stable=0,this.error=``,this.failure=``,this.reason=``,this.paused=!0,this.resetGuard=!1,this.layer=`Paper`}stop(){this.release(),this.source=`Stopped`,this.model&&(this.parameters=this.model.parameters),this.tracker=new tW(this.rules,this.model?.sketch),this.drawing=this.model?.sketch,this.redraw()}dispose(){this.disposeFlag=!0,this.release(),this.worker?.terminate(),this.view?.dispose()}#A=z([]);get boxes(){return G(this.#A)}set boxes(e){B(this.#A,e)}setBoxes(e){if(this.boxes=e,this.source===`Photo`&&this.capture){this.failure=``;let t=this.capture.canvas,n={width:t.width,height:t.height,rgba:t.getContext(`2d`).getImageData(0,0,t.width,t.height).data,time:performance.now()},r=this.frames.next(this.model?.sketch.revision??0);this.worker?.postMessage({kind:`frame`,token:r,frame:n,environment:this.environment,boxes:e},[n.rgba.buffer])}else this.paused&&this.source===`Live`&&this.resume()}clearDrawing(){this.boxes=[],this.savedParams.delete(`tower`),this.savedParams.delete(`pavilion`),this.parameters={...this.parameters,assignments:void 0};let e=this.parameters.study;e?.kind===`loft`&&this.drawing?.notes?.some(e=>/^(PLANKS|TIMBER|PITCH)/.test(e.text))&&(this.parameters={...this.parameters,study:{...e,boards:0}}),e?.kind===`tower`&&(this.parameters={...this.parameters,study:{...e,plan:void 0,front:void 0,side:void 0,bay:void 0}}),this.drawing=void 0,this.model=void 0,this.history=[],this.view?.show()}#j=z(!1);get labelled(){return G(this.#j)}set labelled(e){B(this.#j,e,!0)}exampleLabels(){this.source===`Preview`&&this.start(`Preview`,``,void 0,!0)}async start(e,t=``,n,r=!1){if(!this.view)return;let i=this.source===`Preview`;this.release(),this.worker||this.spawn(),e!==`Live`&&(this.labelled=r,this.sequence=r?[x8(this.environment===`tower`)]:this.parameters.study?CR(this.parameters.study.kind):CH,this.clearDrawing()),this.tracker=new tW(this.rules,this.model?.sketch),this.source=e,this.index=0,this.device=t,this.reason=e===`Live`?`Waiting for camera access…`:`Reading the example…`;let a=this.capture=new EH;this.redraw();try{if(e===`Live`){let e=()=>{this.capture===a&&(this.stop(),this.error=`Camera disconnected. Choose a camera to reconnect.`)};if(n)this.phone=!0,await a.attach(n.stream,e,n.disconnect);else{if(await a.open(t,e),a!==this.capture)return;this.device=a.stream.getVideoTracks()[0].getSettings().deviceId||``,navigator.mediaDevices.addEventListener?.(`devicechange`,this.refreshDevices),await this.refreshDevices()}if(a!==this.capture)return;i&&(this.clearDrawing(),this.tracker=new tW(this.rules)),this.reason=`Show all four corner marks.`}this.paused=!1,this.ready=!0,this.tick()}catch(e){if(this.capture!==a)return;this.stop();let t=e;this.error=t.name===`NotAllowedError`?`Allow camera access or run the example.`:t.name===`NotFoundError`?`No camera found. Check browser permissions and try again.`:t.message||`Camera unavailable. Try another device.`}}async photo(e){if(!this.view)return;let t=this.source===`Preview`;this.release(),this.worker||this.spawn(),t&&this.clearDrawing(),this.boxes=[],this.source=`Photo`,this.reason=`Reading photo…`,this.tracker=new tW(this.rules,this.model?.sketch);let n=this.capture=new EH,r=this.frames.next(this.model?.sketch.revision??0);this.redraw();try{let t=await n.photo(e);if(this.capture!==n||!this.frames.current(r))return;this.size=t.width+` × `+t.height,this.worker.postMessage({kind:`frame`,token:r,frame:t,environment:this.environment,boxes:this.environment===`tower`||this.environment===`pavilion`||this.environment===`loft`?this.boxes:[]},[t.rgba.buffer])}catch{this.capture===n&&(this.error=`Cannot read that image. Take a new photo or choose a JPEG.`)}}async tick(){if(!this.capture||this.inFlight||this.complete||this.disposeFlag)return;this.inFlight=!0;let e=this.frames.next(this.tracker.accepted?.revision??0);this.readAt=performance.now();try{let t=this.source===`Live`?``:this.source===`Preview`?this.parameters.study||this.labelled?this.sequence.at(-1):TH:this.sequence[this.index],n=await this.capture.read(t,t?this.index*wH:this.readAt);if(!this.frames.current(e))return;if(!n){this.inFlight=!1,this.wait(28);return}this.size=n.width+` × `+n.height,this.worker.postMessage({kind:`frame`,token:e,frame:n,environment:this.environment,boxes:this.environment===`tower`||this.environment===`pavilion`?this.boxes:[]},[n.rgba.buffer])}catch{this.frames.current(e)&&(this.pause(),this.error=`Frame unavailable. Reconnect or restart.`)}}wait(e){clearTimeout(this.timer),this.paused||(this.timer=window.setTimeout(()=>void this.tick(),Math.max(0,e)))}receive(e){if(this.obs=e,this.capture&&this.recorder.active?.observe(e,this.capture.canvas.width,this.capture.canvas.height),this.source!==`Live`&&this.index++,this.resetGuard&&e.locked&&!e.reason&&!e.paths.length&&(this.resetGuard=!1),!this.resetGuard){let{change:t,reason:n,stable:r}=this.tracker.observe(e,this.source===`Photo`?`photo`:`stream`);this.reason=this.source===`Live`&&n===`Draw a closed outline.`&&this.parameters.study?this.instructions:this.source===`Live`&&n===`Draw a closed outline.`?`No clear ink yet. Draw inside the dashed box and check Ink.`:n,this.stable=r,t&&this.build({sketch:t,parameters:this.parameters},!0,!this.model||this.source===`Photo`,e)}this.redraw(),(this.complete||this.source===`Preview`&&this.index>=5)&&(this.paused=!0),this.wait(wH-(performance.now()-this.readAt))}redraw(){this.sheet&&aW(this.sheet,this.capture?.canvas,this.obs?{...this.obs,reason:this.reason}:void 0,this.tracker.accepted,this.layer,this.overlay,this.parameters.study,this.parameters)}pause(){this.recorder.active?.event(`pause`),this.frames.invalidate(),clearTimeout(this.timer),this.inFlight=!1,this.paused=!0,this.tracker.interrupt()}resume(e=!1){this.capture&&!this.complete&&(this.worker||this.spawn(),this.error=``,this.recorder.active?.event(`resume`),this.paused=e,this.tick())}reset(){this.recorder.active?.event(`reset`),this.invalidate(),this.clearDrawing(),this.tracker=new tW(this.rules),this.ready?(this.resetGuard=!!this.capture&&this.source===`Live`||this.source===`Example`&&!this.complete,this.error=``,this.failure=``,this.reason=``,this.resetGuard?(this.redraw(),this.paused||this.tick()):this.stop()):this.stop()}captureOutline(){let e=this.obs;if(this.source!==`Live`||!e?.locked||e.reason||!e.paths.length||this.resetGuard||this.busy)return;let{change:t,reason:n}=this.tracker.observe(e,`photo`);this.reason=n,t&&(this.pause(),this.build({sketch:t,parameters:this.parameters},!0,!this.model,e),this.redraw())}read(){this.resetGuard=!1,this.resume()}undo(){let e=this.history.at(-1);e&&(this.recorder.active?.event(`undo`),this.invalidate(),this.pause(),this.history=this.history.slice(0,-1),this.parameters=e.parameters,this.tracker=new tW(this.rules,e.sketch),this.obs=void 0,this.reason=``,this.error=``,this.redraw(),this.build(e,!1))}build(e,t,n=!1,r){if(this.worker||this.spawn(),r&&(this.parameters=vR(e.sketch,e.parameters,this.drawing),e={...e,parameters:this.parameters}),this.drawing=e.sketch,e.parameters.study?.kind===`tower`){let t=ux(e.sketch.loops,e.parameters.study);this.parameters={...e.parameters,study:t},e={...e,parameters:this.parameters}}r&&this.recorder.active?.accept(e.sketch,r.time,this.paused?0:this.stable);let i=this.solves.next(e.sketch.revision),a=r?{page:r.page,mask:r.mask}:this.pending?.project.sketch===e.sketch?this.pending.sheet:void 0;this.pending={project:e,save:t||!!this.pending?.save,grow:n,sheet:a},this.busy=!0,this.failure=``;let o={kind:`solve`,project:e,token:i};this.solving?this.queued=o:(this.solving=!0,this.worker.postMessage(o))}adjust(e,t=!1){let n={...this.parameters,...e};this.parameters=n,this.tracker.accepted&&this.build({sketch:this.tracker.accepted,parameters:n},!this.editing),this.editing=t}endEdit(){this.editing=!1}togglePaper(){this.showPaper=!this.showPaper,this.view?.showPaper(this.showPaper)}toggleWire(){this.wire=!this.wire,this.view?.mesh(this.wire)}async load(e){let t=++this.opening;try{if(e.size>1e6)throw Error(`Choose a project under 1 MB.`);let n=cW(await e.text());if(t!==this.opening)return;this.release(),this.savedParams.delete(`tower`),this.boxes=[],this.source=`Saved sketch`,this.history=[],this.parameters=n.parameters,this.tracker=new tW(this.rules,n.sketch),this.redraw(),this.build(n,!1,!0)}catch(e){t===this.opening&&(this.error=e.message)}}download(e=!1){if(!this.model)return;let t=this.changed?`-last-valid`:``,n=document.createElement(`a`);n.download=(this.model.parameters.study?.kind??`pavilion`)+t+(e?`.obj`:`.spellshape.json`),n.href=URL.createObjectURL(new Blob(e?Array.from(lW(this.model.mesh)):[sW(this.model)],{type:e?`text/plain`:`application/json`})),n.click(),setTimeout(()=>URL.revokeObjectURL(n.href),1e3)}}}));function vG(e,t){an(t,!0);let n,r,i=z(``),a=z(Ei([0,0])),o=z(Ei([0,0])),s=_n(()=>Math.min(G(a)[0],G(o)[0])),c=_n(()=>Math.min(G(a)[1],G(o)[1])),l=_n(()=>Math.abs(G(o)[0]-G(a)[0])),u=_n(()=>Math.abs(G(o)[1]-G(a)[1]));function d(e){let t=r.getBoundingClientRect();return[Math.round(v8*Math.min(1,Math.max(0,(e.clientX-t.left)/t.width))),Math.round(840*Math.min(1,Math.max(0,(e.clientY-t.top)/t.height)))]}function f(){G(l)<8||G(u)<8||!G(i).trim()||(t.s.setBoxes([...t.s.boxes,{left:G(s),top:G(c),w:G(l),h:G(u),text:G(i).trim().toUpperCase().slice(0,60)}]),n.close())}var p=xG(),m=la(p),h=H(m),g=U(m,2),_=V(g),v=U(V(_),2);I(_);var y=U(_,4),b=V(y);oh(b,e=>r=e,()=>r),ep(U(b,2),17,()=>[...t.s.boxes,{left:G(s),top:G(c),w:G(l),h:G(u)}],xf,(e,t)=>{var n=yG();let r;W(()=>r=tm(n,``,r,{left:G(t).left/v8*100+`%`,top:G(t).top/840*100+`%`,width:G(t).w/v8*100+`%`,height:G(t).h/840*100+`%`})),J(e,n)}),I(y);var x=U(y,2),S=V(x);dm(S);var C=U(S,2);I(x),ep(U(x,2),17,()=>t.s.boxes,xf,(e,r,i)=>{var a=bG(),o=H(a);W(()=>Y(o,`Remove ${G(r).text??``} ×`)),K(`click`,a,()=>{t.s.setBoxes(t.s.boxes.filter((e,t)=>t!==i)),n.close()}),J(e,a)}),I(g),oh(g,e=>n=e,()=>n),W(e=>{Y(h,`Mark a label${t.s.boxes.length?` (`+t.s.boxes.length+`)`:``}`),Z(b,`width`,v8),Z(b,`height`,840),C.disabled=e},[()=>!G(i).trim()||G(l)<8||G(u)<8||t.s.boxes.length>=20]),K(`click`,m,function(){if(!t.s.obs?.page)return;B(i,``),B(a,B(o,[0,0],!0),!0);let e=r.getContext(`2d`),s=e.createImageData(v8,840);t.s.obs.page.forEach((e,t)=>{s.data[4*t]=s.data[4*t+1]=s.data[4*t+2]=e,s.data[4*t+3]=255}),e.putImageData(s,0,0),n.showModal()}),K(`click`,v,()=>n.close()),K(`pointerdown`,b,e=>{r.setPointerCapture(e.pointerId),B(a,B(o,d(e),!0),!0)}),K(`pointermove`,b,e=>{r.hasPointerCapture(e.pointerId)&&B(o,d(e),!0)}),K(`pointerup`,b,e=>{B(o,d(e),!0)}),bu(`submit`,x,e=>{e.preventDefault(),f()}),wm(S,()=>G(i),e=>B(i,e)),J(e,p),on()}var yG,bG,xG,SG=o((()=>{E2(),t4(),Th(),b8(),yG=q(`<div class="box svelte-1jza9yz"></div>`),bG=q(`<button class="link correction svelte-1jza9yz"> </button>`),xG=q(`<button class="link correction svelte-1jza9yz"> </button> <dialog aria-label="Mark a handwritten label" class="svelte-1jza9yz"><div class="row"><h2>Mark a label</h2> <button>Cancel</button></div> <p class="svelte-1jza9yz">Drag around the lettering only. Type its name below. Studio will treat this part of the sheet as text
    until you clear it or reset.</p> <div class="image svelte-1jza9yz"><canvas aria-label="Drag to mark lettering" class="svelte-1jza9yz"></canvas> <!></div> <form class="row svelte-1jza9yz"><input type="text" placeholder="Drawing name" aria-label="Drawing name" maxlength="60" class="svelte-1jza9yz"/> <button type="submit" class="primary svelte-1jza9yz">Apply</button></form> <!></dialog>`,1),xu([`click`,`pointerdown`,`pointermove`,`pointerup`])}));function CG(e,t){an(t,!0);let n=_n(()=>t.s.parameters),r=_n(()=>G(n).study?.kind===`tower`?G(n).study:void 0),i=_n(()=>t.s.drawing),a=z(``),o=z(!1),s=_n(()=>G(i)?.notes?.map(e=>e.text).join(` · `)??``),c=_n(()=>G(i)&&gR(G(i),G(n).assignments));function l(e,o,s,c){if(!G(i))return;let l=(G(n).assignments??[]).filter(t=>t.id!==e.id);if(!G(r)&&o===`plan`)for(let e=0;e<l.length;e++)l[e].role===`plan`&&(l[e]={...l[e],role:`reference`});let u={id:e.id,name:s.trim().slice(0,64),role:o,manual:!0,height:c};l.push(u),B(a,``),t.s.adjust({assignments:l,...G(r)?{study:hR(G(r),e.id,o)}:{},...!G(r)&&o===`detail`&&!G(n).timber?{timber:{...sR}}:{}})}let u=[`plan`,`front`,`side`,`bay`],d=[`plan`,`section`,`detail`,`reference`],f=[`support`,`seat`,`solid`,`reference`],p=_n(()=>(G(i)?.loops??[]).filter(e=>!e.parentId||!G(r)&&e.parentId===G(c)?.id).map(e=>{let t=G(n).assignments?.find(t=>t.id===e.id);return{l:e,item:t,role:_R(e,G(i),G(n)),name:t?.name??``,options:G(r)?u:e.parentId?f:d}}));var m=lK(),h=V(m),g=H(U(V(h)),!0);I(h);var _=U(h,2),v=e=>{var n=wG();K(`click`,n,()=>{B(o,!0),t.s.exampleLabels()}),J(e,n)};X(_,e=>{t.s.source===`Preview`&&!t.s.labelled&&e(v)});var y=U(_,2),b=e=>{var t=TG(),n=H(t,!0);W(()=>Y(n,G(s))),J(e,t)};X(y,e=>{G(s)&&e(b)});var x=U(y,2),S=e=>{var t=cK(),n=U(la(t),2),o=e=>{J(e,EG())},s=e=>{var t=eK();it(2),J(e,t)};X(n,e=>{G(r)?e(o):e(s,-1)});var c=U(n,2),u=e=>{var t=oK();ep(U(la(t),2),17,()=>G(p),({l:e,item:t,role:n,name:r,options:i})=>e.id,(e,t)=>{let n=()=>G(t).l,i=()=>G(t).item,o=()=>G(t).role,s=()=>G(t).name,c=()=>G(t).options;var u=aK(),d=V(u),f=V(d),p=H(f,!0),m=U(f,2);dm(m);var h=U(m,2),g=V(h),_=e=>{var t=tK(),n={};W(()=>{n!==(n=o())&&(t.value=(t.__value=n)??``)}),J(e,t)},v=_n(()=>!c().includes(o()));X(g,e=>{G(v)&&e(_)}),ep(U(g),17,c,xf,(e,t)=>{var n=nK(),r=H(n,!0),i={};W(()=>{Y(r,bR[G(t)]),i!==(i=G(t))&&(n.value=(n.__value=i)??``)}),J(e,n)}),I(h);var y;om(h),I(d);var b=U(d,2),x=e=>{var t=rK(),r=U(V(t));dm(r),I(t),W(()=>{Z(r,`aria-label`,`Height `+n().id),fm(r,i()?.height??(o()===`seat`?.45:1))}),K(`change`,r,e=>{let t=e.currentTarget.valueAsNumber;t>=.1&&t<=6&&l(n(),o(),s(),t)}),J(e,t)};X(b,e=>{(o()===`solid`||o()===`seat`)&&e(x)});var S=U(b,2),C=e=>{var t=iK(),n=H(t);W(()=>Y(n,`Remember ${s()??``} as ${bR[o()]??``}`)),K(`click`,t,()=>{B(a,dR(s(),o(),!!G(r))?`Saved on this device.`:`Browser storage unavailable.`,!0)}),J(e,t)};X(S,e=>{s()&&o()!==`reference`&&e(C)}),I(u),W(()=>{Y(p,n().id),Z(m,`aria-label`,`Name `+n().id),fm(m,s()),Z(h,`aria-label`,`Role `+n().id),y!==(y=o())&&(h.value=(h.__value=y)??``,am(h,y))}),K(`change`,m,e=>l(n(),o(),e.currentTarget.value,i()?.height)),K(`change`,h,e=>l(n(),e.currentTarget.value,s())),J(e,u)}),J(e,t)};X(c,e=>{G(i)&&e(u)});var d=U(c,2),f=e=>{var t=sK(),n=H(t,!0);W(()=>Y(n,G(a))),J(e,t)};X(d,e=>{G(a)&&e(f)}),J(e,t)};X(x,e=>{G(o)&&e(S)}),I(m),W(()=>{Z(h,`aria-expanded`,G(o)),Y(g,G(o)?`−`:`+`)}),K(`click`,h,()=>B(o,!G(o))),J(e,m),on()}var wG,TG,EG,eK,tK,nK,rK,iK,aK,oK,sK,cK,lK,uK=o((()=>{E2(),t4(),Th(),SR(),cR(),wG=q(`<button class="link sample svelte-cywwir">Try labelled sheet ↗</button>`),TG=q(`<p class="recognized svelte-cywwir" data-testid="notes"> </p>`),EG=q(`<p class="svelte-cywwir">Try PLAN, ELEVATION, SIDE and FACADE. Sketch the bay separately. Add H 120 in metres or BAY 3600
        in mm.</p>`),eK=q(`<p class="svelte-cywwir">Use PLAN for the roof. Label items inside it, or assign their role below. Draw a closed SECTION
        beside the plan.</p> <p class="svelte-cywwir">Write PLANKS above two horizontal lines at 1:10. For a joint, draw a DETAIL box with a circle at
        1:2 or write ROD 20 in mm.</p>`,1),tK=q(`<option disabled="">Assign</option>`),nK=q(`<option> </option>`),rK=q(`<label class="row svelte-cywwir">Height (m)<input type="number" min="0.1" max="6" step=".05" class="svelte-cywwir"/></label>`),iK=q(`<button class="link memory svelte-cywwir"> </button>`),aK=q(`<div class="entry svelte-cywwir"><div class="fields svelte-cywwir"><span class="svelte-cywwir"> </span> <input placeholder="Name" type="text" maxlength="64" class="svelte-cywwir"/> <select class="svelte-cywwir"><!><!></select></div> <!> <!></div>`),oK=q(`<p class="svelte-cywwir">Correct a name or role below. Remember saves the name and role in this browser for future sheets.</p> <!>`,1),sK=q(`<p role="status" class="svelte-cywwir"> </p>`),cK=q(`<p class="svelte-cywwir">Write separate capitals, 5–8 mm tall, centred just above a shape. Leave 2 mm between letters. Give
      each drawing any name.</p> <!> <!> <!>`,1),lK=q(`<div class="drawings svelte-cywwir"><button class="row expand svelte-cywwir"><span>Drawings & labels</span><span> </span></button> <!> <!> <!></div>`),xu([`click`,`change`])}));function dK(e,t){let n={sheet:`M2 5h20v14H2Z M5 8h2m10 8h2M6 14l4-4 3 3 3-2`,camera:`M3 7h4l2-3h6l2 3h4v13H3Z M16 13a4 4 0 1 1-8 0 4 4 0 1 1 8 0`,open:`M2 18V5h7l2 3h10v3 M2 19l3-8h18l-3 8Z`,save:`M4 4h13l3 3v13H4Z M8 4v6h8V4 M8 20v-6h8v6`,print:`M7 8V3h10v5M7 17H3V8h18v9h-4M7 14h10v7H7Z M17 11h1`,download:`M12 3v12m-5-5 5 5 5-5M4 15v5h16v-5`,play:`M7 4v16l13-8Z`,pause:`M8 5v14 M16 5v14`,stop:`M5 5h14v14H5Z`,restart:`M4 11a8 8 0 1 1 2 7M4 5v6h6`,step:`M5 5v14l11-7Z M19 5v14`,expand:`M4 10V4h6m4 0h6v6m0 4v6h-6m-4 0H4v-6`,collapse:`M10 4v6H4m16 0h-6V4m0 16v-6h6M4 14h6v6`,undo:`M9 5l-6 6 6 6M3 11h12q6 0 6 7`,top:`M4 4h16v16H4Z M8 8h8v8H8Z`,fit:`M3 9V3h6m6 0h6v6m0 6v6h-6m-6 0H3v-6 M8 12h8M12 8v8`,eye:`M2 12Q12-3 22 12Q12 27 2 12 M15 12a3 3 0 1 1-6 0 3 3 0 1 1 6 0`,mesh:`M3 7l9-5 9 5v10l-9 5-9-5Z M3 7l9 5 9-5 M12 12v10 M3 17l9-15 9 15`,minus:`M5 12h14`,plus:`M5 12h14M12 5v14`,sliders:`M3 7h5m4 0h9M3 17h10m4 0h4M8 4h4v6H8ZM13 14h4v6h-4Z`,close:`M5 5l14 14M19 5 5 19`,activity:`M2 13h5l3-8 4 14 3-6h5`},r=yh(t,`size`,3,16);var i=fK(),a=H(i);W(()=>{Z(i,`width`,r()),Z(i,`height`,r()),Z(a,`d`,n[t.name])}),J(e,i)}var fK,pK=o((()=>{E2(),t4(),Th(),fK=ud(`<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round"><path></path></svg>`)}));function mK(e,t){an(t,!0);let n=_n(()=>t.studio.recorder),r=_n(()=>String(Math.floor(G(n).seconds/60)).padStart(2,`0`)+`:`+String(G(n).seconds%60).padStart(2,`0`)),i=_n(()=>G(n).profile!==`history`),a=_n(()=>G(n).bytes<1e6?Math.ceil(G(n).bytes/1e3)+` KB`:(G(n).bytes/1e6).toFixed(1)+` MB`),o=z(!1);var s=TK(),c=V(s),l=e=>{var r=gK(),a=la(r),o=V(a),s=U(o,2),c=V(s);c.value=c.__value=`standard`;var l=U(c);l.value=l.__value=`high`;var u=U(l);u.value=u.__value=`history`,I(s),om(s),I(a);var d=U(a,2),f=H(d,!0),p=U(d,4),m=e=>{var n=hK(),r=H(n);W(()=>Y(r,`Source ${t.studio.size??``} · Keep tab visible`)),J(e,n)};X(p,e=>{G(i)&&t.studio.size&&e(m)}),W(()=>Y(f,G(i)?`Video + 3D · No audio · ~`+(G(n).profile===`high`?`34`:`18`)+` MB/min`:`3D history only · No video or audio`)),K(`click`,o,()=>t.studio.record()),sm(s,()=>G(n).profile,e=>G(n).profile=e),J(e,r)},u=e=>{var o=_K(),s=la(o),c=V(s),l=U(V(c),1,!0);I(c);var u=U(c,2);dK(V(u),{name:`stop`}),it(),I(u),I(s);var d=U(s,2),f=H(d),p=H(U(d,2),!0);W(()=>{Y(l,G(r)),Y(f,`${G(i)?G(a)+` · `:``}${G(n).changes??``} model ${G(n).changes===1?`state`:`states`} · ${G(i)?`Video + 3D`:`History only`}`),Y(p,t.studio.paused?`Tracking paused. Recording continues.`:`Keep this tab visible while recording.`)}),K(`click`,u,()=>G(n).finish()),J(e,o)},d=e=>{J(e,vK())},f=e=>{var t=yK(),r=U(la(t),2),i=V(r),a=U(i,2);I(r),K(`click`,i,()=>B(o,!1)),K(`click`,a,()=>{B(o,!1),G(n).clear()}),J(e,t)},p=e=>{var t=CK(),i=la(t),s=V(i),c=e=>{var t=bK();K(`click`,t,()=>G(n).retry()),J(e,t)},l=e=>{var t=xK();dK(V(t),{name:`download`}),it(),I(t),K(`click`,t,()=>G(n).download()),J(e,t)};X(s,e=>{G(n).state===`failed`?e(c):e(l,-1)});var u=U(s,2),d=H(u,!0);I(i);var f=U(i,2),p=H(f),m=U(f,2),h=e=>{J(e,SK())};X(m,e=>{G(n).downloaded||e(h)}),W(()=>{Y(d,G(n).downloaded?`Done`:`Discard`),Y(p,`${G(r)??``} · ${G(a)??``} · ${G(n).changes??``} model ${G(n).changes===1?`state`:`states`}`)}),K(`click`,u,()=>{G(n).downloaded?G(n).clear():B(o,!0)}),J(e,t)};X(c,e=>{G(n).state===`idle`?e(l):G(n).state===`recording`?e(u,1):G(n).state===`packing`?e(d,2):G(o)?e(f,3):e(p,-1)});var m=U(c,2),h=e=>{var t=wK(),r=H(t,!0);W(()=>Y(r,G(n).notice)),J(e,t)};X(m,e=>{G(n).notice&&e(h)}),I(s),J(e,s),on()}var hK,gK,_K,vK,yK,bK,xK,SK,CK,wK,TK,EK=o((()=>{E2(),t4(),Th(),pK(),hK=q(`<p class="svelte-2sitvu"> </p>`),gK=q(`<div class="row"><button class="border record svelte-2sitvu"><i class="svelte-2sitvu"></i>Record session</button> <select aria-label="Recording quality" class="svelte-2sitvu"><option>720p</option><option>1080p</option><option>History only</option></select></div> <p class="svelte-2sitvu"> </p> <p class="svelte-2sitvu">Local only · Up to 10 min or 180 MB</p> <!>`,1),_K=q(`<div class="row"><strong class="svelte-2sitvu"><i class="svelte-2sitvu"></i> </strong> <button class="primary svelte-2sitvu"><!>Finish recording</button></div> <p class="svelte-2sitvu"> </p> <p class="svelte-2sitvu"> </p>`,1),vK=q(`<p role="status" class="svelte-2sitvu">Preparing session on this device…</p>`),yK=q(`<p class="svelte-2sitvu">Discard this take from Studio?</p> <div class="row"><button class="svelte-2sitvu">Keep take</button> <button class="link svelte-2sitvu">Discard take</button></div>`,1),bK=q(`<button class="border svelte-2sitvu">Retry packaging</button>`),xK=q(`<button class="primary svelte-2sitvu"><!>Download session</button>`),SK=q(`<p class="svelte-2sitvu">Download before leaving this tab.</p>`),CK=q(`<div class="row"><!> <button class="svelte-2sitvu"> </button></div> <p class="svelte-2sitvu"> </p> <!>`,1),wK=q(`<p class="warning svelte-2sitvu" role="status"> </p>`),TK=q(`<section class="session svelte-2sitvu" aria-label="Local session"><!> <!></section>`),xu([`click`])})),eq=s(((e,t)=>{t.exports=function(){return typeof Promise==`function`&&Promise.prototype&&Promise.prototype.then}})),tq=s((e=>{var t,n=[0,26,44,70,100,134,172,196,242,292,346,404,466,532,581,655,733,815,901,991,1085,1156,1258,1364,1474,1588,1706,1828,1921,2051,2185,2323,2465,2611,2761,2876,3034,3196,3362,3532,3706];e.getSymbolSize=function(e){if(!e)throw Error(`"version" cannot be null or undefined`);if(e<1||e>40)throw Error(`"version" should be in range from 1 to 40`);return e*4+17},e.getSymbolTotalCodewords=function(e){return n[e]},e.getBCHDigit=function(e){let t=0;for(;e!==0;)t++,e>>>=1;return t},e.setToSJISFunction=function(e){if(typeof e!=`function`)throw Error(`"toSJISFunc" is not a valid function.`);t=e},e.isKanjiModeEnabled=function(){return t!==void 0},e.toSJIS=function(e){return t(e)}})),nq=s((e=>{e.L={bit:1},e.M={bit:0},e.Q={bit:3},e.H={bit:2};function t(t){if(typeof t!=`string`)throw Error(`Param is not a string`);switch(t.toLowerCase()){case`l`:case`low`:return e.L;case`m`:case`medium`:return e.M;case`q`:case`quartile`:return e.Q;case`h`:case`high`:return e.H;default:throw Error(`Unknown EC Level: `+t)}}e.isValid=function(e){return e&&e.bit!==void 0&&e.bit>=0&&e.bit<4},e.from=function(n,r){if(e.isValid(n))return n;try{return t(n)}catch{return r}}})),rq=s(((e,t)=>{function n(){this.buffer=[],this.length=0}n.prototype={get:function(e){let t=Math.floor(e/8);return(this.buffer[t]>>>7-e%8&1)==1},put:function(e,t){for(let n=0;n<t;n++)this.putBit((e>>>t-n-1&1)==1)},getLengthInBits:function(){return this.length},putBit:function(e){let t=Math.floor(this.length/8);this.buffer.length<=t&&this.buffer.push(0),e&&(this.buffer[t]|=128>>>this.length%8),this.length++}},t.exports=n})),iq=s(((e,t)=>{function n(e){if(!e||e<1)throw Error(`BitMatrix size must be defined and greater than 0`);this.size=e,this.data=new Uint8Array(e*e),this.reservedBit=new Uint8Array(e*e)}n.prototype.set=function(e,t,n,r){let i=e*this.size+t;this.data[i]=n,r&&(this.reservedBit[i]=!0)},n.prototype.get=function(e,t){return this.data[e*this.size+t]},n.prototype.xor=function(e,t,n){this.data[e*this.size+t]^=n},n.prototype.isReserved=function(e,t){return this.reservedBit[e*this.size+t]},t.exports=n})),aq=s((e=>{var t=tq().getSymbolSize;e.getRowColCoords=function(e){if(e===1)return[];let n=Math.floor(e/7)+2,r=t(e),i=r===145?26:Math.ceil((r-13)/(2*n-2))*2,a=[r-7];for(let e=1;e<n-1;e++)a[e]=a[e-1]-i;return a.push(6),a.reverse()},e.getPositions=function(t){let n=[],r=e.getRowColCoords(t),i=r.length;for(let e=0;e<i;e++)for(let t=0;t<i;t++)e===0&&t===0||e===0&&t===i-1||e===i-1&&t===0||n.push([r[e],r[t]]);return n}})),oq=s((e=>{var t=tq().getSymbolSize,n=7;e.getPositions=function(e){let r=t(e);return[[0,0],[r-n,0],[0,r-n]]}})),sq=s((e=>{e.Patterns={PATTERN000:0,PATTERN001:1,PATTERN010:2,PATTERN011:3,PATTERN100:4,PATTERN101:5,PATTERN110:6,PATTERN111:7};var t={N1:3,N2:3,N3:40,N4:10};e.isValid=function(e){return e!=null&&e!==``&&!isNaN(e)&&e>=0&&e<=7},e.from=function(t){return e.isValid(t)?parseInt(t,10):void 0},e.getPenaltyN1=function(e){let n=e.size,r=0,i=0,a=0,o=null,s=null;for(let c=0;c<n;c++){i=a=0,o=s=null;for(let l=0;l<n;l++){let n=e.get(c,l);n===o?i++:(i>=5&&(r+=t.N1+(i-5)),o=n,i=1),(n=e.get(l,c))===s?a++:(a>=5&&(r+=t.N1+(a-5)),s=n,a=1)}i>=5&&(r+=t.N1+(i-5)),a>=5&&(r+=t.N1+(a-5))}return r},e.getPenaltyN2=function(e){let n=e.size,r=0;for(let t=0;t<n-1;t++)for(let i=0;i<n-1;i++){let n=e.get(t,i)+e.get(t,i+1)+e.get(t+1,i)+e.get(t+1,i+1);(n===4||n===0)&&r++}return r*t.N2},e.getPenaltyN3=function(e){let n=e.size,r=0,i=0,a=0;for(let t=0;t<n;t++){i=a=0;for(let o=0;o<n;o++)i=i<<1&2047|e.get(t,o),o>=10&&(i===1488||i===93)&&r++,a=a<<1&2047|e.get(o,t),o>=10&&(a===1488||a===93)&&r++}return r*t.N3},e.getPenaltyN4=function(e){let n=0,r=e.data.length;for(let t=0;t<r;t++)n+=e.data[t];return Math.abs(Math.ceil(n*100/r/5)-10)*t.N4};function n(t,n,r){switch(t){case e.Patterns.PATTERN000:return(n+r)%2==0;case e.Patterns.PATTERN001:return n%2==0;case e.Patterns.PATTERN010:return r%3==0;case e.Patterns.PATTERN011:return(n+r)%3==0;case e.Patterns.PATTERN100:return(Math.floor(n/2)+Math.floor(r/3))%2==0;case e.Patterns.PATTERN101:return n*r%2+n*r%3==0;case e.Patterns.PATTERN110:return(n*r%2+n*r%3)%2==0;case e.Patterns.PATTERN111:return(n*r%3+(n+r)%2)%2==0;default:throw Error(`bad maskPattern:`+t)}}e.applyMask=function(e,t){let r=t.size;for(let i=0;i<r;i++)for(let a=0;a<r;a++)t.isReserved(a,i)||t.xor(a,i,n(e,a,i))},e.getBestMask=function(t,n){let r=Object.keys(e.Patterns).length,i=0,a=1/0;for(let o=0;o<r;o++){n(o),e.applyMask(o,t);let r=e.getPenaltyN1(t)+e.getPenaltyN2(t)+e.getPenaltyN3(t)+e.getPenaltyN4(t);e.applyMask(o,t),r<a&&(a=r,i=o)}return i}})),cq=s((e=>{var t=nq(),n=[1,1,1,1,1,1,1,1,1,1,2,2,1,2,2,4,1,2,4,4,2,4,4,4,2,4,6,5,2,4,6,6,2,5,8,8,4,5,8,8,4,5,8,11,4,8,10,11,4,9,12,16,4,9,16,16,6,10,12,18,6,10,17,16,6,11,16,19,6,13,18,21,7,14,21,25,8,16,20,25,8,17,23,25,9,17,23,34,9,18,25,30,10,20,27,32,12,21,29,35,12,23,34,37,12,25,34,40,13,26,35,42,14,28,38,45,15,29,40,48,16,31,43,51,17,33,45,54,18,35,48,57,19,37,51,60,19,38,53,63,20,40,56,66,21,43,59,70,22,45,62,74,24,47,65,77,25,49,68,81],r=[7,10,13,17,10,16,22,28,15,26,36,44,20,36,52,64,26,48,72,88,36,64,96,112,40,72,108,130,48,88,132,156,60,110,160,192,72,130,192,224,80,150,224,264,96,176,260,308,104,198,288,352,120,216,320,384,132,240,360,432,144,280,408,480,168,308,448,532,180,338,504,588,196,364,546,650,224,416,600,700,224,442,644,750,252,476,690,816,270,504,750,900,300,560,810,960,312,588,870,1050,336,644,952,1110,360,700,1020,1200,390,728,1050,1260,420,784,1140,1350,450,812,1200,1440,480,868,1290,1530,510,924,1350,1620,540,980,1440,1710,570,1036,1530,1800,570,1064,1590,1890,600,1120,1680,1980,630,1204,1770,2100,660,1260,1860,2220,720,1316,1950,2310,750,1372,2040,2430];e.getBlocksCount=function(e,r){switch(r){case t.L:return n[(e-1)*4+0];case t.M:return n[(e-1)*4+1];case t.Q:return n[(e-1)*4+2];case t.H:return n[(e-1)*4+3]}},e.getTotalCodewordsCount=function(e,n){switch(n){case t.L:return r[(e-1)*4+0];case t.M:return r[(e-1)*4+1];case t.Q:return r[(e-1)*4+2];case t.H:return r[(e-1)*4+3]}}})),lq=s((e=>{var t=new Uint8Array(512),n=new Uint8Array(256);{let e=1;for(let r=0;r<255;r++)t[r]=e,n[e]=r,(e<<=1)&256&&(e^=285);for(let e=255;e<512;e++)t[e]=t[e-255]}e.log=function(e){if(e<1)throw Error(`log(`+e+`)`);return n[e]},e.exp=function(e){return t[e]},e.mul=function(e,r){return e===0||r===0?0:t[n[e]+n[r]]}})),uq=s((e=>{var t=lq();e.mul=function(e,n){let r=new Uint8Array(e.length+n.length-1);for(let i=0;i<e.length;i++)for(let a=0;a<n.length;a++)r[i+a]^=t.mul(e[i],n[a]);return r},e.mod=function(e,n){let r=new Uint8Array(e);for(;r.length-n.length>=0;){let e=r[0];for(let i=0;i<n.length;i++)r[i]^=t.mul(n[i],e);let i=0;for(;i<r.length&&r[i]===0;)i++;r=r.slice(i)}return r},e.generateECPolynomial=function(n){let r=new Uint8Array([1]);for(let i=0;i<n;i++)r=e.mul(r,new Uint8Array([1,t.exp(i)]));return r}})),dq=s(((e,t)=>{var n=uq();function r(e){this.genPoly=void 0,this.degree=e,this.degree&&this.initialize(this.degree)}r.prototype.initialize=function(e){this.degree=e,this.genPoly=n.generateECPolynomial(this.degree)},r.prototype.encode=function(e){if(!this.genPoly)throw Error(`Encoder not initialized`);let t=new Uint8Array(e.length+this.degree);t.set(e);let r=n.mod(t,this.genPoly),i=this.degree-r.length;if(i>0){let e=new Uint8Array(this.degree);return e.set(r,i),e}return r},t.exports=r})),fq=s((e=>{e.isValid=function(e){return!isNaN(e)&&e>=1&&e<=40}})),pq=s((e=>{var t=`(?:[u3000-u303F]|[u3040-u309F]|[u30A0-u30FF]|[uFF00-uFFEF]|[u4E00-u9FAF]|[u2605-u2606]|[u2190-u2195]|u203B|[u2010u2015u2018u2019u2025u2026u201Cu201Du2225u2260]|[u0391-u0451]|[u00A7u00A8u00B1u00B4u00D7u00F7])+`;t=t.replace(/u/g,`\\u`);var n=`(?:(?![A-Z0-9 $%*+\\-./:]|`+t+`)(?:.|[\r
]))+`;e.KANJI=new RegExp(t,`g`),e.BYTE_KANJI=RegExp(`[^A-Z0-9 $%*+\\-./:]+`,`g`),e.BYTE=new RegExp(n,`g`),e.NUMERIC=RegExp(`[0-9]+`,`g`),e.ALPHANUMERIC=RegExp(`[A-Z $%*+\\-./:]+`,`g`);var r=RegExp(`^`+t+`$`),i=RegExp(`^[0-9]+$`),a=RegExp(`^[A-Z0-9 $%*+\\-./:]+$`);e.testKanji=function(e){return r.test(e)},e.testNumeric=function(e){return i.test(e)},e.testAlphanumeric=function(e){return a.test(e)}})),mq=s((e=>{var t=fq(),n=pq();e.NUMERIC={id:`Numeric`,bit:1,ccBits:[10,12,14]},e.ALPHANUMERIC={id:`Alphanumeric`,bit:2,ccBits:[9,11,13]},e.BYTE={id:`Byte`,bit:4,ccBits:[8,16,16]},e.KANJI={id:`Kanji`,bit:8,ccBits:[8,10,12]},e.MIXED={bit:-1},e.getCharCountIndicator=function(e,n){if(!e.ccBits)throw Error(`Invalid mode: `+e);if(!t.isValid(n))throw Error(`Invalid version: `+n);return n>=1&&n<10?e.ccBits[0]:n<27?e.ccBits[1]:e.ccBits[2]},e.getBestModeForData=function(t){return n.testNumeric(t)?e.NUMERIC:n.testAlphanumeric(t)?e.ALPHANUMERIC:n.testKanji(t)?e.KANJI:e.BYTE},e.toString=function(e){if(e&&e.id)return e.id;throw Error(`Invalid mode`)},e.isValid=function(e){return e&&e.bit&&e.ccBits};function r(t){if(typeof t!=`string`)throw Error(`Param is not a string`);switch(t.toLowerCase()){case`numeric`:return e.NUMERIC;case`alphanumeric`:return e.ALPHANUMERIC;case`kanji`:return e.KANJI;case`byte`:return e.BYTE;default:throw Error(`Unknown mode: `+t)}}e.from=function(t,n){if(e.isValid(t))return t;try{return r(t)}catch{return n}}})),hq=s((e=>{var t=tq(),n=cq(),r=nq(),i=mq(),a=fq(),o=7973,s=t.getBCHDigit(o);function c(e,t){return i.getCharCountIndicator(e,t)+4}function l(e,t){let n=0;return e.forEach(function(e){let r=c(e.mode,t);n+=r+e.getBitsLength()}),n}e.from=function(e,t){return a.isValid(e)?parseInt(e,10):t},e.getCapacity=function(e,r,o){if(!a.isValid(e))throw Error(`Invalid QR Code version`);o===void 0&&(o=i.BYTE);let s=(t.getSymbolTotalCodewords(e)-n.getTotalCodewordsCount(e,r))*8;if(o===i.MIXED)return s;let l=s-c(o,e);switch(o){case i.NUMERIC:return Math.floor(l/10*3);case i.ALPHANUMERIC:return Math.floor(l/11*2);case i.KANJI:return Math.floor(l/13);case i.BYTE:default:return Math.floor(l/8)}},e.getBestVersionForData=function(t,n){let a,o=r.from(n,r.M);if(Array.isArray(t)){if(t.length>1)return function(t,n){for(let r=1;r<=40;r++)if(l(t,r)<=e.getCapacity(r,n,i.MIXED))return r}(t,o);if(t.length===0)return 1;a=t[0]}else a=t;return function(t,n,r){for(let i=1;i<=40;i++)if(n<=e.getCapacity(i,r,t))return i}(a.mode,a.getLength(),o)},e.getEncodedBits=function(e){if(!a.isValid(e)||e<7)throw Error(`Invalid QR Code version`);let n=e<<12;for(;t.getBCHDigit(n)-s>=0;)n^=o<<t.getBCHDigit(n)-s;return e<<12|n}})),gq=s((e=>{var t=tq(),n=1335,r=21522,i=t.getBCHDigit(n);e.getEncodedBits=function(e,a){let o=e.bit<<3|a,s=o<<10;for(;t.getBCHDigit(s)-i>=0;)s^=n<<t.getBCHDigit(s)-i;return(o<<10|s)^r}})),_q=s(((e,t)=>{var n=mq();function r(e){this.mode=n.NUMERIC,this.data=e.toString()}r.getBitsLength=function(e){return 10*Math.floor(e/3)+(e%3?e%3*3+1:0)},r.prototype.getLength=function(){return this.data.length},r.prototype.getBitsLength=function(){return r.getBitsLength(this.data.length)},r.prototype.write=function(e){let t,n,r;for(t=0;t+3<=this.data.length;t+=3)n=this.data.substr(t,3),r=parseInt(n,10),e.put(r,10);let i=this.data.length-t;i>0&&(n=this.data.substr(t),r=parseInt(n,10),e.put(r,i*3+1))},t.exports=r})),vq=s(((e,t)=>{var n=mq(),r=`0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ $%*+-./:`.split(``);function i(e){this.mode=n.ALPHANUMERIC,this.data=e}i.getBitsLength=function(e){return 11*Math.floor(e/2)+e%2*6},i.prototype.getLength=function(){return this.data.length},i.prototype.getBitsLength=function(){return i.getBitsLength(this.data.length)},i.prototype.write=function(e){let t=0;for(;t+2<=this.data.length;t+=2){let n=r.indexOf(this.data[t])*45;n+=r.indexOf(this.data[t+1]),e.put(n,11)}this.data.length%2&&e.put(r.indexOf(this.data[t]),6)},t.exports=i})),yq=s(((e,t)=>{var n=mq();function r(e){this.mode=n.BYTE,this.data=typeof e==`string`?new TextEncoder().encode(e):new Uint8Array(e)}r.getBitsLength=function(e){return e*8},r.prototype.getLength=function(){return this.data.length},r.prototype.getBitsLength=function(){return r.getBitsLength(this.data.length)},r.prototype.write=function(e){for(let t=0,n=this.data.length;t<n;t++)e.put(this.data[t],8)},t.exports=r})),bq=s(((e,t)=>{var n=mq(),r=tq();function i(e){this.mode=n.KANJI,this.data=e}i.getBitsLength=function(e){return e*13},i.prototype.getLength=function(){return this.data.length},i.prototype.getBitsLength=function(){return i.getBitsLength(this.data.length)},i.prototype.write=function(e){let t=0;for(;t<this.data.length;t++){let n=r.toSJIS(this.data[t]);if(n>=33088&&n<=40956)n-=33088;else if(n>=57408&&n<=60351)n-=49472;else throw Error(`Invalid SJIS character: `+this.data[t]+`
Make sure your charset is UTF-8`);n=(n>>>8&255)*192+(n&255),e.put(n,13)}},t.exports=i})),xq=s(((e,t)=>{var n={single_source_shortest_paths:function(e,t,r){var i={},a={};a[t]=0;var o=n.PriorityQueue.make();o.push(t,0);for(var s,c,l,u,d,f,p,m;!o.empty();)for(l in s=o.pop(),c=s.value,u=s.cost,d=e[c]||{})d.hasOwnProperty(l)&&(f=d[l],p=u+f,m=a[l],a[l]===void 0||m>p)&&(a[l]=p,o.push(l,p),i[l]=c);if(r!==void 0&&a[r]===void 0){var h=[`Could not find a path from `,t,` to `,r,`.`].join(``);throw Error(h)}return i},extract_shortest_path_from_predecessor_list:function(e,t){for(var n=[],r=t;r;)n.push(r),e[r],r=e[r];return n.reverse(),n},find_path:function(e,t,r){var i=n.single_source_shortest_paths(e,t,r);return n.extract_shortest_path_from_predecessor_list(i,r)},PriorityQueue:{make:function(e){var t=n.PriorityQueue,r={},i;for(i in e||={},t)t.hasOwnProperty(i)&&(r[i]=t[i]);return r.queue=[],r.sorter=e.sorter||t.default_sorter,r},default_sorter:function(e,t){return e.cost-t.cost},push:function(e,t){var n={value:e,cost:t};this.queue.push(n),this.queue.sort(this.sorter)},pop:function(){return this.queue.shift()},empty:function(){return this.queue.length===0}}};t!==void 0&&(t.exports=n)})),Sq=s((e=>{var t=mq(),n=_q(),r=vq(),i=yq(),a=bq(),o=pq(),s=tq(),c=xq();function l(e){return unescape(encodeURIComponent(e)).length}function u(e,t,n){let r=[],i;for(;(i=e.exec(n))!==null;)r.push({data:i[0],index:i.index,mode:t,length:i[0].length});return r}function d(e){let n=u(o.NUMERIC,t.NUMERIC,e),r=u(o.ALPHANUMERIC,t.ALPHANUMERIC,e),i,a;return s.isKanjiModeEnabled()?(i=u(o.BYTE,t.BYTE,e),a=u(o.KANJI,t.KANJI,e)):(i=u(o.BYTE_KANJI,t.BYTE,e),a=[]),n.concat(r,i,a).sort(function(e,t){return e.index-t.index}).map(function(e){return{data:e.data,mode:e.mode,length:e.length}})}function f(e,o){switch(o){case t.NUMERIC:return n.getBitsLength(e);case t.ALPHANUMERIC:return r.getBitsLength(e);case t.KANJI:return a.getBitsLength(e);case t.BYTE:return i.getBitsLength(e)}}function p(e){let n=[];for(let r=0;r<e.length;r++){let i=e[r];switch(i.mode){case t.NUMERIC:n.push([i,{data:i.data,mode:t.ALPHANUMERIC,length:i.length},{data:i.data,mode:t.BYTE,length:i.length}]);break;case t.ALPHANUMERIC:n.push([i,{data:i.data,mode:t.BYTE,length:i.length}]);break;case t.KANJI:n.push([i,{data:i.data,mode:t.BYTE,length:l(i.data)}]);break;case t.BYTE:n.push([{data:i.data,mode:t.BYTE,length:l(i.data)}])}}return n}function m(e,n){let r={},i={start:{}},a=[`start`];for(let o=0;o<e.length;o++){let s=e[o],c=[];for(let e=0;e<s.length;e++){let l=s[e],u=``+o+e;c.push(u),r[u]={node:l,lastCount:0},i[u]={};for(let e=0;e<a.length;e++){let o=a[e];r[o]&&r[o].node.mode===l.mode?(i[o][u]=f(r[o].lastCount+l.length,l.mode)-f(r[o].lastCount,l.mode),r[o].lastCount+=l.length):(r[o]&&(r[o].lastCount=l.length),i[o][u]=f(l.length,l.mode)+4+t.getCharCountIndicator(l.mode,n))}}a=c}for(let e=0;e<a.length;e++)i[a[e]].end=0;return{map:i,table:r}}function h(e,o){let c,l=t.getBestModeForData(e);if((c=t.from(o,l))!==t.BYTE&&c.bit<l.bit)throw Error(`"`+e+`" cannot be encoded with mode `+t.toString(c)+`.
 Suggested mode is: `+t.toString(l));switch(c===t.KANJI&&!s.isKanjiModeEnabled()&&(c=t.BYTE),c){case t.NUMERIC:return new n(e);case t.ALPHANUMERIC:return new r(e);case t.KANJI:return new a(e);case t.BYTE:return new i(e)}}e.fromArray=function(e){return e.reduce(function(e,t){return typeof t==`string`?e.push(h(t,null)):t.data&&e.push(h(t.data,t.mode)),e},[])},e.fromString=function(t,n){let r=m(p(d(t,s.isKanjiModeEnabled())),n),i=c.find_path(r.map,`start`,`end`),a=[];for(let e=1;e<i.length-1;e++)a.push(r.table[i[e]].node);return e.fromArray(a.reduce(function(e,t){let n=e.length-1>=0?e[e.length-1]:null;return n&&n.mode===t.mode?(e[e.length-1].data+=t.data,e):(e.push(t),e)},[]))},e.rawSplit=function(t){return e.fromArray(d(t,s.isKanjiModeEnabled()))}})),Cq=s((e=>{var t=tq(),n=nq(),r=rq(),i=iq(),a=aq(),o=oq(),s=sq(),c=cq(),l=dq(),u=hq(),d=gq(),f=mq(),p=Sq();function m(e,t){let n=e.size,r=o.getPositions(t);for(let t=0;t<r.length;t++){let i=r[t][0],a=r[t][1];for(let t=-1;t<=7;t++)if(!(i+t<=-1||n<=i+t))for(let r=-1;r<=7;r++)a+r<=-1||n<=a+r||(t>=0&&t<=6&&(r===0||r===6)||r>=0&&r<=6&&(t===0||t===6)||t>=2&&t<=4&&r>=2&&r<=4?e.set(i+t,a+r,!0,!0):e.set(i+t,a+r,!1,!0))}}function h(e){let t=e.size;for(let n=8;n<t-8;n++){let t=n%2==0;e.set(n,6,t,!0),e.set(6,n,t,!0)}}function g(e,t){let n=a.getPositions(t);for(let t=0;t<n.length;t++){let r=n[t][0],i=n[t][1];for(let t=-2;t<=2;t++)for(let n=-2;n<=2;n++)t===-2||t===2||n===-2||n===2||t===0&&n===0?e.set(r+t,i+n,!0,!0):e.set(r+t,i+n,!1,!0)}}function _(e,t){let n=e.size,r=u.getEncodedBits(t),i,a,o;for(let t=0;t<18;t++)i=Math.floor(t/3),a=t%3+n-8-3,o=(r>>t&1)==1,e.set(i,a,o,!0),e.set(a,i,o,!0)}function v(e,t,n){let r=e.size,i=d.getEncodedBits(t,n),a,o;for(a=0;a<15;a++)o=(i>>a&1)==1,a<6?e.set(a,8,o,!0):a<8?e.set(a+1,8,o,!0):e.set(r-15+a,8,o,!0),a<8?e.set(8,r-a-1,o,!0):a<9?e.set(8,15-a-1+1,o,!0):e.set(8,15-a-1,o,!0);e.set(r-8,8,1,!0)}function y(e,t){let n=e.size,r=-1,i=n-1,a=7,o=0;for(let s=n-1;s>0;s-=2)for(s===6&&s--;;){for(let n=0;n<2;n++)if(!e.isReserved(i,s-n)){let r=!1;o<t.length&&(r=(t[o]>>>a&1)==1),e.set(i,s-n,r),--a===-1&&(o++,a=7)}if((i+=r)<0||n<=i){i-=r,r=-r;break}}}function b(e,n,i){let a=new r;i.forEach(function(t){a.put(t.mode.bit,4),a.put(t.getLength(),f.getCharCountIndicator(t.mode,e)),t.write(a)});let o=(t.getSymbolTotalCodewords(e)-c.getTotalCodewordsCount(e,n))*8;for(a.getLengthInBits()+4<=o&&a.put(0,4);a.getLengthInBits()%8!=0;)a.putBit(0);let s=(o-a.getLengthInBits())/8;for(let e=0;e<s;e++)a.put(e%2?17:236,8);return x(a,e,n)}function x(e,n,r){let i=t.getSymbolTotalCodewords(n),a=i-c.getTotalCodewordsCount(n,r),o=c.getBlocksCount(n,r),s=o-i%o,u=Math.floor(i/o),d=Math.floor(a/o),f=d+1,p=u-d,m=new l(p),h=0,g=Array(o),_=Array(o),v=0,y=new Uint8Array(e.buffer);for(let e=0;e<o;e++){let t=e<s?d:f;g[e]=y.slice(h,h+t),_[e]=m.encode(g[e]),h+=t,v=Math.max(v,t)}let b=new Uint8Array(i),x=0,S,C;for(S=0;S<v;S++)for(C=0;C<o;C++)S<g[C].length&&(b[x++]=g[C][S]);for(S=0;S<p;S++)for(C=0;C<o;C++)b[x++]=_[C][S];return b}function S(e,n,r,a){let o;if(Array.isArray(e))o=p.fromArray(e);else if(typeof e==`string`){let t=n;if(!t){let n=p.rawSplit(e);t=u.getBestVersionForData(n,r)}o=p.fromString(e,t||40)}else throw Error(`Invalid data`);let c=u.getBestVersionForData(o,r);if(!c)throw Error(`The amount of data is too big to be stored in a QR Code`);if(!n)n=c;else if(n<c)throw Error(`
The chosen QR Code version cannot contain this amount of data.
Minimum version required to store current data is: `+c+`.
`);let l=b(n,r,o),d=new i(t.getSymbolSize(n));return m(d,n),h(d),g(d,n),v(d,r,0),n>=7&&_(d,n),y(d,l),isNaN(a)&&(a=s.getBestMask(d,v.bind(null,d,r))),s.applyMask(a,d),v(d,r,a),{modules:d,version:n,errorCorrectionLevel:r,maskPattern:a,segments:o}}e.create=function(e,r){if(e===void 0||e===``)throw Error(`No input text`);let i=n.M,a,o;return r!==void 0&&(i=n.from(r.errorCorrectionLevel,n.M),a=u.from(r.version),o=s.from(r.maskPattern),r.toSJISFunc&&t.setToSJISFunction(r.toSJISFunc)),S(e,a,i,o)}})),wq=s((e=>{function t(e){if(typeof e==`number`&&(e=e.toString()),typeof e!=`string`)throw Error(`Color should be defined as hex string`);let t=e.slice().replace(`#`,``).split(``);if(t.length<3||t.length===5||t.length>8)throw Error(`Invalid hex color: `+e);(t.length===3||t.length===4)&&(t=Array.prototype.concat.apply([],t.map(function(e){return[e,e]}))),t.length===6&&t.push(`F`,`F`);let n=parseInt(t.join(``),16);return{r:n>>24&255,g:n>>16&255,b:n>>8&255,a:n&255,hex:`#`+t.slice(0,6).join(``)}}e.getOptions=function(e){(e||={}).color||(e.color={});let n=e.margin===void 0||e.margin===null||e.margin<0?4:e.margin,r=e.width&&e.width>=21?e.width:void 0,i=e.scale||4;return{width:r,scale:r?4:i,margin:n,color:{dark:t(e.color.dark||`#000000ff`),light:t(e.color.light||`#ffffffff`)},type:e.type,rendererOpts:e.rendererOpts||{}}},e.getScale=function(e,t){return t.width&&t.width>=e+t.margin*2?t.width/(e+t.margin*2):t.scale},e.getImageWidth=function(t,n){let r=e.getScale(t,n);return Math.floor((t+n.margin*2)*r)},e.qrToImageData=function(t,n,r){let i=n.modules.size,a=n.modules.data,o=e.getScale(i,r),s=Math.floor((i+r.margin*2)*o),c=r.margin*o,l=[r.color.light,r.color.dark];for(let e=0;e<s;e++)for(let n=0;n<s;n++){let u=(e*s+n)*4,d=r.color.light;if(e>=c&&n>=c&&e<s-c&&n<s-c){let t=Math.floor((e-c)/o),r=Math.floor((n-c)/o);d=l[+!!a[t*i+r]]}t[u++]=d.r,t[u++]=d.g,t[u++]=d.b,t[u]=d.a}}})),Tq=s((e=>{var t=wq();e.render=function(e,n,r){let i=r,a=n;i!==void 0||n&&n.getContext||(i=n,n=void 0),n||(a=function(){try{return document.createElement(`canvas`)}catch{throw Error(`You need to specify a canvas element`)}}()),i=t.getOptions(i);let o=t.getImageWidth(e.modules.size,i),s=a.getContext(`2d`),c=s.createImageData(o,o);return t.qrToImageData(c.data,e,i),function(e,t,n){e.clearRect(0,0,t.width,t.height),t.style||={},t.height=n,t.width=n,t.style.height=n+`px`,t.style.width=n+`px`}(s,a,o),s.putImageData(c,0,0),a},e.renderToDataURL=function(t,n,r){let i=r;i!==void 0||n&&n.getContext||(i=n,n=void 0),i||={};let a=e.render(t,n,i),o=i.type||`image/png`,s=i.rendererOpts||{};return a.toDataURL(o,s.quality)}})),Eq=s((e=>{var t=wq();function n(e,t){let n=e.a/255,r=t+`="`+e.hex+`"`;return n<1?r+` `+t+`-opacity="`+n.toFixed(2).slice(1)+`"`:r}function r(e,t,n){let r=e+t;return n!==void 0&&(r+=` `+n),r}function i(e,t,n){let i=``,a=0,o=!1,s=0;for(let c=0;c<e.length;c++){let l=Math.floor(c%t),u=Math.floor(c/t);!l&&!o&&(o=!0),e[c]?(s++,c>0&&l>0&&e[c-1]||(i+=o?r(`M`,l+n,.5+u+n):r(`m`,a,0),a=0,o=!1),l+1<t&&e[c+1]||(i+=r(`h`,s),s=0)):a++}return i}e.render=function(e,r,a){let o=t.getOptions(r),s=e.modules.size,c=e.modules.data,l=s+o.margin*2,u=o.color.light.a?`<path `+n(o.color.light,`fill`)+` d="M0 0h`+l+`v`+l+`H0z"/>`:``,d=`<path `+n(o.color.dark,`stroke`)+` d="`+i(c,s,o.margin)+`"/>`,f=`viewBox="0 0 `+l+` `+l+`"`,p=`<svg xmlns="http://www.w3.org/2000/svg" `+(o.width?`width="`+o.width+`" height="`+o.width+`" `:``)+f+` shape-rendering="crispEdges">`+u+d+`</svg>
`;return typeof a==`function`&&a(null,p),p}})),eJ=s((e=>{var t=eq(),n=Cq(),r=Tq(),i=Eq();function a(e,r,i,a,o){let s=[].slice.call(arguments,1),c=s.length,l=typeof s[c-1]==`function`;if(!l&&!t())throw Error(`Callback required as last argument`);if(l){if(c<2)throw Error(`Too few arguments provided`);c===2?(o=i,i=r,r=a=void 0):c===3&&(r.getContext&&o===void 0?(o=a,a=void 0):(o=a,a=i,i=r,r=void 0))}else{if(c<1)throw Error(`Too few arguments provided`);return c===1?(i=r,r=a=void 0):c===2&&!r.getContext&&(a=i,i=r,r=void 0),new Promise(function(t,o){try{t(e(n.create(i,a),r,a))}catch(e){o(e)}})}try{let t=n.create(i,a);o(null,e(t,r,a))}catch(e){o(e)}}e.create=n.create,e.toCanvas=a.bind(null,r.render),e.toDataURL=a.bind(null,r.renderToDataURL),e.toString=a.bind(null,function(e,t,n){return i.render(e,n)})}));function tJ(){return rJ||=Array.from(crypto.getRandomValues(new Uint8Array(32)),e=>e.toString(16).padStart(2,`0`)).join(``),{"X-Spellshape":`iphone`,"X-Spellshape-Desk":rJ}}function nJ(e){return(/^\/studio(?:\/|$)/.test(location.pathname)?`/studio`:``)+`/__iphone/`+e}var rJ,iJ=o((()=>{rJ=``}));function aJ(){return uJ(crypto.getRandomValues(new Uint8Array(32))).replaceAll(`+`,`-`).replaceAll(`/`,`_`).slice(0,43)}function oJ(e){if(!/^[\w-]{43}$/.test(e))throw Error(`Scan the latest QR code on your computer.`);let t=crypto.subtle.importKey(`raw`,dJ(e.replaceAll(`-`,`+`).replaceAll(`_`,`/`)),`AES-GCM`,!1,[`encrypt`,`decrypt`]),n=(e,t,n)=>({name:`AES-GCM`,iv:e,additionalData:lJ.encode(`studio-v1/`+t+`/`+n)});return{async seal(e,r,i){let a=crypto.getRandomValues(new Uint8Array(12)),o=await crypto.subtle.encrypt(n(a,e,r),await t,lJ.encode(i));return`v1.`+uJ(a)+uJ(new Uint8Array(o))},async open(e,r,i){if(!i.startsWith(`v1.`))throw Error(`Refresh the studio and scan a new QR code.`);let a=dJ(i.slice(3)),o=await crypto.subtle.decrypt(n(a.slice(0,12),e,r),await t,a.slice(12));return new TextDecoder().decode(o)}}}function sJ(e){let t=e.split(` `);if(!e.startsWith(`a=candidate:`)||t[6]!==`typ`||t[7]!==`host`)return!1;let n=t[4];return/^[a-z0-9-]+\.local$/i.test(n)||/^\d{1,3}(\.\d{1,3}){3}$/.test(n)&&n.split(`.`).every(e=>Number(e)<=255)&&/^(10\.|192\.168\.|172\.(1[6-9]|2\d|3[01])\.)/.test(n)||/^(f[cd][0-9a-f]{2}|fe[89ab][0-9a-f]):[0-9a-f:]+$/i.test(n)}function cJ(e){if(!e.startsWith(`v=0`)||/^m=(?!video |application )/m.test(e)||(e.match(/^m=video /gm)??[]).length!==1)throw Error(`Expected one video track and no audio.`);return e.split(/\r?\n/).filter(e=>!e.startsWith(`a=candidate:`)||sJ(e)).join(`\r
`)}var lJ,uJ,dJ,fJ=o((()=>{lJ=new TextEncoder,uJ=e=>btoa(String.fromCharCode(...e)),dJ=e=>Uint8Array.from(atob(e),e=>e.charCodeAt(0))}));function pJ(e){let t=e.split(`.`);return t.length===4&&t.every(e=>/^(0|[1-9]\d{0,2})$/.test(e)&&Number(e)<=255)&&/^(?:10\.|172\.(?:1[6-9]|2\d|3[01])\.|192\.168\.)/.test(e)}function mJ(e,t){return pJ(t)?e.split(`\r
`).flatMap(e=>{let n=e.split(` `);return!e.startsWith(`a=candidate:`)||n[2]?.toLowerCase()!==`udp`||!n[4]?.endsWith(`.local`)||n[7]!==`host`?[e]:(n[0]=`a=candidate:lan`+n[0].slice(12,25),n[3]=String(Number(n[3])-256),n[4]=t,[e,n.join(` `)])}).join(`\r
`):e}function hJ(e,t){let n=new Set(e.split(`\r
`));return[...new Set(t.split(`\r
`))].filter(e=>{let t=e.split(` `);return!n.has(e)&&e.startsWith(`a=candidate:`)&&t[2]?.toLowerCase()===`udp`&&t[7]===`host`&&pJ(t[4]||``)}).map(e=>e.replace(`a=candidate:`,`a=candidate:lan`)).slice(0,12)}function gJ(e){return new Promise(t=>{let n=()=>{e.iceGatheringState===`complete`&&r()},r=()=>{clearTimeout(i),e.removeEventListener(`icegatheringstatechange`,n),t()},i=setTimeout(r,3500);e.addEventListener(`icegatheringstatechange`,n),n()})}var _J,vJ,yJ=o((()=>{fJ(),iJ(),_J=`Use the same local network, allow local access and start the phone camera again.`,vJ=class{studio;change;codec;owner=crypto.randomUUID().replaceAll(`-`,``);call;timer=0;limit=0;lost=0;closed=!1;active=!1;playing=!1;answered=!1;slow=0;lastHint=``;constructor(e,t,n){this.studio=e,this.change=t,this.codec=n,this.poll()}async signal(e,t,n){let r=()=>fetch(nJ(`pair`),{signal:AbortSignal.timeout(4500),method:`POST`,keepalive:e===`end`,headers:{"Content-Type":`application/json`,...tJ()},body:JSON.stringify({action:e,id:t,sdp:n,receiver:this.owner})}),i;for(let e=0;e<3;e++){try{if((i=await r()).status<500)break}catch{if(e===2||this.closed||this.playing)throw Error(`Network interrupted. Reopen Phone QR and try again.`)}if(this.closed||this.playing)throw Error(`Pairing finished.`);await new Promise(t=>setTimeout(t,450*(e+1)))}if(!i?.ok)throw Error(i?.status===409?`Another studio tab is paired.`:`The pairing link closed.`);return i.json()}async poll(){try{let e=await this.signal(`receive`);if(this.playing)return;if(this.closed){e.id&&this.signal(`end`,e.id).catch(()=>{});return}if(this.call&&e.id!==this.call.id)return this.close(`Phone disconnected.`);!this.call&&e.offer&&await this.connect(e.id,e.offer),!this.closed&&!this.playing&&(this.timer=window.setTimeout(()=>void this.poll(),this.call?850:document.hidden?5e3:1600))}catch(e){if(this.playing)return;this.close(e instanceof Error?e.message:_J)}}async connect(e,t){this.change(`connecting`);let n=new RTCPeerConnection({iceServers:[]}),r;this.call={id:e,pc:n},this.limit=window.setTimeout(()=>this.close(_J),6e4),n.oniceconnectionstatechange=()=>{this.closed||(clearTimeout(this.lost),n.iceConnectionState===`failed`&&this.close(_J),n.iceConnectionState===`disconnected`&&(this.lost=window.setTimeout(()=>this.close(_J),6e3)))},n.ondatachannel=({channel:e})=>{if(e.label!==`studio`||!this.call||this.call.channel)return e.close();this.call.channel=e,e.onclose=()=>this.close(`Phone disconnected.`),e.onopen=()=>this.guidance(this.studio.guidance),e.readyState===`open`&&this.guidance(this.studio.guidance)},n.ontrack=({track:e})=>{if(e.kind!==`video`||this.closed)return;e.onmute=()=>{clearTimeout(this.lost),this.lost=window.setTimeout(()=>this.close(`Phone video interrupted. Restart the phone camera.`),7e3)};let t=async()=>{if(clearTimeout(this.lost),!(this.closed||this.active)){this.active=!0;try{if(await this.studio.start(`Live`,``,{stream:new MediaStream([e]),disconnect:()=>this.close()}),this.closed)return;if(!this.studio.phone||!this.studio.ready)return this.close(`Could not start phone video.`);clearTimeout(this.limit),clearTimeout(this.timer),clearTimeout(this.slow),this.playing=!0,this.guidance(this.studio.guidance),this.change(`live`)}catch{this.close(`Could not start phone video.`)}}};e.onunmute=()=>void t(),e.muted||t()};try{r=cJ(await this.codec.open(e,`offer`,t))}catch{throw Error(`Could not verify the phone. Stop this link and scan a fresh code.`)}if(this.closed||(await n.setRemoteDescription({type:`offer`,sdp:r}),await n.setLocalDescription(await n.createAnswer()),await gJ(n),this.closed))return;let i=cJ(n.localDescription.sdp),a=await this.codec.seal(e,`answer`,i);this.closed||(await this.signal(`answer`,e,a),this.answered=!0,this.closed||this.playing||(this.slow=window.setTimeout(()=>{if(this.closed||this.playing||this.active)return;let t=cJ(n.localDescription.sdp),r=hJ(i,t);r.length?(this.change(`connecting`,`Trying another local connection…`),this.codec.seal(e,`wifi`,r.join(`\r
`)).then(t=>{if(!this.closed&&!this.playing)return this.signal(`wifi`,e,t)}).catch(()=>{})):/^a=candidate:\S+ \d+ udp \d+ \S+\.local /im.test(t)?this.change(`discovery`):this.change(`connecting`,`Still waiting for video. Keep the phone page open.`)},5500)))}async enableDiscovery(){let e=this.call;if(!e||!this.answered||this.closed||this.playing)return;let t=e.pc.localDescription?.sdp;if(!t)return;let n=new RTCPeerConnection({iceServers:[]});try{if((await navigator.mediaDevices.getUserMedia({video:!0,audio:!1})).getTracks().forEach(e=>e.stop()),this.closed||this.playing||(n.createDataChannel(`discovery`),await n.setLocalDescription(await n.createOffer()),await gJ(n),this.closed||this.playing))return;let r=[...new Set((n.localDescription?.sdp??``).split(`\r
`).filter(e=>e.startsWith(`a=candidate:`)&&e.includes(` typ host`)).map(e=>e.split(` `)[4]).filter(e=>e&&pJ(e)))].flatMap(e=>mJ(t,e).split(`\r
`).filter(e=>e.startsWith(`a=candidate:lan`))).slice(0,12);if(!r.length)return this.change(`discovery`,`Still connecting. Keep the phone page open and check local network access.`);let i=await this.codec.seal(e.id,`wifi`,r.join(`\r
`));if(this.closed||this.playing)return;await this.signal(`wifi`,e.id,i),!this.playing&&!this.closed&&this.change(`discovery`,`Trying the local network again…`)}catch{!this.closed&&!this.playing&&this.change(`discovery`,`Discovery unavailable. Allow camera and local network access or run on phone only.`)}finally{n.close()}}guidance(e){if(!this.playing||this.closed)return;let t=this.call?.channel;t?.readyState===`open`&&e!==this.lastHint&&t.bufferedAmount<4096&&(this.lastHint=e,t.send(e.slice(0,180)))}close(e=``){this.closed||(this.closed=!0,clearTimeout(this.timer),clearTimeout(this.limit),clearTimeout(this.slow),clearTimeout(this.lost),this.call&&(this.call.channel?.close(),this.call.pc.close(),this.signal(`end`,this.call.id).catch(()=>{})),this.active&&this.studio.phone&&(this.studio.stop(),this.studio.error=e),this.change(`closed`,e))}}}));function bJ(e,t){an(t,!0);let n=z(void 0),r=z(!1),i=z(`waiting`),a=z(``),o=z(!1),s=z(!1),c=``;async function l(){if(G(n)&&!G(s)){B(s,!0);try{await G(n).enableDiscovery()}finally{B(s,!1)}}}function u(){_&&p?.open&&!G(r)&&G(m).status===`ready`&&!G(n)&&B(n,new vJ(t.studio,(e,t=``)=>{B(i,e,!0),B(a,t,!0),(e===`discovery`||e===`closed`&&t)&&B(o,!0),e===`closed`&&(B(n,void 0),t&&p?.open&&(g=window.setTimeout(()=>b(),1200))),e===`live`&&(clearTimeout(g),p.close())},oJ(c)))}function d(){G(n)?.close()}function f(){d(),B(r,!G(r)),B(a,``),u()}bo(()=>{let e=t.studio.recorder.state===`recording`?`Recording on computer. `:``;G(n)?.guidance(e+(t.studio.paused?`Tracking paused on computer.`:t.studio.guidance))});let p,m=z({status:`loading`}),h=z(!1),g,_=!0,v=z(`Copy link`);async function y(){if(G(m).url){try{await navigator.clipboard.writeText(G(r)&&G(m).standaloneUrl?G(m).standaloneUrl:G(m).url),B(v,`Copied`)}catch{B(v,`Use QR code`)}setTimeout(()=>B(v,`Copy link`),2200)}}async function b(e=``){if(!(G(h)||!e&&G(i)===`live`)){clearTimeout(g),B(h,!0),e&&(B(o,!1),d(),B(r,!1),B(a,``),B(i,`waiting`));try{let n=await fetch(nJ(e),{method:e?`POST`:`GET`,cache:`no-store`,headers:tJ()});if(!n.ok)throw Error();let r=await n.json();if(t.studio.phone&&t.studio.ready&&!e)return;if(r.status===`ready`&&r.url){c&&G(m).url?.startsWith(r.url+`~`)||(c=aJ()),r.url+=`~`+c;let e=e=>xJ.toDataURL(e,{width:420,margin:4,errorCorrectionLevel:`M`});r.qr=G(m).url===r.url?G(m).qr:await e(r.url),r.standaloneUrl&&(r.standaloneQr=G(m).standaloneUrl===r.standaloneUrl?G(m).standaloneQr:await e(r.standaloneUrl))}else r.status===`off`&&(c=``);B(m,r),G(m).status===`ready`?u():d()}catch{if(!e&&G(m).status===`ready`)return;B(m,{status:`error`,error:`Cannot reach the pairing service. Check your connection and try again.`})}finally{B(h,!1),!p?.open&&G(i)!==`live`&&G(m).status===`ready`&&e===`start`&&b(`stop`),_&&p?.open&&G(i)!==`live`&&(G(m).status===`starting`&&(g=window.setTimeout(()=>b(),1e3)),G(m).status===`ready`&&G(m).expires&&(g=window.setTimeout(()=>b(`stop`),Math.max(0,G(m).expires-Date.now()))))}}}function x(){p.showModal(),B(a,``),G(i)!==`live`&&(G(m).status===`ready`&&G(m).expires&&G(m).expires>Date.now()?(u(),b()):b(`start`))}function S(){d(),c&&fetch(nJ(`stop`),{method:`POST`,headers:tJ(),keepalive:!0}).catch(()=>{})}eg(()=>{let e=new URLSearchParams(location.search);return(e.has(`phone`)||e.has(`iphone`))&&x(),window.addEventListener(`pagehide`,S),()=>{window.removeEventListener(`pagehide`,S),_=!1,d(),clearTimeout(g)}});var C=uY(),w=la(C),T=U(V(w)),E=U(T),D=e=>{J(e,SJ())};X(E,e=>{G(m).status===`ready`&&e(D)}),I(w);var O=U(w,2),k=V(O),A=V(k),j=H(A,!0),ee=U(A,2);dK(V(ee),{name:`close`,size:19}),I(ee),I(k);var M=U(k,2),te=V(M),ne=e=>{var n=aY(),c=la(n),u=e=>{var t=CJ();K(`click`,U(la(t),4),d),J(e,t)},p=e=>{var t=rY(),n=la(t),c=e=>{J(e,wJ())},u=_n(()=>G(m).url?.startsWith(`http://`));X(n,e=>{G(u)&&e(c)});var d=U(n,2),p=U(d,2),h=e=>{J(e,TJ())},g=e=>{var t=eY(),n=U(la(t),4),r=H(n,!0),o=U(n,2),s=e=>{var t=EJ(),n=H(t,!0);W(()=>Y(n,G(a))),J(e,t)};X(o,e=>{G(a)&&e(s)}),W(()=>Y(r,G(i)===`discovery`?`Phone found. Still trying to connect…`:G(i)===`connecting`?`Phone found. Connecting video…`:`Waiting for phone…`)),J(e,t)};X(p,e=>{G(r)?e(h):e(g,-1)});var _=U(p,2),v=U(V(_),4),y=e=>{var t=tY(),n=U(la(t),2),r=H(n,!0);W(()=>{n.disabled=G(s),Y(r,G(s)?`Checking…`:`Enable local discovery`)}),K(`click`,n,l),J(e,t)};X(v,e=>{G(i)===`discovery`&&!G(r)&&e(y)}),I(_);var b=U(_,2),x=e=>{var t=nY(),n=H(t,!0);W(()=>Y(n,G(r)?`Use phone as camera`:`Run on phone only`)),K(`click`,t,f),J(e,t)};X(b,e=>{G(m).standaloneQr&&e(x)}),W(()=>Z(d,`src`,G(r)?G(m).standaloneQr:G(m).qr)),ch(`open`,`toggle`,_,e=>B(o,e),()=>G(o)),J(e,t)};X(c,e=>{t.studio.phone&&G(i)===`live`?e(u):e(p,-1)});var g=U(c,2),_=V(g),x=V(_),S=e=>{J(e,dd(`Connected`))},C=e=>{var t=dd();W(e=>Y(t,`Until ${e??``}`),[()=>new Date(G(m).expires).toLocaleTimeString([],{hour:`2-digit`,minute:`2-digit`})]),J(e,t)};X(x,e=>{G(i)===`live`?e(S):e(C,-1)}),I(_);var w=U(_,2),T=e=>{var t=iY(),n=H(t,!0);W(()=>Y(n,G(v))),K(`click`,t,y),J(e,t)};X(w,e=>{G(i)!==`live`&&e(T)});var E=U(w,2);I(g),W(()=>E.disabled=G(h)),K(`click`,E,()=>b(`stop`)),J(e,n)},re=e=>{var t=sY(),n=la(t),r=H(n,!0),i=U(n,2),a=e=>{var t=oY();W(()=>t.disabled=G(h)),K(`click`,t,()=>b(`stop`)),J(e,t)};X(i,e=>{G(m).status===`starting`&&e(a)}),W(()=>Y(r,G(m).status===`starting`?`Creating a private QR code…`:`Checking the phone link…`)),J(e,t)},ie=e=>{var t=cY(),n=U(la(t),4),r=e=>{var t=EJ(),n=H(t,!0);W(()=>Y(n,G(m).error)),J(e,t)};X(n,e=>{G(m).error&&e(r)});var i=U(n,2),a=H(i,!0);W(()=>{i.disabled=G(h),Y(a,G(m).error?`Try again`:`Create QR code`)}),K(`click`,i,()=>b(`start`)),J(e,t)};X(te,e=>{G(m).status===`ready`&&G(m).qr?e(ne):G(m).status===`starting`||G(m).status===`loading`?e(re,1):e(ie,-1)}),I(M);var ae=U(M,2),oe=e=>{var t=lY();K(`click`,t,()=>p.close()),J(e,t)};X(ae,e=>{G(i)!==`live`&&e(oe)}),I(O),oh(O,e=>p=e,()=>p),W(()=>{Y(T,` ${t.studio.phone?`Phone live`:`Phone QR`} `),Y(j,G(r)?`Studio on your phone`:`Use phone as camera`)}),K(`click`,w,x),bu(`close`,O,function(){G(i)!==`live`&&(d(),clearTimeout(g),!G(h)&&G(m).status===`ready`&&b(`stop`))}),K(`click`,ee,()=>p.close()),J(e,C),on()}var xJ,SJ,CJ,wJ,TJ,EJ,eY,tY,nY,rY,iY,aY,oY,sY,cY,lY,uY,dY=o((()=>{E2(),t4(),Th(),tg(),xJ=u(eJ()),pK(),iJ(),fJ(),yJ(),SJ=q(`<span class="online svelte-d9a6ce" aria-label="Link active"></span>`),CJ=q(`<p class="connection svelte-d9a6ce">Phone camera connected</p> <p class="svelte-d9a6ce">Keep the camera page open. The video goes directly to this computer.</p> <button class="border">Disconnect camera</button>`,1),wJ=q(`<p class="warn svelte-d9a6ce">Local preview only. This code opens on this computer. For a phone, use the hosted HTTPS
            studio.</p>`),TJ=q(`<p class="svelte-d9a6ce">Scan to run the camera and 3D studio together on your phone.</p>`),EJ=q(`<p class="warn svelte-d9a6ce"> </p>`),eY=q(`<p class="svelte-d9a6ce">Use the same local network. Scan with your phone camera and open in Safari or Chrome. Tap <b>Start camera</b> and allow video.</p> <p class="note svelte-d9a6ce">Keep this code private. Video travels directly to this computer. Spellshape exchanges
            encrypted setup messages.</p> <p class="connection svelte-d9a6ce"> </p> <!>`,1),tY=q(`<p class="note svelte-d9a6ce">If your browser hides local addresses, try discovery. This briefly opens the computer
              camera with your permission, then stops it. No image is read or sent.</p> <button class="border"> </button>`,1),nY=q(`<button class="link switch svelte-d9a6ce"> </button>`),rY=q(`<!> <img alt="Scan to open the phone camera" width="244" height="244" class="svelte-d9a6ce"/> <!> <details class="svelte-d9a6ce"><summary class="svelte-d9a6ce">Connection help</summary> <p class="note svelte-d9a6ce">Allow local network access on both devices. Use a home network that allows devices to
            communicate. A wired computer on the same router works too. If devices are isolated, try Run
            on phone only.</p> <!></details> <!>`,1),iY=q(`<button class="link"> </button>`),aY=q(`<!> <div class="row end svelte-d9a6ce"><span class="lock"><!></span> <!> <button class="border">Stop link</button></div>`,1),oY=q(`<button class="border">Cancel</button>`),sY=q(`<p class="svelte-d9a6ce"> </p> <!>`,1),cY=q(`<p class="svelte-d9a6ce">Use your iPhone or Android rear camera to turn a drawing into a live 3D model on this computer.</p> <p class="note svelte-d9a6ce">The code lasts 15 minutes. The site introduces the devices. Video stays on your local network.
        Keep the code private.</p> <!> <button class="primary svelte-d9a6ce"> </button>`,1),lY=q(`<button class="link skip svelte-d9a6ce">Use studio without phone</button>`),uY=q(`<button class="iphone svelte-d9a6ce" aria-haspopup="dialog" title="Use your phone as a camera"><svg aria-hidden="true" viewBox="0 0 20 20" width="17" height="17" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round"><path d="M2 2h6v6H2zM12 2h6v6h-6zM2 12h6v6H2zM12 11v4h3v3h4m-2-7v2h2M11 18h1"></path></svg> <!></button> <dialog aria-labelledby="qr-heading" class="svelte-d9a6ce"><div class="row"><h2 id="qr-heading" class="svelte-d9a6ce"> </h2> <button class="icon" aria-label="Close Phone QR"><!></button></div> <div aria-live="polite"><!></div> <!></dialog>`,1),xu([`click`])}));function fY(e,t){an(t,!0);let n=_n(()=>t.s.obs?t.s.obs.rail:t.s.drawing?.rail),r=_n(()=>G(n)?bU(G(n),t.s.obs?.notes??t.s.drawing?.notes??[]):null),i=_n(()=>G(r)?.cuts??[]),a=_n(()=>[...G(r)?.labels??[]].map(e=>e.text)),o=_n(()=>{if(!G(n)||G(i).length<2)return 0;let e=0;for(let t=G(i)[0].i;t<G(i).at(-1).i;t++){let r=G(n).points[t],i=G(n).points[t+1];e+=Math.hypot(i[0]-r[0],i[1]-r[1])}return e*.01*t.study.a}),s=_n(()=>t.study.boards??0);function c(e,n=!1){t.s.adjust({study:{...t.study,boards:e}},n)}var l=vY(),u=V(l),d=H(U(V(u)),!0);I(u);var f=U(u,2);ep(f,21,()=>G(i),xf,(e,t)=>{var n=pY(),r=H(n,!0);W(e=>{Tp(n,1,e,`svelte-uq81c3`),Y(r,G(t).name??`?`)},[()=>df({paired:G(t).name&&G(a).includes(G(t).name)})]),J(e,n)},e=>{var t=mY(),r=H(t,!0);W(()=>Y(r,G(n)?`Cross the rail with two ticks`:`Waiting for the rail`)),J(e,t)}),I(f);var p=U(f,2),m=U(p,2),h=e=>{var n=_Y(),r=la(n),i=V(r),a=U(i,2);I(r);var o=U(r,2),l=e=>{var n=hY(),r=la(n),i=V(r),a=H(U(V(i)),!0);I(i);var o=U(i,2);dm(o),I(r),it(2),W(()=>{Y(a,G(s)),fm(o,G(s)),tm(o,`--value:`+100*(G(s)-12)/76+`%`)}),K(`input`,o,e=>c(e.currentTarget.valueAsNumber,!0)),K(`change`,o,()=>t.s.endEdit()),bu(`blur`,o,()=>t.s.endEdit()),J(e,n)},u=e=>{J(e,gY())};X(o,e=>{G(s)?e(l):e(u,-1)}),W(()=>{Z(i,`aria-pressed`,!G(s)),Z(a,`aria-pressed`,!!G(s))}),K(`click`,i,()=>c(0)),K(`click`,a,()=>c(G(s)||42)),J(e,n)};X(m,e=>{G(n)&&e(h)}),I(l),W(e=>{Y(d,e),p.open=t.s.source===`Live`&&!t.s.model},[()=>G(o)?G(o).toFixed(2)+` m`:`1:10`]),J(e,l),on()}var pY,mY,hY,gY,_Y,vY,yY=o((()=>{E2(),t4(),Th(),SU(),pY=q(`<span> </span>`),mY=q(`<small> </small>`),hY=q(`<label class="slider"><span class="row">Longitudinal planks<output> </output></span> <input type="range" aria-label="Longitudinal planks" min="12" max="88"/></label> <p class="svelte-uq81c3">Concept model. Width varies along the rail. Joints and bending limits are not calculated.</p>`,1),gY=q(`<p class="svelte-uq81c3">Write PLANKS in a clear space or select Timber to preview strips along the rail.</p>`),_Y=q(`<div class="mode svelte-uq81c3"><button class="svelte-uq81c3">Surface</button> <button class="svelte-uq81c3">Timber</button></div> <!>`,1),vY=q(`<div class="guide svelte-uq81c3"><div class="row"><strong>Rail & sections</strong><output> </output></div> <div class="stations svelte-uq81c3" data-testid="stations"></div> <details><summary class="svelte-uq81c3">How to draw</summary> <svg viewBox="0 0 240 122" role="img" aria-label="A curved rail with three crossings. Below are three separate profiles in a different order." class="svelte-uq81c3"><g fill="none" stroke="#262d39" stroke-width="1.8" stroke-linecap="round"><path d="M10 42 C90 45 140 14 230 30" stroke="#2461f7"></path><path d="M32 34v16M115 24v16M204 19v15"></path><path d="M11 85Q14 76 25 88Q33 94 58 83Q72 81 64 93L55 109H23Z"></path><rect x="97" y="83" width="42" height="27" rx="6"></rect><ellipse cx="200" cy="96" rx="24" ry="15"></ellipse></g><g fill="#2059d4" font-size="12" font-weight="600" text-anchor="middle"><text x="32" y="29">A</text><text x="115" y="19">B</text><text x="204" y="14">C</text><text x="38" y="74">B</text><text x="118" y="74">A</text><text x="200" y="74">C</text></g></svg> <ol class="svelte-uq81c3"><li class="svelte-uq81c3">Draw a smooth open curve in plan. Cross it 2–6 times. Make ticks about 14 mm long and leave 15 mm
        of rail beyond the outer ticks.</li> <li class="svelte-uq81c3">Write a separate A–F near each tick. Use upright capitals 6–8 mm tall.</li> <li class="svelte-uq81c3">Draw each closed profile separately. Repeat its letter just above it. Keep labels clear of lines.
        Use <b>Mark a label</b> for missed letters.</li></ol> <p class="svelte-uq81c3">Sections stand upright, perpendicular to the rail and aligned at the base. Draw a letter twice on
      the rail to reuse a section. For a straight loft, omit the rail and letters.</p> <p class="svelte-uq81c3">For timber, write PLANKS in a blank area. You can add two separate horizontal lines 15–45 mm long
      just below it. Their spacing at 1:10 suggests a plank count.</p></details> <!></div>`),xu([`click`,`input`,`change`])}));function bY(e,t){an(t,!0);let n=[{key:`interval`,label:`Contour interval`,min:.1,max:5,step:.1,unit:` m`},{key:`summit`,label:`Summit rounding`,min:0,max:1,step:.05,unit:`%`}],r=[{key:`storeys`,label:`Storeys`,min:1,max:80,step:1,unit:``},{key:`rise`,label:`Floor height`,min:2.5,max:6,step:.1,unit:` m`}],i=[[`plan`,`Plan`],[`front`,`Front`],[`side`,`Side`],[`bay`,`Bay`]];function a(e){return e.kind===`topography`?n.map(t=>({...t,v:e[t.key]})):e.kind===`tower`?[...r.map(t=>({...t,v:e[t.key]})),...e.facade===`off`?[]:[{key:`pitch`,label:`Bay width at base`,v:e.pitch??4,min:2,max:10,step:.1,unit:` m`},{key:`reveal`,label:`Reveal depth`,v:e.reveal??30,min:5,max:100,step:5,unit:` cm`}]]:[`a`,`b`].map(t=>({...nx[e.kind][t],key:t,v:e[t]}))}let o=_n(()=>a(t.study)),s=_n(()=>t.study.kind===`tower`?t.study:null),c=_n(()=>(t.s.drawing?.loops??[]).filter(e=>!e.parentId));var l=sX(),u=la(l),d=e=>{fY(e,{get study(){return t.study},get s(){return t.s}})};X(u,e=>{t.study.kind===`loft`&&e(d)});var f=U(u,2),p=V(f),m=H(p,!0),h=H(U(p),!0);I(f);var _=U(f,2);ep(_,17,()=>G(o),xf,(e,n)=>{var r=SY(),i=la(r),a=e=>{var t=xY(),n=H(U(V(t)));I(t),W(e=>Y(n,`${e??``} m`),[()=>(G(s).storeys*G(s).rise).toFixed(1)]),J(e,t)};X(i,e=>{G(s)&&G(n).key===`pitch`&&e(a)});var o=U(i,2),c=V(o),l=V(c,!0),u=H(U(l));I(c);var d=U(c,2);dm(d),I(o),W(e=>{Y(l,G(n).label),Y(u,`${e??``}${G(n).unit??``}`),Z(d,`aria-label`,G(n).label),Z(d,`min`,G(n).min),Z(d,`max`,G(n).max),Z(d,`step`,G(n).step),fm(d,G(n).v),tm(d,`--value:`+100*(G(n).v-G(n).min)/(G(n).max-G(n).min)+`%`)},[()=>G(n).key===`summit`?Math.round(G(n).v*100):G(n).v.toFixed(G(n).step>=1?0:1)]),K(`input`,d,e=>t.s.adjust({study:{...t.study,[G(n).key]:e.currentTarget.valueAsNumber}},!0)),K(`change`,d,()=>t.s.endEdit()),bu(`blur`,d,()=>t.s.endEdit()),J(e,r)});var v=U(_,2),y=e=>{var n=tX(),r=la(n),a=e=>{var t=xY(),n=H(U(V(t)));I(t),W(e=>Y(n,`${e??``} m`),[()=>(G(s).storeys*G(s).rise).toFixed(1)]),J(e,t)};X(r,e=>{G(s).facade===`off`&&e(a)});var o=U(r,2),l=U(V(o)),u=V(l);u.value=u.__value=`auto`;var d=U(u);d.value=d.__value=`grid`;var f=U(d);f.value=f.__value=`off`,I(l);var p;om(l),I(o);var m=U(o,2),h=V(m),_=e=>{J(e,dd(`Rectangular windows follow the slabs.`))},v=e=>{J(e,dd(`Switch to
      From sketch to use a window drawing.`))},y=e=>{J(e,dd(`Draw a separate window and write FACADE above it, or
      draw a window inside the elevation.`))};X(h,e=>{G(s).facade===`grid`?e(_):G(s).facade===`off`?e(v,1):e(y,-1)});var b=U(h,2),x=e=>{var n=dd();W(()=>Y(n,`${t.s.model.mesh.facade.bays??``} bays per floor.`)),J(e,n)};X(b,e=>{t.s.model?.mesh.facade&&e(x)}),I(m);var S=U(m,2),C=e=>{var n=EY();ep(U(la(n),2),17,()=>i,xf,(e,n)=>{var r=_n(()=>g(G(n),2));let i=()=>G(r)[0],a=()=>G(r)[1];var o=fd(),l=la(o),u=e=>{var n=TY(),r=V(n),o=U(r),l=V(o),u=e=>{var t=CY();t.value=t.__value=``,J(e,t)};X(l,e=>{G(s)[i()]||e(u)}),ep(U(l),17,()=>G(c),xf,(e,t)=>{var n=wY(),r=H(n),a={};W(()=>{n.disabled=i()!==`plan`&&!G(s)[i()]&&G(t).id===G(s).plan,Y(r,`${G(t).id??``} · ${G(t).id===G(s).plan?`Plan`:G(t).id===G(s).front?`Front`:G(t).id===G(s).bay?`Bay`:G(t).id===G(s).side?`Side`:`Unused`}`),a!==(a=G(t).id)&&(n.value=(n.__value=a)??``)}),J(e,n)}),I(o);var d;om(o),I(n),W(()=>{Y(r,`${a()??``} `),Z(o,`aria-label`,a()+` drawing`),d!==(d=G(s)[i()]??``)&&(o.value=(o.__value=d)??``,am(o,d))}),K(`change`,o,e=>t.s.adjust({study:dx(G(s),i(),e.currentTarget.value)})),J(e,n)};X(l,e=>{(G(s)[i()]||i()!==`plan`)&&e(u)}),J(e,o)}),J(e,n)};X(S,e=>{G(c).length>1&&e(C)});var w=U(S,2),T=H(w),E=U(w,2),D=e=>{J(e,eX())};X(E,e=>{t.s.model?.mesh.exposed&&e(D)}),W(()=>{p!==(p=G(s).facade??`auto`)&&(l.value=(l.__value=p)??``,am(l,p)),Y(T,`${G(s).front?`Front controls width and X shift.`:`Width follows the plan.`}
    ${G(s).side?`Side controls depth and Y shift.`:`Depth stays as drawn in plan.`}`)}),K(`change`,l,e=>t.s.adjust({study:{...G(s),facade:e.currentTarget.value}})),J(e,n)},b=e=>{var n=fd(),r=la(n),i=e=>{J(e,nX())},a=e=>{var n=oX(),r=la(n),i=H(r,!0),a=U(r,2),o=e=>{J(e,rX())};X(a,e=>{t.study.kind===`structures`&&e(o)});var s=U(a,2),c=e=>{J(e,iX())};X(s,e=>{t.study.kind===`algorithm`&&e(c)});var l=U(s,2),u=e=>{J(e,aX())};X(l,e=>{t.study.kind===`urban`&&e(u)}),W(()=>Y(i,nx[t.study.kind].hint)),J(e,n)};X(r,e=>{t.study.kind===`topography`?e(i):t.study.kind!==`tower`&&t.study.kind!==`loft`&&e(a,1)}),J(e,n)};X(v,e=>{G(s)?e(y):e(b,-1)}),W(e=>{Y(m,t.study.kind===`tower`?`Plan scale`:`Drawing scale`),Y(h,e)},[()=>t.study.kind===`tower`?`1:500`:`1:`+tx(t.study.kind)]),J(e,l),on()}var xY,SY,CY,wY,TY,EY,eX,tX,nX,rX,iX,aX,oX,sX,cX=o((()=>{E2(),t4(),Th(),yY(),rx(),hx(),xY=q(`<div class="row study-label svelte-15ae6bh">Total height <output> </output></div>`),SY=q(`<!> <label class="slider"><span class="row"> <output> </output></span> <input type="range"/></label>`,1),CY=q(`<option disabled="">None</option>`),wY=q(`<option> </option>`),TY=q(`<label class="row role svelte-15ae6bh"> <select class="svelte-15ae6bh"><!><!></select></label>`),EY=q(`<div class="detail">Drawing roles</div> <!>`,1),eX=q(`<p class="explain warning svelte-15ae6bh">The fixed core extends beyond a floor edge.</p>`),tX=q(`<!> <label class="row role svelte-15ae6bh">Façade <select aria-label="Façade" class="svelte-15ae6bh"><option>From sketch</option><option>Regular grid</option><option>Slabs only</option></select></label> <p class="explain svelte-15ae6bh"><!> <!></p> <!> <p class="explain svelte-15ae6bh"> </p> <!>`,1),nX=q(`<p class="explain svelte-15ae6bh">Outer contours start at 0 m. Each nested line adds one interval.</p>`),rX=q(`<p class="explain svelte-15ae6bh">Longer arrows pull harder. This is a conceptual cable model only.</p>`),iX=q(`<p class="explain svelte-15ae6bh">Uses area ratio and principal direction. Use elongated shapes. Scale is limited to 8–300%.</p>`),aX=q(`<p class="explain svelte-15ae6bh">Each storey is 3.2 m high. Use rings instead of handwritten numbers.</p>`),oX=q(`<p class="explain svelte-15ae6bh"> </p> <!> <!> <!>`,1),sX=q(`<!> <div class="study-label row svelte-15ae6bh"><span> </span><output> </output></div> <!> <!>`,1),xu([`input`,`change`])})),lX,uX=o((()=>{lX=new URL(`assets/Spellshape-A4.Q2zom8OU.pdf`,import.meta.url).href}));function dX(e,t){an(t,!0);let n=e=>{var t=pX();ep(t,21,()=>Object.entries(fx),xf,(e,t)=>{var n=_n(()=>g(G(t),2));let r=()=>G(n)[0],i=()=>G(n)[1];var a=fX(),o=H(a,!0),s={};W(()=>{Y(o,i()),s!==(s=r())&&(a.value=(a.__value=s)??``)}),J(e,a)}),I(t);var n;om(t),W(()=>{n!==(n=r().environment)&&(t.value=(t.__value=n)??``,am(t,n))}),K(`change`,t,e=>r().selectEnvironment(e.currentTarget.value)),J(e,t)},r=yh(t,`s`,7),i=location.pathname.replace(/\/$/,``),a,o,s,c,l=z(!1),u=z(!1),d=z(!0),f=z(!1),p=z(!1),m=z(!0),h=z(!1),_=_n(()=>r().model),v=_n(()=>G(_)?.mesh),y=_n(()=>r().parameters),b=_n(()=>G(y).timber),x=_n(()=>G(_)?G(_).parameters.study?.kind??`pavilion`:r().environment),S=z(!1);bo(()=>{G(y).timber||B(S,!1),r().view?.inspectRods(G(S))});let C=_n(()=>r().source===`Live`||r().source===`Example`),w=[{label:`Edge height`,id:`edgeHeightM`,max:6,step:.1,unit:`m`},{label:`Inflation`,id:`inflationPerM`,max:.8,step:.01,unit:`m⁻¹`}],T=[{id:`pitch`,label:`Contour spacing`,min:.11,max:.35,step:.001}],E=[{id:`pitch`,label:`Plank spacing`,min:.28,max:.9,step:.02},{id:`angle`,label:`Direction`,min:-90,max:90,step:1}];function D(e,t=!1){e.pattern&&G(y).timber&&G(y).timber.pattern===`contours`!=(e.pattern===`contours`)&&(e.pitch=e.pattern===`contours`?.139:.46),r().adjust({timber:{...sR,...G(y).timber,...e}},t)}let O=[[`Coarse`,.5],[`Standard`,.3],[`Fine`,.18]];eg(()=>{let e=matchMedia(`(max-width: 900px)`),t=()=>{B(u,e.matches,!0),B(m,!G(u))};t(),e.addEventListener(`change`,t),B(d,window.isSecureContext,!0),B(l,!location.pathname.startsWith(`/join/`)&&!new URLSearchParams(location.search).has(`rear`)&&(location.pathname.startsWith(`/studio`)||[`localhost`,`127.0.0.1`,`[::1]`].includes(location.hostname)),!0);let n=G(d)&&(location.pathname.startsWith(`/join/`)||new URLSearchParams(location.search).get(`rear`)===`1`);return r().init(a,o,n),document.getElementById(`studio-boot`)?.remove(),()=>{e.removeEventListener(`change`,t),r().dispose()}});var k=SZ();bu(`keydown`,co,e=>{e.key===`Escape`&&(B(p,!1),B(h,!1))});var A=la(k),j=V(A),ee=V(j),M=V(ee),te=U(M,2);I(ee);var ne=U(ee,4),re=V(ne),ie=e=>{n(e)},ae=e=>{var t=dd();W(()=>Y(t,r().title)),J(e,t)};X(re,e=>{G(u)?e(ae,-1):e(ie)}),I(ne),I(j);var oe=U(j,2),se=e=>{bJ(e,{get studio(){return r()}})};X(oe,e=>{G(l)&&e(se)});var ce=U(oe,2),le=e=>{var t=mX();dK(V(t),{name:`open`}),it(),I(t),W(()=>Z(t,`aria-expanded`,G(f))),K(`click`,t,()=>B(f,!G(f))),J(e,t)};X(ce,e=>{G(u)&&e(le)});var ue=U(ce,2),de=V(ue);dK(V(de),{name:`print`}),it(),I(de);var fe=U(de,2);dK(V(fe),{name:`open`}),it(),I(fe);var pe=U(fe,2);oh(pe,e=>s=e,()=>s);var me=U(pe,2);dK(V(me),{name:`save`}),it(),I(me);var he=U(me,2);dK(V(he),{name:`download`}),it(),I(he),I(ue),I(A);var ge=U(A,2);oh(ge,e=>c=e,()=>c);var _e=U(ge,2),ve=V(_e),ye=V(ve);oh(ye,e=>a=e,()=>a);var be=U(ye,2),xe=e=>{var t=hX(),n=V(t),i=H(n,!0),a=H(U(n,2),!0);I(t),W(()=>{Y(i,r().failure?`Check the sketch`:r().source===`Preview`?`Reading sketch…`:r().source===`Stopped`?G(y).study?r().title:`Paper to pavilion`:r().source===`Live`&&!r().obs?.locked?`Looking for the A4 sheet`:r().busy?`Building model…`:G(y).study?.kind===`loft`?`Reading rail & sections`:r().obs?.paths.length&&!r().obs.reason?`Checking the outline`:`Waiting for a closed outline`),Y(a,r().failure||(r().source===`Live`||r().source===`Photo`?r().guidance:r().instructions))}),J(e,t)};X(be,e=>{G(_)||e(xe)}),I(ve);var Se=U(ve,2),Ce=V(Se),we=V(Ce),Te=H(we,!0),N=U(we,2),Ee=V(N),et=e=>{var t=gX();dK(V(t),{name:`eye`}),I(t),W(()=>Z(t,`aria-pressed`,r().overlay)),K(`click`,t,()=>{r().overlay=!r().overlay,r().redraw()}),J(e,t)};X(Ee,e=>{r().obs&&e(et)});var tt=U(Ee,2),P=V(tt);{let e=_n(()=>G(p)?`collapse`:`expand`);dK(P,{get name(){return G(e)}})}I(tt),I(N),I(Ce);var nt=U(Ce,2),F=V(nt);oh(F,e=>o=e,()=>o);var rt=U(F,2),at=e=>{var t=_X(),n=H(t);W(e=>Y(n,`A4 landscape · ${e??``}`),[()=>`1:`+tx(r().environment)]),J(e,t)};X(rt,e=>{!r().obs&&!G(_)&&e(at)}),I(nt);var ot=U(nt,2),L=e=>{var t=yX(),n=V(t),i=H(n,!0),a=U(n,2);ep(a,20,()=>[`Paper`,`Raw`,`Ink`],xf,(e,t)=>{var n=vX(),i=H(n,!0);W(()=>{Z(n,`aria-pressed`,r().layer===t),Y(i,t)}),K(`click`,n,()=>{r().layer=t,r().redraw()}),J(e,n)}),I(a),I(t),W(()=>{Tp(n,1,df([`lock`,{warn:!r().obs.locked}])),Y(i,r().obs.locked?`Aligned`:`Searching · `+r().obs.markers.length+` marks`)}),J(e,t)};X(ot,e=>{r().obs&&e(L)});var st=U(ot,2),ct=H(st,!0),lt=U(st,2),ut=e=>{vG(e,{get s(){return r()}})};X(lt,e=>{!r().obs?.locked||r().source!==`Live`&&r().source!==`Photo`||G(y).study&&G(y).study.kind!==`tower`&&G(y).study.kind!==`loft`||e(ut)});var dt=U(lt,2),ft=e=>{var t=bX();K(`click`,t,()=>r().adjust({})),J(e,t)};X(dt,e=>{r().failure&&e(ft)});var pt=U(dt,2),mt=e=>{var t=xX();K(`click`,t,()=>r().read()),J(e,t)};X(pt,e=>{r().resetGuard&&e(mt)});var ht=U(pt,2),gt=e=>{var t=SX();K(`click`,t,()=>r().stop()),J(e,t)};X(ht,e=>{r().source===`Live`&&!r().ready&&e(gt)});var _t=U(ht,2),vt=e=>{var t=CX();ep(t,21,()=>r().devices,xf,(e,t,n)=>{var r=fX(),i=H(r,!0),a={};W(()=>{Y(i,G(t).label||`Camera `+(n+1)),a!==(a=G(t).deviceId)&&(r.value=(r.__value=a)??``)}),J(e,r)}),I(t),om(t),K(`change`,t,e=>r().start(`Live`,e.currentTarget.value)),sm(t,()=>r().device,e=>r().device=e),J(e,t)};X(_t,e=>{r().source===`Live`&&r().devices.length&&e(vt)});var yt=U(_t,2),bt=e=>{var t=nZ(),n=la(t),i=e=>{var t=wX();W(()=>{Z(t,`max`,r().sequence.length),fm(t,r().index)}),J(e,t)};X(n,e=>{r().source===`Example`&&e(i)});var a=U(n,2),o=V(a),s=e=>{var t=TX();dK(V(t),{name:`restart`}),it(),I(t),K(`click`,t,()=>r().start(`Example`)),J(e,t)},c=e=>{var t=EX(),n=V(t);{let e=_n(()=>r().paused?`play`:`pause`);dK(n,{get name(){return G(e)}})}var i=U(n,1,!0);I(t),W(()=>Y(i,r().paused?`Resume`:`Pause`)),K(`click`,t,()=>r().paused?r().resume():r().pause()),J(e,t)};X(o,e=>{r().complete?e(s):e(c,-1)});var l=U(o,2),u=e=>{var t=eZ(),n=la(t);dK(V(n),{name:`step`}),it(),I(n);var i=U(n,2);dK(V(i),{name:`restart`}),I(i),W(()=>n.disabled=!r().paused),K(`click`,n,()=>r().resume(!0)),K(`click`,i,()=>r().start(`Example`)),J(e,t)};X(l,e=>{r().source===`Example`&&!r().complete&&e(u)});var d=U(l,2),f=e=>{var t=tZ();W(()=>t.disabled=r().busy||!r().obs?.locked||!!r().obs.reason||!r().obs.paths.length||!r().reason),K(`click`,t,()=>r().captureOutline()),J(e,t)};X(d,e=>{r().source===`Live`&&!r().resetGuard&&e(f)});var p=U(d,2);dK(V(p),{name:`stop`}),it(),I(p),I(a),K(`click`,p,()=>r().stop()),J(e,t)};X(yt,e=>{G(C)&&r().ready&&e(bt)});var xt=U(yt,2),St=e=>{mK(e,{get studio(){return r()}})};X(xt,e=>{(r().source===`Live`&&r().ready||r().recorder.state!==`idle`)&&e(St)});var Ct=U(xt,2),wt=e=>{J(e,rZ())};X(Ct,e=>{!G(d)&&r().source===`Preview`&&e(wt)});var Tt=U(Ct,2),Et=V(Tt),en=e=>{var t=iZ(),n=V(t);dK(n,{name:`camera`,size:18});var i=U(n);I(t),W(()=>Y(i,` ${G(u)?`Live camera`:`Use camera`}`)),K(`click`,t,()=>r().start(`Live`)),J(e,t)};X(Et,e=>{r().source!==`Live`&&G(d)&&e(en)});var tn=U(Et,2),nn=e=>{var t=EX(),n=V(t),i=e=>{dK(e,{name:`camera`})};X(n,e=>{G(d)||e(i)});var a=U(n,1,!0);I(t),W(()=>{Tp(t,1,df(G(d)?`border`:`primary`)),Y(a,r().source===`Photo`?`Retake photo`:G(u)||!G(d)?`Take photo`:`Open photo`)}),K(`click`,t,()=>c.click()),J(e,t)};X(tn,e=>{r().source!==`Live`&&e(nn)});var rn=U(tn,2),sn=e=>{var t=aZ();dK(V(t),{name:`play`}),it(),I(t),K(`click`,t,()=>r().start(`Example`)),J(e,t)};X(rn,e=>{r().source===`Example`||G(u)&&G(d)&&r().source!==`Live`||e(sn)}),I(Tt),I(Se);var cn=U(Se,2),ln=V(cn),un=U(V(ln));{let e=_n(()=>G(m)?`minus`:`plus`);dK(un,{get name(){return G(e)}})}I(ln);var R=U(ln,2),dn=e=>{var t=hZ(),i=la(t),a=e=>{n(e)};X(i,e=>{G(u)&&e(a)});var o=U(i,2),s=e=>{CG(e,{get s(){return r()}})};X(o,e=>{G(y).study&&G(y).study.kind!==`tower`||e(s)});var c=U(o,2),l=e=>{bY(e,{get s(){return r()},get study(){return G(y).study}})},d=e=>{var t=fZ(),n=la(t),i=V(n),a=U(i,2);I(n);var o=U(n,2);ep(o,17,()=>w,xf,(e,t)=>{var n=oZ(),i=V(n),a=V(i),o=H(U(a),!0);I(i);var s=U(i,2);dm(s),I(n),W((e,n,r)=>{Y(a,`${e??``} `),Y(o,n),s.disabled=r,Z(s,`max`,G(t).max),Z(s,`step`,G(t).step),fm(s,G(y)[G(t).id]),Z(s,`aria-label`,G(t).label),tm(s,`--value:`+G(y)[G(t).id]/G(t).max*100+`%`)},[()=>G(t).id===`edgeHeightM`&&G(y).assignments?.some(e=>e.role===`section`)?`Edge from section`:G(t).label,()=>G(t).id===`edgeHeightM`&&G(y).assignments?.some(e=>e.role===`section`)?`1:100`:G(y)[G(t).id].toFixed(G(t).step===.1?1:2)+` `+G(t).unit,()=>G(t).id===`edgeHeightM`&&G(y).assignments?.some(e=>e.role===`section`)]),K(`input`,s,e=>r().adjust({[G(t).id]:e.currentTarget.valueAsNumber},!0)),K(`change`,s,()=>r().endEdit()),bu(`blur`,s,()=>r().endEdit()),J(e,n)});var s=U(o,2),c=e=>{var t=dZ(),n=V(t),i=V(n),a=H(i,!0),o=U(i,2),s=e=>{var t=sZ(),n=H(t,!0);W(()=>Y(n,G(v).assembly.contours?G(v).assembly.contours+` loops`:G(v).assembly.planks+` planks`)),J(e,t)};X(o,e=>{G(v)?.assembly&&e(s)}),I(n);var c=U(n,2);ep(c,20,()=>[`contours`,`single`,`crossed`],xf,(e,t)=>{var n=vX(),r=H(n,!0);W(()=>{Z(n,`aria-pressed`,G(b).pattern===t),Y(r,t===`contours`?`Contours`:t===`single`?`Single`:`Crossed`)}),K(`click`,n,()=>D({pattern:t})),J(e,n)}),I(c);var l=U(c,2);ep(l,17,()=>G(b).pattern===`contours`?T:E,xf,(e,t)=>{var n=cZ(),i=V(n),a=V(i,!0),o=H(U(a),!0);I(i);var s=U(i,2);dm(s),I(n),W(e=>{Y(a,G(t).label),Y(o,e),Z(s,`aria-label`,G(t).label),Z(s,`min`,G(t).min),Z(s,`max`,G(t).max),Z(s,`step`,G(t).step),fm(s,G(b)[G(t).id]),tm(s,`--value:`+100*(G(b)[G(t).id]-G(t).min)/(G(t).max-G(t).min)+`%`)},[()=>G(t).id===`pitch`?Math.round(G(b).pitch*1e3)+` mm`:G(b).angle+`°`]),K(`input`,s,e=>D({[G(t).id]:e.currentTarget.valueAsNumber},!0)),K(`change`,s,()=>r().endEdit()),bu(`blur`,s,()=>r().endEdit()),J(e,n)});var u=U(l,2),d=V(u),f=H(U(V(d)));I(d);var p=U(d,2);dm(p),I(u);var m=U(u,2),h=e=>{var t=uZ(),n=la(t),r=V(n);dK(V(r),{name:`eye`}),it(),I(r);var i=H(U(r));I(n);var a=U(n,2),o=e=>{var t=lZ(),n=H(t);W(()=>Y(n,`${G(v).assembly.groups===1?`One connected group`:G(v).assembly.groups+` separate groups`} · Concept joints`)),J(e,t)};X(a,e=>{G(S)&&e(o)}),W(()=>{Z(n,`aria-pressed`,G(S)),Y(i,`${G(v).assembly.rods??``} × Ø${G(b).rodMm??24??``} mm`)}),K(`click`,n,()=>B(S,!G(S))),J(e,t)};X(m,e=>{G(v)?.assembly&&e(h)});var g=U(m,2),_=V(g),y=H(_,!0),x=U(_,2);dK(V(x),{name:`play`}),it(),I(x),I(g),I(t),W(()=>{Y(a,G(b).pattern===`contours`?`Surface offsets`:`Geodesic layout`),Y(f,`${G(b).rodMm??24??``} mm`),fm(p,G(b).rodMm??24),tm(p,`--value:`+100*((G(b).rodMm??24)-6)/42+`%`),Y(y,G(b).pattern===`contours`?`4 × 15.7 × 104 mm`:`140 × 52 mm`),x.disabled=!G(v)?.assembly}),K(`input`,p,e=>D({rodMm:e.currentTarget.valueAsNumber},!0)),K(`change`,p,()=>r().endEdit()),bu(`blur`,p,()=>r().endEdit()),K(`click`,x,()=>{r().recorder.active?.event(`assemble`),r().view?.assemble()}),J(e,t)};X(s,e=>{G(b)&&e(c)}),W(()=>{Z(i,`aria-pressed`,!G(y).timber),Z(a,`aria-pressed`,!!G(y).timber)}),K(`click`,i,()=>r().adjust({timber:void 0})),K(`click`,a,()=>{G(y).timber||D({})}),J(e,t)};X(c,e=>{G(y).study?e(l):e(d,-1)});var f=U(c,2),p=e=>{var t=pZ(),n=U(la(t),2);ep(n,21,()=>O,xf,(e,t)=>{var n=_n(()=>g(G(t),2));let i=()=>G(n)[0],a=()=>G(n)[1];var o=vX(),s=H(o,!0);W(()=>{Z(o,`aria-pressed`,G(y).spacingM===a()),Y(s,i())}),K(`click`,o,()=>r().adjust({spacingM:a()})),J(e,o)}),I(n),J(e,t)};X(f,e=>{G(y).study&&G(y).study.kind!==`topography`||e(p)});var m=U(f,2),h=V(m);dK(V(h),{name:`mesh`}),it(),I(h);var x=U(h);dm(x),I(m);var C=U(m,2),k=V(C);dK(V(k),{name:`sheet`}),it(),I(k);var A=U(k);dm(A),I(C);var j=U(C,2),ee=e=>{var t=mZ();dK(V(t),{name:`fit`}),it(),I(t),W(()=>t.disabled=!G(_)),K(`click`,t,()=>r().view?.fitSheet()),J(e,t)};X(j,e=>{r().showPaper&&e(ee)});var M=U(j,2);W(()=>{pm(x,r().wire),pm(A,r().showPaper)}),K(`change`,x,()=>r().toggleWire()),K(`change`,A,()=>r().togglePaper()),K(`click`,M,()=>{r().restore(),r().wire&&r().toggleWire(),r().showPaper||r().togglePaper()}),J(e,t)};X(R,e=>{G(m)&&e(dn)}),I(cn);var fn=U(cn,2),pn=V(fn);dK(V(pn),{name:`undo`}),it(),I(pn);var mn=U(pn,2);dK(V(mn),{name:`restart`}),it(),I(mn);var hn=U(mn,4);dK(V(hn),{name:`fit`}),it(),I(hn);var gn=U(hn,2);dK(V(gn),{name:`top`}),it(),I(gn),I(fn);var vn=U(fn,4),yn=e=>{var t=bZ(),n=V(t),i=U(V(n),2);dK(V(i),{name:`close`}),I(i),I(n);var a=U(n,2),o=H(a),s=U(a,2),c=e=>{var t=gZ(),n=H(t);W(()=>Y(n,`${r().obs.soft?`Low-contrast markers`:``}
          ${r().obs.faint?`· Pencil enhancement`:``}`)),J(e,t)};X(s,e=>{(r().obs?.soft||r().obs?.faint)&&e(c)});var l=U(s,2),u=e=>{J(e,_Z())};X(l,e=>{r().obs?.adjusted&&e(u)});var d=U(l,2),f=V(d),p=U(f,2),m=U(p,2,!0);I(d);var g=U(d,2),y=H(g,!0),b=U(g,2),x=e=>{var t=vZ(),n=U(V(t),2,!0);I(t),W(e=>Y(n,e),[()=>r().obs.timings.map(e=>e.toFixed(1)).join(` / `)]),J(e,t)};X(b,e=>{r().obs&&e(x)});var S=U(b,2),C=e=>{var t=yZ(),n=V(t),r=U(n,2),i=U(r,2);I(t),W((e,t,a)=>{Y(n,`${G(v).xyz.length/3} vertices · ${G(v).triangles.length/3} faces`),Y(r,`Mesh ${e??``} ms · Solve ${t??``} ms`),Y(i,`Residual ${a??``}`)},[()=>G(v).meshMs.toFixed(1),()=>G(v).solveMs.toFixed(1),()=>G(v).residual.toExponential(2)]),J(e,t)};X(S,e=>{G(v)&&e(C)}),I(t),W((e,t)=>{Y(o,`${r().source??``} ${r().size??``} · ${r().obs?.markers.length??0??``} markers`),Y(f,`${r().obs?.paths.length??0??``} candidates · ${r().obs?.strokes.length??0??``} open`),Y(p,` Stable for ${e??``} ms · r${G(_)?.sketch.revision??0??``}`),Y(m,t),Y(y,r().guidance)},[()=>Math.round(r().stable),()=>G(_)?.sketch.loops.map(e=>e.id).join(` · `)]),K(`click`,i,()=>B(h,!1)),J(e,t)};X(vn,e=>{G(h)&&e(yn)}),I(_e);var bn=U(_e,2),xn=V(bn),Sn=H(xn,!0),Cn=U(xn,2),wn=V(Cn),Tn=V(wn),En=H(Tn,!0),er=H(U(Tn,2),!0);I(wn);var tr=U(wn,2),nr=V(tr),rr=H(nr,!0),ir=H(U(nr,2),!0);I(tr);var ar=U(tr,2),or=H(U(V(ar),2),!0);I(ar),I(Cn);var sr=U(Cn,2),cr=e=>{var t=xZ();dK(V(t),{name:`play`}),it(),I(t),K(`click`,t,()=>r().start(`Example`)),J(e,t)};X(sr,e=>{G(u)&&G(d)&&r().source!==`Example`&&r().source!==`Live`&&e(cr)});var lr=U(sr,2);dK(V(lr),{name:`activity`}),it(),I(lr),I(bn),W((e,t,n,a,o)=>{Z(M,`src`,i+`/favicon.svg`),Z(te,`src`,i+`/spellshape_text_logo.svg`),Tp(ue,1,df({files:G(f)})),Z(de,`href`,lX),me.disabled=!G(_),he.disabled=!G(_),Z(ye,`aria-label`,`3D ${r().title??``}. Drag to orbit, shift-drag to pan and scroll to zoom.`),Tp(Se,1,df([`paper panel`,{large:G(p),live:r().source===`Live`}])),Y(Te,r().phone?`Phone camera`:r().source===`Preview`?`Example preview`:r().complete?`Example complete`:r().source),Z(tt,`aria-label`,G(p)?`Shrink paper`:`Enlarge paper`),Tp(nt,1,df([`sheet`,{lost:r().obs&&!r().obs.locked}])),Tp(st,1,df([`guidance`,{warning:r().changed||!!r().error}])),Y(ct,r().guidance),Tp(cn,1,df([`inspector panel`,{expanded:G(m)}])),Z(cn,`aria-label`,G(y).study?r().title+` settings`:`Pavilion settings`),Z(ln,`aria-expanded`,G(m)),pn.disabled=!r().history.length,hn.disabled=!G(_),gn.disabled=!G(_),Tp(xn,1,df([`lock`,{warn:r().changed||!!r().error}])),Y(Sn,G(_)?r().changed?`Last valid model`:r().source===`Preview`?`Example model`:r().paused?`Paused`:`Up to date`:`No model`),Y(En,e),Y(er,t),Y(rr,n),Y(ir,a),Y(or,o),Z(lr,`aria-expanded`,G(h))},[()=>G(x)===`loft`?`Profiles`:T8(G(x))?`Sketch marks`:G(x)===`tower`?`Storeys`:G(x)===`topography`?`Contours`:`Supports`,()=>G(_)?G(_).parameters.study?.kind===`tower`?G(_).parameters.study.storeys:G(_).parameters.study?G(_).sketch.loops.length:Object.keys(G(_).mesh.boundaryByLoop).length-1:`—`,()=>T8(G(x))?`Surface area`:G(x)===`tower`?`Floor area`:`Projected area`,()=>G(v)?G(v).area.toFixed(2)+` m²`:`—`,()=>G(v)?G(v).peak.toFixed(2)+` m`:`—`]),K(`click`,ee,function(...e){t.home?.apply(this,e)}),K(`click`,fe,()=>s.click()),K(`change`,pe,()=>{s.files?.[0]&&r().load(s.files[0]),s.value=``}),K(`click`,me,()=>r().download()),K(`click`,he,()=>r().download(!0)),K(`change`,ge,()=>{let e=c.files?.[0];e&&(B(p,!1),r().photo(e)),c.value=``}),K(`click`,tt,()=>B(p,!G(p))),K(`click`,ln,()=>B(m,!G(m))),K(`click`,pn,()=>r().undo()),K(`click`,mn,()=>r().reset()),K(`click`,hn,()=>r().view?.fit()),K(`click`,gn,()=>r().view?.fit(!0)),K(`click`,lr,()=>B(h,!G(h))),J(e,k),on()}var fX,pX,mX,hX,gX,_X,vX,yX,bX,xX,SX,CX,wX,TX,EX,eZ,tZ,nZ,rZ,iZ,aZ,oZ,sZ,cZ,lZ,uZ,dZ,fZ,pZ,mZ,hZ,gZ,_Z,vZ,yZ,bZ,xZ,SZ,CZ=o((()=>{E2(),t4(),Th(),SG(),uK(),rx(),tg(),EK(),dY(),pK(),cR(),cX(),hx(),uX(),fX=q(`<option> </option>`),pX=q(`<select class="environment" aria-label="Environment"></select>`),mX=q(`<button class="file-toggle"><!> Files</button>`),hX=q(`<section class="empty"><h2> </h2> <p> </p></section>`),gX=q(`<button class="icon" title="Toggle overlay" aria-label="Toggle overlay"><!></button>`),_X=q(`<div class="sheet-note"> </div>`),vX=q(`<button> </button>`),yX=q(`<div class="row small"><span> </span> <div class="tabs"></div></div>`),bX=q(`<button class="link">Retry build</button>`),xX=q(`<button class="link">Read current sheet</button>`),SX=q(`<button class="link">Cancel camera</button>`),CX=q(`<select aria-label="Camera device"></select>`),wX=q(`<progress aria-label="Replay progress"></progress>`),TX=q(`<button><!> Restart</button>`),EX=q(`<button><!> </button>`),eZ=q(`<button><!> Step</button> <button title="Restart" aria-label="Restart"><!></button>`,1),tZ=q(`<button title="Use one complete frame and pause live tracking">Capture outline</button>`),nZ=q(`<!> <div class="transport"><!> <!> <!> <button><!>Stop</button></div>`,1),rZ=q(`<small>Live video needs HTTPS. Photos stay on this device.</small>`),iZ=q(`<button class="primary"><!> </button>`),aZ=q(`<button class="border"><!> Run example</button>`),oZ=q(`<label class="slider"><span class="row"> <output> </output></span> <input type="range" min="0"/></label>`),sZ=q(`<output data-testid="plank-count"> </output>`),cZ=q(`<label class="slider"><span class="row"> <output> </output></span> <input type="range"/></label>`),lZ=q(`<p class="connectivity"> </p>`),uZ=q(`<button class="row rod-inspect" title="Highlight steel rods and fade timber"><span><!>Steel rods</span><span> </span></button> <!>`,1),dZ=q(`<div class="timber"><div class="row detail"><span> </span> <!></div> <div class="segments"></div> <!> <label class="slider"><span class="row">Rod diameter <output> </output></span> <input type="range" aria-label="Rod diameter" min="6" max="48"/></label> <!> <div class="row plank-note"><span> </span> <button class="link"><!>Assemble</button></div></div>`),fZ=q(`<div class="segments material" role="group" aria-label="Pavilion material"><button>Surface</button> <button>Steam-bent planks</button></div> <!> <!>`,1),pZ=q(`<div class="detail">Mesh detail</div> <div class="segments"></div>`,1),mZ=q(`<button class="link fit-sheet"><!>Fit sheet</button>`),hZ=q(`<!> <!> <!> <!> <label class="row toggle"><span><!>Show mesh</span><input type="checkbox"/></label> <label class="row toggle"><span><!>Show paper</span><input type="checkbox"/></label> <!> <button class="link defaults">Restore defaults</button>`,1),gZ=q(`<p> </p>`),_Z=q(`<p>Outline cleaned up from retraced ink or stray marks.</p>`),vZ=q(`<p>Register / warp / mask / trace (ms)<br/> </p>`),yZ=q(`<p> <br/> <br/> </p>`),bZ=q(`<section class="panel diagnostics"><div class="row"><h2>Diagnostics</h2> <button class="icon" aria-label="Close diagnostics"><!></button></div> <p> </p> <!> <!> <p> <br/> <br/> </p> <p> </p> <!> <!></section>`),xZ=q(`<button><!>Run example</button>`),SZ=q(`<header><div class="title"><button class="home-mark" aria-label="Choose a project" title="Choose a project"><img class="spiral" alt="" width="32" height="34"/> <img class="wordmark" alt="Spellshape" width="144" height="19"/></button> <span class="slash">/</span> <h1><!></h1></div> <!> <!> <nav aria-label="Project"><a target="_blank" rel="noreferrer" title="Print landscape A4 at 100%"><!>Print sheet ↗</a> <button><!> Open project</button> <input hidden="" type="file" accept=".json,application/json" aria-label="Open JSON"/> <button><!> Save project</button> <button class="border" title="Download mesh snapshot in metres, Z up"><!>Export OBJ</button></nav></header> <input hidden="" type="file" aria-label="Capture sketch" accept="image/*" capture="environment"/> <main><div class="scene"><canvas class="world"></canvas> <!></div> <aside aria-label="Paper tracking"><div class="row"><h2> </h2> <div class="group"><!> <button class="icon" title="Resize paper"><!></button></div></div> <div><canvas aria-label="Sketch preview"></canvas> <!></div> <!> <div role="status"> </div> <!> <!> <!> <!> <!> <!> <!> <!> <div class="actions"><!> <!> <!></div></aside> <aside><button class="row heading"><span>Parameters</span><!></button> <!></aside> <div class="tools panel"><button title="Undo last change" aria-label="Undo last change"><!>Undo</button> <button><!>Reset</button> <i></i> <button><!>Fit</button> <button><!>Top</button></div> <div class="hint">Drag to orbit · Shift + drag to pan · Scroll to zoom</div> <!></main> <footer><span data-testid="status"> </span> <dl><div><dt> </dt> <dd data-testid="supports"> </dd></div> <div><dt> </dt> <dd> </dd></div> <div><dt>Peak height</dt> <dd data-testid="peak"> </dd></div></dl> <!> <button><!>Diagnostics</button></footer>`,1),xu([`change`,`click`,`input`])}));function wZ(e){let t=[],n=(e,t,n)=>[180+e+.45*t,143-.22*e+.42*t-n].map(e=>e.toFixed(1)).join(` `),r=(e,n=!1)=>t.push({d:`M`+e.join(`L`)+(n?`Z`:``),solid:n}),i=(e,t)=>Array.from({length:e+1},(n,r)=>t(r/e)),a=Math.PI*2,o=(e,t,i,a,o,s,c=0)=>{let l=r=>[[-1,-1],[1,-1],[1,1],[-1,1]].map(([s,l])=>n(e+a*s*Math.cos(c)-o*l*Math.sin(c),t+a*s*Math.sin(c)+o*l*Math.cos(c),i+r)),u=l(0),d=l(s);r(u,!0);for(let e=0;e<4;e++)r([u[e],u[(e+1)%4],d[(e+1)%4],d[e]],!0);r(d,!0)};switch(e){case`urban`:for(let e=-1;e<=1;e++)for(let t=1;t>=-1;t--){let i=[38,86,50,64,119,53,27,45,22][e*3+t+4];o(t*61,e*55,-35,24,21,i);for(let a=8;a<i;a+=8)r([n(t*61-24,e*55-21,a-35),n(t*61-24,e*55+21,a-35),n(t*61+24,e*55+21,a-35)])}break;case`algorithm`:for(let e=0;e<16;e++)o(0,0,-49+9*e,85-e*2,44-e,2,e*.12);break;case`furniture`:for(let e of[-47,47])for(let t of[-85,85])o(t,e,-45,5,5,102);o(0,0,57,104,63,8);for(let e=-55;e<62;e+=9)r([n(-104,e,65),n(104,e,65)]);break;case`structures`:for(let e of[-40,40])for(let t of[-101,101])o(t,e,-36,4,4,118);for(let e=0;e<=18;e++)r(i(30,t=>n(202*t-101,80*e/18-40,82-255*t*(1-t)-26*Math.sin(e*Math.PI/18))));for(let e=0;e<=20;e++)r(i(25,t=>n(e*10.1-101,t*80-40,82-255*e/20*(1-e/20)-26*Math.sin(t*Math.PI))));break;case`reconstruction`:o(0,0,-46,75,70,74);for(let e of[-1,1])r([n(e*75,-70,28),n(0,-70,96),n(0,70,96),n(e*75,70,28)],!0);r([n(-75,70,28),n(0,70,96),n(75,70,28)],!0);for(let e=-60;e<70;e+=15)r([n(e,70,-46),n(e,70,96-Math.abs(e)*68/75)]);for(let e=-60;e<70;e+=15)r([n(-75,e,-46),n(-75,e,28),n(0,e,96)]);break;case`voronoi`:{let e=Array.from({length:24},(e,t)=>[t%6*40-100+12*Math.sin(t*7),Math.floor(t/6)*60-90+20*Math.cos(t*4)]);for(let[t,i]of e){let a=[[-120,-120],[120,-120],[120,120],[-120,120]];for(let[n,r]of e){let e=([e,a])=>(n-t)*(e-(n+t)/2)+(r-i)*(a-(r+i)/2);a=a.flatMap((t,n)=>{let r=a[(n+1)%a.length],i=e(t),o=e(r),s=i<=0?[t]:[];return i<=0!=o<=0&&s.push(t.map((e,t)=>e+i/(i-o)*(r[t]-e))),s})}r(a.map(([e,t])=>n(.83*e,.95*t,9)),!0),r(a.map(([e,r])=>n(.75*e+.08*t,.85*r+.1*i,9)),!0)}break}default:{function t(t,r){let i=a*t,o=Math.cos(i),s=Math.sin(i);if(e===`loft`){let e=45+11*Math.cos(6*r)+9*Math.sin(3*i+5*r);return n(216*r-108,o*e,s*e+10)}let c=e===`minimal`?50*Math.cosh((r-.5)*2.6):e===`growth`?73+r*r*(14*Math.sin(i*9)+6*Math.sin(15*i+r*2)):34+35*Math.exp(-(((r-.36)*3.8)**2))+9*r**12;return n(c*o,c*s,r*(e===`revolution`?145:112)-(e===`revolution`?57:40))}for(let e=0;e<=24;e++)r(i(100,n=>t(n,e/24)));for(let e=0;e<24;e++)r(i(36,n=>t(e/24,n)))}}return t}function TZ(e,t){an(t,!0);let n=(e,t)=>e.toFixed(1)+` `+t.toFixed(1);function r(e,t){return`M`+Array.from({length:e+1},(n,r)=>t(r/e)).join(` L`)}function i(e,t){let r=e*2-1,i=t*2-1,a=(1-.48*r*r-.48*i*i)**.52-.19*r*r*i*i;return n(180+r*(81+11*i*i)+i*47,172+i*34-r*15-a*108)}function a(e){let t=e/29,i=51-13*Math.sin(3*t),a=173+21*t-5*Math.sin(6*t),o=211-t*171;return r(80,e=>{let t=e*2*Math.PI,r=e=>Math.sign(e)*Math.abs(e)**.4,s=r(Math.cos(t)),c=r(Math.sin(t));return n(a+i*s+22*c,o+11*c-9*s)})+`Z`}function o(){let e=[],t=(e,t)=>1.06*Math.exp(-((e+45)**2/2900+(t-8)**2/3200))+.83*Math.exp(-((e-56)**2/2300+(t+16)**2/3800));for(let r=.1;r<1.09;r+=.049){let i=[];for(let e=-144;e<144;e+=4)for(let a=-120;a<120;a+=4){let o=[[e,a],[e+4,a],[e+4,a+4],[e,a+4]],s=o.map(([e,n])=>t(e,n)),c=[];for(let e=0;e<4;e++){let t=(e+1)%4;if(s[e]>r==s[t]>r)continue;let i=(r-s[e])/(s[t]-s[e]),a=o[e][0]*(1-i)+o[t][0]*i,l=o[e][1]*(1-i)+o[t][1]*i;c.push(n(180+a+.24*l,171+.46*l-.13*a-r*113))}c.length===2&&i.push(`M`+c.join(` L`))}e.push(i.join(``))}return e}var s=nQ(),c=V(s),l=H(c),u=U(c),d=U(u,2),f=e=>{var t=fd();ep(la(t),16,()=>Array(31),xf,(e,t,n)=>{var a=EZ(),o=la(a);Z(o,`stroke-width`,n===0||n===30?1.65:1);var s=U(o);Z(s,`stroke-width`,n===0||n===30?1.65:.8),W((e,t)=>{Z(o,`d`,e),Z(s,`d`,t)},[()=>r(46,e=>i(e,n/30)),()=>r(46,e=>i(n/30,e))]),J(e,a)}),J(e,t)},p=e=>{var t=fd();ep(la(t),17,o,xf,(e,t,n)=>{var r=eQ();Z(r,`stroke-width`,n%4==0?1.8:1.1),W(()=>Z(r,`d`,G(t))),J(e,r)}),J(e,t)},m=e=>{var t=fd();ep(la(t),16,()=>Array(30),xf,(e,t,n)=>{var r=tQ();W(e=>Z(r,`d`,e),[()=>a(n)]),J(e,r)}),J(e,t)},h=e=>{var n=fd();ep(la(n),17,()=>wZ(t.kind),xf,(e,t)=>{var n=eQ();W(()=>{Z(n,`d`,G(t).d),Z(n,`fill`,G(t).solid?`#f8faff`:`none`)}),J(e,n)}),J(e,n)};X(d,e=>{t.kind===`pavilion`?e(f):t.kind===`topography`?e(p,1):t.kind===`tower`?e(m,2):e(h,-1)}),I(s),W(()=>{Z(l,`id`,`dots-`+t.kind),Z(u,`fill`,`url(#dots-`+t.kind+`)`)}),J(e,s),on()}var EZ,eQ,tQ,nQ,rQ=o((()=>{E2(),t4(),Th(),EZ=ud(`<path></path><path></path>`,1),eQ=ud(`<path></path>`),tQ=ud(`<path fill="#f8faff" stroke-width="1.45"></path>`),nQ=ud(`<svg viewBox="0 0 360 256" aria-hidden="true" fill="none" stroke="#245deb" stroke-width="1.05" stroke-linejoin="round" stroke-linecap="round" class="svelte-vo9ysy"><defs><pattern width="14" height="14" patternUnits="userSpaceOnUse"><circle cx="5" cy="5" r=".68" fill="#bdc8dd" stroke="none"></circle></pattern></defs><rect x="9" y="9" width="342" height="238" stroke="none"></rect><path d="M16 23v-7h7m314 0h7v7m0 210v7h-7m-314 0h-7v-7" stroke="#96a7c4"></path><!></svg>`)}));function iQ(e,t){an(t,!0);let n=location.pathname.replace(/\/$/,``),r,i={pavilion:`Draw a roof, supports and a section. Name objects inside the plan.`,topography:`Draw nested contours. Each line raises the terrain by one level.`,tower:`Label a plan, elevations and a separate façade bay on one sheet.`},a=Object.keys(fx);var o=sQ(),s=V(o),c=V(s),l=V(c),u=U(l,2);it(3),I(c);var d=U(c,2),f=V(d);dK(V(f),{name:`print`}),it(),I(f);var p=U(f,2);dK(V(p),{name:`open`}),it(),I(p);var m=U(p,2);oh(m,e=>r=e,()=>r),I(d),I(s);var h=U(s,2),g=U(V(h),2),_=H(g,!0),v=U(g,2),y=e=>{var n=aQ(),r=H(n,!0);W(()=>Y(r,t.error)),J(e,n)};X(v,e=>{t.error&&e(y)});var b=U(v,2);ep(b,21,()=>a,xf,(e,n)=>{var r=oQ(),a=V(r);TZ(V(a),{get kind(){return G(n)}}),I(a);var o=U(a,2),s=V(o,!0),c=H(U(s));I(o);var l=H(U(o,2),!0);I(r),W(e=>{Z(r,`aria-label`,fx[G(n)]),Y(s,fx[G(n)]),Y(c,`${t.current===G(n)?`Return `:``}↗`),Y(l,e)},[()=>T8(G(n))?nx[G(n)].hint:i[G(n)]]),K(`click`,r,()=>t.choose(G(n))),J(e,r)}),I(b);var x=U(b,2),S=V(x);dK(S,{name:`sheet`,size:17});var C=U(S,2);I(x),I(h),I(o),W(()=>{Z(l,`src`,n+`/favicon.svg`),Z(u,`src`,n+`/spellshape_text_logo.svg`),Z(f,`href`,lX),Y(_,t.current?`Choose how to interpret your sketch or return to the current project.`:`Choose an environment, then sketch on paper to see your model take shape.`),Z(C,`href`,lX)}),K(`click`,p,()=>r.click()),K(`change`,m,()=>{r.files?.[0]&&t.open(r.files[0]),r.value=``}),J(e,o),on()}var aQ,oQ,sQ,cQ=o((()=>{E2(),t4(),Th(),rx(),pK(),rQ(),hx(),uX(),aQ=q(`<p class="error svelte-nz99jg" role="alert"> </p>`),oQ=q(`<button class="choice svelte-nz99jg"><span class="art svelte-nz99jg"><!></span> <span class="name svelte-nz99jg"> <span class="arrow svelte-nz99jg"> </span></span> <span class="description svelte-nz99jg"> </span></button>`),sQ=q(`<div class="launch svelte-nz99jg"><header class="svelte-nz99jg"><div class="title"><img class="spiral" alt="" width="32" height="34"/> <img class="wordmark svelte-nz99jg" alt="Spellshape" width="144" height="19"/> <span class="slash svelte-nz99jg">/</span><span class="studio-name svelte-nz99jg">Studio</span></div> <div class="row links svelte-nz99jg"><a target="_blank" rel="noreferrer" aria-label="Print sheet"><!><span class="svelte-nz99jg">Print sheet ↗</span></a> <button class="border svelte-nz99jg" aria-label="Open project"><!> Open project</button> <input type="file" aria-label="Open saved project" accept=".json,application/json" hidden=""/></div></header> <section aria-label="Project selection" class="svelte-nz99jg"><h1 class="svelte-nz99jg">What are we designing today?</h1> <p class="intro svelte-nz99jg"> </p> <!> <div class="options svelte-nz99jg"></div> <div class="footnote svelte-nz99jg"><!>All projects use the same <a target="_blank" rel="noreferrer" class="svelte-nz99jg">A4 sketch sheet ↗</a></div></section></div>`),xu([`click`,`change`])}));function lQ(e,t){an(t,!0);let n=new gG,r=new URLSearchParams(location.search),i=location.pathname.startsWith(`/join/`)||r.has(`rear`)||r.has(`phone`)||r.has(`iphone`),a=r.get(`environment`),o=a&&Object.hasOwn(fx,a)?a:void 0;o&&n.selectEnvironment(o);let s=z(Ei(!!o||i)),c=_n(()=>(g2.shallow?.url??g2.url).searchParams),l=_n(()=>!G(s)||G(c).has(`projects`)||!i&&!G(c).has(`environment`));bo(()=>{G(l)&&pl(()=>{n.source===`Live`&&n.stop(),n.source===`Example`&&!n.paused&&n.pause()})});let u=z(``);function d(e,t=!1){let n=new URL(location.href);return n.searchParams.delete(`environment`),n.searchParams.delete(`projects`),e?n.searchParams.set(`environment`,e):i&&n.searchParams.set(`projects`,``),w3(n,{shallow:!0,replace:t})}bo(()=>{let e=n.environment;pl(()=>{!G(l)&&!i&&G(c).get(`environment`)!==e&&d(e,!0)})});async function f(e){B(u,``),n.selectEnvironment(e),await d(e),B(s,!0)}async function p(e){try{if(e.size>1e6)throw Error(`Open a project under 1 MB.`);await f(cW(await e.text()).parameters.study?.kind??`pavilion`),await sl(),await n.load(e)}catch(e){B(u,e.message,!0)}}eg(()=>{document.getElementById(`studio-boot`)?.remove()});var m=dQ();bp(`1uha8ag`,e=>{To(()=>{lo.title=`${(G(l)?`Studio`:n.title)??``} · Spellshape`})});var h=la(m),g=e=>{{let t=_n(()=>G(s)?n.environment:void 0);iQ(e,{choose:f,open:p,get error(){return G(u)},get current(){return G(t)}})}};X(h,e=>{G(l)&&e(g)});var _=U(h,2),v=e=>{var t=uQ();dX(V(t),{get s(){return n},home:()=>d()}),I(t),W(()=>Z(t,`hidden`,G(l))),J(e,t)};X(_,e=>{G(s)&&e(v)}),J(e,m),on()}var uQ,dQ,fQ=o((()=>{E2(),t4(),Th(),tg(),r4(),r8(),_G(),hx(),dW(),CZ(),cQ(),uQ=q(`<div class="workspace svelte-1uha8ag"><!></div>`),dQ=q(`<!> <!>`,1)})),pQ=c({component:()=>lQ}),mQ=o((()=>{fQ()})),hQ=c({default:()=>gQ}),gQ,_Q=o((()=>{gQ=({status:e,message:t})=>`<!doctype html>
<html lang="en">
	<head>
		<meta charset="utf-8" />
		<title>`+t+`</title>

		<style>
			body {
				--bg: white;
				--fg: #222;
				--divider: #ccc;
				background: var(--bg);
				color: var(--fg);
				font-family:
					system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Oxygen, Ubuntu,
					Cantarell, 'Open Sans', 'Helvetica Neue', sans-serif;
				display: flex;
				align-items: center;
				justify-content: center;
				height: 100vh;
				margin: 0;
			}

			.error {
				display: flex;
				align-items: center;
				max-width: 32rem;
				margin: 0 1rem;
			}

			.status {
				font-weight: 200;
				font-size: 3rem;
				line-height: 1;
				position: relative;
				top: -0.05rem;
			}

			.message {
				border-left: 1px solid var(--divider);
				padding: 0 0 0 1rem;
				margin: 0 0 0 1rem;
				min-height: 2.5rem;
				display: flex;
				align-items: center;
			}

			.message h1 {
				font-weight: 400;
				font-size: 1em;
				margin: 0;
			}

			@media (prefers-color-scheme: dark) {
				body {
					--bg: #222;
					--fg: #ddd;
					--divider: #666;
				}
			}
		</style>
	</head>
	<body>
		<div class="error">
			<span class="status">`+e+`</span>
			<div class="message">
				<h1>`+t+`</h1>
			</div>
		</div>
	</body>
</html>
`})),vQ=c({decode:()=>TQ,decoders:()=>CQ,dictionary:()=>xQ,encoders:()=>wQ,get_error_template:()=>EQ,hash:()=>!1,hooks:()=>SQ,matchers:()=>gb,nodes:()=>yQ,server_loads:()=>bQ}),yQ=[()=>Cb(()=>Promise.resolve().then(()=>(n8(),t8)),void 0,import.meta.url),()=>Cb(()=>Promise.resolve().then(()=>(c8(),s8)),void 0,import.meta.url),()=>Cb(()=>Promise.resolve().then(()=>(mQ(),pQ)),void 0,import.meta.url)],bQ=[],xQ={"/":[2]},SQ={handleError:(({kind:e,error:t})=>{e===`unknown`&&console.error(t)}),reroute:hb||(()=>{}),transport:{}},CQ=Object.fromEntries(Object.entries(SQ.transport).map(([e,t])=>[e,t.decode])),wQ=Object.fromEntries(Object.entries(SQ.transport).map(([e,t])=>[e,t.encode])),TQ=(e,t)=>CQ[e](t),EQ=()=>Cb(()=>Promise.resolve().then(()=>(_Q(),hQ)).then(e=>e.default),void 0,import.meta.url);function e$(e,t){x4(vQ,e,t)}export{vQ as app,e$ as start};