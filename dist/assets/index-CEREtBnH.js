var e=Object.defineProperty,t=(t,n)=>{let r={};for(var i in t)e(r,i,{get:t[i],enumerable:!0});return n||e(r,Symbol.toStringTag,{value:`Module`}),r};(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))n(e);new MutationObserver(e=>{for(let t of e)if(t.type===`childList`)for(let e of t.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&n(e)}).observe(document,{childList:!0,subtree:!0});function t(e){let t={};return e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),e.crossOrigin===`use-credentials`?t.credentials=`include`:e.crossOrigin===`anonymous`?t.credentials=`omit`:t.credentials=`same-origin`,t}function n(e){if(e.ep)return;e.ep=!0;let n=t(e);fetch(e.href,n)}})();var n=class{constructor(e){this.routes=e,this.currentPage=null,this.container=document.getElementById(`page-container`),this.navContainer=document.getElementById(`nav-container`),window.addEventListener(`hashchange`,()=>this.navigate())}navigate(){let e=(window.location.hash||`#/`).replace(`#`,``),t=this.routes[e]||this.routes[`/`];if(!t)return;let n=window.currentUser;if(t.protected&&!n){window.location.hash=`#/login`;return}if(n&&n.profile_completed===!1&&e!==`profile`){window.location.hash=`#/profile`;return}if(t.redirectIfAuth&&n){window.location.hash=n.profile_completed===!1?`#/profile`:`#/dashboard`;return}this.container.classList.add(`page-transition-out`),setTimeout(()=>{this.container.innerHTML=``,this.container.classList.remove(`page-transition-out`),this.container.classList.add(`page-transition-in`);let n=t.render();this.container.appendChild(n),t.showNav===!1?this.navContainer.innerHTML=``:this.showNav(e),t.init&&t.init(),window.scrollTo(0,0),this.initScrollReveal(),setTimeout(()=>{this.container.classList.remove(`page-transition-in`)},400)},200)}showNav(e){let{renderNavbar:t}=this.navModule||{};t&&t(this.navContainer,e)}setNavModule(e){this.navModule=e}initScrollReveal(){let e=document.querySelectorAll(`.reveal`),t=new IntersectionObserver(e=>{e.forEach(e=>{e.isIntersecting&&(e.target.classList.add(`revealed`),t.unobserve(e.target))})},{threshold:.1,rootMargin:`0px 0px -50px 0px`});e.forEach(e=>t.observe(e))}},r=`modulepreload`,i=function(e){return`/`+e},a={},o=function(e,t,n){let o=Promise.resolve();if(t&&t.length>0){let e=document.getElementsByTagName(`link`),s=document.querySelector(`meta[property=csp-nonce]`),c=s?.nonce||s?.getAttribute(`nonce`);function l(e){return Promise.all(e.map(e=>Promise.resolve(e).then(e=>({status:`fulfilled`,value:e}),e=>({status:`rejected`,reason:e}))))}o=l(t.map(t=>{if(t=i(t,n),t in a)return;a[t]=!0;let o=t.endsWith(`.css`),s=o?`[rel="stylesheet"]`:``;if(n)for(let n=e.length-1;n>=0;n--){let r=e[n];if(r.href===t&&(!o||r.rel===`stylesheet`))return}else if(document.querySelector(`link[href="${t}"]${s}`))return;let l=document.createElement(`link`);if(l.rel=o?`stylesheet`:r,o||(l.as=`script`),l.crossOrigin=``,l.href=t,c&&l.setAttribute(`nonce`,c),document.head.appendChild(l),o)return new Promise((e,n)=>{l.addEventListener(`load`,e),l.addEventListener(`error`,()=>n(Error(`Unable to preload CSS for ${t}`)))})}))}function s(e){let t=new Event(`vite:preloadError`,{cancelable:!0});if(t.payload=e,window.dispatchEvent(t),!t.defaultPrevented)throw e}return o.then(t=>{for(let e of t||[])e.status===`rejected`&&s(e.reason);return e().catch(s)})},s=t({renderNavbar:()=>l}),c=[{path:`/`,label:`Home`,icon:`🏠`},{path:`/dashboard`,label:`Dashboard`,icon:`📊`},{path:`/impact`,label:`Impact`,icon:`🌟`},{path:`/testimonials`,label:`Stories`,icon:`💬`}];function l(e,t){e.innerHTML=`
    <nav class="navbar" id="main-navbar">
      <div class="navbar-inner">
        <a href="#/" class="navbar-logo">
          <div class="navbar-logo-icon">🤝</div>
          <span>VolunteerMatch</span>
        </a>
        
        <div class="navbar-links" id="navbar-links">
          ${c.map(e=>`
            <a href="#${e.path}" class="navbar-link ${t===e.path?`active`:``}">${e.label}</a>
          `).join(``)}
        </div>
        
        <div class="navbar-actions">
          ${window.currentUser?`<button class="clay-btn clay-btn-secondary clay-btn-sm" id="nav-logout-btn">Logout</button>`:`<a href="#/login" class="clay-btn clay-btn-primary clay-btn-sm">Get Started</a>`}
          <button class="navbar-mobile-toggle" id="mobile-toggle" aria-label="Toggle menu">☰</button>
        </div>
      </div>
    </nav>
    
    <div class="mobile-nav-overlay" id="mobile-overlay"></div>
    <div class="mobile-nav" id="mobile-nav">
      <div style="display:flex;justify-content:flex-end;margin-bottom:var(--space-lg);">
        <button class="clay-btn-icon clay-btn clay-btn-secondary" id="mobile-close" aria-label="Close menu">✕</button>
      </div>
      ${c.map(e=>`
        <a href="#${e.path}" class="mobile-nav-link ${t===e.path?`active`:``}">${e.icon} ${e.label}</a>
      `).join(``)}
      <div style="margin-top:var(--space-lg);">
        ${window.currentUser?`<button class="clay-btn clay-btn-secondary" id="mobile-logout-btn" style="width:100%;text-align:center;">Logout</button>`:`<a href="#/login" class="clay-btn clay-btn-primary" style="width:100%;text-align:center;">Get Started</a>`}
      </div>
    </div>
  `;let n=document.getElementById(`mobile-toggle`),r=document.getElementById(`mobile-nav`),i=document.getElementById(`mobile-overlay`),a=document.getElementById(`mobile-close`),s=()=>{r.classList.add(`active`),i.classList.add(`active`)},l=()=>{r.classList.remove(`active`),i.classList.remove(`active`)};n&&n.addEventListener(`click`,s),i&&i.addEventListener(`click`,l),a&&a.addEventListener(`click`,l),r?.querySelectorAll(`.mobile-nav-link`).forEach(e=>{e.addEventListener(`click`,l)});let u=async()=>{try{let{supabase:e}=await o(async()=>{let{supabase:e}=await Promise.resolve().then(()=>_i);return{supabase:e}},void 0);await e.auth.signOut(),window.location.hash=`#/login`}catch(e){console.error(`Logout Error:`,e)}},d=document.getElementById(`nav-logout-btn`),f=document.getElementById(`mobile-logout-btn`);d&&d.addEventListener(`click`,u),f&&f.addEventListener(`click`,u)}function u(e,t){var n={};for(var r in e)Object.prototype.hasOwnProperty.call(e,r)&&t.indexOf(r)<0&&(n[r]=e[r]);if(e!=null&&typeof Object.getOwnPropertySymbols==`function`)for(var i=0,r=Object.getOwnPropertySymbols(e);i<r.length;i++)t.indexOf(r[i])<0&&Object.prototype.propertyIsEnumerable.call(e,r[i])&&(n[r[i]]=e[r[i]]);return n}function d(e,t,n,r){function i(e){return e instanceof n?e:new n(function(t){t(e)})}return new(n||=Promise)(function(n,a){function o(e){try{c(r.next(e))}catch(e){a(e)}}function s(e){try{c(r.throw(e))}catch(e){a(e)}}function c(e){e.done?n(e.value):i(e.value).then(o,s)}c((r=r.apply(e,t||[])).next())})}var f=e=>e?(...t)=>e(...t):(...e)=>fetch(...e),p=class extends Error{constructor(e,t=`FunctionsError`,n){super(e),this.name=t,this.context=n}},m=class extends p{constructor(e){super(`Failed to send a request to the Edge Function`,`FunctionsFetchError`,e)}},h=class extends p{constructor(e){super(`Relay Error invoking the Edge Function`,`FunctionsRelayError`,e)}},g=class extends p{constructor(e){super(`Edge Function returned a non-2xx status code`,`FunctionsHttpError`,e)}},_;(function(e){e.Any=`any`,e.ApNortheast1=`ap-northeast-1`,e.ApNortheast2=`ap-northeast-2`,e.ApSouth1=`ap-south-1`,e.ApSoutheast1=`ap-southeast-1`,e.ApSoutheast2=`ap-southeast-2`,e.CaCentral1=`ca-central-1`,e.EuCentral1=`eu-central-1`,e.EuWest1=`eu-west-1`,e.EuWest2=`eu-west-2`,e.EuWest3=`eu-west-3`,e.SaEast1=`sa-east-1`,e.UsEast1=`us-east-1`,e.UsWest1=`us-west-1`,e.UsWest2=`us-west-2`})(_||={});var ee=class{constructor(e,{headers:t={},customFetch:n,region:r=_.Any}={}){this.url=e,this.headers=t,this.region=r,this.fetch=f(n)}setAuth(e){this.headers.Authorization=`Bearer ${e}`}invoke(e){return d(this,arguments,void 0,function*(e,t={}){let n,r;try{let{headers:i,method:a,body:o,signal:s,timeout:c}=t,l={},{region:u}=t;u||=this.region;let d=new URL(`${this.url}/${e}`);u&&u!==`any`&&(l[`x-region`]=u,d.searchParams.set(`forceFunctionRegion`,u));let f;o&&(i&&!Object.prototype.hasOwnProperty.call(i,`Content-Type`)||!i)?typeof Blob<`u`&&o instanceof Blob||o instanceof ArrayBuffer?(l[`Content-Type`]=`application/octet-stream`,f=o):typeof o==`string`?(l[`Content-Type`]=`text/plain`,f=o):typeof FormData<`u`&&o instanceof FormData?f=o:(l[`Content-Type`]=`application/json`,f=JSON.stringify(o)):f=o&&typeof o!=`string`&&!(typeof Blob<`u`&&o instanceof Blob)&&!(o instanceof ArrayBuffer)&&!(typeof FormData<`u`&&o instanceof FormData)?JSON.stringify(o):o;let p=s;c&&(r=new AbortController,n=setTimeout(()=>r.abort(),c),s?(p=r.signal,s.addEventListener(`abort`,()=>r.abort())):p=r.signal);let _=yield this.fetch(d.toString(),{method:a||`POST`,headers:Object.assign(Object.assign(Object.assign({},l),this.headers),i),body:f,signal:p}).catch(e=>{throw new m(e)}),ee=_.headers.get(`x-relay-error`);if(ee&&ee===`true`)throw new h(_);if(!_.ok)throw new g(_);let v=(_.headers.get(`Content-Type`)??`text/plain`).split(`;`)[0].trim(),te;return te=v===`application/json`?yield _.json():v===`application/octet-stream`||v===`application/pdf`?yield _.blob():v===`text/event-stream`?_:v===`multipart/form-data`?yield _.formData():yield _.text(),{data:te,error:null,response:_}}catch(e){return{data:null,error:e,response:e instanceof g||e instanceof h?e.context:void 0}}finally{n&&clearTimeout(n)}})}},v=class extends Error{constructor(e){super(e.message),this.name=`PostgrestError`,this.details=e.details,this.hint=e.hint,this.code=e.code}},te=class{constructor(e){this.shouldThrowOnError=!1,this.method=e.method,this.url=e.url,this.headers=new Headers(e.headers),this.schema=e.schema,this.body=e.body,this.shouldThrowOnError=e.shouldThrowOnError??!1,this.signal=e.signal,this.isMaybeSingle=e.isMaybeSingle??!1,this.urlLengthLimit=e.urlLengthLimit??8e3,e.fetch?this.fetch=e.fetch:this.fetch=fetch}throwOnError(){return this.shouldThrowOnError=!0,this}setHeader(e,t){return this.headers=new Headers(this.headers),this.headers.set(e,t),this}then(e,t){var n=this;this.schema===void 0||([`GET`,`HEAD`].includes(this.method)?this.headers.set(`Accept-Profile`,this.schema):this.headers.set(`Content-Profile`,this.schema)),this.method!==`GET`&&this.method!==`HEAD`&&this.headers.set(`Content-Type`,`application/json`);let r=this.fetch,i=r(this.url.toString(),{method:this.method,headers:this.headers,body:JSON.stringify(this.body),signal:this.signal}).then(async e=>{let t=null,r=null,i=null,a=e.status,o=e.statusText;if(e.ok){if(n.method!==`HEAD`){let t=await e.text();t===``||(r=n.headers.get(`Accept`)===`text/csv`||n.headers.get(`Accept`)&&n.headers.get(`Accept`)?.includes(`application/vnd.pgrst.plan+text`)?t:JSON.parse(t))}let s=n.headers.get(`Prefer`)?.match(/count=(exact|planned|estimated)/),c=e.headers.get(`content-range`)?.split(`/`);s&&c&&c.length>1&&(i=parseInt(c[1])),n.isMaybeSingle&&Array.isArray(r)&&(r.length>1?(t={code:`PGRST116`,details:`Results contain ${r.length} rows, application/vnd.pgrst.object+json requires 1 row`,hint:null,message:`JSON object requested, multiple (or no) rows returned`},r=null,i=null,a=406,o=`Not Acceptable`):r=r.length===1?r[0]:null)}else{let i=await e.text();try{t=JSON.parse(i),Array.isArray(t)&&e.status===404&&(r=[],t=null,a=200,o=`OK`)}catch{e.status===404&&i===``?(a=204,o=`No Content`):t={message:i}}if(t&&n.shouldThrowOnError)throw new v(t)}return{error:t,data:r,count:i,status:a,statusText:o}});return this.shouldThrowOnError||(i=i.catch(e=>{let t=``,n=``,r=``,i=e?.cause;if(i){let n=i?.message??``,r=i?.code??``;t=`${e?.name??`FetchError`}: ${e?.message}`,t+=`\n\nCaused by: ${i?.name??`Error`}: ${n}`,r&&(t+=` (${r})`),i?.stack&&(t+=`\n${i.stack}`)}else t=e?.stack??``;let a=this.url.toString().length;return e?.name===`AbortError`||e?.code===`ABORT_ERR`?(r=``,n=`Request was aborted (timeout or manual cancellation)`,a>this.urlLengthLimit&&(n+=`. Note: Your request URL is ${a} characters, which may exceed server limits. If selecting many fields, consider using views. If filtering with large arrays (e.g., .in('id', [many IDs])), consider using an RPC function to pass values server-side.`)):(i?.name===`HeadersOverflowError`||i?.code===`UND_ERR_HEADERS_OVERFLOW`)&&(r=``,n=`HTTP headers exceeded server limits (typically 16KB)`,a>this.urlLengthLimit&&(n+=`. Your request URL is ${a} characters. If selecting many fields, consider using views. If filtering with large arrays (e.g., .in('id', [200+ IDs])), consider using an RPC function instead.`)),{error:{message:`${e?.name??`FetchError`}: ${e?.message}`,details:t,hint:n,code:r},data:null,count:null,status:0,statusText:``}})),i.then(e,t)}returns(){return this}overrideTypes(){return this}},ne=class extends te{select(e){let t=!1,n=(e??`*`).split(``).map(e=>/\s/.test(e)&&!t?``:(e===`"`&&(t=!t),e)).join(``);return this.url.searchParams.set(`select`,n),this.headers.append(`Prefer`,`return=representation`),this}order(e,{ascending:t=!0,nullsFirst:n,foreignTable:r,referencedTable:i=r}={}){let a=i?`${i}.order`:`order`,o=this.url.searchParams.get(a);return this.url.searchParams.set(a,`${o?`${o},`:``}${e}.${t?`asc`:`desc`}${n===void 0?``:n?`.nullsfirst`:`.nullslast`}`),this}limit(e,{foreignTable:t,referencedTable:n=t}={}){let r=n===void 0?`limit`:`${n}.limit`;return this.url.searchParams.set(r,`${e}`),this}range(e,t,{foreignTable:n,referencedTable:r=n}={}){let i=r===void 0?`offset`:`${r}.offset`,a=r===void 0?`limit`:`${r}.limit`;return this.url.searchParams.set(i,`${e}`),this.url.searchParams.set(a,`${t-e+1}`),this}abortSignal(e){return this.signal=e,this}single(){return this.headers.set(`Accept`,`application/vnd.pgrst.object+json`),this}maybeSingle(){return this.isMaybeSingle=!0,this}csv(){return this.headers.set(`Accept`,`text/csv`),this}geojson(){return this.headers.set(`Accept`,`application/geo+json`),this}explain({analyze:e=!1,verbose:t=!1,settings:n=!1,buffers:r=!1,wal:i=!1,format:a=`text`}={}){let o=[e?`analyze`:null,t?`verbose`:null,n?`settings`:null,r?`buffers`:null,i?`wal`:null].filter(Boolean).join(`|`),s=this.headers.get(`Accept`)??`application/json`;return this.headers.set(`Accept`,`application/vnd.pgrst.plan+${a}; for="${s}"; options=${o};`),this}rollback(){return this.headers.append(`Prefer`,`tx=rollback`),this}returns(){return this}maxAffected(e){return this.headers.append(`Prefer`,`handling=strict`),this.headers.append(`Prefer`,`max-affected=${e}`),this}},re=RegExp(`[,()]`),y=class extends ne{eq(e,t){return this.url.searchParams.append(e,`eq.${t}`),this}neq(e,t){return this.url.searchParams.append(e,`neq.${t}`),this}gt(e,t){return this.url.searchParams.append(e,`gt.${t}`),this}gte(e,t){return this.url.searchParams.append(e,`gte.${t}`),this}lt(e,t){return this.url.searchParams.append(e,`lt.${t}`),this}lte(e,t){return this.url.searchParams.append(e,`lte.${t}`),this}like(e,t){return this.url.searchParams.append(e,`like.${t}`),this}likeAllOf(e,t){return this.url.searchParams.append(e,`like(all).{${t.join(`,`)}}`),this}likeAnyOf(e,t){return this.url.searchParams.append(e,`like(any).{${t.join(`,`)}}`),this}ilike(e,t){return this.url.searchParams.append(e,`ilike.${t}`),this}ilikeAllOf(e,t){return this.url.searchParams.append(e,`ilike(all).{${t.join(`,`)}}`),this}ilikeAnyOf(e,t){return this.url.searchParams.append(e,`ilike(any).{${t.join(`,`)}}`),this}regexMatch(e,t){return this.url.searchParams.append(e,`match.${t}`),this}regexIMatch(e,t){return this.url.searchParams.append(e,`imatch.${t}`),this}is(e,t){return this.url.searchParams.append(e,`is.${t}`),this}isDistinct(e,t){return this.url.searchParams.append(e,`isdistinct.${t}`),this}in(e,t){let n=Array.from(new Set(t)).map(e=>typeof e==`string`&&re.test(e)?`"${e}"`:`${e}`).join(`,`);return this.url.searchParams.append(e,`in.(${n})`),this}notIn(e,t){let n=Array.from(new Set(t)).map(e=>typeof e==`string`&&re.test(e)?`"${e}"`:`${e}`).join(`,`);return this.url.searchParams.append(e,`not.in.(${n})`),this}contains(e,t){return typeof t==`string`?this.url.searchParams.append(e,`cs.${t}`):Array.isArray(t)?this.url.searchParams.append(e,`cs.{${t.join(`,`)}}`):this.url.searchParams.append(e,`cs.${JSON.stringify(t)}`),this}containedBy(e,t){return typeof t==`string`?this.url.searchParams.append(e,`cd.${t}`):Array.isArray(t)?this.url.searchParams.append(e,`cd.{${t.join(`,`)}}`):this.url.searchParams.append(e,`cd.${JSON.stringify(t)}`),this}rangeGt(e,t){return this.url.searchParams.append(e,`sr.${t}`),this}rangeGte(e,t){return this.url.searchParams.append(e,`nxl.${t}`),this}rangeLt(e,t){return this.url.searchParams.append(e,`sl.${t}`),this}rangeLte(e,t){return this.url.searchParams.append(e,`nxr.${t}`),this}rangeAdjacent(e,t){return this.url.searchParams.append(e,`adj.${t}`),this}overlaps(e,t){return typeof t==`string`?this.url.searchParams.append(e,`ov.${t}`):this.url.searchParams.append(e,`ov.{${t.join(`,`)}}`),this}textSearch(e,t,{config:n,type:r}={}){let i=``;r===`plain`?i=`pl`:r===`phrase`?i=`ph`:r===`websearch`&&(i=`w`);let a=n===void 0?``:`(${n})`;return this.url.searchParams.append(e,`${i}fts${a}.${t}`),this}match(e){return Object.entries(e).filter(([e,t])=>t!==void 0).forEach(([e,t])=>{this.url.searchParams.append(e,`eq.${t}`)}),this}not(e,t,n){return this.url.searchParams.append(e,`not.${t}.${n}`),this}or(e,{foreignTable:t,referencedTable:n=t}={}){let r=n?`${n}.or`:`or`;return this.url.searchParams.append(r,`(${e})`),this}filter(e,t,n){return this.url.searchParams.append(e,`${t}.${n}`),this}},ie=class{constructor(e,{headers:t={},schema:n,fetch:r,urlLengthLimit:i=8e3}){this.url=e,this.headers=new Headers(t),this.schema=n,this.fetch=r,this.urlLengthLimit=i}cloneRequestState(){return{url:new URL(this.url.toString()),headers:new Headers(this.headers)}}select(e,t){let{head:n=!1,count:r}=t??{},i=n?`HEAD`:`GET`,a=!1,o=(e??`*`).split(``).map(e=>/\s/.test(e)&&!a?``:(e===`"`&&(a=!a),e)).join(``),{url:s,headers:c}=this.cloneRequestState();return s.searchParams.set(`select`,o),r&&c.append(`Prefer`,`count=${r}`),new y({method:i,url:s,headers:c,schema:this.schema,fetch:this.fetch,urlLengthLimit:this.urlLengthLimit})}insert(e,{count:t,defaultToNull:n=!0}={}){let{url:r,headers:i}=this.cloneRequestState();if(t&&i.append(`Prefer`,`count=${t}`),n||i.append(`Prefer`,`missing=default`),Array.isArray(e)){let t=e.reduce((e,t)=>e.concat(Object.keys(t)),[]);if(t.length>0){let e=[...new Set(t)].map(e=>`"${e}"`);r.searchParams.set(`columns`,e.join(`,`))}}return new y({method:`POST`,url:r,headers:i,schema:this.schema,body:e,fetch:this.fetch??fetch,urlLengthLimit:this.urlLengthLimit})}upsert(e,{onConflict:t,ignoreDuplicates:n=!1,count:r,defaultToNull:i=!0}={}){let{url:a,headers:o}=this.cloneRequestState();if(o.append(`Prefer`,`resolution=${n?`ignore`:`merge`}-duplicates`),t!==void 0&&a.searchParams.set(`on_conflict`,t),r&&o.append(`Prefer`,`count=${r}`),i||o.append(`Prefer`,`missing=default`),Array.isArray(e)){let t=e.reduce((e,t)=>e.concat(Object.keys(t)),[]);if(t.length>0){let e=[...new Set(t)].map(e=>`"${e}"`);a.searchParams.set(`columns`,e.join(`,`))}}return new y({method:`POST`,url:a,headers:o,schema:this.schema,body:e,fetch:this.fetch??fetch,urlLengthLimit:this.urlLengthLimit})}update(e,{count:t}={}){let{url:n,headers:r}=this.cloneRequestState();return t&&r.append(`Prefer`,`count=${t}`),new y({method:`PATCH`,url:n,headers:r,schema:this.schema,body:e,fetch:this.fetch??fetch,urlLengthLimit:this.urlLengthLimit})}delete({count:e}={}){let{url:t,headers:n}=this.cloneRequestState();return e&&n.append(`Prefer`,`count=${e}`),new y({method:`DELETE`,url:t,headers:n,schema:this.schema,fetch:this.fetch??fetch,urlLengthLimit:this.urlLengthLimit})}};function ae(e){"@babel/helpers - typeof";return ae=typeof Symbol==`function`&&typeof Symbol.iterator==`symbol`?function(e){return typeof e}:function(e){return e&&typeof Symbol==`function`&&e.constructor===Symbol&&e!==Symbol.prototype?`symbol`:typeof e},ae(e)}function oe(e,t){if(ae(e)!=`object`||!e)return e;var n=e[Symbol.toPrimitive];if(n!==void 0){var r=n.call(e,t||`default`);if(ae(r)!=`object`)return r;throw TypeError(`@@toPrimitive must return a primitive value.`)}return(t===`string`?String:Number)(e)}function se(e){var t=oe(e,`string`);return ae(t)==`symbol`?t:t+``}function ce(e,t,n){return(t=se(t))in e?Object.defineProperty(e,t,{value:n,enumerable:!0,configurable:!0,writable:!0}):e[t]=n,e}function le(e,t){var n=Object.keys(e);if(Object.getOwnPropertySymbols){var r=Object.getOwnPropertySymbols(e);t&&(r=r.filter(function(t){return Object.getOwnPropertyDescriptor(e,t).enumerable})),n.push.apply(n,r)}return n}function ue(e){for(var t=1;t<arguments.length;t++){var n=arguments[t]==null?{}:arguments[t];t%2?le(Object(n),!0).forEach(function(t){ce(e,t,n[t])}):Object.getOwnPropertyDescriptors?Object.defineProperties(e,Object.getOwnPropertyDescriptors(n)):le(Object(n)).forEach(function(t){Object.defineProperty(e,t,Object.getOwnPropertyDescriptor(n,t))})}return e}var de=class e{constructor(e,{headers:t={},schema:n,fetch:r,timeout:i,urlLengthLimit:a=8e3}={}){this.url=e,this.headers=new Headers(t),this.schemaName=n,this.urlLengthLimit=a;let o=r??globalThis.fetch;i!==void 0&&i>0?this.fetch=(e,t)=>{let n=new AbortController,r=setTimeout(()=>n.abort(),i),a=t?.signal;if(a){if(a.aborted)return clearTimeout(r),o(e,t);let i=()=>{clearTimeout(r),n.abort()};return a.addEventListener(`abort`,i,{once:!0}),o(e,ue(ue({},t),{},{signal:n.signal})).finally(()=>{clearTimeout(r),a.removeEventListener(`abort`,i)})}return o(e,ue(ue({},t),{},{signal:n.signal})).finally(()=>clearTimeout(r))}:this.fetch=o}from(e){if(!e||typeof e!=`string`||e.trim()===``)throw Error(`Invalid relation name: relation must be a non-empty string.`);return new ie(new URL(`${this.url}/${e}`),{headers:new Headers(this.headers),schema:this.schemaName,fetch:this.fetch,urlLengthLimit:this.urlLengthLimit})}schema(t){return new e(this.url,{headers:this.headers,schema:t,fetch:this.fetch,urlLengthLimit:this.urlLengthLimit})}rpc(e,t={},{head:n=!1,get:r=!1,count:i}={}){let a,o=new URL(`${this.url}/rpc/${e}`),s,c=e=>typeof e==`object`&&!!e&&(!Array.isArray(e)||e.some(c)),l=n&&Object.values(t).some(c);l?(a=`POST`,s=t):n||r?(a=n?`HEAD`:`GET`,Object.entries(t).filter(([e,t])=>t!==void 0).map(([e,t])=>[e,Array.isArray(t)?`{${t.join(`,`)}}`:`${t}`]).forEach(([e,t])=>{o.searchParams.append(e,t)})):(a=`POST`,s=t);let u=new Headers(this.headers);return l?u.set(`Prefer`,i?`count=${i},return=minimal`:`return=minimal`):i&&u.set(`Prefer`,`count=${i}`),new y({method:a,url:o,headers:u,schema:this.schemaName,body:s,fetch:this.fetch??fetch,urlLengthLimit:this.urlLengthLimit})}},fe=class{constructor(){}static detectEnvironment(){if(typeof WebSocket<`u`)return{type:`native`,constructor:WebSocket};if(typeof globalThis<`u`&&globalThis.WebSocket!==void 0)return{type:`native`,constructor:globalThis.WebSocket};if(typeof global<`u`&&global.WebSocket!==void 0)return{type:`native`,constructor:global.WebSocket};if(typeof globalThis<`u`&&globalThis.WebSocketPair!==void 0&&globalThis.WebSocket===void 0)return{type:`cloudflare`,error:`Cloudflare Workers detected. WebSocket clients are not supported in Cloudflare Workers.`,workaround:`Use Cloudflare Workers WebSocket API for server-side WebSocket handling, or deploy to a different runtime.`};if(typeof globalThis<`u`&&globalThis.EdgeRuntime||typeof navigator<`u`&&navigator.userAgent?.includes(`Vercel-Edge`))return{type:`unsupported`,error:`Edge runtime detected (Vercel Edge/Netlify Edge). WebSockets are not supported in edge functions.`,workaround:`Use serverless functions or a different deployment target for WebSocket functionality.`};let e=globalThis.process;if(e){let t=e.versions;if(t&&t.node){let e=t.node,n=parseInt(e.replace(/^v/,``).split(`.`)[0]);return n>=22?globalThis.WebSocket===void 0?{type:`unsupported`,error:`Node.js ${n} detected but native WebSocket not found.`,workaround:`Provide a WebSocket implementation via the transport option.`}:{type:`native`,constructor:globalThis.WebSocket}:{type:`unsupported`,error:`Node.js ${n} detected without native WebSocket support.`,workaround:`For Node.js < 22, install "ws" package and provide it via the transport option:
import ws from "ws"
new RealtimeClient(url, { transport: ws })`}}}return{type:`unsupported`,error:`Unknown JavaScript runtime without WebSocket support.`,workaround:`Ensure you're running in a supported environment (browser, Node.js, Deno) or provide a custom WebSocket implementation.`}}static getWebSocketConstructor(){let e=this.detectEnvironment();if(e.constructor)return e.constructor;let t=e.error||`WebSocket not supported in this environment.`;throw e.workaround&&(t+=`\n\nSuggested solution: ${e.workaround}`),Error(t)}static isWebSocketSupported(){try{let e=this.detectEnvironment();return e.type===`native`||e.type===`ws`}catch{return!1}}},pe=`realtime-js/2.100.1`,me=`1.0.0`,he=`2.0.0`,ge=he,_e=1e4,b={closed:`closed`,errored:`errored`,joined:`joined`,joining:`joining`,leaving:`leaving`},ve={close:`phx_close`,error:`phx_error`,join:`phx_join`,reply:`phx_reply`,leave:`phx_leave`,access_token:`access_token`},ye={connecting:`connecting`,open:`open`,closing:`closing`,closed:`closed`},be=class{constructor(e){this.HEADER_LENGTH=1,this.USER_BROADCAST_PUSH_META_LENGTH=6,this.KINDS={userBroadcastPush:3,userBroadcast:4},this.BINARY_ENCODING=0,this.JSON_ENCODING=1,this.BROADCAST_EVENT=`broadcast`,this.allowedMetadataKeys=[],this.allowedMetadataKeys=e??[]}encode(e,t){if(e.event===this.BROADCAST_EVENT&&!(e.payload instanceof ArrayBuffer)&&typeof e.payload.event==`string`)return t(this._binaryEncodeUserBroadcastPush(e));let n=[e.join_ref,e.ref,e.topic,e.event,e.payload];return t(JSON.stringify(n))}_binaryEncodeUserBroadcastPush(e){return this._isArrayBuffer(e.payload?.payload)?this._encodeBinaryUserBroadcastPush(e):this._encodeJsonUserBroadcastPush(e)}_encodeBinaryUserBroadcastPush(e){let t=e.payload?.payload??new ArrayBuffer(0);return this._encodeUserBroadcastPush(e,this.BINARY_ENCODING,t)}_encodeJsonUserBroadcastPush(e){let t=e.payload?.payload??{},n=new TextEncoder().encode(JSON.stringify(t)).buffer;return this._encodeUserBroadcastPush(e,this.JSON_ENCODING,n)}_encodeUserBroadcastPush(e,t,n){let r=e.topic,i=e.ref??``,a=e.join_ref??``,o=e.payload.event,s=this.allowedMetadataKeys?this._pick(e.payload,this.allowedMetadataKeys):{},c=Object.keys(s).length===0?``:JSON.stringify(s);if(a.length>255)throw Error(`joinRef length ${a.length} exceeds maximum of 255`);if(i.length>255)throw Error(`ref length ${i.length} exceeds maximum of 255`);if(r.length>255)throw Error(`topic length ${r.length} exceeds maximum of 255`);if(o.length>255)throw Error(`userEvent length ${o.length} exceeds maximum of 255`);if(c.length>255)throw Error(`metadata length ${c.length} exceeds maximum of 255`);let l=this.USER_BROADCAST_PUSH_META_LENGTH+a.length+i.length+r.length+o.length+c.length,u=new ArrayBuffer(this.HEADER_LENGTH+l),d=new DataView(u),f=0;d.setUint8(f++,this.KINDS.userBroadcastPush),d.setUint8(f++,a.length),d.setUint8(f++,i.length),d.setUint8(f++,r.length),d.setUint8(f++,o.length),d.setUint8(f++,c.length),d.setUint8(f++,t),Array.from(a,e=>d.setUint8(f++,e.charCodeAt(0))),Array.from(i,e=>d.setUint8(f++,e.charCodeAt(0))),Array.from(r,e=>d.setUint8(f++,e.charCodeAt(0))),Array.from(o,e=>d.setUint8(f++,e.charCodeAt(0))),Array.from(c,e=>d.setUint8(f++,e.charCodeAt(0)));var p=new Uint8Array(u.byteLength+n.byteLength);return p.set(new Uint8Array(u),0),p.set(new Uint8Array(n),u.byteLength),p.buffer}decode(e,t){if(this._isArrayBuffer(e))return t(this._binaryDecode(e));if(typeof e==`string`){let[n,r,i,a,o]=JSON.parse(e);return t({join_ref:n,ref:r,topic:i,event:a,payload:o})}return t({})}_binaryDecode(e){let t=new DataView(e),n=t.getUint8(0),r=new TextDecoder;switch(n){case this.KINDS.userBroadcast:return this._decodeUserBroadcast(e,t,r)}}_decodeUserBroadcast(e,t,n){let r=t.getUint8(1),i=t.getUint8(2),a=t.getUint8(3),o=t.getUint8(4),s=this.HEADER_LENGTH+4,c=n.decode(e.slice(s,s+r));s+=r;let l=n.decode(e.slice(s,s+i));s+=i;let u=n.decode(e.slice(s,s+a));s+=a;let d=e.slice(s,e.byteLength),f=o===this.JSON_ENCODING?JSON.parse(n.decode(d)):d,p={type:this.BROADCAST_EVENT,event:l,payload:f};return a>0&&(p.meta=JSON.parse(u)),{join_ref:null,ref:null,topic:c,event:this.BROADCAST_EVENT,payload:p}}_isArrayBuffer(e){return e instanceof ArrayBuffer||e?.constructor?.name===`ArrayBuffer`}_pick(e,t){return!e||typeof e!=`object`?{}:Object.fromEntries(Object.entries(e).filter(([e])=>t.includes(e)))}},x;(function(e){e.abstime=`abstime`,e.bool=`bool`,e.date=`date`,e.daterange=`daterange`,e.float4=`float4`,e.float8=`float8`,e.int2=`int2`,e.int4=`int4`,e.int4range=`int4range`,e.int8=`int8`,e.int8range=`int8range`,e.json=`json`,e.jsonb=`jsonb`,e.money=`money`,e.numeric=`numeric`,e.oid=`oid`,e.reltime=`reltime`,e.text=`text`,e.time=`time`,e.timestamp=`timestamp`,e.timestamptz=`timestamptz`,e.timetz=`timetz`,e.tsrange=`tsrange`,e.tstzrange=`tstzrange`})(x||={});var xe=(e,t,n={})=>{let r=n.skipTypes??[];return t?Object.keys(t).reduce((n,i)=>(n[i]=Se(i,e,t,r),n),{}):{}},Se=(e,t,n,r)=>{let i=t.find(t=>t.name===e)?.type,a=n[e];return i&&!r.includes(i)?Ce(i,a):we(a)},Ce=(e,t)=>{if(e.charAt(0)===`_`)return Oe(t,e.slice(1,e.length));switch(e){case x.bool:return Te(t);case x.float4:case x.float8:case x.int2:case x.int4:case x.int8:case x.numeric:case x.oid:return Ee(t);case x.json:case x.jsonb:return De(t);case x.timestamp:return ke(t);case x.abstime:case x.date:case x.daterange:case x.int4range:case x.int8range:case x.money:case x.reltime:case x.text:case x.time:case x.timestamptz:case x.timetz:case x.tsrange:case x.tstzrange:return we(t);default:return we(t)}},we=e=>e,Te=e=>{switch(e){case`t`:return!0;case`f`:return!1;default:return e}},Ee=e=>{if(typeof e==`string`){let t=parseFloat(e);if(!Number.isNaN(t))return t}return e},De=e=>{if(typeof e==`string`)try{return JSON.parse(e)}catch{return e}return e},Oe=(e,t)=>{if(typeof e!=`string`)return e;let n=e.length-1,r=e[n];if(e[0]===`{`&&r===`}`){let r,i=e.slice(1,n);try{r=JSON.parse(`[`+i+`]`)}catch{r=i?i.split(`,`):[]}return r.map(e=>Ce(t,e))}return e},ke=e=>typeof e==`string`?e.replace(` `,`T`):e,Ae=e=>{let t=new URL(e);return t.protocol=t.protocol.replace(/^ws/i,`http`),t.pathname=t.pathname.replace(/\/+$/,``).replace(/\/socket\/websocket$/i,``).replace(/\/socket$/i,``).replace(/\/websocket$/i,``),t.pathname===``||t.pathname===`/`?t.pathname=`/api/broadcast`:t.pathname+=`/api/broadcast`,t.href},je=e=>typeof e==`function`?e:function(){return e},Me=typeof self<`u`?self:null,S=typeof window<`u`?window:null,C=Me||S||globalThis,Ne=`2.0.0`,Pe=1e4,Fe=1e3,w={connecting:0,open:1,closing:2,closed:3},T={closed:`closed`,errored:`errored`,joined:`joined`,joining:`joining`,leaving:`leaving`},E={close:`phx_close`,error:`phx_error`,join:`phx_join`,reply:`phx_reply`,leave:`phx_leave`},Ie={longpoll:`longpoll`,websocket:`websocket`},Le={complete:4},Re=`base64url.bearer.phx.`,ze=class{constructor(e,t,n,r){this.channel=e,this.event=t,this.payload=n||function(){return{}},this.receivedResp=null,this.timeout=r,this.timeoutTimer=null,this.recHooks=[],this.sent=!1,this.ref=void 0}resend(e){this.timeout=e,this.reset(),this.send()}send(){this.hasReceived(`timeout`)||(this.startTimeout(),this.sent=!0,this.channel.socket.push({topic:this.channel.topic,event:this.event,payload:this.payload(),ref:this.ref,join_ref:this.channel.joinRef()}))}receive(e,t){return this.hasReceived(e)&&t(this.receivedResp.response),this.recHooks.push({status:e,callback:t}),this}reset(){this.cancelRefEvent(),this.ref=null,this.refEvent=null,this.receivedResp=null,this.sent=!1}destroy(){this.cancelRefEvent(),this.cancelTimeout()}matchReceive({status:e,response:t,_ref:n}){this.recHooks.filter(t=>t.status===e).forEach(e=>e.callback(t))}cancelRefEvent(){this.refEvent&&this.channel.off(this.refEvent)}cancelTimeout(){clearTimeout(this.timeoutTimer),this.timeoutTimer=null}startTimeout(){this.timeoutTimer&&this.cancelTimeout(),this.ref=this.channel.socket.makeRef(),this.refEvent=this.channel.replyEventName(this.ref),this.channel.on(this.refEvent,e=>{this.cancelRefEvent(),this.cancelTimeout(),this.receivedResp=e,this.matchReceive(e)}),this.timeoutTimer=setTimeout(()=>{this.trigger(`timeout`,{})},this.timeout)}hasReceived(e){return this.receivedResp&&this.receivedResp.status===e}trigger(e,t){this.channel.trigger(this.refEvent,{status:e,response:t})}},Be=class{constructor(e,t){this.callback=e,this.timerCalc=t,this.timer=void 0,this.tries=0}reset(){this.tries=0,clearTimeout(this.timer)}scheduleTimeout(){clearTimeout(this.timer),this.timer=setTimeout(()=>{this.tries+=1,this.callback()},this.timerCalc(this.tries+1))}},Ve=class{constructor(e,t,n){this.state=T.closed,this.topic=e,this.params=je(t||{}),this.socket=n,this.bindings=[],this.bindingRef=0,this.timeout=this.socket.timeout,this.joinedOnce=!1,this.joinPush=new ze(this,E.join,this.params,this.timeout),this.pushBuffer=[],this.stateChangeRefs=[],this.rejoinTimer=new Be(()=>{this.socket.isConnected()&&this.rejoin()},this.socket.rejoinAfterMs),this.stateChangeRefs.push(this.socket.onError(()=>this.rejoinTimer.reset())),this.stateChangeRefs.push(this.socket.onOpen(()=>{this.rejoinTimer.reset(),this.isErrored()&&this.rejoin()})),this.joinPush.receive(`ok`,()=>{this.state=T.joined,this.rejoinTimer.reset(),this.pushBuffer.forEach(e=>e.send()),this.pushBuffer=[]}),this.joinPush.receive(`error`,e=>{this.state=T.errored,this.socket.hasLogger()&&this.socket.log(`channel`,`error ${this.topic}`,e),this.socket.isConnected()&&this.rejoinTimer.scheduleTimeout()}),this.onClose(()=>{this.rejoinTimer.reset(),this.socket.hasLogger()&&this.socket.log(`channel`,`close ${this.topic}`),this.state=T.closed,this.socket.remove(this)}),this.onError(e=>{this.socket.hasLogger()&&this.socket.log(`channel`,`error ${this.topic}`,e),this.isJoining()&&this.joinPush.reset(),this.state=T.errored,this.socket.isConnected()&&this.rejoinTimer.scheduleTimeout()}),this.joinPush.receive(`timeout`,()=>{this.socket.hasLogger()&&this.socket.log(`channel`,`timeout ${this.topic}`,this.joinPush.timeout),new ze(this,E.leave,je({}),this.timeout).send(),this.state=T.errored,this.joinPush.reset(),this.socket.isConnected()&&this.rejoinTimer.scheduleTimeout()}),this.on(E.reply,(e,t)=>{this.trigger(this.replyEventName(t),e)})}join(e=this.timeout){if(this.joinedOnce)throw Error(`tried to join multiple times. 'join' can only be called a single time per channel instance`);return this.timeout=e,this.joinedOnce=!0,this.rejoin(),this.joinPush}teardown(){this.pushBuffer.forEach(e=>e.destroy()),this.pushBuffer=[],this.rejoinTimer.reset(),this.joinPush.destroy(),this.state=T.closed,this.bindings=[]}onClose(e){this.on(E.close,e)}onError(e){return this.on(E.error,t=>e(t))}on(e,t){let n=this.bindingRef++;return this.bindings.push({event:e,ref:n,callback:t}),n}off(e,t){this.bindings=this.bindings.filter(n=>!(n.event===e&&(t===void 0||t===n.ref)))}canPush(){return this.socket.isConnected()&&this.isJoined()}push(e,t,n=this.timeout){if(t||={},!this.joinedOnce)throw Error(`tried to push '${e}' to '${this.topic}' before joining. Use channel.join() before pushing events`);let r=new ze(this,e,function(){return t},n);return this.canPush()?r.send():(r.startTimeout(),this.pushBuffer.push(r)),r}leave(e=this.timeout){this.rejoinTimer.reset(),this.joinPush.cancelTimeout(),this.state=T.leaving;let t=()=>{this.socket.hasLogger()&&this.socket.log(`channel`,`leave ${this.topic}`),this.trigger(E.close,`leave`)},n=new ze(this,E.leave,je({}),e);return n.receive(`ok`,()=>t()).receive(`timeout`,()=>t()),n.send(),this.canPush()||n.trigger(`ok`,{}),n}onMessage(e,t,n){return t}filterBindings(e,t,n){return!0}isMember(e,t,n,r){return this.topic===e?r&&r!==this.joinRef()?(this.socket.hasLogger()&&this.socket.log(`channel`,`dropping outdated message`,{topic:e,event:t,payload:n,joinRef:r}),!1):!0:!1}joinRef(){return this.joinPush.ref}rejoin(e=this.timeout){this.isLeaving()||(this.socket.leaveOpenTopic(this.topic),this.state=T.joining,this.joinPush.resend(e))}trigger(e,t,n,r){let i=this.onMessage(e,t,n,r);if(t&&!i)throw Error(`channel onMessage callbacks must return the payload, modified or unmodified`);let a=this.bindings.filter(r=>r.event===e&&this.filterBindings(r,t,n));for(let e=0;e<a.length;e++)a[e].callback(i,n,r||this.joinRef())}replyEventName(e){return`chan_reply_${e}`}isClosed(){return this.state===T.closed}isErrored(){return this.state===T.errored}isJoined(){return this.state===T.joined}isJoining(){return this.state===T.joining}isLeaving(){return this.state===T.leaving}},He=class{static request(e,t,n,r,i,a,o){if(C.XDomainRequest){let n=new C.XDomainRequest;return this.xdomainRequest(n,e,t,r,i,a,o)}else if(C.XMLHttpRequest){let s=new C.XMLHttpRequest;return this.xhrRequest(s,e,t,n,r,i,a,o)}else if(C.fetch&&C.AbortController)return this.fetchRequest(e,t,n,r,i,a,o);else throw Error(`No suitable XMLHttpRequest implementation found`)}static fetchRequest(e,t,n,r,i,a,o){let s={method:e,headers:n,body:r},c=null;return i&&(c=new AbortController,setTimeout(()=>c.abort(),i),s.signal=c.signal),C.fetch(t,s).then(e=>e.text()).then(e=>this.parseJSON(e)).then(e=>o&&o(e)).catch(e=>{e.name===`AbortError`&&a?a():o&&o(null)}),c}static xdomainRequest(e,t,n,r,i,a,o){return e.timeout=i,e.open(t,n),e.onload=()=>{let t=this.parseJSON(e.responseText);o&&o(t)},a&&(e.ontimeout=a),e.onprogress=()=>{},e.send(r),e}static xhrRequest(e,t,n,r,i,a,o,s){e.open(t,n,!0),e.timeout=a;for(let[t,n]of Object.entries(r))e.setRequestHeader(t,n);return e.onerror=()=>s&&s(null),e.onreadystatechange=()=>{e.readyState===Le.complete&&s&&s(this.parseJSON(e.responseText))},o&&(e.ontimeout=o),e.send(i),e}static parseJSON(e){if(!e||e===``)return null;try{return JSON.parse(e)}catch{return console&&console.log(`failed to parse JSON response`,e),null}}static serialize(e,t){let n=[];for(var r in e){if(!Object.prototype.hasOwnProperty.call(e,r))continue;let i=t?`${t}[${r}]`:r,a=e[r];typeof a==`object`?n.push(this.serialize(a,i)):n.push(encodeURIComponent(i)+`=`+encodeURIComponent(a))}return n.join(`&`)}static appendParams(e,t){return Object.keys(t).length===0?e:`${e}${e.match(/\?/)?`&`:`?`}${this.serialize(t)}`}},Ue=e=>{let t=``,n=new Uint8Array(e),r=n.byteLength;for(let e=0;e<r;e++)t+=String.fromCharCode(n[e]);return btoa(t)},D=class{constructor(e,t){t&&t.length===2&&t[1].startsWith(Re)&&(this.authToken=atob(t[1].slice(Re.length))),this.endPoint=null,this.token=null,this.skipHeartbeat=!0,this.reqs=new Set,this.awaitingBatchAck=!1,this.currentBatch=null,this.currentBatchTimer=null,this.batchBuffer=[],this.onopen=function(){},this.onerror=function(){},this.onmessage=function(){},this.onclose=function(){},this.pollEndpoint=this.normalizeEndpoint(e),this.readyState=w.connecting,setTimeout(()=>this.poll(),0)}normalizeEndpoint(e){return e.replace(`ws://`,`http://`).replace(`wss://`,`https://`).replace(RegExp(`(.*)/`+Ie.websocket),`$1/`+Ie.longpoll)}endpointURL(){return He.appendParams(this.pollEndpoint,{token:this.token})}closeAndRetry(e,t,n){this.close(e,t,n),this.readyState=w.connecting}ontimeout(){this.onerror(`timeout`),this.closeAndRetry(1005,`timeout`,!1)}isActive(){return this.readyState===w.open||this.readyState===w.connecting}poll(){let e={Accept:`application/json`};this.authToken&&(e[`X-Phoenix-AuthToken`]=this.authToken),this.ajax(`GET`,e,null,()=>this.ontimeout(),e=>{if(e){var{status:t,token:n,messages:r}=e;if(t===410&&this.token!==null){this.onerror(410),this.closeAndRetry(3410,`session_gone`,!1);return}this.token=n}else t=0;switch(t){case 200:r.forEach(e=>{setTimeout(()=>this.onmessage({data:e}),0)}),this.poll();break;case 204:this.poll();break;case 410:this.readyState=w.open,this.onopen({}),this.poll();break;case 403:this.onerror(403),this.close(1008,`forbidden`,!1);break;case 0:case 500:this.onerror(500),this.closeAndRetry(1011,`internal server error`,500);break;default:throw Error(`unhandled poll status ${t}`)}})}send(e){typeof e!=`string`&&(e=Ue(e)),this.currentBatch?this.currentBatch.push(e):this.awaitingBatchAck?this.batchBuffer.push(e):(this.currentBatch=[e],this.currentBatchTimer=setTimeout(()=>{this.batchSend(this.currentBatch),this.currentBatch=null},0))}batchSend(e){this.awaitingBatchAck=!0,this.ajax(`POST`,{"Content-Type":`application/x-ndjson`},e.join(`
`),()=>this.onerror(`timeout`),e=>{this.awaitingBatchAck=!1,!e||e.status!==200?(this.onerror(e&&e.status),this.closeAndRetry(1011,`internal server error`,!1)):this.batchBuffer.length>0&&(this.batchSend(this.batchBuffer),this.batchBuffer=[])})}close(e,t,n){for(let e of this.reqs)e.abort();this.readyState=w.closed;let r=Object.assign({code:1e3,reason:void 0,wasClean:!0},{code:e,reason:t,wasClean:n});this.batchBuffer=[],clearTimeout(this.currentBatchTimer),this.currentBatchTimer=null,typeof CloseEvent<`u`?this.onclose(new CloseEvent(`close`,r)):this.onclose(r)}ajax(e,t,n,r,i){let a;a=He.request(e,this.endpointURL(),t,n,this.timeout,()=>{this.reqs.delete(a),r()},e=>{this.reqs.delete(a),this.isActive()&&i(e)}),this.reqs.add(a)}},We=class e{constructor(t,n={}){let r=n.events||{state:`presence_state`,diff:`presence_diff`};this.state={},this.pendingDiffs=[],this.channel=t,this.joinRef=null,this.caller={onJoin:function(){},onLeave:function(){},onSync:function(){}},this.channel.on(r.state,t=>{let{onJoin:n,onLeave:r,onSync:i}=this.caller;this.joinRef=this.channel.joinRef(),this.state=e.syncState(this.state,t,n,r),this.pendingDiffs.forEach(t=>{this.state=e.syncDiff(this.state,t,n,r)}),this.pendingDiffs=[],i()}),this.channel.on(r.diff,t=>{let{onJoin:n,onLeave:r,onSync:i}=this.caller;this.inPendingSyncState()?this.pendingDiffs.push(t):(this.state=e.syncDiff(this.state,t,n,r),i())})}onJoin(e){this.caller.onJoin=e}onLeave(e){this.caller.onLeave=e}onSync(e){this.caller.onSync=e}list(t){return e.list(this.state,t)}inPendingSyncState(){return!this.joinRef||this.joinRef!==this.channel.joinRef()}static syncState(e,t,n,r){let i=this.clone(e),a={},o={};return this.map(i,(e,n)=>{t[e]||(o[e]=n)}),this.map(t,(e,t)=>{let n=i[e];if(n){let r=t.metas.map(e=>e.phx_ref),i=n.metas.map(e=>e.phx_ref),s=t.metas.filter(e=>i.indexOf(e.phx_ref)<0),c=n.metas.filter(e=>r.indexOf(e.phx_ref)<0);s.length>0&&(a[e]=t,a[e].metas=s),c.length>0&&(o[e]=this.clone(n),o[e].metas=c)}else a[e]=t}),this.syncDiff(i,{joins:a,leaves:o},n,r)}static syncDiff(e,t,n,r){let{joins:i,leaves:a}=this.clone(t);return n||=function(){},r||=function(){},this.map(i,(t,r)=>{let i=e[t];if(e[t]=this.clone(r),i){let n=e[t].metas.map(e=>e.phx_ref),r=i.metas.filter(e=>n.indexOf(e.phx_ref)<0);e[t].metas.unshift(...r)}n(t,i,r)}),this.map(a,(t,n)=>{let i=e[t];if(!i)return;let a=n.metas.map(e=>e.phx_ref);i.metas=i.metas.filter(e=>a.indexOf(e.phx_ref)<0),r(t,i,n),i.metas.length===0&&delete e[t]}),e}static list(e,t){return t||=function(e,t){return t},this.map(e,(e,n)=>t(e,n))}static map(e,t){return Object.getOwnPropertyNames(e).map(n=>t(n,e[n]))}static clone(e){return JSON.parse(JSON.stringify(e))}},Ge={HEADER_LENGTH:1,META_LENGTH:4,KINDS:{push:0,reply:1,broadcast:2},encode(e,t){if(e.payload.constructor===ArrayBuffer)return t(this.binaryEncode(e));{let n=[e.join_ref,e.ref,e.topic,e.event,e.payload];return t(JSON.stringify(n))}},decode(e,t){if(e.constructor===ArrayBuffer)return t(this.binaryDecode(e));{let[n,r,i,a,o]=JSON.parse(e);return t({join_ref:n,ref:r,topic:i,event:a,payload:o})}},binaryEncode(e){let{join_ref:t,ref:n,event:r,topic:i,payload:a}=e,o=this.META_LENGTH+t.length+n.length+i.length+r.length,s=new ArrayBuffer(this.HEADER_LENGTH+o),c=new DataView(s),l=0;c.setUint8(l++,this.KINDS.push),c.setUint8(l++,t.length),c.setUint8(l++,n.length),c.setUint8(l++,i.length),c.setUint8(l++,r.length),Array.from(t,e=>c.setUint8(l++,e.charCodeAt(0))),Array.from(n,e=>c.setUint8(l++,e.charCodeAt(0))),Array.from(i,e=>c.setUint8(l++,e.charCodeAt(0))),Array.from(r,e=>c.setUint8(l++,e.charCodeAt(0)));var u=new Uint8Array(s.byteLength+a.byteLength);return u.set(new Uint8Array(s),0),u.set(new Uint8Array(a),s.byteLength),u.buffer},binaryDecode(e){let t=new DataView(e),n=t.getUint8(0),r=new TextDecoder;switch(n){case this.KINDS.push:return this.decodePush(e,t,r);case this.KINDS.reply:return this.decodeReply(e,t,r);case this.KINDS.broadcast:return this.decodeBroadcast(e,t,r)}},decodePush(e,t,n){let r=t.getUint8(1),i=t.getUint8(2),a=t.getUint8(3),o=this.HEADER_LENGTH+this.META_LENGTH-1,s=n.decode(e.slice(o,o+r));o+=r;let c=n.decode(e.slice(o,o+i));o+=i;let l=n.decode(e.slice(o,o+a));return o+=a,{join_ref:s,ref:null,topic:c,event:l,payload:e.slice(o,e.byteLength)}},decodeReply(e,t,n){let r=t.getUint8(1),i=t.getUint8(2),a=t.getUint8(3),o=t.getUint8(4),s=this.HEADER_LENGTH+this.META_LENGTH,c=n.decode(e.slice(s,s+r));s+=r;let l=n.decode(e.slice(s,s+i));s+=i;let u=n.decode(e.slice(s,s+a));s+=a;let d=n.decode(e.slice(s,s+o));s+=o;let f={status:d,response:e.slice(s,e.byteLength)};return{join_ref:c,ref:l,topic:u,event:E.reply,payload:f}},decodeBroadcast(e,t,n){let r=t.getUint8(1),i=t.getUint8(2),a=this.HEADER_LENGTH+2,o=n.decode(e.slice(a,a+r));a+=r;let s=n.decode(e.slice(a,a+i));return a+=i,{join_ref:null,ref:null,topic:o,event:s,payload:e.slice(a,e.byteLength)}}},Ke=class{constructor(e,t={}){this.stateChangeCallbacks={open:[],close:[],error:[],message:[]},this.channels=[],this.sendBuffer=[],this.ref=0,this.fallbackRef=null,this.timeout=t.timeout||Pe,this.transport=t.transport||C.WebSocket||D,this.conn=void 0,this.primaryPassedHealthCheck=!1,this.longPollFallbackMs=t.longPollFallbackMs,this.fallbackTimer=null,this.sessionStore=t.sessionStorage||C&&C.sessionStorage,this.establishedConnections=0,this.defaultEncoder=Ge.encode.bind(Ge),this.defaultDecoder=Ge.decode.bind(Ge),this.closeWasClean=!0,this.disconnecting=!1,this.binaryType=t.binaryType||`arraybuffer`,this.connectClock=1,this.pageHidden=!1,this.encode=void 0,this.decode=void 0,this.transport===D?(this.encode=this.defaultEncoder,this.decode=this.defaultDecoder):(this.encode=t.encode||this.defaultEncoder,this.decode=t.decode||this.defaultDecoder);let n=null;S&&S.addEventListener&&(S.addEventListener(`pagehide`,e=>{this.conn&&(this.disconnect(),n=this.connectClock)}),S.addEventListener(`pageshow`,e=>{n===this.connectClock&&(n=null,this.connect())}),S.addEventListener(`visibilitychange`,()=>{document.visibilityState===`hidden`?this.pageHidden=!0:(this.pageHidden=!1,!this.isConnected()&&!this.closeWasClean&&this.teardown(()=>this.connect()))})),this.heartbeatIntervalMs=t.heartbeatIntervalMs||3e4,this.autoSendHeartbeat=t.autoSendHeartbeat??!0,this.heartbeatCallback=t.heartbeatCallback??(()=>{}),this.rejoinAfterMs=e=>t.rejoinAfterMs?t.rejoinAfterMs(e):[1e3,2e3,5e3][e-1]||1e4,this.reconnectAfterMs=e=>t.reconnectAfterMs?t.reconnectAfterMs(e):[10,50,100,150,200,250,500,1e3,2e3][e-1]||5e3,this.logger=t.logger||null,!this.logger&&t.debug&&(this.logger=(e,t,n)=>{console.log(`${e}: ${t}`,n)}),this.longpollerTimeout=t.longpollerTimeout||2e4,this.params=je(t.params||{}),this.endPoint=`${e}/${Ie.websocket}`,this.vsn=t.vsn||Ne,this.heartbeatTimeoutTimer=null,this.heartbeatTimer=null,this.heartbeatSentAt=null,this.pendingHeartbeatRef=null,this.reconnectTimer=new Be(()=>{if(this.pageHidden){this.log(`Not reconnecting as page is hidden!`),this.teardown();return}this.teardown(async()=>{t.beforeReconnect&&await t.beforeReconnect(),this.connect()})},this.reconnectAfterMs),this.authToken=t.authToken}getLongPollTransport(){return D}replaceTransport(e){this.connectClock++,this.closeWasClean=!0,clearTimeout(this.fallbackTimer),this.reconnectTimer.reset(),this.conn&&=(this.conn.close(),null),this.transport=e}protocol(){return location.protocol.match(/^https/)?`wss`:`ws`}endPointURL(){let e=He.appendParams(He.appendParams(this.endPoint,this.params()),{vsn:this.vsn});return e.charAt(0)===`/`?e.charAt(1)===`/`?`${this.protocol()}:${e}`:`${this.protocol()}://${location.host}${e}`:e}disconnect(e,t,n){this.connectClock++,this.disconnecting=!0,this.closeWasClean=!0,clearTimeout(this.fallbackTimer),this.reconnectTimer.reset(),this.teardown(()=>{this.disconnecting=!1,e&&e()},t,n)}connect(e){e&&(console&&console.log(`passing params to connect is deprecated. Instead pass :params to the Socket constructor`),this.params=je(e)),!(this.conn&&!this.disconnecting)&&(this.longPollFallbackMs&&this.transport!==D?this.connectWithFallback(D,this.longPollFallbackMs):this.transportConnect())}log(e,t,n){this.logger&&this.logger(e,t,n)}hasLogger(){return this.logger!==null}onOpen(e){let t=this.makeRef();return this.stateChangeCallbacks.open.push([t,e]),t}onClose(e){let t=this.makeRef();return this.stateChangeCallbacks.close.push([t,e]),t}onError(e){let t=this.makeRef();return this.stateChangeCallbacks.error.push([t,e]),t}onMessage(e){let t=this.makeRef();return this.stateChangeCallbacks.message.push([t,e]),t}onHeartbeat(e){this.heartbeatCallback=e}ping(e){if(!this.isConnected())return!1;let t=this.makeRef(),n=Date.now();this.push({topic:`phoenix`,event:`heartbeat`,payload:{},ref:t});let r=this.onMessage(i=>{i.ref===t&&(this.off([r]),e(Date.now()-n))});return!0}transportName(e){switch(e){case D:return`LongPoll`;default:return e.name}}transportConnect(){this.connectClock++,this.closeWasClean=!1;let e;this.authToken&&(e=[`phoenix`,`${Re}${btoa(this.authToken).replace(/=/g,``)}`]),this.conn=new this.transport(this.endPointURL(),e),this.conn.binaryType=this.binaryType,this.conn.timeout=this.longpollerTimeout,this.conn.onopen=()=>this.onConnOpen(),this.conn.onerror=e=>this.onConnError(e),this.conn.onmessage=e=>this.onConnMessage(e),this.conn.onclose=e=>this.onConnClose(e)}getSession(e){return this.sessionStore&&this.sessionStore.getItem(e)}storeSession(e,t){this.sessionStore&&this.sessionStore.setItem(e,t)}connectWithFallback(e,t=2500){clearTimeout(this.fallbackTimer);let n=!1,r=!0,i,a=this.transportName(e),o=t=>{this.log(`transport`,`falling back to ${a}...`,t),this.off([void 0,i]),r=!1,this.replaceTransport(e),this.transportConnect()};if(this.getSession(`phx:fallback:${a}`))return o(`memorized`);this.fallbackTimer=setTimeout(o,t),i=this.onError(e=>{this.log(`transport`,`error`,e),r&&!n&&(clearTimeout(this.fallbackTimer),o(e))}),this.fallbackRef&&this.off([this.fallbackRef]),this.fallbackRef=this.onOpen(()=>{if(n=!0,!r){let t=this.transportName(e);return this.primaryPassedHealthCheck||this.storeSession(`phx:fallback:${t}`,`true`),this.log(`transport`,`established ${t} fallback`)}clearTimeout(this.fallbackTimer),this.fallbackTimer=setTimeout(o,t),this.ping(e=>{this.log(`transport`,`connected to primary after`,e),this.primaryPassedHealthCheck=!0,clearTimeout(this.fallbackTimer)})}),this.transportConnect()}clearHeartbeats(){clearTimeout(this.heartbeatTimer),clearTimeout(this.heartbeatTimeoutTimer)}onConnOpen(){this.hasLogger()&&this.log(`transport`,`connected to ${this.endPointURL()}`),this.closeWasClean=!1,this.disconnecting=!1,this.establishedConnections++,this.flushSendBuffer(),this.reconnectTimer.reset(),this.autoSendHeartbeat&&this.resetHeartbeat(),this.triggerStateCallbacks(`open`)}heartbeatTimeout(){if(this.pendingHeartbeatRef){this.pendingHeartbeatRef=null,this.heartbeatSentAt=null,this.hasLogger()&&this.log(`transport`,`heartbeat timeout. Attempting to re-establish connection`);try{this.heartbeatCallback(`timeout`)}catch(e){this.log(`error`,`error in heartbeat callback`,e)}this.triggerChanError(),this.closeWasClean=!1,this.teardown(()=>this.reconnectTimer.scheduleTimeout(),Fe,`heartbeat timeout`)}}resetHeartbeat(){this.conn&&this.conn.skipHeartbeat||(this.pendingHeartbeatRef=null,this.clearHeartbeats(),this.heartbeatTimer=setTimeout(()=>this.sendHeartbeat(),this.heartbeatIntervalMs))}teardown(e,t,n){if(!this.conn)return e&&e();let r=this.conn;this.waitForBufferDone(r,()=>{t?r.close(t,n||``):r.close(),this.waitForSocketClosed(r,()=>{this.conn===r&&(this.conn.onopen=function(){},this.conn.onerror=function(){},this.conn.onmessage=function(){},this.conn.onclose=function(){},this.conn=null),e&&e()})})}waitForBufferDone(e,t,n=1){if(n===5||!e.bufferedAmount){t();return}setTimeout(()=>{this.waitForBufferDone(e,t,n+1)},150*n)}waitForSocketClosed(e,t,n=1){if(n===5||e.readyState===w.closed){t();return}setTimeout(()=>{this.waitForSocketClosed(e,t,n+1)},150*n)}onConnClose(e){this.conn&&(this.conn.onclose=()=>{}),this.hasLogger()&&this.log(`transport`,`close`,e),this.triggerChanError(),this.clearHeartbeats(),this.closeWasClean||this.reconnectTimer.scheduleTimeout(),this.triggerStateCallbacks(`close`,e)}onConnError(e){this.hasLogger()&&this.log(`transport`,e);let t=this.transport,n=this.establishedConnections;this.triggerStateCallbacks(`error`,e,t,n),(t===this.transport||n>0)&&this.triggerChanError()}triggerChanError(){this.channels.forEach(e=>{e.isErrored()||e.isLeaving()||e.isClosed()||e.trigger(E.error)})}connectionState(){switch(this.conn&&this.conn.readyState){case w.connecting:return`connecting`;case w.open:return`open`;case w.closing:return`closing`;default:return`closed`}}isConnected(){return this.connectionState()===`open`}remove(e){this.off(e.stateChangeRefs),this.channels=this.channels.filter(t=>t!==e)}off(e){for(let t in this.stateChangeCallbacks)this.stateChangeCallbacks[t]=this.stateChangeCallbacks[t].filter(([t])=>e.indexOf(t)===-1)}channel(e,t={}){let n=new Ve(e,t,this);return this.channels.push(n),n}push(e){if(this.hasLogger()){let{topic:t,event:n,payload:r,ref:i,join_ref:a}=e;this.log(`push`,`${t} ${n} (${a}, ${i})`,r)}this.isConnected()?this.encode(e,e=>this.conn.send(e)):this.sendBuffer.push(()=>this.encode(e,e=>this.conn.send(e)))}makeRef(){let e=this.ref+1;return e===this.ref?this.ref=0:this.ref=e,this.ref.toString()}sendHeartbeat(){if(!this.isConnected()){try{this.heartbeatCallback(`disconnected`)}catch(e){this.log(`error`,`error in heartbeat callback`,e)}return}if(this.pendingHeartbeatRef){this.heartbeatTimeout();return}this.pendingHeartbeatRef=this.makeRef(),this.heartbeatSentAt=Date.now(),this.push({topic:`phoenix`,event:`heartbeat`,payload:{},ref:this.pendingHeartbeatRef});try{this.heartbeatCallback(`sent`)}catch(e){this.log(`error`,`error in heartbeat callback`,e)}this.heartbeatTimeoutTimer=setTimeout(()=>this.heartbeatTimeout(),this.heartbeatIntervalMs)}flushSendBuffer(){this.isConnected()&&this.sendBuffer.length>0&&(this.sendBuffer.forEach(e=>e()),this.sendBuffer=[])}onConnMessage(e){this.decode(e.data,e=>{let{topic:t,event:n,payload:r,ref:i,join_ref:a}=e;if(i&&i===this.pendingHeartbeatRef){let e=this.heartbeatSentAt?Date.now()-this.heartbeatSentAt:void 0;this.clearHeartbeats();try{this.heartbeatCallback(r.status===`ok`?`ok`:`error`,e)}catch(e){this.log(`error`,`error in heartbeat callback`,e)}this.pendingHeartbeatRef=null,this.heartbeatSentAt=null,this.autoSendHeartbeat&&(this.heartbeatTimer=setTimeout(()=>this.sendHeartbeat(),this.heartbeatIntervalMs))}this.hasLogger()&&this.log(`receive`,`${r.status||``} ${t} ${n} ${i&&`(`+i+`)`||``}`.trim(),r);for(let e=0;e<this.channels.length;e++){let o=this.channels[e];o.isMember(t,n,r,a)&&o.trigger(n,r,i,a)}this.triggerStateCallbacks(`message`,e)})}triggerStateCallbacks(e,...t){try{this.stateChangeCallbacks[e].forEach(([n,r])=>{try{r(...t)}catch(t){this.log(`error`,`error in ${e} callback`,t)}})}catch(t){this.log(`error`,`error triggering ${e} callbacks`,t)}}leaveOpenTopic(e){let t=this.channels.find(t=>t.topic===e&&(t.isJoined()||t.isJoining()));t&&(this.hasLogger()&&this.log(`transport`,`leaving duplicate topic "${e}"`),t.leave())}},qe=class e{constructor(t,n){let r=Xe(n);this.presence=new We(t.getChannel(),r),this.presence.onJoin((n,r,i)=>{let a=e.onJoinPayload(n,r,i);t.getChannel().trigger(`presence`,a)}),this.presence.onLeave((n,r,i)=>{let a=e.onLeavePayload(n,r,i);t.getChannel().trigger(`presence`,a)}),this.presence.onSync(()=>{t.getChannel().trigger(`presence`,{event:`sync`})})}get state(){return e.transformState(this.presence.state)}static transformState(e){return e=Ye(e),Object.getOwnPropertyNames(e).reduce((t,n)=>{let r=e[n];return t[n]=Je(r),t},{})}static onJoinPayload(e,t,n){return{event:`join`,key:e,currentPresences:Ze(t),newPresences:Je(n)}}static onLeavePayload(e,t,n){return{event:`leave`,key:e,currentPresences:Ze(t),leftPresences:Je(n)}}};function Je(e){return e.metas.map(e=>(e.presence_ref=e.phx_ref,delete e.phx_ref,delete e.phx_ref_prev,e))}function Ye(e){return JSON.parse(JSON.stringify(e))}function Xe(e){return e?.events&&{events:e.events}}function Ze(e){return e?.metas?Je(e):[]}var Qe;(function(e){e.SYNC=`sync`,e.JOIN=`join`,e.LEAVE=`leave`})(Qe||={});var $e=class{get state(){return this.presenceAdapter.state}constructor(e,t){this.channel=e,this.presenceAdapter=new qe(this.channel.channelAdapter,t)}},et=class{constructor(e,t,n){let r=tt(n);this.channel=e.getSocket().channel(t,r),this.socket=e}get state(){return this.channel.state}set state(e){this.channel.state=e}get joinedOnce(){return this.channel.joinedOnce}get joinPush(){return this.channel.joinPush}get rejoinTimer(){return this.channel.rejoinTimer}on(e,t){return this.channel.on(e,t)}off(e,t){this.channel.off(e,t)}subscribe(e){return this.channel.join(e)}unsubscribe(e){return this.channel.leave(e)}teardown(){this.channel.teardown()}onClose(e){this.channel.onClose(e)}onError(e){return this.channel.onError(e)}push(e,t,n){let r;try{r=this.channel.push(e,t,n)}catch{throw`tried to push '${e}' to '${this.channel.topic}' before joining. Use channel.subscribe() before pushing events`}if(this.channel.pushBuffer.length>100){let e=this.channel.pushBuffer.shift();e.cancelTimeout(),this.socket.log(`channel`,`discarded push due to buffer overflow: ${e.event}`,e.payload())}return r}updateJoinPayload(e){let t=this.channel.joinPush.payload();this.channel.joinPush.payload=()=>Object.assign(Object.assign({},t),e)}canPush(){return this.socket.isConnected()&&this.state===b.joined}isJoined(){return this.state===b.joined}isJoining(){return this.state===b.joining}isClosed(){return this.state===b.closed}isLeaving(){return this.state===b.leaving}updateFilterBindings(e){this.channel.filterBindings=e}updatePayloadTransform(e){this.channel.onMessage=e}getChannel(){return this.channel}};function tt(e){return{config:Object.assign({broadcast:{ack:!1,self:!1},presence:{key:``,enabled:!1},private:!1},e.config)}}var nt;(function(e){e.ALL=`*`,e.INSERT=`INSERT`,e.UPDATE=`UPDATE`,e.DELETE=`DELETE`})(nt||={});var rt;(function(e){e.BROADCAST=`broadcast`,e.PRESENCE=`presence`,e.POSTGRES_CHANGES=`postgres_changes`,e.SYSTEM=`system`})(rt||={});var O;(function(e){e.SUBSCRIBED=`SUBSCRIBED`,e.TIMED_OUT=`TIMED_OUT`,e.CLOSED=`CLOSED`,e.CHANNEL_ERROR=`CHANNEL_ERROR`})(O||={});var it=class e{get state(){return this.channelAdapter.state}set state(e){this.channelAdapter.state=e}get joinedOnce(){return this.channelAdapter.joinedOnce}get timeout(){return this.socket.timeout}get joinPush(){return this.channelAdapter.joinPush}get rejoinTimer(){return this.channelAdapter.rejoinTimer}constructor(e,t={config:{}},n){if(this.topic=e,this.params=t,this.socket=n,this.bindings={},this.subTopic=e.replace(/^realtime:/i,``),this.params.config=Object.assign({broadcast:{ack:!1,self:!1},presence:{key:``,enabled:!1},private:!1},t.config),this.channelAdapter=new et(this.socket.socketAdapter,e,this.params),this.presence=new $e(this),this._onClose(()=>{this.socket._remove(this)}),this._updateFilterTransform(),this.broadcastEndpointURL=Ae(this.socket.socketAdapter.endPointURL()),this.private=this.params.config.private||!1,!this.private&&this.params.config?.broadcast?.replay)throw`tried to use replay on public channel '${this.topic}'. It must be a private channel.`}subscribe(e,t=this.timeout){if(this.socket.isConnected()||this.socket.connect(),this.channelAdapter.isClosed()){let{config:{broadcast:n,presence:r,private:i}}=this.params,a=this.bindings.postgres_changes?.map(e=>e.filter)??[],o=!!this.bindings[rt.PRESENCE]&&this.bindings[rt.PRESENCE].length>0||this.params.config.presence?.enabled===!0,s={},c={broadcast:n,presence:Object.assign(Object.assign({},r),{enabled:o}),postgres_changes:a,private:i};this.socket.accessTokenValue&&(s.access_token=this.socket.accessTokenValue),this._onError(t=>{e?.(O.CHANNEL_ERROR,t)}),this._onClose(()=>e?.(O.CLOSED)),this.updateJoinPayload(Object.assign({config:c},s)),this._updateFilterMessage(),this.channelAdapter.subscribe(t).receive(`ok`,async({postgres_changes:t})=>{if(this.socket._isManualToken()||this.socket.setAuth(),t===void 0){e?.(O.SUBSCRIBED);return}this._updatePostgresBindings(t,e)}).receive(`error`,t=>{this.state=b.errored,e?.(O.CHANNEL_ERROR,Error(JSON.stringify(Object.values(t).join(`, `)||`error`)))}).receive(`timeout`,()=>{e?.(O.TIMED_OUT)})}return this}_updatePostgresBindings(t,n){let r=this.bindings.postgres_changes,i=r?.length??0,a=[];for(let o=0;o<i;o++){let i=r[o],{filter:{event:s,schema:c,table:l,filter:u}}=i,d=t&&t[o];if(d&&d.event===s&&e.isFilterValueEqual(d.schema,c)&&e.isFilterValueEqual(d.table,l)&&e.isFilterValueEqual(d.filter,u))a.push(Object.assign(Object.assign({},i),{id:d.id}));else{this.unsubscribe(),this.state=b.errored,n?.(O.CHANNEL_ERROR,Error(`mismatch between server and client bindings for postgres changes`));return}}this.bindings.postgres_changes=a,this.state!=b.errored&&n&&n(O.SUBSCRIBED)}presenceState(){return this.presence.state}async track(e,t={}){return await this.send({type:`presence`,event:`track`,payload:e},t.timeout||this.timeout)}async untrack(e={}){return await this.send({type:`presence`,event:`untrack`},e)}on(e,t,n){if(this.channelAdapter.isJoined()&&e===rt.PRESENCE)throw this.socket.log(`channel`,`cannot add presence callbacks for ${this.topic} after joining.`),Error(`cannot add presence callbacks after joining a channel`);return this._on(e,t,n)}async httpSend(e,t,n={}){if(t==null)return Promise.reject(`Payload is required for httpSend()`);let r={apikey:this.socket.apiKey?this.socket.apiKey:``,"Content-Type":`application/json`};this.socket.accessTokenValue&&(r.Authorization=`Bearer ${this.socket.accessTokenValue}`);let i={method:`POST`,headers:r,body:JSON.stringify({messages:[{topic:this.subTopic,event:e,payload:t,private:this.private}]})},a=await this._fetchWithTimeout(this.broadcastEndpointURL,i,n.timeout??this.timeout);if(a.status===202)return{success:!0};let o=a.statusText;try{let e=await a.json();o=e.error||e.message||o}catch{}return Promise.reject(Error(o))}async send(e,t={}){if(!this.channelAdapter.canPush()&&e.type===`broadcast`){console.warn(`Realtime send() is automatically falling back to REST API. This behavior will be deprecated in the future. Please use httpSend() explicitly for REST delivery.`);let{event:n,payload:r}=e,i={apikey:this.socket.apiKey?this.socket.apiKey:``,"Content-Type":`application/json`};this.socket.accessTokenValue&&(i.Authorization=`Bearer ${this.socket.accessTokenValue}`);let a={method:`POST`,headers:i,body:JSON.stringify({messages:[{topic:this.subTopic,event:n,payload:r,private:this.private}]})};try{let e=await this._fetchWithTimeout(this.broadcastEndpointURL,a,t.timeout??this.timeout);return await e.body?.cancel(),e.ok?`ok`:`error`}catch(e){return e.name===`AbortError`?`timed out`:`error`}}else return new Promise(n=>{let r=this.channelAdapter.push(e.type,e,t.timeout||this.timeout);e.type===`broadcast`&&!this.params?.config?.broadcast?.ack&&n(`ok`),r.receive(`ok`,()=>n(`ok`)),r.receive(`error`,()=>n(`error`)),r.receive(`timeout`,()=>n(`timed out`))})}updateJoinPayload(e){this.channelAdapter.updateJoinPayload(e)}async unsubscribe(e=this.timeout){return new Promise(t=>{this.channelAdapter.unsubscribe(e).receive(`ok`,()=>t(`ok`)).receive(`timeout`,()=>t(`timed out`)).receive(`error`,()=>t(`error`))})}teardown(){this.channelAdapter.teardown()}async _fetchWithTimeout(e,t,n){let r=new AbortController,i=setTimeout(()=>r.abort(),n),a=await this.socket.fetch(e,Object.assign(Object.assign({},t),{signal:r.signal}));return clearTimeout(i),a}_on(e,t,n){let r=e.toLocaleLowerCase(),i={type:r,filter:t,callback:n,ref:this.channelAdapter.on(e,n)};return this.bindings[r]?this.bindings[r].push(i):this.bindings[r]=[i],this._updateFilterMessage(),this}_onClose(e){this.channelAdapter.onClose(e)}_onError(e){this.channelAdapter.onError(e)}_updateFilterMessage(){this.channelAdapter.updateFilterBindings((e,t,n)=>{let r=e.event.toLocaleLowerCase();if(this._notThisChannelEvent(r,n))return!1;let i=this.bindings[r]?.find(t=>t.ref===e.ref);if(!i)return!0;if([`broadcast`,`presence`,`postgres_changes`].includes(r))if(`id`in i){let e=i.id,n=i.filter?.event;return e&&t.ids?.includes(e)&&(n===`*`||n?.toLocaleLowerCase()===t.data?.type.toLocaleLowerCase())}else{let e=(i?.filter?.event)?.toLocaleLowerCase();return e===`*`||e===(t?.event)?.toLocaleLowerCase()}else return i.type.toLocaleLowerCase()===r})}_notThisChannelEvent(e,t){let{close:n,error:r,leave:i,join:a}=ve;return t&&[n,r,i,a].includes(e)&&t!==this.joinPush.ref}_updateFilterTransform(){this.channelAdapter.updatePayloadTransform((e,t,n)=>{if(typeof t==`object`&&`ids`in t){let e=t.data,{schema:n,table:r,commit_timestamp:i,type:a,errors:o}=e;return Object.assign(Object.assign({},{schema:n,table:r,commit_timestamp:i,eventType:a,new:{},old:{},errors:o}),this._getPayloadRecords(e))}return t})}static isFilterValueEqual(e,t){return(e??void 0)===(t??void 0)}_getPayloadRecords(e){let t={new:{},old:{}};return(e.type===`INSERT`||e.type===`UPDATE`)&&(t.new=xe(e.columns,e.record)),(e.type===`UPDATE`||e.type===`DELETE`)&&(t.old=xe(e.columns,e.old_record)),t}},at=class{constructor(e,t){this.socket=new Ke(e,t)}get timeout(){return this.socket.timeout}get endPoint(){return this.socket.endPoint}get transport(){return this.socket.transport}get heartbeatIntervalMs(){return this.socket.heartbeatIntervalMs}get heartbeatCallback(){return this.socket.heartbeatCallback}set heartbeatCallback(e){this.socket.heartbeatCallback=e}get heartbeatTimer(){return this.socket.heartbeatTimer}get pendingHeartbeatRef(){return this.socket.pendingHeartbeatRef}get reconnectTimer(){return this.socket.reconnectTimer}get vsn(){return this.socket.vsn}get encode(){return this.socket.encode}get decode(){return this.socket.decode}get reconnectAfterMs(){return this.socket.reconnectAfterMs}get sendBuffer(){return this.socket.sendBuffer}get stateChangeCallbacks(){return this.socket.stateChangeCallbacks}connect(){this.socket.connect()}disconnect(e,t,n,r=1e4){return new Promise(i=>{setTimeout(()=>i(`timeout`),r),this.socket.disconnect(()=>{e(),i(`ok`)},t,n)})}push(e){this.socket.push(e)}log(e,t,n){this.socket.log(e,t,n)}makeRef(){return this.socket.makeRef()}onOpen(e){this.socket.onOpen(e)}onClose(e){this.socket.onClose(e)}onError(e){this.socket.onError(e)}onMessage(e){this.socket.onMessage(e)}isConnected(){return this.socket.isConnected()}isConnecting(){return this.socket.connectionState()==ye.connecting}isDisconnecting(){return this.socket.connectionState()==ye.closing}connectionState(){return this.socket.connectionState()}endPointURL(){return this.socket.endPointURL()}sendHeartbeat(){this.socket.sendHeartbeat()}getSocket(){return this.socket}},ot={HEARTBEAT_INTERVAL:25e3,RECONNECT_DELAY:10,HEARTBEAT_TIMEOUT_FALLBACK:100},st=[1e3,2e3,5e3,1e4],ct=1e4,lt=`
  addEventListener("message", (e) => {
    if (e.data.event === "start") {
      setInterval(() => postMessage({ event: "keepAlive" }), e.data.interval);
    }
  });`,ut=class{get endPoint(){return this.socketAdapter.endPoint}get timeout(){return this.socketAdapter.timeout}get transport(){return this.socketAdapter.transport}get heartbeatCallback(){return this.socketAdapter.heartbeatCallback}get heartbeatIntervalMs(){return this.socketAdapter.heartbeatIntervalMs}get heartbeatTimer(){return this.worker?this._workerHeartbeatTimer:this.socketAdapter.heartbeatTimer}get pendingHeartbeatRef(){return this.worker?this._pendingWorkerHeartbeatRef:this.socketAdapter.pendingHeartbeatRef}get reconnectTimer(){return this.socketAdapter.reconnectTimer}get vsn(){return this.socketAdapter.vsn}get encode(){return this.socketAdapter.encode}get decode(){return this.socketAdapter.decode}get reconnectAfterMs(){return this.socketAdapter.reconnectAfterMs}get sendBuffer(){return this.socketAdapter.sendBuffer}get stateChangeCallbacks(){return this.socketAdapter.stateChangeCallbacks}constructor(e,t){if(this.channels=[],this.accessTokenValue=null,this.accessToken=null,this.apiKey=null,this.httpEndpoint=``,this.headers={},this.params={},this.ref=0,this.serializer=new be,this._manuallySetToken=!1,this._authPromise=null,this._workerHeartbeatTimer=void 0,this._pendingWorkerHeartbeatRef=null,this._resolveFetch=e=>e?(...t)=>e(...t):(...e)=>fetch(...e),!t?.params?.apikey)throw Error(`API key is required to connect to Realtime`);this.apiKey=t.params.apikey,this.socketAdapter=new at(e,this._initializeOptions(t)),this.httpEndpoint=Ae(e),this.fetch=this._resolveFetch(t?.fetch)}connect(){if(!(this.isConnecting()||this.isDisconnecting()||this.isConnected())){this.accessToken&&!this._authPromise&&this._setAuthSafely(`connect`),this._setupConnectionHandlers();try{this.socketAdapter.connect()}catch(e){let t=e.message;throw t.includes(`Node.js`)?Error(`${t}\n\nTo use Realtime in Node.js, you need to provide a WebSocket implementation:

Option 1: Use Node.js 22+ which has native WebSocket support
Option 2: Install and provide the "ws" package:

  npm install ws

  import ws from "ws"
  const client = new RealtimeClient(url, {
    ...options,
    transport: ws
  })`):Error(`WebSocket not available: ${t}`)}this._handleNodeJsRaceCondition()}}endpointURL(){return this.socketAdapter.endPointURL()}async disconnect(e,t){return this.isDisconnecting()?`ok`:await this.socketAdapter.disconnect(()=>{clearInterval(this._workerHeartbeatTimer),this._terminateWorker()},e,t)}getChannels(){return this.channels}async removeChannel(e){let t=await e.unsubscribe();return t===`ok`&&e.teardown(),this.channels.length===0&&this.disconnect(),t}async removeAllChannels(){let e=this.channels.map(async e=>{let t=await e.unsubscribe();return e.teardown(),t}),t=await Promise.all(e);return this.disconnect(),t}log(e,t,n){this.socketAdapter.log(e,t,n)}connectionState(){return this.socketAdapter.connectionState()||ye.closed}isConnected(){return this.socketAdapter.isConnected()}isConnecting(){return this.socketAdapter.isConnecting()}isDisconnecting(){return this.socketAdapter.isDisconnecting()}channel(e,t={config:{}}){let n=`realtime:${e}`,r=this.getChannels().find(e=>e.topic===n);if(r)return r;{let n=new it(`realtime:${e}`,t,this);return this.channels.push(n),n}}push(e){this.socketAdapter.push(e)}async setAuth(e=null){this._authPromise=this._performAuth(e);try{await this._authPromise}finally{this._authPromise=null}}_isManualToken(){return this._manuallySetToken}async sendHeartbeat(){this.socketAdapter.sendHeartbeat()}onHeartbeat(e){this.socketAdapter.heartbeatCallback=this._wrapHeartbeatCallback(e)}_makeRef(){return this.socketAdapter.makeRef()}_remove(e){this.channels=this.channels.filter(t=>t.topic!==e.topic)}async _performAuth(e=null){let t,n=!1;if(e)t=e,n=!0;else if(this.accessToken)try{t=await this.accessToken()}catch(e){this.log(`error`,`Error fetching access token from callback`,e),t=this.accessTokenValue}else t=this.accessTokenValue;n?this._manuallySetToken=!0:this.accessToken&&(this._manuallySetToken=!1),this.accessTokenValue!=t&&(this.accessTokenValue=t,this.channels.forEach(e=>{let n={access_token:t,version:pe};t&&e.updateJoinPayload(n),e.joinedOnce&&e.channelAdapter.isJoined()&&e.channelAdapter.push(ve.access_token,{access_token:t})}))}async _waitForAuthIfNeeded(){this._authPromise&&await this._authPromise}_setAuthSafely(e=`general`){this._isManualToken()||this.setAuth().catch(t=>{this.log(`error`,`Error setting auth in ${e}`,t)})}_setupConnectionHandlers(){this.socketAdapter.onOpen(()=>{(this._authPromise||(this.accessToken&&!this.accessTokenValue?this.setAuth():Promise.resolve())).catch(e=>{this.log(`error`,`error waiting for auth on connect`,e)}),this.worker&&!this.workerRef&&this._startWorkerHeartbeat()}),this.socketAdapter.onClose(()=>{this.worker&&this.workerRef&&this._terminateWorker()}),this.socketAdapter.onMessage(e=>{e.ref&&e.ref===this._pendingWorkerHeartbeatRef&&(this._pendingWorkerHeartbeatRef=null)})}_handleNodeJsRaceCondition(){this.socketAdapter.isConnected()&&this.socketAdapter.getSocket().onConnOpen()}_wrapHeartbeatCallback(e){return(t,n)=>{t==`sent`&&this._setAuthSafely(),e&&e(t,n)}}_startWorkerHeartbeat(){this.workerUrl?this.log(`worker`,`starting worker for from ${this.workerUrl}`):this.log(`worker`,`starting default worker`);let e=this._workerObjectUrl(this.workerUrl);this.workerRef=new Worker(e),this.workerRef.onerror=e=>{this.log(`worker`,`worker error`,e.message),this._terminateWorker(),this.disconnect()},this.workerRef.onmessage=e=>{e.data.event===`keepAlive`&&this.sendHeartbeat()},this.workerRef.postMessage({event:`start`,interval:this.heartbeatIntervalMs})}_terminateWorker(){this.workerRef&&=(this.log(`worker`,`terminating worker`),this.workerRef.terminate(),void 0)}_workerObjectUrl(e){let t;if(e)t=e;else{let e=new Blob([lt],{type:`application/javascript`});t=URL.createObjectURL(e)}return t}_initializeOptions(e){this.worker=e?.worker??!1,this.accessToken=e?.accessToken??null;let t={};t.timeout=e?.timeout??_e,t.heartbeatIntervalMs=e?.heartbeatIntervalMs??ot.HEARTBEAT_INTERVAL,t.transport=e?.transport??fe.getWebSocketConstructor(),t.params=e?.params,t.logger=e?.logger,t.heartbeatCallback=this._wrapHeartbeatCallback(e?.heartbeatCallback),t.reconnectAfterMs=e?.reconnectAfterMs??(e=>st[e-1]||ct);let n,r,i=e?.vsn??ge;switch(i){case me:n=(e,t)=>t(JSON.stringify(e)),r=(e,t)=>t(JSON.parse(e));break;case he:n=this.serializer.encode.bind(this.serializer),r=this.serializer.decode.bind(this.serializer);break;default:throw Error(`Unsupported serializer version: ${t.vsn}`)}if(t.vsn=i,t.encode=e?.encode??n,t.decode=e?.decode??r,t.beforeReconnect=this._reconnectAuth.bind(this),(e?.logLevel||e?.log_level)&&(this.logLevel=e.logLevel||e.log_level,t.params=Object.assign(Object.assign({},t.params),{log_level:this.logLevel})),this.worker){if(typeof window<`u`&&!window.Worker)throw Error(`Web Worker is not supported`);this.workerUrl=e?.workerUrl,t.autoSendHeartbeat=!this.worker}return t}async _reconnectAuth(){await this._waitForAuthIfNeeded(),this.isConnected()||this.connect()}},dt=class extends Error{constructor(e,t){super(e),this.name=`IcebergError`,this.status=t.status,this.icebergType=t.icebergType,this.icebergCode=t.icebergCode,this.details=t.details,this.isCommitStateUnknown=t.icebergType===`CommitStateUnknownException`||[500,502,504].includes(t.status)&&t.icebergType?.includes(`CommitState`)===!0}isNotFound(){return this.status===404}isConflict(){return this.status===409}isAuthenticationTimeout(){return this.status===419}};function ft(e,t,n){let r=new URL(t,e);if(n)for(let[e,t]of Object.entries(n))t!==void 0&&r.searchParams.set(e,t);return r.toString()}async function pt(e){return!e||e.type===`none`?{}:e.type===`bearer`?{Authorization:`Bearer ${e.token}`}:e.type===`header`?{[e.name]:e.value}:e.type===`custom`?await e.getHeaders():{}}function mt(e){let t=e.fetchImpl??globalThis.fetch;return{async request({method:n,path:r,query:i,body:a,headers:o}){let s=ft(e.baseUrl,r,i),c=await pt(e.auth),l=await t(s,{method:n,headers:{...a?{"Content-Type":`application/json`}:{},...c,...o},body:a?JSON.stringify(a):void 0}),u=await l.text(),d=(l.headers.get(`content-type`)||``).includes(`application/json`),f=d&&u?JSON.parse(u):u;if(!l.ok){let e=d?f:void 0,t=e?.error;throw new dt(t?.message??`Request failed with status ${l.status}`,{status:l.status,icebergType:t?.type,icebergCode:t?.code,details:e})}return{status:l.status,headers:l.headers,data:f}}}}function ht(e){return e.join(``)}var gt=class{constructor(e,t=``){this.client=e,this.prefix=t}async listNamespaces(e){let t=e?{parent:ht(e.namespace)}:void 0;return(await this.client.request({method:`GET`,path:`${this.prefix}/namespaces`,query:t})).data.namespaces.map(e=>({namespace:e}))}async createNamespace(e,t){let n={namespace:e.namespace,properties:t?.properties};return(await this.client.request({method:`POST`,path:`${this.prefix}/namespaces`,body:n})).data}async dropNamespace(e){await this.client.request({method:`DELETE`,path:`${this.prefix}/namespaces/${ht(e.namespace)}`})}async loadNamespaceMetadata(e){return{properties:(await this.client.request({method:`GET`,path:`${this.prefix}/namespaces/${ht(e.namespace)}`})).data.properties}}async namespaceExists(e){try{return await this.client.request({method:`HEAD`,path:`${this.prefix}/namespaces/${ht(e.namespace)}`}),!0}catch(e){if(e instanceof dt&&e.status===404)return!1;throw e}}async createNamespaceIfNotExists(e,t){try{return await this.createNamespace(e,t)}catch(e){if(e instanceof dt&&e.status===409)return;throw e}}};function _t(e){return e.join(``)}var vt=class{constructor(e,t=``,n){this.client=e,this.prefix=t,this.accessDelegation=n}async listTables(e){return(await this.client.request({method:`GET`,path:`${this.prefix}/namespaces/${_t(e.namespace)}/tables`})).data.identifiers}async createTable(e,t){let n={};return this.accessDelegation&&(n[`X-Iceberg-Access-Delegation`]=this.accessDelegation),(await this.client.request({method:`POST`,path:`${this.prefix}/namespaces/${_t(e.namespace)}/tables`,body:t,headers:n})).data.metadata}async updateTable(e,t){let n=await this.client.request({method:`POST`,path:`${this.prefix}/namespaces/${_t(e.namespace)}/tables/${e.name}`,body:t});return{"metadata-location":n.data[`metadata-location`],metadata:n.data.metadata}}async dropTable(e,t){await this.client.request({method:`DELETE`,path:`${this.prefix}/namespaces/${_t(e.namespace)}/tables/${e.name}`,query:{purgeRequested:String(t?.purge??!1)}})}async loadTable(e){let t={};return this.accessDelegation&&(t[`X-Iceberg-Access-Delegation`]=this.accessDelegation),(await this.client.request({method:`GET`,path:`${this.prefix}/namespaces/${_t(e.namespace)}/tables/${e.name}`,headers:t})).data.metadata}async tableExists(e){let t={};this.accessDelegation&&(t[`X-Iceberg-Access-Delegation`]=this.accessDelegation);try{return await this.client.request({method:`HEAD`,path:`${this.prefix}/namespaces/${_t(e.namespace)}/tables/${e.name}`,headers:t}),!0}catch(e){if(e instanceof dt&&e.status===404)return!1;throw e}}async createTableIfNotExists(e,t){try{return await this.createTable(e,t)}catch(n){if(n instanceof dt&&n.status===409)return await this.loadTable({namespace:e.namespace,name:t.name});throw n}}},yt=class{constructor(e){let t=`v1`;e.catalogName&&(t+=`/${e.catalogName}`),this.client=mt({baseUrl:e.baseUrl.endsWith(`/`)?e.baseUrl:`${e.baseUrl}/`,auth:e.auth,fetchImpl:e.fetch}),this.accessDelegation=e.accessDelegation?.join(`,`),this.namespaceOps=new gt(this.client,t),this.tableOps=new vt(this.client,t,this.accessDelegation)}async listNamespaces(e){return this.namespaceOps.listNamespaces(e)}async createNamespace(e,t){return this.namespaceOps.createNamespace(e,t)}async dropNamespace(e){await this.namespaceOps.dropNamespace(e)}async loadNamespaceMetadata(e){return this.namespaceOps.loadNamespaceMetadata(e)}async listTables(e){return this.tableOps.listTables(e)}async createTable(e,t){return this.tableOps.createTable(e,t)}async updateTable(e,t){return this.tableOps.updateTable(e,t)}async dropTable(e,t){await this.tableOps.dropTable(e,t)}async loadTable(e){return this.tableOps.loadTable(e)}async namespaceExists(e){return this.namespaceOps.namespaceExists(e)}async tableExists(e){return this.tableOps.tableExists(e)}async createNamespaceIfNotExists(e,t){return this.namespaceOps.createNamespaceIfNotExists(e,t)}async createTableIfNotExists(e,t){return this.tableOps.createTableIfNotExists(e,t)}},bt=class extends Error{constructor(e,t=`storage`,n,r){super(e),this.__isStorageError=!0,this.namespace=t,this.name=t===`vectors`?`StorageVectorsError`:`StorageError`,this.status=n,this.statusCode=r}};function xt(e){return typeof e==`object`&&!!e&&`__isStorageError`in e}var St=class extends bt{constructor(e,t,n,r=`storage`){super(e,r,t,n),this.name=r===`vectors`?`StorageVectorsApiError`:`StorageApiError`,this.status=t,this.statusCode=n}toJSON(){return{name:this.name,message:this.message,status:this.status,statusCode:this.statusCode}}},Ct=class extends bt{constructor(e,t,n=`storage`){super(e,n),this.name=n===`vectors`?`StorageVectorsUnknownError`:`StorageUnknownError`,this.originalError=t}},wt=e=>e?(...t)=>e(...t):(...e)=>fetch(...e),Tt=e=>{if(typeof e!=`object`||!e)return!1;let t=Object.getPrototypeOf(e);return(t===null||t===Object.prototype||Object.getPrototypeOf(t)===null)&&!(Symbol.toStringTag in e)&&!(Symbol.iterator in e)},Et=e=>{if(Array.isArray(e))return e.map(e=>Et(e));if(typeof e==`function`||e!==Object(e))return e;let t={};return Object.entries(e).forEach(([e,n])=>{let r=e.replace(/([-_][a-z])/gi,e=>e.toUpperCase().replace(/[-_]/g,``));t[r]=Et(n)}),t},Dt=e=>!e||typeof e!=`string`||e.length===0||e.length>100||e.trim()!==e||e.includes(`/`)||e.includes(`\\`)?!1:/^[\w!.\*'() &$@=;:+,?-]+$/.test(e);function Ot(e){"@babel/helpers - typeof";return Ot=typeof Symbol==`function`&&typeof Symbol.iterator==`symbol`?function(e){return typeof e}:function(e){return e&&typeof Symbol==`function`&&e.constructor===Symbol&&e!==Symbol.prototype?`symbol`:typeof e},Ot(e)}function kt(e,t){if(Ot(e)!=`object`||!e)return e;var n=e[Symbol.toPrimitive];if(n!==void 0){var r=n.call(e,t||`default`);if(Ot(r)!=`object`)return r;throw TypeError(`@@toPrimitive must return a primitive value.`)}return(t===`string`?String:Number)(e)}function At(e){var t=kt(e,`string`);return Ot(t)==`symbol`?t:t+``}function jt(e,t,n){return(t=At(t))in e?Object.defineProperty(e,t,{value:n,enumerable:!0,configurable:!0,writable:!0}):e[t]=n,e}function Mt(e,t){var n=Object.keys(e);if(Object.getOwnPropertySymbols){var r=Object.getOwnPropertySymbols(e);t&&(r=r.filter(function(t){return Object.getOwnPropertyDescriptor(e,t).enumerable})),n.push.apply(n,r)}return n}function k(e){for(var t=1;t<arguments.length;t++){var n=arguments[t]==null?{}:arguments[t];t%2?Mt(Object(n),!0).forEach(function(t){jt(e,t,n[t])}):Object.getOwnPropertyDescriptors?Object.defineProperties(e,Object.getOwnPropertyDescriptors(n)):Mt(Object(n)).forEach(function(t){Object.defineProperty(e,t,Object.getOwnPropertyDescriptor(n,t))})}return e}var Nt=e=>e.msg||e.message||e.error_description||(typeof e.error==`string`?e.error:e.error?.message)||JSON.stringify(e),Pt=async(e,t,n,r)=>{if(typeof e==`object`&&e&&typeof e.json==`function`){let n=e,i=parseInt(n.status,10);Number.isFinite(i)||(i=500),n.json().then(e=>{let n=e?.statusCode||e?.code||i+``;t(new St(Nt(e),i,n,r))}).catch(()=>{let e=i+``;t(new St(n.statusText||`HTTP ${i} error`,i,e,r))})}else t(new Ct(Nt(e),e,r))},Ft=(e,t,n,r)=>{let i={method:e,headers:t?.headers||{}};return e===`GET`||e===`HEAD`||!r?k(k({},i),n):(Tt(r)?(i.headers=k({"Content-Type":`application/json`},t?.headers),i.body=JSON.stringify(r)):i.body=r,t?.duplex&&(i.duplex=t.duplex),k(k({},i),n))};async function It(e,t,n,r,i,a,o){return new Promise((s,c)=>{e(n,Ft(t,r,i,a)).then(e=>{if(!e.ok)throw e;if(r?.noResolveJson)return e;if(o===`vectors`){let t=e.headers.get(`content-type`);if(e.headers.get(`content-length`)===`0`||e.status===204||!t||!t.includes(`application/json`))return{}}return e.json()}).then(e=>s(e)).catch(e=>Pt(e,c,r,o))})}function Lt(e=`storage`){return{get:async(t,n,r,i)=>It(t,`GET`,n,r,i,void 0,e),post:async(t,n,r,i,a)=>It(t,`POST`,n,i,a,r,e),put:async(t,n,r,i,a)=>It(t,`PUT`,n,i,a,r,e),head:async(t,n,r,i)=>It(t,`HEAD`,n,k(k({},r),{},{noResolveJson:!0}),i,void 0,e),remove:async(t,n,r,i,a)=>It(t,`DELETE`,n,i,a,r,e)}}var{get:Rt,post:A,put:zt,head:Bt,remove:Vt}=Lt(`storage`),j=Lt(`vectors`),M=class{constructor(e,t={},n,r=`storage`){this.shouldThrowOnError=!1,this.url=e,this.headers=t,this.fetch=wt(n),this.namespace=r}throwOnError(){return this.shouldThrowOnError=!0,this}setHeader(e,t){return this.headers=k(k({},this.headers),{},{[e]:t}),this}async handleOperation(e){var t=this;try{return{data:await e(),error:null}}catch(e){if(t.shouldThrowOnError)throw e;if(xt(e))return{data:null,error:e};throw e}}},Ht=class{constructor(e,t){this.downloadFn=e,this.shouldThrowOnError=t}then(e,t){return this.execute().then(e,t)}async execute(){var e=this;try{return{data:(await e.downloadFn()).body,error:null}}catch(t){if(e.shouldThrowOnError)throw t;if(xt(t))return{data:null,error:t};throw t}}},Ut=Symbol.toStringTag,Wt=class{constructor(e,t){this.downloadFn=e,this.shouldThrowOnError=t,this[Ut]=`BlobDownloadBuilder`,this.promise=null}asStream(){return new Ht(this.downloadFn,this.shouldThrowOnError)}then(e,t){return this.getPromise().then(e,t)}catch(e){return this.getPromise().catch(e)}finally(e){return this.getPromise().finally(e)}getPromise(){return this.promise||=this.execute(),this.promise}async execute(){var e=this;try{return{data:await(await e.downloadFn()).blob(),error:null}}catch(t){if(e.shouldThrowOnError)throw t;if(xt(t))return{data:null,error:t};throw t}}},Gt={limit:100,offset:0,sortBy:{column:`name`,order:`asc`}},Kt={cacheControl:`3600`,contentType:`text/plain;charset=UTF-8`,upsert:!1},qt=class extends M{constructor(e,t={},n,r){super(e,t,r,`storage`),this.bucketId=n}async uploadOrUpdate(e,t,n,r){var i=this;return i.handleOperation(async()=>{let a,o=k(k({},Kt),r),s=k(k({},i.headers),e===`POST`&&{"x-upsert":String(o.upsert)}),c=o.metadata;typeof Blob<`u`&&n instanceof Blob?(a=new FormData,a.append(`cacheControl`,o.cacheControl),c&&a.append(`metadata`,i.encodeMetadata(c)),a.append(``,n)):typeof FormData<`u`&&n instanceof FormData?(a=n,a.has(`cacheControl`)||a.append(`cacheControl`,o.cacheControl),c&&!a.has(`metadata`)&&a.append(`metadata`,i.encodeMetadata(c))):(a=n,s[`cache-control`]=`max-age=${o.cacheControl}`,s[`content-type`]=o.contentType,c&&(s[`x-metadata`]=i.toBase64(i.encodeMetadata(c))),(typeof ReadableStream<`u`&&a instanceof ReadableStream||a&&typeof a==`object`&&`pipe`in a&&typeof a.pipe==`function`)&&!o.duplex&&(o.duplex=`half`)),r?.headers&&(s=k(k({},s),r.headers));let l=i._removeEmptyFolders(t),u=i._getFinalPath(l),d=await(e==`PUT`?zt:A)(i.fetch,`${i.url}/object/${u}`,a,k({headers:s},o?.duplex?{duplex:o.duplex}:{}));return{path:l,id:d.Id,fullPath:d.Key}})}async upload(e,t,n){return this.uploadOrUpdate(`POST`,e,t,n)}async uploadToSignedUrl(e,t,n,r){var i=this;let a=i._removeEmptyFolders(e),o=i._getFinalPath(a),s=new URL(i.url+`/object/upload/sign/${o}`);return s.searchParams.set(`token`,t),i.handleOperation(async()=>{let e,t=k(k({},Kt),r),o=k(k({},i.headers),{"x-upsert":String(t.upsert)});return typeof Blob<`u`&&n instanceof Blob?(e=new FormData,e.append(`cacheControl`,t.cacheControl),e.append(``,n)):typeof FormData<`u`&&n instanceof FormData?(e=n,e.append(`cacheControl`,t.cacheControl)):(e=n,o[`cache-control`]=`max-age=${t.cacheControl}`,o[`content-type`]=t.contentType),{path:a,fullPath:(await zt(i.fetch,s.toString(),e,{headers:o})).Key}})}async createSignedUploadUrl(e,t){var n=this;return n.handleOperation(async()=>{let r=n._getFinalPath(e),i=k({},n.headers);t?.upsert&&(i[`x-upsert`]=`true`);let a=await A(n.fetch,`${n.url}/object/upload/sign/${r}`,{},{headers:i}),o=new URL(n.url+a.url),s=o.searchParams.get(`token`);if(!s)throw new bt(`No token returned by API`);return{signedUrl:o.toString(),path:e,token:s}})}async update(e,t,n){return this.uploadOrUpdate(`PUT`,e,t,n)}async move(e,t,n){var r=this;return r.handleOperation(async()=>await A(r.fetch,`${r.url}/object/move`,{bucketId:r.bucketId,sourceKey:e,destinationKey:t,destinationBucket:n?.destinationBucket},{headers:r.headers}))}async copy(e,t,n){var r=this;return r.handleOperation(async()=>({path:(await A(r.fetch,`${r.url}/object/copy`,{bucketId:r.bucketId,sourceKey:e,destinationKey:t,destinationBucket:n?.destinationBucket},{headers:r.headers})).Key}))}async createSignedUrl(e,t,n){var r=this;return r.handleOperation(async()=>{let i=r._getFinalPath(e),a=typeof n?.transform==`object`&&n.transform!==null&&Object.keys(n.transform).length>0,o=await A(r.fetch,`${r.url}/object/sign/${i}`,k({expiresIn:t},a?{transform:n.transform}:{}),{headers:r.headers}),s=n?.download?`&download=${n.download===!0?``:n.download}`:``,c=a&&o.signedURL.includes(`/object/sign/`)?o.signedURL.replace(`/object/sign/`,`/render/image/sign/`):o.signedURL;return{signedUrl:encodeURI(`${r.url}${c}${s}`)}})}async createSignedUrls(e,t,n){var r=this;return r.handleOperation(async()=>{let i=await A(r.fetch,`${r.url}/object/sign/${r.bucketId}`,{expiresIn:t,paths:e},{headers:r.headers}),a=n?.download?`&download=${n.download===!0?``:n.download}`:``;return i.map(e=>k(k({},e),{},{signedUrl:e.signedURL?encodeURI(`${r.url}${e.signedURL}${a}`):null}))})}download(e,t,n){let r=t?.transform===void 0?`object`:`render/image/authenticated`,i=this.transformOptsToQueryString(t?.transform||{}),a=i?`?${i}`:``,o=this._getFinalPath(e);return new Wt(()=>Rt(this.fetch,`${this.url}/${r}/${o}${a}`,{headers:this.headers,noResolveJson:!0},n),this.shouldThrowOnError)}async info(e){var t=this;let n=t._getFinalPath(e);return t.handleOperation(async()=>Et(await Rt(t.fetch,`${t.url}/object/info/${n}`,{headers:t.headers})))}async exists(e){var t=this;let n=t._getFinalPath(e);try{return await Bt(t.fetch,`${t.url}/object/${n}`,{headers:t.headers}),{data:!0,error:null}}catch(e){if(t.shouldThrowOnError)throw e;if(xt(e)){let t=e instanceof St?e.status:e instanceof Ct?e.originalError?.status:void 0;if(t!==void 0&&[400,404].includes(t))return{data:!1,error:e}}throw e}}getPublicUrl(e,t){let n=this._getFinalPath(e),r=[],i=t?.download?`download=${t.download===!0?``:t.download}`:``;i!==``&&r.push(i);let a=t?.transform===void 0?`object`:`render/image`,o=this.transformOptsToQueryString(t?.transform||{});o!==``&&r.push(o);let s=r.join(`&`);return s!==``&&(s=`?${s}`),{data:{publicUrl:encodeURI(`${this.url}/${a}/public/${n}${s}`)}}}async remove(e){var t=this;return t.handleOperation(async()=>await Vt(t.fetch,`${t.url}/object/${t.bucketId}`,{prefixes:e},{headers:t.headers}))}async list(e,t,n){var r=this;return r.handleOperation(async()=>{let i=k(k(k({},Gt),t),{},{prefix:e||``});return await A(r.fetch,`${r.url}/object/list/${r.bucketId}`,i,{headers:r.headers},n)})}async listV2(e,t){var n=this;return n.handleOperation(async()=>{let r=k({},e);return await A(n.fetch,`${n.url}/object/list-v2/${n.bucketId}`,r,{headers:n.headers},t)})}encodeMetadata(e){return JSON.stringify(e)}toBase64(e){return typeof Buffer<`u`?Buffer.from(e).toString(`base64`):btoa(e)}_getFinalPath(e){return`${this.bucketId}/${e.replace(/^\/+/,``)}`}_removeEmptyFolders(e){return e.replace(/^\/|\/$/g,``).replace(/\/+/g,`/`)}transformOptsToQueryString(e){let t=[];return e.width&&t.push(`width=${e.width}`),e.height&&t.push(`height=${e.height}`),e.resize&&t.push(`resize=${e.resize}`),e.format&&t.push(`format=${e.format}`),e.quality&&t.push(`quality=${e.quality}`),t.join(`&`)}},Jt=`2.100.1`,Yt={"X-Client-Info":`storage-js/${Jt}`},Xt=class extends M{constructor(e,t={},n,r){let i=new URL(e);r?.useNewHostname&&/supabase\.(co|in|red)$/.test(i.hostname)&&!i.hostname.includes(`storage.supabase.`)&&(i.hostname=i.hostname.replace(`supabase.`,`storage.supabase.`));let a=i.href.replace(/\/$/,``),o=k(k({},Yt),t);super(a,o,n,`storage`)}async listBuckets(e){var t=this;return t.handleOperation(async()=>{let n=t.listBucketOptionsToQueryString(e);return await Rt(t.fetch,`${t.url}/bucket${n}`,{headers:t.headers})})}async getBucket(e){var t=this;return t.handleOperation(async()=>await Rt(t.fetch,`${t.url}/bucket/${e}`,{headers:t.headers}))}async createBucket(e,t={public:!1}){var n=this;return n.handleOperation(async()=>await A(n.fetch,`${n.url}/bucket`,{id:e,name:e,type:t.type,public:t.public,file_size_limit:t.fileSizeLimit,allowed_mime_types:t.allowedMimeTypes},{headers:n.headers}))}async updateBucket(e,t){var n=this;return n.handleOperation(async()=>await zt(n.fetch,`${n.url}/bucket/${e}`,{id:e,name:e,public:t.public,file_size_limit:t.fileSizeLimit,allowed_mime_types:t.allowedMimeTypes},{headers:n.headers}))}async emptyBucket(e){var t=this;return t.handleOperation(async()=>await A(t.fetch,`${t.url}/bucket/${e}/empty`,{},{headers:t.headers}))}async deleteBucket(e){var t=this;return t.handleOperation(async()=>await Vt(t.fetch,`${t.url}/bucket/${e}`,{},{headers:t.headers}))}listBucketOptionsToQueryString(e){let t={};return e&&(`limit`in e&&(t.limit=String(e.limit)),`offset`in e&&(t.offset=String(e.offset)),e.search&&(t.search=e.search),e.sortColumn&&(t.sortColumn=e.sortColumn),e.sortOrder&&(t.sortOrder=e.sortOrder)),Object.keys(t).length>0?`?`+new URLSearchParams(t).toString():``}},Zt=class extends M{constructor(e,t={},n){let r=e.replace(/\/$/,``),i=k(k({},Yt),t);super(r,i,n,`storage`)}async createBucket(e){var t=this;return t.handleOperation(async()=>await A(t.fetch,`${t.url}/bucket`,{name:e},{headers:t.headers}))}async listBuckets(e){var t=this;return t.handleOperation(async()=>{let n=new URLSearchParams;e?.limit!==void 0&&n.set(`limit`,e.limit.toString()),e?.offset!==void 0&&n.set(`offset`,e.offset.toString()),e?.sortColumn&&n.set(`sortColumn`,e.sortColumn),e?.sortOrder&&n.set(`sortOrder`,e.sortOrder),e?.search&&n.set(`search`,e.search);let r=n.toString(),i=r?`${t.url}/bucket?${r}`:`${t.url}/bucket`;return await Rt(t.fetch,i,{headers:t.headers})})}async deleteBucket(e){var t=this;return t.handleOperation(async()=>await Vt(t.fetch,`${t.url}/bucket/${e}`,{},{headers:t.headers}))}from(e){var t=this;if(!Dt(e))throw new bt(`Invalid bucket name: File, folder, and bucket names must follow AWS object key naming guidelines and should avoid the use of any other characters.`);let n=new yt({baseUrl:this.url,catalogName:e,auth:{type:`custom`,getHeaders:async()=>t.headers},fetch:this.fetch}),r=this.shouldThrowOnError;return new Proxy(n,{get(e,t){let n=e[t];return typeof n==`function`?async(...t)=>{try{return{data:await n.apply(e,t),error:null}}catch(e){if(r)throw e;return{data:null,error:e}}}:n}})}},Qt=class extends M{constructor(e,t={},n){let r=e.replace(/\/$/,``),i=k(k({},Yt),{},{"Content-Type":`application/json`},t);super(r,i,n,`vectors`)}async createIndex(e){var t=this;return t.handleOperation(async()=>await j.post(t.fetch,`${t.url}/CreateIndex`,e,{headers:t.headers})||{})}async getIndex(e,t){var n=this;return n.handleOperation(async()=>await j.post(n.fetch,`${n.url}/GetIndex`,{vectorBucketName:e,indexName:t},{headers:n.headers}))}async listIndexes(e){var t=this;return t.handleOperation(async()=>await j.post(t.fetch,`${t.url}/ListIndexes`,e,{headers:t.headers}))}async deleteIndex(e,t){var n=this;return n.handleOperation(async()=>await j.post(n.fetch,`${n.url}/DeleteIndex`,{vectorBucketName:e,indexName:t},{headers:n.headers})||{})}},$t=class extends M{constructor(e,t={},n){let r=e.replace(/\/$/,``),i=k(k({},Yt),{},{"Content-Type":`application/json`},t);super(r,i,n,`vectors`)}async putVectors(e){var t=this;if(e.vectors.length<1||e.vectors.length>500)throw Error(`Vector batch size must be between 1 and 500 items`);return t.handleOperation(async()=>await j.post(t.fetch,`${t.url}/PutVectors`,e,{headers:t.headers})||{})}async getVectors(e){var t=this;return t.handleOperation(async()=>await j.post(t.fetch,`${t.url}/GetVectors`,e,{headers:t.headers}))}async listVectors(e){var t=this;if(e.segmentCount!==void 0){if(e.segmentCount<1||e.segmentCount>16)throw Error(`segmentCount must be between 1 and 16`);if(e.segmentIndex!==void 0&&(e.segmentIndex<0||e.segmentIndex>=e.segmentCount))throw Error(`segmentIndex must be between 0 and ${e.segmentCount-1}`)}return t.handleOperation(async()=>await j.post(t.fetch,`${t.url}/ListVectors`,e,{headers:t.headers}))}async queryVectors(e){var t=this;return t.handleOperation(async()=>await j.post(t.fetch,`${t.url}/QueryVectors`,e,{headers:t.headers}))}async deleteVectors(e){var t=this;if(e.keys.length<1||e.keys.length>500)throw Error(`Keys batch size must be between 1 and 500 items`);return t.handleOperation(async()=>await j.post(t.fetch,`${t.url}/DeleteVectors`,e,{headers:t.headers})||{})}},en=class extends M{constructor(e,t={},n){let r=e.replace(/\/$/,``),i=k(k({},Yt),{},{"Content-Type":`application/json`},t);super(r,i,n,`vectors`)}async createBucket(e){var t=this;return t.handleOperation(async()=>await j.post(t.fetch,`${t.url}/CreateVectorBucket`,{vectorBucketName:e},{headers:t.headers})||{})}async getBucket(e){var t=this;return t.handleOperation(async()=>await j.post(t.fetch,`${t.url}/GetVectorBucket`,{vectorBucketName:e},{headers:t.headers}))}async listBuckets(e={}){var t=this;return t.handleOperation(async()=>await j.post(t.fetch,`${t.url}/ListVectorBuckets`,e,{headers:t.headers}))}async deleteBucket(e){var t=this;return t.handleOperation(async()=>await j.post(t.fetch,`${t.url}/DeleteVectorBucket`,{vectorBucketName:e},{headers:t.headers})||{})}},tn=class extends en{constructor(e,t={}){super(e,t.headers||{},t.fetch)}from(e){return new nn(this.url,this.headers,e,this.fetch)}async createBucket(e){var t=()=>super.createBucket,n=this;return t().call(n,e)}async getBucket(e){var t=()=>super.getBucket,n=this;return t().call(n,e)}async listBuckets(e={}){var t=()=>super.listBuckets,n=this;return t().call(n,e)}async deleteBucket(e){var t=()=>super.deleteBucket,n=this;return t().call(n,e)}},nn=class extends Qt{constructor(e,t,n,r){super(e,t,r),this.vectorBucketName=n}async createIndex(e){var t=()=>super.createIndex,n=this;return t().call(n,k(k({},e),{},{vectorBucketName:n.vectorBucketName}))}async listIndexes(e={}){var t=()=>super.listIndexes,n=this;return t().call(n,k(k({},e),{},{vectorBucketName:n.vectorBucketName}))}async getIndex(e){var t=()=>super.getIndex,n=this;return t().call(n,n.vectorBucketName,e)}async deleteIndex(e){var t=()=>super.deleteIndex,n=this;return t().call(n,n.vectorBucketName,e)}index(e){return new rn(this.url,this.headers,this.vectorBucketName,e,this.fetch)}},rn=class extends $t{constructor(e,t,n,r,i){super(e,t,i),this.vectorBucketName=n,this.indexName=r}async putVectors(e){var t=()=>super.putVectors,n=this;return t().call(n,k(k({},e),{},{vectorBucketName:n.vectorBucketName,indexName:n.indexName}))}async getVectors(e){var t=()=>super.getVectors,n=this;return t().call(n,k(k({},e),{},{vectorBucketName:n.vectorBucketName,indexName:n.indexName}))}async listVectors(e={}){var t=()=>super.listVectors,n=this;return t().call(n,k(k({},e),{},{vectorBucketName:n.vectorBucketName,indexName:n.indexName}))}async queryVectors(e){var t=()=>super.queryVectors,n=this;return t().call(n,k(k({},e),{},{vectorBucketName:n.vectorBucketName,indexName:n.indexName}))}async deleteVectors(e){var t=()=>super.deleteVectors,n=this;return t().call(n,k(k({},e),{},{vectorBucketName:n.vectorBucketName,indexName:n.indexName}))}},an=class extends Xt{constructor(e,t={},n,r){super(e,t,n,r)}from(e){return new qt(this.url,this.headers,e,this.fetch)}get vectors(){return new tn(this.url+`/vector`,{headers:this.headers,fetch:this.fetch})}get analytics(){return new Zt(this.url+`/iceberg`,this.headers,this.fetch)}},on=`2.100.1`,sn=30*1e3,cn=3*sn,ln=`http://localhost:9999`,un=`supabase.auth.token`,dn={"X-Client-Info":`gotrue-js/${on}`},fn=`X-Supabase-Api-Version`,pn={"2024-01-01":{timestamp:Date.parse(`2024-01-01T00:00:00.0Z`),name:`2024-01-01`}},mn=/^([a-z0-9_-]{4})*($|[a-z0-9_-]{3}$|[a-z0-9_-]{2}$)$/i,hn=class extends Error{constructor(e,t,n){super(e),this.__isAuthError=!0,this.name=`AuthError`,this.status=t,this.code=n}};function N(e){return typeof e==`object`&&!!e&&`__isAuthError`in e}var gn=class extends hn{constructor(e,t,n){super(e,t,n),this.name=`AuthApiError`,this.status=t,this.code=n}};function _n(e){return N(e)&&e.name===`AuthApiError`}var P=class extends hn{constructor(e,t){super(e),this.name=`AuthUnknownError`,this.originalError=t}},F=class extends hn{constructor(e,t,n,r){super(e,n,r),this.name=t,this.status=n}},I=class extends F{constructor(){super(`Auth session missing!`,`AuthSessionMissingError`,400,void 0)}};function vn(e){return N(e)&&e.name===`AuthSessionMissingError`}var L=class extends F{constructor(){super(`Auth session or user missing`,`AuthInvalidTokenResponseError`,500,void 0)}},yn=class extends F{constructor(e){super(e,`AuthInvalidCredentialsError`,400,void 0)}},bn=class extends F{constructor(e,t=null){super(e,`AuthImplicitGrantRedirectError`,500,void 0),this.details=null,this.details=t}toJSON(){return{name:this.name,message:this.message,status:this.status,details:this.details}}};function xn(e){return N(e)&&e.name===`AuthImplicitGrantRedirectError`}var Sn=class extends F{constructor(e,t=null){super(e,`AuthPKCEGrantCodeExchangeError`,500,void 0),this.details=null,this.details=t}toJSON(){return{name:this.name,message:this.message,status:this.status,details:this.details}}},Cn=class extends F{constructor(){super(`PKCE code verifier not found in storage. This can happen if the auth flow was initiated in a different browser or device, or if the storage was cleared. For SSR frameworks (Next.js, SvelteKit, etc.), use @supabase/ssr on both the server and client to store the code verifier in cookies.`,`AuthPKCECodeVerifierMissingError`,400,`pkce_code_verifier_not_found`)}},wn=class extends F{constructor(e,t){super(e,`AuthRetryableFetchError`,t,void 0)}};function Tn(e){return N(e)&&e.name===`AuthRetryableFetchError`}var En=class extends F{constructor(e,t,n){super(e,`AuthWeakPasswordError`,t,`weak_password`),this.reasons=n}},Dn=class extends F{constructor(e){super(e,`AuthInvalidJwtError`,400,`invalid_jwt`)}},On=`ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_`.split(``),kn=` 	
\r=`.split(``),An=(()=>{let e=Array(128);for(let t=0;t<e.length;t+=1)e[t]=-1;for(let t=0;t<kn.length;t+=1)e[kn[t].charCodeAt(0)]=-2;for(let t=0;t<On.length;t+=1)e[On[t].charCodeAt(0)]=t;return e})();function jn(e,t,n){if(e!==null)for(t.queue=t.queue<<8|e,t.queuedBits+=8;t.queuedBits>=6;)n(On[t.queue>>t.queuedBits-6&63]),t.queuedBits-=6;else if(t.queuedBits>0)for(t.queue<<=6-t.queuedBits,t.queuedBits=6;t.queuedBits>=6;)n(On[t.queue>>t.queuedBits-6&63]),t.queuedBits-=6}function Mn(e,t,n){let r=An[e];if(r>-1)for(t.queue=t.queue<<6|r,t.queuedBits+=6;t.queuedBits>=8;)n(t.queue>>t.queuedBits-8&255),t.queuedBits-=8;else if(r===-2)return;else throw Error(`Invalid Base64-URL character "${String.fromCharCode(e)}"`)}function Nn(e){let t=[],n=e=>{t.push(String.fromCodePoint(e))},r={utf8seq:0,codepoint:0},i={queue:0,queuedBits:0},a=e=>{In(e,r,n)};for(let t=0;t<e.length;t+=1)Mn(e.charCodeAt(t),i,a);return t.join(``)}function Pn(e,t){if(e<=127){t(e);return}else if(e<=2047){t(192|e>>6),t(128|e&63);return}else if(e<=65535){t(224|e>>12),t(128|e>>6&63),t(128|e&63);return}else if(e<=1114111){t(240|e>>18),t(128|e>>12&63),t(128|e>>6&63),t(128|e&63);return}throw Error(`Unrecognized Unicode codepoint: ${e.toString(16)}`)}function Fn(e,t){for(let n=0;n<e.length;n+=1){let r=e.charCodeAt(n);if(r>55295&&r<=56319){let t=(r-55296)*1024&65535;r=(e.charCodeAt(n+1)-56320&65535|t)+65536,n+=1}Pn(r,t)}}function In(e,t,n){if(t.utf8seq===0){if(e<=127){n(e);return}for(let n=1;n<6;n+=1)if(!(e>>7-n&1)){t.utf8seq=n;break}if(t.utf8seq===2)t.codepoint=e&31;else if(t.utf8seq===3)t.codepoint=e&15;else if(t.utf8seq===4)t.codepoint=e&7;else throw Error(`Invalid UTF-8 sequence`);--t.utf8seq}else if(t.utf8seq>0){if(e<=127)throw Error(`Invalid UTF-8 sequence`);t.codepoint=t.codepoint<<6|e&63,--t.utf8seq,t.utf8seq===0&&n(t.codepoint)}}function R(e){let t=[],n={queue:0,queuedBits:0},r=e=>{t.push(e)};for(let t=0;t<e.length;t+=1)Mn(e.charCodeAt(t),n,r);return new Uint8Array(t)}function Ln(e){let t=[];return Fn(e,e=>t.push(e)),new Uint8Array(t)}function z(e){let t=[],n={queue:0,queuedBits:0},r=e=>{t.push(e)};return e.forEach(e=>jn(e,n,r)),jn(null,n,r),t.join(``)}function Rn(e){return Math.round(Date.now()/1e3)+e}function zn(){return Symbol(`auth-callback`)}var B=()=>typeof window<`u`&&typeof document<`u`,V={tested:!1,writable:!1},Bn=()=>{if(!B())return!1;try{if(typeof globalThis.localStorage!=`object`)return!1}catch{return!1}if(V.tested)return V.writable;let e=`lswt-${Math.random()}${Math.random()}`;try{globalThis.localStorage.setItem(e,e),globalThis.localStorage.removeItem(e),V.tested=!0,V.writable=!0}catch{V.tested=!0,V.writable=!1}return V.writable};function Vn(e){let t={},n=new URL(e);if(n.hash&&n.hash[0]===`#`)try{new URLSearchParams(n.hash.substring(1)).forEach((e,n)=>{t[n]=e})}catch{}return n.searchParams.forEach((e,n)=>{t[n]=e}),t}var Hn=e=>e?(...t)=>e(...t):(...e)=>fetch(...e),Un=e=>typeof e==`object`&&!!e&&`status`in e&&`ok`in e&&`json`in e&&typeof e.json==`function`,H=async(e,t,n)=>{await e.setItem(t,JSON.stringify(n))},U=async(e,t)=>{let n=await e.getItem(t);if(!n)return null;try{return JSON.parse(n)}catch{return n}},W=async(e,t)=>{await e.removeItem(t)},Wn=class e{constructor(){this.promise=new e.promiseConstructor((e,t)=>{this.resolve=e,this.reject=t})}};Wn.promiseConstructor=Promise;function Gn(e){let t=e.split(`.`);if(t.length!==3)throw new Dn(`Invalid JWT structure`);for(let e=0;e<t.length;e++)if(!mn.test(t[e]))throw new Dn(`JWT not in base64url format`);return{header:JSON.parse(Nn(t[0])),payload:JSON.parse(Nn(t[1])),signature:R(t[2]),raw:{header:t[0],payload:t[1]}}}async function Kn(e){return await new Promise(t=>{setTimeout(()=>t(null),e)})}function qn(e,t){return new Promise((n,r)=>{(async()=>{for(let i=0;i<1/0;i++)try{let r=await e(i);if(!t(i,null,r)){n(r);return}}catch(e){if(!t(i,e)){r(e);return}}})()})}function Jn(e){return(`0`+e.toString(16)).substr(-2)}function Yn(){let e=new Uint32Array(56);if(typeof crypto>`u`){let e=``;for(let t=0;t<56;t++)e+=`ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-._~`.charAt(Math.floor(Math.random()*66));return e}return crypto.getRandomValues(e),Array.from(e,Jn).join(``)}async function Xn(e){let t=new TextEncoder().encode(e),n=await crypto.subtle.digest(`SHA-256`,t),r=new Uint8Array(n);return Array.from(r).map(e=>String.fromCharCode(e)).join(``)}async function Zn(e){if(!(typeof crypto<`u`&&crypto.subtle!==void 0&&typeof TextEncoder<`u`))return console.warn(`WebCrypto API is not supported. Code challenge method will default to use plain instead of sha256.`),e;let t=await Xn(e);return btoa(t).replace(/\+/g,`-`).replace(/\//g,`_`).replace(/=+$/,``)}async function G(e,t,n=!1){let r=Yn(),i=r;n&&(i+=`/PASSWORD_RECOVERY`),await H(e,`${t}-code-verifier`,i);let a=await Zn(r);return[a,r===a?`plain`:`s256`]}var Qn=/^2[0-9]{3}-(0[1-9]|1[0-2])-(0[1-9]|1[0-9]|2[0-9]|3[0-1])$/i;function $n(e){let t=e.headers.get(fn);if(!t||!t.match(Qn))return null;try{return new Date(`${t}T00:00:00.0Z`)}catch{return null}}function er(e){if(!e)throw Error(`Missing exp claim`);if(e<=Math.floor(Date.now()/1e3))throw Error(`JWT has expired`)}function tr(e){switch(e){case`RS256`:return{name:`RSASSA-PKCS1-v1_5`,hash:{name:`SHA-256`}};case`ES256`:return{name:`ECDSA`,namedCurve:`P-256`,hash:{name:`SHA-256`}};default:throw Error(`Invalid alg claim`)}}var nr=/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/;function rr(e){if(!nr.test(e))throw Error(`@supabase/auth-js: Expected parameter to be UUID but is not`)}function ir(){return new Proxy({},{get:(e,t)=>{if(t===`__isUserNotAvailableProxy`)return!0;if(typeof t==`symbol`){let e=t.toString();if(e===`Symbol(Symbol.toPrimitive)`||e===`Symbol(Symbol.toStringTag)`||e===`Symbol(util.inspect.custom)`)return}throw Error(`@supabase/auth-js: client was created with userStorage option and there was no user stored in the user storage. Accessing the "${t}" property of the session object is not supported. Please use getUser() instead.`)},set:(e,t)=>{throw Error(`@supabase/auth-js: client was created with userStorage option and there was no user stored in the user storage. Setting the "${t}" property of the session object is not supported. Please use getUser() to fetch a user object you can manipulate.`)},deleteProperty:(e,t)=>{throw Error(`@supabase/auth-js: client was created with userStorage option and there was no user stored in the user storage. Deleting the "${t}" property of the session object is not supported. Please use getUser() to fetch a user object you can manipulate.`)}})}function ar(e,t){return new Proxy(e,{get:(e,n,r)=>{if(n===`__isInsecureUserWarningProxy`)return!0;if(typeof n==`symbol`){let t=n.toString();if(t===`Symbol(Symbol.toPrimitive)`||t===`Symbol(Symbol.toStringTag)`||t===`Symbol(util.inspect.custom)`||t===`Symbol(nodejs.util.inspect.custom)`)return Reflect.get(e,n,r)}return!t.value&&typeof n==`string`&&(console.warn(`Using the user object as returned from supabase.auth.getSession() or from some supabase.auth.onAuthStateChange() events could be insecure! This value comes directly from the storage medium (usually cookies on the server) and may not be authentic. Use supabase.auth.getUser() instead which authenticates the data by contacting the Supabase Auth server.`),t.value=!0),Reflect.get(e,n,r)}})}function or(e){return JSON.parse(JSON.stringify(e))}var K=e=>e.msg||e.message||e.error_description||e.error||JSON.stringify(e),sr=[502,503,504];async function cr(e){if(!Un(e))throw new wn(K(e),0);if(sr.includes(e.status))throw new wn(K(e),e.status);let t;try{t=await e.json()}catch(e){throw new P(K(e),e)}let n,r=$n(e);if(r&&r.getTime()>=pn[`2024-01-01`].timestamp&&typeof t==`object`&&t&&typeof t.code==`string`?n=t.code:typeof t==`object`&&t&&typeof t.error_code==`string`&&(n=t.error_code),!n){if(typeof t==`object`&&t&&typeof t.weak_password==`object`&&t.weak_password&&Array.isArray(t.weak_password.reasons)&&t.weak_password.reasons.length&&t.weak_password.reasons.reduce((e,t)=>e&&typeof t==`string`,!0))throw new En(K(t),e.status,t.weak_password.reasons)}else if(n===`weak_password`)throw new En(K(t),e.status,t.weak_password?.reasons||[]);else if(n===`session_not_found`)throw new I;throw new gn(K(t),e.status||500,n)}var lr=(e,t,n,r)=>{let i={method:e,headers:t?.headers||{}};return e===`GET`?i:(i.headers=Object.assign({"Content-Type":`application/json;charset=UTF-8`},t?.headers),i.body=JSON.stringify(r),Object.assign(Object.assign({},i),n))};async function q(e,t,n,r){let i=Object.assign({},r?.headers);i[`X-Supabase-Api-Version`]||(i[fn]=pn[`2024-01-01`].name),r?.jwt&&(i.Authorization=`Bearer ${r.jwt}`);let a=r?.query??{};r?.redirectTo&&(a.redirect_to=r.redirectTo);let o=await ur(e,t,n+(Object.keys(a).length?`?`+new URLSearchParams(a).toString():``),{headers:i,noResolveJson:r?.noResolveJson},{},r?.body);return r?.xform?r?.xform(o):{data:Object.assign({},o),error:null}}async function ur(e,t,n,r,i,a){let o=lr(t,r,i,a),s;try{s=await e(n,Object.assign({},o))}catch(e){throw console.error(e),new wn(K(e),0)}if(s.ok||await cr(s),r?.noResolveJson)return s;try{return await s.json()}catch(e){await cr(e)}}function J(e){let t=null;hr(e)&&(t=Object.assign({},e),e.expires_at||(t.expires_at=Rn(e.expires_in)));let n=e.user??e;return{data:{session:t,user:n},error:null}}function dr(e){let t=J(e);return!t.error&&e.weak_password&&typeof e.weak_password==`object`&&Array.isArray(e.weak_password.reasons)&&e.weak_password.reasons.length&&e.weak_password.message&&typeof e.weak_password.message==`string`&&e.weak_password.reasons.reduce((e,t)=>e&&typeof t==`string`,!0)&&(t.data.weak_password=e.weak_password),t}function Y(e){return{data:{user:e.user??e},error:null}}function fr(e){return{data:e,error:null}}function pr(e){let{action_link:t,email_otp:n,hashed_token:r,redirect_to:i,verification_type:a}=e,o=u(e,[`action_link`,`email_otp`,`hashed_token`,`redirect_to`,`verification_type`]);return{data:{properties:{action_link:t,email_otp:n,hashed_token:r,redirect_to:i,verification_type:a},user:Object.assign({},o)},error:null}}function mr(e){return e}function hr(e){return e.access_token&&e.refresh_token&&e.expires_in}var gr=[`global`,`local`,`others`],_r=class{constructor({url:e=``,headers:t={},fetch:n}){this.url=e,this.headers=t,this.fetch=Hn(n),this.mfa={listFactors:this._listFactors.bind(this),deleteFactor:this._deleteFactor.bind(this)},this.oauth={listClients:this._listOAuthClients.bind(this),createClient:this._createOAuthClient.bind(this),getClient:this._getOAuthClient.bind(this),updateClient:this._updateOAuthClient.bind(this),deleteClient:this._deleteOAuthClient.bind(this),regenerateClientSecret:this._regenerateOAuthClientSecret.bind(this)},this.customProviders={listProviders:this._listCustomProviders.bind(this),createProvider:this._createCustomProvider.bind(this),getProvider:this._getCustomProvider.bind(this),updateProvider:this._updateCustomProvider.bind(this),deleteProvider:this._deleteCustomProvider.bind(this)}}async signOut(e,t=gr[0]){if(gr.indexOf(t)<0)throw Error(`@supabase/auth-js: Parameter scope must be one of ${gr.join(`, `)}`);try{return await q(this.fetch,`POST`,`${this.url}/logout?scope=${t}`,{headers:this.headers,jwt:e,noResolveJson:!0}),{data:null,error:null}}catch(e){if(N(e))return{data:null,error:e};throw e}}async inviteUserByEmail(e,t={}){try{return await q(this.fetch,`POST`,`${this.url}/invite`,{body:{email:e,data:t.data},headers:this.headers,redirectTo:t.redirectTo,xform:Y})}catch(e){if(N(e))return{data:{user:null},error:e};throw e}}async generateLink(e){try{let{options:t}=e,n=u(e,[`options`]),r=Object.assign(Object.assign({},n),t);return`newEmail`in n&&(r.new_email=n?.newEmail,delete r.newEmail),await q(this.fetch,`POST`,`${this.url}/admin/generate_link`,{body:r,headers:this.headers,xform:pr,redirectTo:t?.redirectTo})}catch(e){if(N(e))return{data:{properties:null,user:null},error:e};throw e}}async createUser(e){try{return await q(this.fetch,`POST`,`${this.url}/admin/users`,{body:e,headers:this.headers,xform:Y})}catch(e){if(N(e))return{data:{user:null},error:e};throw e}}async listUsers(e){try{let t={nextPage:null,lastPage:0,total:0},n=await q(this.fetch,`GET`,`${this.url}/admin/users`,{headers:this.headers,noResolveJson:!0,query:{page:(e?.page)?.toString()??``,per_page:(e?.perPage)?.toString()??``},xform:mr});if(n.error)throw n.error;let r=await n.json(),i=n.headers.get(`x-total-count`)??0,a=n.headers.get(`link`)?.split(`,`)??[];return a.length>0&&(a.forEach(e=>{let n=parseInt(e.split(`;`)[0].split(`=`)[1].substring(0,1)),r=JSON.parse(e.split(`;`)[1].split(`=`)[1]);t[`${r}Page`]=n}),t.total=parseInt(i)),{data:Object.assign(Object.assign({},r),t),error:null}}catch(e){if(N(e))return{data:{users:[]},error:e};throw e}}async getUserById(e){rr(e);try{return await q(this.fetch,`GET`,`${this.url}/admin/users/${e}`,{headers:this.headers,xform:Y})}catch(e){if(N(e))return{data:{user:null},error:e};throw e}}async updateUserById(e,t){rr(e);try{return await q(this.fetch,`PUT`,`${this.url}/admin/users/${e}`,{body:t,headers:this.headers,xform:Y})}catch(e){if(N(e))return{data:{user:null},error:e};throw e}}async deleteUser(e,t=!1){rr(e);try{return await q(this.fetch,`DELETE`,`${this.url}/admin/users/${e}`,{headers:this.headers,body:{should_soft_delete:t},xform:Y})}catch(e){if(N(e))return{data:{user:null},error:e};throw e}}async _listFactors(e){rr(e.userId);try{let{data:t,error:n}=await q(this.fetch,`GET`,`${this.url}/admin/users/${e.userId}/factors`,{headers:this.headers,xform:e=>({data:{factors:e},error:null})});return{data:t,error:n}}catch(e){if(N(e))return{data:null,error:e};throw e}}async _deleteFactor(e){rr(e.userId),rr(e.id);try{return{data:await q(this.fetch,`DELETE`,`${this.url}/admin/users/${e.userId}/factors/${e.id}`,{headers:this.headers}),error:null}}catch(e){if(N(e))return{data:null,error:e};throw e}}async _listOAuthClients(e){try{let t={nextPage:null,lastPage:0,total:0},n=await q(this.fetch,`GET`,`${this.url}/admin/oauth/clients`,{headers:this.headers,noResolveJson:!0,query:{page:(e?.page)?.toString()??``,per_page:(e?.perPage)?.toString()??``},xform:mr});if(n.error)throw n.error;let r=await n.json(),i=n.headers.get(`x-total-count`)??0,a=n.headers.get(`link`)?.split(`,`)??[];return a.length>0&&(a.forEach(e=>{let n=parseInt(e.split(`;`)[0].split(`=`)[1].substring(0,1)),r=JSON.parse(e.split(`;`)[1].split(`=`)[1]);t[`${r}Page`]=n}),t.total=parseInt(i)),{data:Object.assign(Object.assign({},r),t),error:null}}catch(e){if(N(e))return{data:{clients:[]},error:e};throw e}}async _createOAuthClient(e){try{return await q(this.fetch,`POST`,`${this.url}/admin/oauth/clients`,{body:e,headers:this.headers,xform:e=>({data:e,error:null})})}catch(e){if(N(e))return{data:null,error:e};throw e}}async _getOAuthClient(e){try{return await q(this.fetch,`GET`,`${this.url}/admin/oauth/clients/${e}`,{headers:this.headers,xform:e=>({data:e,error:null})})}catch(e){if(N(e))return{data:null,error:e};throw e}}async _updateOAuthClient(e,t){try{return await q(this.fetch,`PUT`,`${this.url}/admin/oauth/clients/${e}`,{body:t,headers:this.headers,xform:e=>({data:e,error:null})})}catch(e){if(N(e))return{data:null,error:e};throw e}}async _deleteOAuthClient(e){try{return await q(this.fetch,`DELETE`,`${this.url}/admin/oauth/clients/${e}`,{headers:this.headers,noResolveJson:!0}),{data:null,error:null}}catch(e){if(N(e))return{data:null,error:e};throw e}}async _regenerateOAuthClientSecret(e){try{return await q(this.fetch,`POST`,`${this.url}/admin/oauth/clients/${e}/regenerate_secret`,{headers:this.headers,xform:e=>({data:e,error:null})})}catch(e){if(N(e))return{data:null,error:e};throw e}}async _listCustomProviders(e){try{let t={};return e?.type&&(t.type=e.type),await q(this.fetch,`GET`,`${this.url}/admin/custom-providers`,{headers:this.headers,query:t,xform:e=>({data:{providers:e?.providers??[]},error:null})})}catch(e){if(N(e))return{data:{providers:[]},error:e};throw e}}async _createCustomProvider(e){try{return await q(this.fetch,`POST`,`${this.url}/admin/custom-providers`,{body:e,headers:this.headers,xform:e=>({data:e,error:null})})}catch(e){if(N(e))return{data:null,error:e};throw e}}async _getCustomProvider(e){try{return await q(this.fetch,`GET`,`${this.url}/admin/custom-providers/${e}`,{headers:this.headers,xform:e=>({data:e,error:null})})}catch(e){if(N(e))return{data:null,error:e};throw e}}async _updateCustomProvider(e,t){try{return await q(this.fetch,`PUT`,`${this.url}/admin/custom-providers/${e}`,{body:t,headers:this.headers,xform:e=>({data:e,error:null})})}catch(e){if(N(e))return{data:null,error:e};throw e}}async _deleteCustomProvider(e){try{return await q(this.fetch,`DELETE`,`${this.url}/admin/custom-providers/${e}`,{headers:this.headers,noResolveJson:!0}),{data:null,error:null}}catch(e){if(N(e))return{data:null,error:e};throw e}}};function vr(e={}){return{getItem:t=>e[t]||null,setItem:(t,n)=>{e[t]=n},removeItem:t=>{delete e[t]}}}var X={debug:!!(globalThis&&Bn()&&globalThis.localStorage&&globalThis.localStorage.getItem(`supabase.gotrue-js.locks.debug`)===`true`)},yr=class extends Error{constructor(e){super(e),this.isAcquireTimeout=!0}},br=class extends yr{};async function xr(e,t,n){X.debug&&console.log(`@supabase/gotrue-js: navigatorLock: acquire lock`,e,t);let r=new globalThis.AbortController,i;t>0&&(i=setTimeout(()=>{r.abort(),X.debug&&console.log(`@supabase/gotrue-js: navigatorLock acquire timed out`,e)},t)),await Promise.resolve();try{return await globalThis.navigator.locks.request(e,t===0?{mode:`exclusive`,ifAvailable:!0}:{mode:`exclusive`,signal:r.signal},async r=>{if(r){clearTimeout(i),X.debug&&console.log(`@supabase/gotrue-js: navigatorLock: acquired`,e,r.name);try{return await n()}finally{X.debug&&console.log(`@supabase/gotrue-js: navigatorLock: released`,e,r.name)}}else if(t===0)throw X.debug&&console.log(`@supabase/gotrue-js: navigatorLock: not immediately available`,e),new br(`Acquiring an exclusive Navigator LockManager lock "${e}" immediately failed`);else{if(X.debug)try{let e=await globalThis.navigator.locks.query();console.log(`@supabase/gotrue-js: Navigator LockManager state`,JSON.stringify(e,null,`  `))}catch(e){console.warn(`@supabase/gotrue-js: Error when querying Navigator LockManager state`,e)}return console.warn(`@supabase/gotrue-js: Navigator LockManager returned a null lock when using #request without ifAvailable set to true, it appears this browser is not following the LockManager spec https://developer.mozilla.org/en-US/docs/Web/API/LockManager/request`),clearTimeout(i),await n()}})}catch(a){if(t>0&&clearTimeout(i),a?.name===`AbortError`&&t>0){if(r.signal.aborted)return X.debug&&console.log(`@supabase/gotrue-js: navigatorLock: acquire timeout, recovering by stealing lock`,e),console.warn(`@supabase/gotrue-js: Lock "${e}" was not released within ${t}ms. This may indicate an orphaned lock from a component unmount (e.g., React Strict Mode). Forcefully acquiring the lock to recover.`),await Promise.resolve().then(()=>globalThis.navigator.locks.request(e,{mode:`exclusive`,steal:!0},async t=>{if(t){X.debug&&console.log(`@supabase/gotrue-js: navigatorLock: recovered (stolen)`,e,t.name);try{return await n()}finally{X.debug&&console.log(`@supabase/gotrue-js: navigatorLock: released (stolen)`,e,t.name)}}else return console.warn(`@supabase/gotrue-js: Navigator LockManager returned null lock even with steal: true`),await n()}));throw X.debug&&console.log(`@supabase/gotrue-js: navigatorLock: lock was stolen by another request`,e),new br(`Lock "${e}" was released because another request stole it`)}throw a}}function Sr(){if(typeof globalThis!=`object`)try{Object.defineProperty(Object.prototype,`__magic__`,{get:function(){return this},configurable:!0}),__magic__.globalThis=__magic__,delete Object.prototype.__magic__}catch{typeof self<`u`&&(self.globalThis=self)}}function Cr(e){if(!/^0x[a-fA-F0-9]{40}$/.test(e))throw Error(`@supabase/auth-js: Address "${e}" is invalid.`);return e.toLowerCase()}function wr(e){return parseInt(e,16)}function Tr(e){let t=new TextEncoder().encode(e);return`0x`+Array.from(t,e=>e.toString(16).padStart(2,`0`)).join(``)}function Er(e){let{chainId:t,domain:n,expirationTime:r,issuedAt:i=new Date,nonce:a,notBefore:o,requestId:s,resources:c,scheme:l,uri:u,version:d}=e;if(!Number.isInteger(t))throw Error(`@supabase/auth-js: Invalid SIWE message field "chainId". Chain ID must be a EIP-155 chain ID. Provided value: ${t}`);if(!n)throw Error(`@supabase/auth-js: Invalid SIWE message field "domain". Domain must be provided.`);if(a&&a.length<8)throw Error(`@supabase/auth-js: Invalid SIWE message field "nonce". Nonce must be at least 8 characters. Provided value: ${a}`);if(!u)throw Error(`@supabase/auth-js: Invalid SIWE message field "uri". URI must be provided.`);if(d!==`1`)throw Error(`@supabase/auth-js: Invalid SIWE message field "version". Version must be '1'. Provided value: ${d}`);if(e.statement?.includes(`
`))throw Error(`@supabase/auth-js: Invalid SIWE message field "statement". Statement must not include '\\n'. Provided value: ${e.statement}`);let f=Cr(e.address),p=`${l?`${l}://${n}`:n} wants you to sign in with your Ethereum account:\n${f}\n\n${e.statement?`${e.statement}\n`:``}`,m=`URI: ${u}\nVersion: ${d}\nChain ID: ${t}${a?`\nNonce: ${a}`:``}\nIssued At: ${i.toISOString()}`;if(r&&(m+=`\nExpiration Time: ${r.toISOString()}`),o&&(m+=`\nNot Before: ${o.toISOString()}`),s&&(m+=`\nRequest ID: ${s}`),c){let e=`
Resources:`;for(let t of c){if(!t||typeof t!=`string`)throw Error(`@supabase/auth-js: Invalid SIWE message field "resources". Every resource must be a valid string. Provided value: ${t}`);e+=`\n- ${t}`}m+=e}return`${p}\n${m}`}var Z=class extends Error{constructor({message:e,code:t,cause:n,name:r}){super(e,{cause:n}),this.__isWebAuthnError=!0,this.name=r??(n instanceof Error?n.name:void 0)??`Unknown Error`,this.code=t}},Dr=class extends Z{constructor(e,t){super({code:`ERROR_PASSTHROUGH_SEE_CAUSE_PROPERTY`,cause:t,message:e}),this.name=`WebAuthnUnknownError`,this.originalError=t}};function Or({error:e,options:t}){let{publicKey:n}=t;if(!n)throw Error(`options was missing required publicKey property`);if(e.name===`AbortError`){if(t.signal instanceof AbortSignal)return new Z({message:`Registration ceremony was sent an abort signal`,code:`ERROR_CEREMONY_ABORTED`,cause:e})}else if(e.name===`ConstraintError`){if(n.authenticatorSelection?.requireResidentKey===!0)return new Z({message:`Discoverable credentials were required but no available authenticator supported it`,code:`ERROR_AUTHENTICATOR_MISSING_DISCOVERABLE_CREDENTIAL_SUPPORT`,cause:e});if(t.mediation===`conditional`&&n.authenticatorSelection?.userVerification===`required`)return new Z({message:`User verification was required during automatic registration but it could not be performed`,code:`ERROR_AUTO_REGISTER_USER_VERIFICATION_FAILURE`,cause:e});if(n.authenticatorSelection?.userVerification===`required`)return new Z({message:`User verification was required but no available authenticator supported it`,code:`ERROR_AUTHENTICATOR_MISSING_USER_VERIFICATION_SUPPORT`,cause:e})}else if(e.name===`InvalidStateError`)return new Z({message:`The authenticator was previously registered`,code:`ERROR_AUTHENTICATOR_PREVIOUSLY_REGISTERED`,cause:e});else if(e.name===`NotAllowedError`)return new Z({message:e.message,code:`ERROR_PASSTHROUGH_SEE_CAUSE_PROPERTY`,cause:e});else if(e.name===`NotSupportedError`)return n.pubKeyCredParams.filter(e=>e.type===`public-key`).length===0?new Z({message:`No entry in pubKeyCredParams was of type "public-key"`,code:`ERROR_MALFORMED_PUBKEYCREDPARAMS`,cause:e}):new Z({message:`No available authenticator supported any of the specified pubKeyCredParams algorithms`,code:`ERROR_AUTHENTICATOR_NO_SUPPORTED_PUBKEYCREDPARAMS_ALG`,cause:e});else if(e.name===`SecurityError`){let t=window.location.hostname;if(!Fr(t))return new Z({message:`${window.location.hostname} is an invalid domain`,code:`ERROR_INVALID_DOMAIN`,cause:e});if(n.rp.id!==t)return new Z({message:`The RP ID "${n.rp.id}" is invalid for this domain`,code:`ERROR_INVALID_RP_ID`,cause:e})}else if(e.name===`TypeError`){if(n.user.id.byteLength<1||n.user.id.byteLength>64)return new Z({message:`User ID was not between 1 and 64 characters`,code:`ERROR_INVALID_USER_ID_LENGTH`,cause:e})}else if(e.name===`UnknownError`)return new Z({message:`The authenticator was unable to process the specified options, or could not create a new credential`,code:`ERROR_AUTHENTICATOR_GENERAL_ERROR`,cause:e});return new Z({message:`a Non-Webauthn related error has occurred`,code:`ERROR_PASSTHROUGH_SEE_CAUSE_PROPERTY`,cause:e})}function kr({error:e,options:t}){let{publicKey:n}=t;if(!n)throw Error(`options was missing required publicKey property`);if(e.name===`AbortError`){if(t.signal instanceof AbortSignal)return new Z({message:`Authentication ceremony was sent an abort signal`,code:`ERROR_CEREMONY_ABORTED`,cause:e})}else if(e.name===`NotAllowedError`)return new Z({message:e.message,code:`ERROR_PASSTHROUGH_SEE_CAUSE_PROPERTY`,cause:e});else if(e.name===`SecurityError`){let t=window.location.hostname;if(!Fr(t))return new Z({message:`${window.location.hostname} is an invalid domain`,code:`ERROR_INVALID_DOMAIN`,cause:e});if(n.rpId!==t)return new Z({message:`The RP ID "${n.rpId}" is invalid for this domain`,code:`ERROR_INVALID_RP_ID`,cause:e})}else if(e.name===`UnknownError`)return new Z({message:`The authenticator was unable to process the specified options, or could not create a new assertion signature`,code:`ERROR_AUTHENTICATOR_GENERAL_ERROR`,cause:e});return new Z({message:`a Non-Webauthn related error has occurred`,code:`ERROR_PASSTHROUGH_SEE_CAUSE_PROPERTY`,cause:e})}var Ar=new class{createNewAbortSignal(){if(this.controller){let e=Error(`Cancelling existing WebAuthn API call for new one`);e.name=`AbortError`,this.controller.abort(e)}let e=new AbortController;return this.controller=e,e.signal}cancelCeremony(){if(this.controller){let e=Error(`Manually cancelling existing WebAuthn API call`);e.name=`AbortError`,this.controller.abort(e),this.controller=void 0}}};function jr(e){if(!e)throw Error(`Credential creation options are required`);if(typeof PublicKeyCredential<`u`&&`parseCreationOptionsFromJSON`in PublicKeyCredential&&typeof PublicKeyCredential.parseCreationOptionsFromJSON==`function`)return PublicKeyCredential.parseCreationOptionsFromJSON(e);let{challenge:t,user:n,excludeCredentials:r}=e,i=u(e,[`challenge`,`user`,`excludeCredentials`]),a=R(t).buffer,o=Object.assign(Object.assign({},n),{id:R(n.id).buffer}),s=Object.assign(Object.assign({},i),{challenge:a,user:o});if(r&&r.length>0){s.excludeCredentials=Array(r.length);for(let e=0;e<r.length;e++){let t=r[e];s.excludeCredentials[e]=Object.assign(Object.assign({},t),{id:R(t.id).buffer,type:t.type||`public-key`,transports:t.transports})}}return s}function Mr(e){if(!e)throw Error(`Credential request options are required`);if(typeof PublicKeyCredential<`u`&&`parseRequestOptionsFromJSON`in PublicKeyCredential&&typeof PublicKeyCredential.parseRequestOptionsFromJSON==`function`)return PublicKeyCredential.parseRequestOptionsFromJSON(e);let{challenge:t,allowCredentials:n}=e,r=u(e,[`challenge`,`allowCredentials`]),i=R(t).buffer,a=Object.assign(Object.assign({},r),{challenge:i});if(n&&n.length>0){a.allowCredentials=Array(n.length);for(let e=0;e<n.length;e++){let t=n[e];a.allowCredentials[e]=Object.assign(Object.assign({},t),{id:R(t.id).buffer,type:t.type||`public-key`,transports:t.transports})}}return a}function Nr(e){if(`toJSON`in e&&typeof e.toJSON==`function`)return e.toJSON();let t=e;return{id:e.id,rawId:e.id,response:{attestationObject:z(new Uint8Array(e.response.attestationObject)),clientDataJSON:z(new Uint8Array(e.response.clientDataJSON))},type:`public-key`,clientExtensionResults:e.getClientExtensionResults(),authenticatorAttachment:t.authenticatorAttachment??void 0}}function Pr(e){if(`toJSON`in e&&typeof e.toJSON==`function`)return e.toJSON();let t=e,n=e.getClientExtensionResults(),r=e.response;return{id:e.id,rawId:e.id,response:{authenticatorData:z(new Uint8Array(r.authenticatorData)),clientDataJSON:z(new Uint8Array(r.clientDataJSON)),signature:z(new Uint8Array(r.signature)),userHandle:r.userHandle?z(new Uint8Array(r.userHandle)):void 0},type:`public-key`,clientExtensionResults:n,authenticatorAttachment:t.authenticatorAttachment??void 0}}function Fr(e){return e===`localhost`||/^([a-z0-9]+(-[a-z0-9]+)*\.)+[a-z]{2,}$/i.test(e)}function Ir(){return!!(B()&&`PublicKeyCredential`in window&&window.PublicKeyCredential&&`credentials`in navigator&&typeof(navigator==null?void 0:navigator.credentials)?.create==`function`&&typeof(navigator==null?void 0:navigator.credentials)?.get==`function`)}async function Lr(e){try{let t=await navigator.credentials.create(e);return t?t instanceof PublicKeyCredential?{data:t,error:null}:{data:null,error:new Dr(`Browser returned unexpected credential type`,t)}:{data:null,error:new Dr(`Empty credential response`,t)}}catch(t){return{data:null,error:Or({error:t,options:e})}}}async function Rr(e){try{let t=await navigator.credentials.get(e);return t?t instanceof PublicKeyCredential?{data:t,error:null}:{data:null,error:new Dr(`Browser returned unexpected credential type`,t)}:{data:null,error:new Dr(`Empty credential response`,t)}}catch(t){return{data:null,error:kr({error:t,options:e})}}}var zr={hints:[`security-key`],authenticatorSelection:{authenticatorAttachment:`cross-platform`,requireResidentKey:!1,userVerification:`preferred`,residentKey:`discouraged`},attestation:`direct`},Br={userVerification:`preferred`,hints:[`security-key`],attestation:`direct`};function Vr(...e){let t=e=>typeof e==`object`&&!!e&&!Array.isArray(e),n=e=>e instanceof ArrayBuffer||ArrayBuffer.isView(e),r={};for(let i of e)if(i)for(let e in i){let a=i[e];if(a!==void 0)if(Array.isArray(a))r[e]=a;else if(n(a))r[e]=a;else if(t(a)){let n=r[e];t(n)?r[e]=Vr(n,a):r[e]=Vr(a)}else r[e]=a}return r}function Hr(e,t){return Vr(zr,e,t||{})}function Ur(e,t){return Vr(Br,e,t||{})}var Wr=class{constructor(e){this.client=e,this.enroll=this._enroll.bind(this),this.challenge=this._challenge.bind(this),this.verify=this._verify.bind(this),this.authenticate=this._authenticate.bind(this),this.register=this._register.bind(this)}async _enroll(e){return this.client.mfa.enroll(Object.assign(Object.assign({},e),{factorType:`webauthn`}))}async _challenge({factorId:e,webauthn:t,friendlyName:n,signal:r},i){try{let{data:a,error:o}=await this.client.mfa.challenge({factorId:e,webauthn:t});if(!a)return{data:null,error:o};let s=r??Ar.createNewAbortSignal();if(a.webauthn.type===`create`){let{user:e}=a.webauthn.credential_options.publicKey;if(!e.name){let t=n;if(t)e.name=`${e.id}:${t}`;else{let t=(await this.client.getUser()).data.user,n=t?.user_metadata?.name||t?.email||t?.id||`User`;e.name=`${e.id}:${n}`}}e.displayName||=e.name}switch(a.webauthn.type){case`create`:{let{data:t,error:n}=await Lr({publicKey:Hr(a.webauthn.credential_options.publicKey,i?.create),signal:s});return t?{data:{factorId:e,challengeId:a.id,webauthn:{type:a.webauthn.type,credential_response:t}},error:null}:{data:null,error:n}}case`request`:{let t=Ur(a.webauthn.credential_options.publicKey,i?.request),{data:n,error:r}=await Rr(Object.assign(Object.assign({},a.webauthn.credential_options),{publicKey:t,signal:s}));return n?{data:{factorId:e,challengeId:a.id,webauthn:{type:a.webauthn.type,credential_response:n}},error:null}:{data:null,error:r}}}}catch(e){return N(e)?{data:null,error:e}:{data:null,error:new P(`Unexpected error in challenge`,e)}}}async _verify({challengeId:e,factorId:t,webauthn:n}){return this.client.mfa.verify({factorId:t,challengeId:e,webauthn:n})}async _authenticate({factorId:e,webauthn:{rpId:t=typeof window<`u`?window.location.hostname:void 0,rpOrigins:n=typeof window<`u`?[window.location.origin]:void 0,signal:r}={}},i){if(!t)return{data:null,error:new hn(`rpId is required for WebAuthn authentication`)};try{if(!Ir())return{data:null,error:new P(`Browser does not support WebAuthn`,null)};let{data:a,error:o}=await this.challenge({factorId:e,webauthn:{rpId:t,rpOrigins:n},signal:r},{request:i});if(!a)return{data:null,error:o};let{webauthn:s}=a;return this._verify({factorId:e,challengeId:a.challengeId,webauthn:{type:s.type,rpId:t,rpOrigins:n,credential_response:s.credential_response}})}catch(e){return N(e)?{data:null,error:e}:{data:null,error:new P(`Unexpected error in authenticate`,e)}}}async _register({friendlyName:e,webauthn:{rpId:t=typeof window<`u`?window.location.hostname:void 0,rpOrigins:n=typeof window<`u`?[window.location.origin]:void 0,signal:r}={}},i){if(!t)return{data:null,error:new hn(`rpId is required for WebAuthn registration`)};try{if(!Ir())return{data:null,error:new P(`Browser does not support WebAuthn`,null)};let{data:a,error:o}=await this._enroll({friendlyName:e});if(!a)return await this.client.mfa.listFactors().then(t=>t.data?.all.find(t=>t.factor_type===`webauthn`&&t.friendly_name===e&&t.status!==`unverified`)).then(e=>e?this.client.mfa.unenroll({factorId:e?.id}):void 0),{data:null,error:o};let{data:s,error:c}=await this._challenge({factorId:a.id,friendlyName:a.friendly_name,webauthn:{rpId:t,rpOrigins:n},signal:r},{create:i});return s?this._verify({factorId:a.id,challengeId:s.challengeId,webauthn:{rpId:t,rpOrigins:n,type:s.webauthn.type,credential_response:s.webauthn.credential_response}}):{data:null,error:c}}catch(e){return N(e)?{data:null,error:e}:{data:null,error:new P(`Unexpected error in register`,e)}}}};Sr();var Gr={url:ln,storageKey:un,autoRefreshToken:!0,persistSession:!0,detectSessionInUrl:!0,headers:dn,flowType:`implicit`,debug:!1,hasCustomAuthorizationHeader:!1,throwOnError:!1,lockAcquireTimeout:5e3,skipAutoInitialize:!1};async function Kr(e,t,n){return await n()}var qr={},Jr=class e{get jwks(){return qr[this.storageKey]?.jwks??{keys:[]}}set jwks(e){qr[this.storageKey]=Object.assign(Object.assign({},qr[this.storageKey]),{jwks:e})}get jwks_cached_at(){return qr[this.storageKey]?.cachedAt??-(2**53-1)}set jwks_cached_at(e){qr[this.storageKey]=Object.assign(Object.assign({},qr[this.storageKey]),{cachedAt:e})}constructor(t){var n;this.userStorage=null,this.memoryStorage=null,this.stateChangeEmitters=new Map,this.autoRefreshTicker=null,this.autoRefreshTickTimeout=null,this.visibilityChangedCallback=null,this.refreshingDeferred=null,this.initializePromise=null,this.detectSessionInUrl=!0,this.hasCustomAuthorizationHeader=!1,this.suppressGetSessionWarning=!1,this.lockAcquired=!1,this.pendingInLock=[],this.broadcastChannel=null,this.logger=console.log;let r=Object.assign(Object.assign({},Gr),t);if(this.storageKey=r.storageKey,this.instanceID=e.nextInstanceID[this.storageKey]??0,e.nextInstanceID[this.storageKey]=this.instanceID+1,this.logDebugMessages=!!r.debug,typeof r.debug==`function`&&(this.logger=r.debug),this.instanceID>0&&B()){let e=`${this._logPrefix()} Multiple GoTrueClient instances detected in the same browser context. It is not an error, but this should be avoided as it may produce undefined behavior when used concurrently under the same storage key.`;console.warn(e),this.logDebugMessages&&console.trace(e)}if(this.persistSession=r.persistSession,this.autoRefreshToken=r.autoRefreshToken,this.admin=new _r({url:r.url,headers:r.headers,fetch:r.fetch}),this.url=r.url,this.headers=r.headers,this.fetch=Hn(r.fetch),this.lock=r.lock||Kr,this.detectSessionInUrl=r.detectSessionInUrl,this.flowType=r.flowType,this.hasCustomAuthorizationHeader=r.hasCustomAuthorizationHeader,this.throwOnError=r.throwOnError,this.lockAcquireTimeout=r.lockAcquireTimeout,r.lock?this.lock=r.lock:this.persistSession&&B()&&(globalThis==null?void 0:globalThis.navigator)?.locks?this.lock=xr:this.lock=Kr,this.jwks||(this.jwks={keys:[]},this.jwks_cached_at=-(2**53-1)),this.mfa={verify:this._verify.bind(this),enroll:this._enroll.bind(this),unenroll:this._unenroll.bind(this),challenge:this._challenge.bind(this),listFactors:this._listFactors.bind(this),challengeAndVerify:this._challengeAndVerify.bind(this),getAuthenticatorAssuranceLevel:this._getAuthenticatorAssuranceLevel.bind(this),webauthn:new Wr(this)},this.oauth={getAuthorizationDetails:this._getAuthorizationDetails.bind(this),approveAuthorization:this._approveAuthorization.bind(this),denyAuthorization:this._denyAuthorization.bind(this),listGrants:this._listOAuthGrants.bind(this),revokeGrant:this._revokeOAuthGrant.bind(this)},this.persistSession?(r.storage?this.storage=r.storage:Bn()?this.storage=globalThis.localStorage:(this.memoryStorage={},this.storage=vr(this.memoryStorage)),r.userStorage&&(this.userStorage=r.userStorage)):(this.memoryStorage={},this.storage=vr(this.memoryStorage)),B()&&globalThis.BroadcastChannel&&this.persistSession&&this.storageKey){try{this.broadcastChannel=new globalThis.BroadcastChannel(this.storageKey)}catch(e){console.error(`Failed to create a new BroadcastChannel, multi-tab state changes will not be available`,e)}(n=this.broadcastChannel)==null||n.addEventListener(`message`,async e=>{this._debug(`received broadcast notification from other tab or client`,e);try{await this._notifyAllSubscribers(e.data.event,e.data.session,!1)}catch(e){this._debug(`#broadcastChannel`,`error`,e)}})}r.skipAutoInitialize||this.initialize().catch(e=>{this._debug(`#initialize()`,`error`,e)})}isThrowOnErrorEnabled(){return this.throwOnError}_returnResult(e){if(this.throwOnError&&e&&e.error)throw e.error;return e}_logPrefix(){return`GoTrueClient@${this.storageKey}:${this.instanceID} (${on}) ${new Date().toISOString()}`}_debug(...e){return this.logDebugMessages&&this.logger(this._logPrefix(),...e),this}async initialize(){return this.initializePromise||=(async()=>await this._acquireLock(this.lockAcquireTimeout,async()=>await this._initialize()))(),await this.initializePromise}async _initialize(){try{let e={},t=`none`;if(B()&&(e=Vn(window.location.href),this._isImplicitGrantCallback(e)?t=`implicit`:await this._isPKCECallback(e)&&(t=`pkce`)),B()&&this.detectSessionInUrl&&t!==`none`){let{data:n,error:r}=await this._getSessionFromURL(e,t);if(r){if(this._debug(`#_initialize()`,`error detecting session from URL`,r),xn(r)){let e=r.details?.code;if(e===`identity_already_exists`||e===`identity_not_found`||e===`single_identity_not_deletable`)return{error:r}}return{error:r}}let{session:i,redirectType:a}=n;return this._debug(`#_initialize()`,`detected session in URL`,i,`redirect type`,a),await this._saveSession(i),setTimeout(async()=>{a===`recovery`?await this._notifyAllSubscribers(`PASSWORD_RECOVERY`,i):await this._notifyAllSubscribers(`SIGNED_IN`,i)},0),{error:null}}return await this._recoverAndRefresh(),{error:null}}catch(e){return N(e)?this._returnResult({error:e}):this._returnResult({error:new P(`Unexpected error during initialization`,e)})}finally{await this._handleVisibilityChange(),this._debug(`#_initialize()`,`end`)}}async signInAnonymously(e){try{let{data:t,error:n}=await q(this.fetch,`POST`,`${this.url}/signup`,{headers:this.headers,body:{data:e?.options?.data??{},gotrue_meta_security:{captcha_token:e?.options?.captchaToken}},xform:J});if(n||!t)return this._returnResult({data:{user:null,session:null},error:n});let r=t.session,i=t.user;return t.session&&(await this._saveSession(t.session),await this._notifyAllSubscribers(`SIGNED_IN`,r)),this._returnResult({data:{user:i,session:r},error:null})}catch(e){if(N(e))return this._returnResult({data:{user:null,session:null},error:e});throw e}}async signUp(e){try{let t;if(`email`in e){let{email:n,password:r,options:i}=e,a=null,o=null;this.flowType===`pkce`&&([a,o]=await G(this.storage,this.storageKey)),t=await q(this.fetch,`POST`,`${this.url}/signup`,{headers:this.headers,redirectTo:i?.emailRedirectTo,body:{email:n,password:r,data:i?.data??{},gotrue_meta_security:{captcha_token:i?.captchaToken},code_challenge:a,code_challenge_method:o},xform:J})}else if(`phone`in e){let{phone:n,password:r,options:i}=e;t=await q(this.fetch,`POST`,`${this.url}/signup`,{headers:this.headers,body:{phone:n,password:r,data:i?.data??{},channel:i?.channel??`sms`,gotrue_meta_security:{captcha_token:i?.captchaToken}},xform:J})}else throw new yn(`You must provide either an email or phone number and a password`);let{data:n,error:r}=t;if(r||!n)return await W(this.storage,`${this.storageKey}-code-verifier`),this._returnResult({data:{user:null,session:null},error:r});let i=n.session,a=n.user;return n.session&&(await this._saveSession(n.session),await this._notifyAllSubscribers(`SIGNED_IN`,i)),this._returnResult({data:{user:a,session:i},error:null})}catch(e){if(await W(this.storage,`${this.storageKey}-code-verifier`),N(e))return this._returnResult({data:{user:null,session:null},error:e});throw e}}async signInWithPassword(e){try{let t;if(`email`in e){let{email:n,password:r,options:i}=e;t=await q(this.fetch,`POST`,`${this.url}/token?grant_type=password`,{headers:this.headers,body:{email:n,password:r,gotrue_meta_security:{captcha_token:i?.captchaToken}},xform:dr})}else if(`phone`in e){let{phone:n,password:r,options:i}=e;t=await q(this.fetch,`POST`,`${this.url}/token?grant_type=password`,{headers:this.headers,body:{phone:n,password:r,gotrue_meta_security:{captcha_token:i?.captchaToken}},xform:dr})}else throw new yn(`You must provide either an email or phone number and a password`);let{data:n,error:r}=t;if(r)return this._returnResult({data:{user:null,session:null},error:r});if(!n||!n.session||!n.user){let e=new L;return this._returnResult({data:{user:null,session:null},error:e})}return n.session&&(await this._saveSession(n.session),await this._notifyAllSubscribers(`SIGNED_IN`,n.session)),this._returnResult({data:Object.assign({user:n.user,session:n.session},n.weak_password?{weakPassword:n.weak_password}:null),error:r})}catch(e){if(N(e))return this._returnResult({data:{user:null,session:null},error:e});throw e}}async signInWithOAuth(e){return await this._handleProviderSignIn(e.provider,{redirectTo:e.options?.redirectTo,scopes:e.options?.scopes,queryParams:e.options?.queryParams,skipBrowserRedirect:e.options?.skipBrowserRedirect})}async exchangeCodeForSession(e){return await this.initializePromise,this._acquireLock(this.lockAcquireTimeout,async()=>this._exchangeCodeForSession(e))}async signInWithWeb3(e){let{chain:t}=e;switch(t){case`ethereum`:return await this.signInWithEthereum(e);case`solana`:return await this.signInWithSolana(e);default:throw Error(`@supabase/auth-js: Unsupported chain "${t}"`)}}async signInWithEthereum(e){let t,n;if(`message`in e)t=e.message,n=e.signature;else{let{chain:r,wallet:i,statement:a,options:o}=e,s;if(!B()){if(typeof i!=`object`||!o?.url)throw Error(`@supabase/auth-js: Both wallet and url must be specified in non-browser environments.`);s=i}else if(typeof i==`object`)s=i;else{let e=window;if(`ethereum`in e&&typeof e.ethereum==`object`&&`request`in e.ethereum&&typeof e.ethereum.request==`function`)s=e.ethereum;else throw Error(`@supabase/auth-js: No compatible Ethereum wallet interface on the window object (window.ethereum) detected. Make sure the user already has a wallet installed and connected for this app. Prefer passing the wallet interface object directly to signInWithWeb3({ chain: 'ethereum', wallet: resolvedUserWallet }) instead.`)}let c=new URL(o?.url??window.location.href),l=await s.request({method:`eth_requestAccounts`}).then(e=>e).catch(()=>{throw Error(`@supabase/auth-js: Wallet method eth_requestAccounts is missing or invalid`)});if(!l||l.length===0)throw Error(`@supabase/auth-js: No accounts available. Please ensure the wallet is connected.`);let u=Cr(l[0]),d=o?.signInWithEthereum?.chainId;d||=wr(await s.request({method:`eth_chainId`})),t=Er({domain:c.host,address:u,statement:a,uri:c.href,version:`1`,chainId:d,nonce:o?.signInWithEthereum?.nonce,issuedAt:o?.signInWithEthereum?.issuedAt??new Date,expirationTime:o?.signInWithEthereum?.expirationTime,notBefore:o?.signInWithEthereum?.notBefore,requestId:o?.signInWithEthereum?.requestId,resources:o?.signInWithEthereum?.resources}),n=await s.request({method:`personal_sign`,params:[Tr(t),u]})}try{let{data:r,error:i}=await q(this.fetch,`POST`,`${this.url}/token?grant_type=web3`,{headers:this.headers,body:Object.assign({chain:`ethereum`,message:t,signature:n},e.options?.captchaToken?{gotrue_meta_security:{captcha_token:e.options?.captchaToken}}:null),xform:J});if(i)throw i;if(!r||!r.session||!r.user){let e=new L;return this._returnResult({data:{user:null,session:null},error:e})}return r.session&&(await this._saveSession(r.session),await this._notifyAllSubscribers(`SIGNED_IN`,r.session)),this._returnResult({data:Object.assign({},r),error:i})}catch(e){if(N(e))return this._returnResult({data:{user:null,session:null},error:e});throw e}}async signInWithSolana(e){let t,n;if(`message`in e)t=e.message,n=e.signature;else{let{chain:r,wallet:i,statement:a,options:o}=e,s;if(!B()){if(typeof i!=`object`||!o?.url)throw Error(`@supabase/auth-js: Both wallet and url must be specified in non-browser environments.`);s=i}else if(typeof i==`object`)s=i;else{let e=window;if(`solana`in e&&typeof e.solana==`object`&&(`signIn`in e.solana&&typeof e.solana.signIn==`function`||`signMessage`in e.solana&&typeof e.solana.signMessage==`function`))s=e.solana;else throw Error(`@supabase/auth-js: No compatible Solana wallet interface on the window object (window.solana) detected. Make sure the user already has a wallet installed and connected for this app. Prefer passing the wallet interface object directly to signInWithWeb3({ chain: 'solana', wallet: resolvedUserWallet }) instead.`)}let c=new URL(o?.url??window.location.href);if(`signIn`in s&&s.signIn){let e=await s.signIn(Object.assign(Object.assign(Object.assign({issuedAt:new Date().toISOString()},o?.signInWithSolana),{version:`1`,domain:c.host,uri:c.href}),a?{statement:a}:null)),r;if(Array.isArray(e)&&e[0]&&typeof e[0]==`object`)r=e[0];else if(e&&typeof e==`object`&&`signedMessage`in e&&`signature`in e)r=e;else throw Error(`@supabase/auth-js: Wallet method signIn() returned unrecognized value`);if(`signedMessage`in r&&`signature`in r&&(typeof r.signedMessage==`string`||r.signedMessage instanceof Uint8Array)&&r.signature instanceof Uint8Array)t=typeof r.signedMessage==`string`?r.signedMessage:new TextDecoder().decode(r.signedMessage),n=r.signature;else throw Error(`@supabase/auth-js: Wallet method signIn() API returned object without signedMessage and signature fields`)}else{if(!(`signMessage`in s)||typeof s.signMessage!=`function`||!(`publicKey`in s)||typeof s!=`object`||!s.publicKey||!(`toBase58`in s.publicKey)||typeof s.publicKey.toBase58!=`function`)throw Error(`@supabase/auth-js: Wallet does not have a compatible signMessage() and publicKey.toBase58() API`);t=[`${c.host} wants you to sign in with your Solana account:`,s.publicKey.toBase58(),...a?[``,a,``]:[``],`Version: 1`,`URI: ${c.href}`,`Issued At: ${o?.signInWithSolana?.issuedAt??new Date().toISOString()}`,...o?.signInWithSolana?.notBefore?[`Not Before: ${o.signInWithSolana.notBefore}`]:[],...o?.signInWithSolana?.expirationTime?[`Expiration Time: ${o.signInWithSolana.expirationTime}`]:[],...o?.signInWithSolana?.chainId?[`Chain ID: ${o.signInWithSolana.chainId}`]:[],...o?.signInWithSolana?.nonce?[`Nonce: ${o.signInWithSolana.nonce}`]:[],...o?.signInWithSolana?.requestId?[`Request ID: ${o.signInWithSolana.requestId}`]:[],...o?.signInWithSolana?.resources?.length?[`Resources`,...o.signInWithSolana.resources.map(e=>`- ${e}`)]:[]].join(`
`);let e=await s.signMessage(new TextEncoder().encode(t),`utf8`);if(!e||!(e instanceof Uint8Array))throw Error(`@supabase/auth-js: Wallet signMessage() API returned an recognized value`);n=e}}try{let{data:r,error:i}=await q(this.fetch,`POST`,`${this.url}/token?grant_type=web3`,{headers:this.headers,body:Object.assign({chain:`solana`,message:t,signature:z(n)},e.options?.captchaToken?{gotrue_meta_security:{captcha_token:e.options?.captchaToken}}:null),xform:J});if(i)throw i;if(!r||!r.session||!r.user){let e=new L;return this._returnResult({data:{user:null,session:null},error:e})}return r.session&&(await this._saveSession(r.session),await this._notifyAllSubscribers(`SIGNED_IN`,r.session)),this._returnResult({data:Object.assign({},r),error:i})}catch(e){if(N(e))return this._returnResult({data:{user:null,session:null},error:e});throw e}}async _exchangeCodeForSession(e){let[t,n]=(await U(this.storage,`${this.storageKey}-code-verifier`)??``).split(`/`);try{if(!t&&this.flowType===`pkce`)throw new Cn;let{data:r,error:i}=await q(this.fetch,`POST`,`${this.url}/token?grant_type=pkce`,{headers:this.headers,body:{auth_code:e,code_verifier:t},xform:J});if(await W(this.storage,`${this.storageKey}-code-verifier`),i)throw i;if(!r||!r.session||!r.user){let e=new L;return this._returnResult({data:{user:null,session:null,redirectType:null},error:e})}return r.session&&(await this._saveSession(r.session),await this._notifyAllSubscribers(`SIGNED_IN`,r.session)),this._returnResult({data:Object.assign(Object.assign({},r),{redirectType:n??null}),error:i})}catch(e){if(await W(this.storage,`${this.storageKey}-code-verifier`),N(e))return this._returnResult({data:{user:null,session:null,redirectType:null},error:e});throw e}}async signInWithIdToken(e){try{let{options:t,provider:n,token:r,access_token:i,nonce:a}=e,{data:o,error:s}=await q(this.fetch,`POST`,`${this.url}/token?grant_type=id_token`,{headers:this.headers,body:{provider:n,id_token:r,access_token:i,nonce:a,gotrue_meta_security:{captcha_token:t?.captchaToken}},xform:J});if(s)return this._returnResult({data:{user:null,session:null},error:s});if(!o||!o.session||!o.user){let e=new L;return this._returnResult({data:{user:null,session:null},error:e})}return o.session&&(await this._saveSession(o.session),await this._notifyAllSubscribers(`SIGNED_IN`,o.session)),this._returnResult({data:o,error:s})}catch(e){if(N(e))return this._returnResult({data:{user:null,session:null},error:e});throw e}}async signInWithOtp(e){try{if(`email`in e){let{email:t,options:n}=e,r=null,i=null;this.flowType===`pkce`&&([r,i]=await G(this.storage,this.storageKey));let{error:a}=await q(this.fetch,`POST`,`${this.url}/otp`,{headers:this.headers,body:{email:t,data:n?.data??{},create_user:n?.shouldCreateUser??!0,gotrue_meta_security:{captcha_token:n?.captchaToken},code_challenge:r,code_challenge_method:i},redirectTo:n?.emailRedirectTo});return this._returnResult({data:{user:null,session:null},error:a})}if(`phone`in e){let{phone:t,options:n}=e,{data:r,error:i}=await q(this.fetch,`POST`,`${this.url}/otp`,{headers:this.headers,body:{phone:t,data:n?.data??{},create_user:n?.shouldCreateUser??!0,gotrue_meta_security:{captcha_token:n?.captchaToken},channel:n?.channel??`sms`}});return this._returnResult({data:{user:null,session:null,messageId:r?.message_id},error:i})}throw new yn(`You must provide either an email or phone number.`)}catch(e){if(await W(this.storage,`${this.storageKey}-code-verifier`),N(e))return this._returnResult({data:{user:null,session:null},error:e});throw e}}async verifyOtp(e){try{let t,n;`options`in e&&(t=e.options?.redirectTo,n=e.options?.captchaToken);let{data:r,error:i}=await q(this.fetch,`POST`,`${this.url}/verify`,{headers:this.headers,body:Object.assign(Object.assign({},e),{gotrue_meta_security:{captcha_token:n}}),redirectTo:t,xform:J});if(i)throw i;if(!r)throw Error(`An error occurred on token verification.`);let a=r.session,o=r.user;return a?.access_token&&(await this._saveSession(a),await this._notifyAllSubscribers(e.type==`recovery`?`PASSWORD_RECOVERY`:`SIGNED_IN`,a)),this._returnResult({data:{user:o,session:a},error:null})}catch(e){if(N(e))return this._returnResult({data:{user:null,session:null},error:e});throw e}}async signInWithSSO(e){try{let t=null,n=null;this.flowType===`pkce`&&([t,n]=await G(this.storage,this.storageKey));let r=await q(this.fetch,`POST`,`${this.url}/sso`,{body:Object.assign(Object.assign(Object.assign(Object.assign(Object.assign({},`providerId`in e?{provider_id:e.providerId}:null),`domain`in e?{domain:e.domain}:null),{redirect_to:e.options?.redirectTo??void 0}),e?.options?.captchaToken?{gotrue_meta_security:{captcha_token:e.options.captchaToken}}:null),{skip_http_redirect:!0,code_challenge:t,code_challenge_method:n}),headers:this.headers,xform:fr});return r.data?.url&&B()&&!e.options?.skipBrowserRedirect&&window.location.assign(r.data.url),this._returnResult(r)}catch(e){if(await W(this.storage,`${this.storageKey}-code-verifier`),N(e))return this._returnResult({data:null,error:e});throw e}}async reauthenticate(){return await this.initializePromise,await this._acquireLock(this.lockAcquireTimeout,async()=>await this._reauthenticate())}async _reauthenticate(){try{return await this._useSession(async e=>{let{data:{session:t},error:n}=e;if(n)throw n;if(!t)throw new I;let{error:r}=await q(this.fetch,`GET`,`${this.url}/reauthenticate`,{headers:this.headers,jwt:t.access_token});return this._returnResult({data:{user:null,session:null},error:r})})}catch(e){if(N(e))return this._returnResult({data:{user:null,session:null},error:e});throw e}}async resend(e){try{let t=`${this.url}/resend`;if(`email`in e){let{email:n,type:r,options:i}=e,{error:a}=await q(this.fetch,`POST`,t,{headers:this.headers,body:{email:n,type:r,gotrue_meta_security:{captcha_token:i?.captchaToken}},redirectTo:i?.emailRedirectTo});return this._returnResult({data:{user:null,session:null},error:a})}else if(`phone`in e){let{phone:n,type:r,options:i}=e,{data:a,error:o}=await q(this.fetch,`POST`,t,{headers:this.headers,body:{phone:n,type:r,gotrue_meta_security:{captcha_token:i?.captchaToken}}});return this._returnResult({data:{user:null,session:null,messageId:a?.message_id},error:o})}throw new yn(`You must provide either an email or phone number and a type`)}catch(e){if(N(e))return this._returnResult({data:{user:null,session:null},error:e});throw e}}async getSession(){return await this.initializePromise,await this._acquireLock(this.lockAcquireTimeout,async()=>this._useSession(async e=>e))}async _acquireLock(e,t){this._debug(`#_acquireLock`,`begin`,e);try{if(this.lockAcquired){let e=this.pendingInLock.length?this.pendingInLock[this.pendingInLock.length-1]:Promise.resolve(),n=(async()=>(await e,await t()))();return this.pendingInLock.push((async()=>{try{await n}catch{}})()),n}return await this.lock(`lock:${this.storageKey}`,e,async()=>{this._debug(`#_acquireLock`,`lock acquired for storage key`,this.storageKey);try{this.lockAcquired=!0;let e=t();for(this.pendingInLock.push((async()=>{try{await e}catch{}})()),await e;this.pendingInLock.length;){let e=[...this.pendingInLock];await Promise.all(e),this.pendingInLock.splice(0,e.length)}return await e}finally{this._debug(`#_acquireLock`,`lock released for storage key`,this.storageKey),this.lockAcquired=!1}})}finally{this._debug(`#_acquireLock`,`end`)}}async _useSession(e){this._debug(`#_useSession`,`begin`);try{return await e(await this.__loadSession())}finally{this._debug(`#_useSession`,`end`)}}async __loadSession(){this._debug(`#__loadSession()`,`begin`),this.lockAcquired||this._debug(`#__loadSession()`,`used outside of an acquired lock!`,Error().stack);try{let e=null,t=await U(this.storage,this.storageKey);if(this._debug(`#getSession()`,`session from storage`,t),t!==null&&(this._isValidSession(t)?e=t:(this._debug(`#getSession()`,`session from storage is not valid`),await this._removeSession())),!e)return{data:{session:null},error:null};let n=e.expires_at?e.expires_at*1e3-Date.now()<cn:!1;if(this._debug(`#__loadSession()`,`session has${n?``:` not`} expired`,`expires_at`,e.expires_at),!n){if(this.userStorage){let t=await U(this.userStorage,this.storageKey+`-user`);t?.user?e.user=t.user:e.user=ir()}if(this.storage.isServer&&e.user&&!e.user.__isUserNotAvailableProxy){let t={value:this.suppressGetSessionWarning};e.user=ar(e.user,t),t.value&&(this.suppressGetSessionWarning=!0)}return{data:{session:e},error:null}}let{data:r,error:i}=await this._callRefreshToken(e.refresh_token);return i?this._returnResult({data:{session:null},error:i}):this._returnResult({data:{session:r},error:null})}finally{this._debug(`#__loadSession()`,`end`)}}async getUser(e){if(e)return await this._getUser(e);await this.initializePromise;let t=await this._acquireLock(this.lockAcquireTimeout,async()=>await this._getUser());return t.data.user&&(this.suppressGetSessionWarning=!0),t}async _getUser(e){try{return e?await q(this.fetch,`GET`,`${this.url}/user`,{headers:this.headers,jwt:e,xform:Y}):await this._useSession(async e=>{let{data:t,error:n}=e;if(n)throw n;return!t.session?.access_token&&!this.hasCustomAuthorizationHeader?{data:{user:null},error:new I}:await q(this.fetch,`GET`,`${this.url}/user`,{headers:this.headers,jwt:t.session?.access_token??void 0,xform:Y})})}catch(e){if(N(e))return vn(e)&&(await this._removeSession(),await W(this.storage,`${this.storageKey}-code-verifier`)),this._returnResult({data:{user:null},error:e});throw e}}async updateUser(e,t={}){return await this.initializePromise,await this._acquireLock(this.lockAcquireTimeout,async()=>await this._updateUser(e,t))}async _updateUser(e,t={}){try{return await this._useSession(async n=>{let{data:r,error:i}=n;if(i)throw i;if(!r.session)throw new I;let a=r.session,o=null,s=null;this.flowType===`pkce`&&e.email!=null&&([o,s]=await G(this.storage,this.storageKey));let{data:c,error:l}=await q(this.fetch,`PUT`,`${this.url}/user`,{headers:this.headers,redirectTo:t?.emailRedirectTo,body:Object.assign(Object.assign({},e),{code_challenge:o,code_challenge_method:s}),jwt:a.access_token,xform:Y});if(l)throw l;return a.user=c.user,await this._saveSession(a),await this._notifyAllSubscribers(`USER_UPDATED`,a),this._returnResult({data:{user:a.user},error:null})})}catch(e){if(await W(this.storage,`${this.storageKey}-code-verifier`),N(e))return this._returnResult({data:{user:null},error:e});throw e}}async setSession(e){return await this.initializePromise,await this._acquireLock(this.lockAcquireTimeout,async()=>await this._setSession(e))}async _setSession(e){try{if(!e.access_token||!e.refresh_token)throw new I;let t=Date.now()/1e3,n=t,r=!0,i=null,{payload:a}=Gn(e.access_token);if(a.exp&&(n=a.exp,r=n<=t),r){let{data:t,error:n}=await this._callRefreshToken(e.refresh_token);if(n)return this._returnResult({data:{user:null,session:null},error:n});if(!t)return{data:{user:null,session:null},error:null};i=t}else{let{data:r,error:a}=await this._getUser(e.access_token);if(a)return this._returnResult({data:{user:null,session:null},error:a});i={access_token:e.access_token,refresh_token:e.refresh_token,user:r.user,token_type:`bearer`,expires_in:n-t,expires_at:n},await this._saveSession(i),await this._notifyAllSubscribers(`SIGNED_IN`,i)}return this._returnResult({data:{user:i.user,session:i},error:null})}catch(e){if(N(e))return this._returnResult({data:{session:null,user:null},error:e});throw e}}async refreshSession(e){return await this.initializePromise,await this._acquireLock(this.lockAcquireTimeout,async()=>await this._refreshSession(e))}async _refreshSession(e){try{return await this._useSession(async t=>{if(!e){let{data:n,error:r}=t;if(r)throw r;e=n.session??void 0}if(!e?.refresh_token)throw new I;let{data:n,error:r}=await this._callRefreshToken(e.refresh_token);return r?this._returnResult({data:{user:null,session:null},error:r}):n?this._returnResult({data:{user:n.user,session:n},error:null}):this._returnResult({data:{user:null,session:null},error:null})})}catch(e){if(N(e))return this._returnResult({data:{user:null,session:null},error:e});throw e}}async _getSessionFromURL(e,t){try{if(!B())throw new bn(`No browser detected.`);if(e.error||e.error_description||e.error_code)throw new bn(e.error_description||`Error in URL with unspecified error_description`,{error:e.error||`unspecified_error`,code:e.error_code||`unspecified_code`});switch(t){case`implicit`:if(this.flowType===`pkce`)throw new Sn(`Not a valid PKCE flow url.`);break;case`pkce`:if(this.flowType===`implicit`)throw new bn(`Not a valid implicit grant flow url.`);break;default:}if(t===`pkce`){if(this._debug(`#_initialize()`,`begin`,`is PKCE flow`,!0),!e.code)throw new Sn(`No code detected.`);let{data:t,error:n}=await this._exchangeCodeForSession(e.code);if(n)throw n;let r=new URL(window.location.href);return r.searchParams.delete(`code`),window.history.replaceState(window.history.state,``,r.toString()),{data:{session:t.session,redirectType:null},error:null}}let{provider_token:n,provider_refresh_token:r,access_token:i,refresh_token:a,expires_in:o,expires_at:s,token_type:c}=e;if(!i||!o||!a||!c)throw new bn(`No session defined in URL`);let l=Math.round(Date.now()/1e3),u=parseInt(o),d=l+u;s&&(d=parseInt(s));let f=d-l;f*1e3<=3e4&&console.warn(`@supabase/gotrue-js: Session as retrieved from URL expires in ${f}s, should have been closer to ${u}s`);let p=d-u;l-p>=120?console.warn(`@supabase/gotrue-js: Session as retrieved from URL was issued over 120s ago, URL could be stale`,p,d,l):l-p<0&&console.warn(`@supabase/gotrue-js: Session as retrieved from URL was issued in the future? Check the device clock for skew`,p,d,l);let{data:m,error:h}=await this._getUser(i);if(h)throw h;let g={provider_token:n,provider_refresh_token:r,access_token:i,expires_in:u,expires_at:d,refresh_token:a,token_type:c,user:m.user};return window.location.hash=``,this._debug(`#_getSessionFromURL()`,`clearing window.location.hash`),this._returnResult({data:{session:g,redirectType:e.type},error:null})}catch(e){if(N(e))return this._returnResult({data:{session:null,redirectType:null},error:e});throw e}}_isImplicitGrantCallback(e){return typeof this.detectSessionInUrl==`function`?this.detectSessionInUrl(new URL(window.location.href),e):!!(e.access_token||e.error_description)}async _isPKCECallback(e){let t=await U(this.storage,`${this.storageKey}-code-verifier`);return!!(e.code&&t)}async signOut(e={scope:`global`}){return await this.initializePromise,await this._acquireLock(this.lockAcquireTimeout,async()=>await this._signOut(e))}async _signOut({scope:e}={scope:`global`}){return await this._useSession(async t=>{let{data:n,error:r}=t;if(r&&!vn(r))return this._returnResult({error:r});let i=n.session?.access_token;if(i){let{error:t}=await this.admin.signOut(i,e);if(t&&!(_n(t)&&(t.status===404||t.status===401||t.status===403)||vn(t)))return this._returnResult({error:t})}return e!==`others`&&(await this._removeSession(),await W(this.storage,`${this.storageKey}-code-verifier`)),this._returnResult({error:null})})}onAuthStateChange(e){let t=zn(),n={id:t,callback:e,unsubscribe:()=>{this._debug(`#unsubscribe()`,`state change callback with id removed`,t),this.stateChangeEmitters.delete(t)}};return this._debug(`#onAuthStateChange()`,`registered callback with id`,t),this.stateChangeEmitters.set(t,n),(async()=>{await this.initializePromise,await this._acquireLock(this.lockAcquireTimeout,async()=>{this._emitInitialSession(t)})})(),{data:{subscription:n}}}async _emitInitialSession(e){return await this._useSession(async t=>{try{let{data:{session:n},error:r}=t;if(r)throw r;await this.stateChangeEmitters.get(e)?.callback(`INITIAL_SESSION`,n),this._debug(`INITIAL_SESSION`,`callback id`,e,`session`,n)}catch(t){await this.stateChangeEmitters.get(e)?.callback(`INITIAL_SESSION`,null),this._debug(`INITIAL_SESSION`,`callback id`,e,`error`,t),console.error(t)}})}async resetPasswordForEmail(e,t={}){let n=null,r=null;this.flowType===`pkce`&&([n,r]=await G(this.storage,this.storageKey,!0));try{return await q(this.fetch,`POST`,`${this.url}/recover`,{body:{email:e,code_challenge:n,code_challenge_method:r,gotrue_meta_security:{captcha_token:t.captchaToken}},headers:this.headers,redirectTo:t.redirectTo})}catch(e){if(await W(this.storage,`${this.storageKey}-code-verifier`),N(e))return this._returnResult({data:null,error:e});throw e}}async getUserIdentities(){try{let{data:e,error:t}=await this.getUser();if(t)throw t;return this._returnResult({data:{identities:e.user.identities??[]},error:null})}catch(e){if(N(e))return this._returnResult({data:null,error:e});throw e}}async linkIdentity(e){return`token`in e?this.linkIdentityIdToken(e):this.linkIdentityOAuth(e)}async linkIdentityOAuth(e){try{let{data:t,error:n}=await this._useSession(async t=>{let{data:n,error:r}=t;if(r)throw r;let i=await this._getUrlForProvider(`${this.url}/user/identities/authorize`,e.provider,{redirectTo:e.options?.redirectTo,scopes:e.options?.scopes,queryParams:e.options?.queryParams,skipBrowserRedirect:!0});return await q(this.fetch,`GET`,i,{headers:this.headers,jwt:n.session?.access_token??void 0})});if(n)throw n;return B()&&!e.options?.skipBrowserRedirect&&window.location.assign(t?.url),this._returnResult({data:{provider:e.provider,url:t?.url},error:null})}catch(t){if(N(t))return this._returnResult({data:{provider:e.provider,url:null},error:t});throw t}}async linkIdentityIdToken(e){return await this._useSession(async t=>{try{let{error:n,data:{session:r}}=t;if(n)throw n;let{options:i,provider:a,token:o,access_token:s,nonce:c}=e,{data:l,error:u}=await q(this.fetch,`POST`,`${this.url}/token?grant_type=id_token`,{headers:this.headers,jwt:r?.access_token??void 0,body:{provider:a,id_token:o,access_token:s,nonce:c,link_identity:!0,gotrue_meta_security:{captcha_token:i?.captchaToken}},xform:J});return u?this._returnResult({data:{user:null,session:null},error:u}):!l||!l.session||!l.user?this._returnResult({data:{user:null,session:null},error:new L}):(l.session&&(await this._saveSession(l.session),await this._notifyAllSubscribers(`USER_UPDATED`,l.session)),this._returnResult({data:l,error:u}))}catch(e){if(await W(this.storage,`${this.storageKey}-code-verifier`),N(e))return this._returnResult({data:{user:null,session:null},error:e});throw e}})}async unlinkIdentity(e){try{return await this._useSession(async t=>{let{data:n,error:r}=t;if(r)throw r;return await q(this.fetch,`DELETE`,`${this.url}/user/identities/${e.identity_id}`,{headers:this.headers,jwt:n.session?.access_token??void 0})})}catch(e){if(N(e))return this._returnResult({data:null,error:e});throw e}}async _refreshAccessToken(e){let t=`#_refreshAccessToken(${e.substring(0,5)}...)`;this._debug(t,`begin`);try{let n=Date.now();return await qn(async n=>(n>0&&await Kn(200*2**(n-1)),this._debug(t,`refreshing attempt`,n),await q(this.fetch,`POST`,`${this.url}/token?grant_type=refresh_token`,{body:{refresh_token:e},headers:this.headers,xform:J})),(e,t)=>{let r=200*2**e;return t&&Tn(t)&&Date.now()+r-n<3e4})}catch(e){if(this._debug(t,`error`,e),N(e))return this._returnResult({data:{session:null,user:null},error:e});throw e}finally{this._debug(t,`end`)}}_isValidSession(e){return typeof e==`object`&&!!e&&`access_token`in e&&`refresh_token`in e&&`expires_at`in e}async _handleProviderSignIn(e,t){let n=await this._getUrlForProvider(`${this.url}/authorize`,e,{redirectTo:t.redirectTo,scopes:t.scopes,queryParams:t.queryParams});return this._debug(`#_handleProviderSignIn()`,`provider`,e,`options`,t,`url`,n),B()&&!t.skipBrowserRedirect&&window.location.assign(n),{data:{provider:e,url:n},error:null}}async _recoverAndRefresh(){let e=`#_recoverAndRefresh()`;this._debug(e,`begin`);try{let t=await U(this.storage,this.storageKey);if(t&&this.userStorage){let e=await U(this.userStorage,this.storageKey+`-user`);!this.storage.isServer&&Object.is(this.storage,this.userStorage)&&!e&&(e={user:t.user},await H(this.userStorage,this.storageKey+`-user`,e)),t.user=e?.user??ir()}else if(t&&!t.user&&!t.user){let e=await U(this.storage,this.storageKey+`-user`);e&&e?.user?(t.user=e.user,await W(this.storage,this.storageKey+`-user`),await H(this.storage,this.storageKey,t)):t.user=ir()}if(this._debug(e,`session from storage`,t),!this._isValidSession(t)){this._debug(e,`session is not valid`),t!==null&&await this._removeSession();return}let n=(t.expires_at??1/0)*1e3-Date.now()<cn;if(this._debug(e,`session has${n?``:` not`} expired with margin of ${cn}s`),n){if(this.autoRefreshToken&&t.refresh_token){let{error:n}=await this._callRefreshToken(t.refresh_token);n&&(console.error(n),Tn(n)||(this._debug(e,`refresh failed with a non-retryable error, removing the session`,n),await this._removeSession()))}}else if(t.user&&t.user.__isUserNotAvailableProxy===!0)try{let{data:n,error:r}=await this._getUser(t.access_token);!r&&n?.user?(t.user=n.user,await this._saveSession(t),await this._notifyAllSubscribers(`SIGNED_IN`,t)):this._debug(e,`could not get user data, skipping SIGNED_IN notification`)}catch(t){console.error(`Error getting user data:`,t),this._debug(e,`error getting user data, skipping SIGNED_IN notification`,t)}else await this._notifyAllSubscribers(`SIGNED_IN`,t)}catch(t){this._debug(e,`error`,t),console.error(t);return}finally{this._debug(e,`end`)}}async _callRefreshToken(e){var t,n;if(!e)throw new I;if(this.refreshingDeferred)return this.refreshingDeferred.promise;let r=`#_callRefreshToken(${e.substring(0,5)}...)`;this._debug(r,`begin`);try{this.refreshingDeferred=new Wn;let{data:t,error:n}=await this._refreshAccessToken(e);if(n)throw n;if(!t.session)throw new I;await this._saveSession(t.session),await this._notifyAllSubscribers(`TOKEN_REFRESHED`,t.session);let r={data:t.session,error:null};return this.refreshingDeferred.resolve(r),r}catch(e){if(this._debug(r,`error`,e),N(e)){let n={data:null,error:e};return Tn(e)||await this._removeSession(),(t=this.refreshingDeferred)==null||t.resolve(n),n}throw(n=this.refreshingDeferred)==null||n.reject(e),e}finally{this.refreshingDeferred=null,this._debug(r,`end`)}}async _notifyAllSubscribers(e,t,n=!0){let r=`#_notifyAllSubscribers(${e})`;this._debug(r,`begin`,t,`broadcast = ${n}`);try{this.broadcastChannel&&n&&this.broadcastChannel.postMessage({event:e,session:t});let r=[],i=Array.from(this.stateChangeEmitters.values()).map(async n=>{try{await n.callback(e,t)}catch(e){r.push(e)}});if(await Promise.all(i),r.length>0){for(let e=0;e<r.length;e+=1)console.error(r[e]);throw r[0]}}finally{this._debug(r,`end`)}}async _saveSession(e){this._debug(`#_saveSession()`,e),this.suppressGetSessionWarning=!0,await W(this.storage,`${this.storageKey}-code-verifier`);let t=Object.assign({},e),n=t.user&&t.user.__isUserNotAvailableProxy===!0;if(this.userStorage){!n&&t.user&&await H(this.userStorage,this.storageKey+`-user`,{user:t.user});let e=Object.assign({},t);delete e.user;let r=or(e);await H(this.storage,this.storageKey,r)}else{let e=or(t);await H(this.storage,this.storageKey,e)}}async _removeSession(){this._debug(`#_removeSession()`),this.suppressGetSessionWarning=!1,await W(this.storage,this.storageKey),await W(this.storage,this.storageKey+`-code-verifier`),await W(this.storage,this.storageKey+`-user`),this.userStorage&&await W(this.userStorage,this.storageKey+`-user`),await this._notifyAllSubscribers(`SIGNED_OUT`,null)}_removeVisibilityChangedCallback(){this._debug(`#_removeVisibilityChangedCallback()`);let e=this.visibilityChangedCallback;this.visibilityChangedCallback=null;try{e&&B()&&window!=null&&window.removeEventListener&&window.removeEventListener(`visibilitychange`,e)}catch(e){console.error(`removing visibilitychange callback failed`,e)}}async _startAutoRefresh(){await this._stopAutoRefresh(),this._debug(`#_startAutoRefresh()`);let e=setInterval(()=>this._autoRefreshTokenTick(),sn);this.autoRefreshTicker=e,e&&typeof e==`object`&&typeof e.unref==`function`?e.unref():typeof Deno<`u`&&typeof Deno.unrefTimer==`function`&&Deno.unrefTimer(e);let t=setTimeout(async()=>{await this.initializePromise,await this._autoRefreshTokenTick()},0);this.autoRefreshTickTimeout=t,t&&typeof t==`object`&&typeof t.unref==`function`?t.unref():typeof Deno<`u`&&typeof Deno.unrefTimer==`function`&&Deno.unrefTimer(t)}async _stopAutoRefresh(){this._debug(`#_stopAutoRefresh()`);let e=this.autoRefreshTicker;this.autoRefreshTicker=null,e&&clearInterval(e);let t=this.autoRefreshTickTimeout;this.autoRefreshTickTimeout=null,t&&clearTimeout(t)}async startAutoRefresh(){this._removeVisibilityChangedCallback(),await this._startAutoRefresh()}async stopAutoRefresh(){this._removeVisibilityChangedCallback(),await this._stopAutoRefresh()}async _autoRefreshTokenTick(){this._debug(`#_autoRefreshTokenTick()`,`begin`);try{await this._acquireLock(0,async()=>{try{let e=Date.now();try{return await this._useSession(async t=>{let{data:{session:n}}=t;if(!n||!n.refresh_token||!n.expires_at){this._debug(`#_autoRefreshTokenTick()`,`no session`);return}let r=Math.floor((n.expires_at*1e3-e)/sn);this._debug(`#_autoRefreshTokenTick()`,`access token expires in ${r} ticks, a tick lasts ${sn}ms, refresh threshold is 3 ticks`),r<=3&&await this._callRefreshToken(n.refresh_token)})}catch(e){console.error(`Auto refresh tick failed with error. This is likely a transient error.`,e)}}finally{this._debug(`#_autoRefreshTokenTick()`,`end`)}})}catch(e){if(e.isAcquireTimeout||e instanceof yr)this._debug(`auto refresh token tick lock not available`);else throw e}}async _handleVisibilityChange(){if(this._debug(`#_handleVisibilityChange()`),!B()||!(window!=null&&window.addEventListener))return this.autoRefreshToken&&this.startAutoRefresh(),!1;try{this.visibilityChangedCallback=async()=>{try{await this._onVisibilityChanged(!1)}catch(e){this._debug(`#visibilityChangedCallback`,`error`,e)}},window==null||window.addEventListener(`visibilitychange`,this.visibilityChangedCallback),await this._onVisibilityChanged(!0)}catch(e){console.error(`_handleVisibilityChange`,e)}}async _onVisibilityChanged(e){let t=`#_onVisibilityChanged(${e})`;this._debug(t,`visibilityState`,document.visibilityState),document.visibilityState===`visible`?(this.autoRefreshToken&&this._startAutoRefresh(),e||(await this.initializePromise,await this._acquireLock(this.lockAcquireTimeout,async()=>{if(document.visibilityState!==`visible`){this._debug(t,`acquired the lock to recover the session, but the browser visibilityState is no longer visible, aborting`);return}await this._recoverAndRefresh()}))):document.visibilityState===`hidden`&&this.autoRefreshToken&&this._stopAutoRefresh()}async _getUrlForProvider(e,t,n){let r=[`provider=${encodeURIComponent(t)}`];if(n?.redirectTo&&r.push(`redirect_to=${encodeURIComponent(n.redirectTo)}`),n?.scopes&&r.push(`scopes=${encodeURIComponent(n.scopes)}`),this.flowType===`pkce`){let[e,t]=await G(this.storage,this.storageKey),n=new URLSearchParams({code_challenge:`${encodeURIComponent(e)}`,code_challenge_method:`${encodeURIComponent(t)}`});r.push(n.toString())}if(n?.queryParams){let e=new URLSearchParams(n.queryParams);r.push(e.toString())}return n?.skipBrowserRedirect&&r.push(`skip_http_redirect=${n.skipBrowserRedirect}`),`${e}?${r.join(`&`)}`}async _unenroll(e){try{return await this._useSession(async t=>{let{data:n,error:r}=t;return r?this._returnResult({data:null,error:r}):await q(this.fetch,`DELETE`,`${this.url}/factors/${e.factorId}`,{headers:this.headers,jwt:n?.session?.access_token})})}catch(e){if(N(e))return this._returnResult({data:null,error:e});throw e}}async _enroll(e){try{return await this._useSession(async t=>{let{data:n,error:r}=t;if(r)return this._returnResult({data:null,error:r});let i=Object.assign({friendly_name:e.friendlyName,factor_type:e.factorType},e.factorType===`phone`?{phone:e.phone}:e.factorType===`totp`?{issuer:e.issuer}:{}),{data:a,error:o}=await q(this.fetch,`POST`,`${this.url}/factors`,{body:i,headers:this.headers,jwt:n?.session?.access_token});return o?this._returnResult({data:null,error:o}):(e.factorType===`totp`&&a.type===`totp`&&a?.totp?.qr_code&&(a.totp.qr_code=`data:image/svg+xml;utf-8,${a.totp.qr_code}`),this._returnResult({data:a,error:null}))})}catch(e){if(N(e))return this._returnResult({data:null,error:e});throw e}}async _verify(e){return this._acquireLock(this.lockAcquireTimeout,async()=>{try{return await this._useSession(async t=>{let{data:n,error:r}=t;if(r)return this._returnResult({data:null,error:r});let i=Object.assign({challenge_id:e.challengeId},`webauthn`in e?{webauthn:Object.assign(Object.assign({},e.webauthn),{credential_response:e.webauthn.type===`create`?Nr(e.webauthn.credential_response):Pr(e.webauthn.credential_response)})}:{code:e.code}),{data:a,error:o}=await q(this.fetch,`POST`,`${this.url}/factors/${e.factorId}/verify`,{body:i,headers:this.headers,jwt:n?.session?.access_token});return o?this._returnResult({data:null,error:o}):(await this._saveSession(Object.assign({expires_at:Math.round(Date.now()/1e3)+a.expires_in},a)),await this._notifyAllSubscribers(`MFA_CHALLENGE_VERIFIED`,a),this._returnResult({data:a,error:o}))})}catch(e){if(N(e))return this._returnResult({data:null,error:e});throw e}})}async _challenge(e){return this._acquireLock(this.lockAcquireTimeout,async()=>{try{return await this._useSession(async t=>{let{data:n,error:r}=t;if(r)return this._returnResult({data:null,error:r});let i=await q(this.fetch,`POST`,`${this.url}/factors/${e.factorId}/challenge`,{body:e,headers:this.headers,jwt:n?.session?.access_token});if(i.error)return i;let{data:a}=i;if(a.type!==`webauthn`)return{data:a,error:null};switch(a.webauthn.type){case`create`:return{data:Object.assign(Object.assign({},a),{webauthn:Object.assign(Object.assign({},a.webauthn),{credential_options:Object.assign(Object.assign({},a.webauthn.credential_options),{publicKey:jr(a.webauthn.credential_options.publicKey)})})}),error:null};case`request`:return{data:Object.assign(Object.assign({},a),{webauthn:Object.assign(Object.assign({},a.webauthn),{credential_options:Object.assign(Object.assign({},a.webauthn.credential_options),{publicKey:Mr(a.webauthn.credential_options.publicKey)})})}),error:null}}})}catch(e){if(N(e))return this._returnResult({data:null,error:e});throw e}})}async _challengeAndVerify(e){let{data:t,error:n}=await this._challenge({factorId:e.factorId});return n?this._returnResult({data:null,error:n}):await this._verify({factorId:e.factorId,challengeId:t.id,code:e.code})}async _listFactors(){let{data:{user:e},error:t}=await this.getUser();if(t)return{data:null,error:t};let n={all:[],phone:[],totp:[],webauthn:[]};for(let t of e?.factors??[])n.all.push(t),t.status===`verified`&&n[t.factor_type].push(t);return{data:n,error:null}}async _getAuthenticatorAssuranceLevel(e){if(e)try{let{payload:t}=Gn(e),n=null;t.aal&&(n=t.aal);let r=n,{data:{user:i},error:a}=await this.getUser(e);if(a)return this._returnResult({data:null,error:a});((i?.factors)?.filter(e=>e.status===`verified`)??[]).length>0&&(r=`aal2`);let o=t.amr||[];return{data:{currentLevel:n,nextLevel:r,currentAuthenticationMethods:o},error:null}}catch(e){if(N(e))return this._returnResult({data:null,error:e});throw e}let{data:{session:t},error:n}=await this.getSession();if(n)return this._returnResult({data:null,error:n});if(!t)return{data:{currentLevel:null,nextLevel:null,currentAuthenticationMethods:[]},error:null};let{payload:r}=Gn(t.access_token),i=null;r.aal&&(i=r.aal);let a=i;(t.user.factors?.filter(e=>e.status===`verified`)??[]).length>0&&(a=`aal2`);let o=r.amr||[];return{data:{currentLevel:i,nextLevel:a,currentAuthenticationMethods:o},error:null}}async _getAuthorizationDetails(e){try{return await this._useSession(async t=>{let{data:{session:n},error:r}=t;return r?this._returnResult({data:null,error:r}):n?await q(this.fetch,`GET`,`${this.url}/oauth/authorizations/${e}`,{headers:this.headers,jwt:n.access_token,xform:e=>({data:e,error:null})}):this._returnResult({data:null,error:new I})})}catch(e){if(N(e))return this._returnResult({data:null,error:e});throw e}}async _approveAuthorization(e,t){try{return await this._useSession(async n=>{let{data:{session:r},error:i}=n;if(i)return this._returnResult({data:null,error:i});if(!r)return this._returnResult({data:null,error:new I});let a=await q(this.fetch,`POST`,`${this.url}/oauth/authorizations/${e}/consent`,{headers:this.headers,jwt:r.access_token,body:{action:`approve`},xform:e=>({data:e,error:null})});return a.data&&a.data.redirect_url&&B()&&!t?.skipBrowserRedirect&&window.location.assign(a.data.redirect_url),a})}catch(e){if(N(e))return this._returnResult({data:null,error:e});throw e}}async _denyAuthorization(e,t){try{return await this._useSession(async n=>{let{data:{session:r},error:i}=n;if(i)return this._returnResult({data:null,error:i});if(!r)return this._returnResult({data:null,error:new I});let a=await q(this.fetch,`POST`,`${this.url}/oauth/authorizations/${e}/consent`,{headers:this.headers,jwt:r.access_token,body:{action:`deny`},xform:e=>({data:e,error:null})});return a.data&&a.data.redirect_url&&B()&&!t?.skipBrowserRedirect&&window.location.assign(a.data.redirect_url),a})}catch(e){if(N(e))return this._returnResult({data:null,error:e});throw e}}async _listOAuthGrants(){try{return await this._useSession(async e=>{let{data:{session:t},error:n}=e;return n?this._returnResult({data:null,error:n}):t?await q(this.fetch,`GET`,`${this.url}/user/oauth/grants`,{headers:this.headers,jwt:t.access_token,xform:e=>({data:e,error:null})}):this._returnResult({data:null,error:new I})})}catch(e){if(N(e))return this._returnResult({data:null,error:e});throw e}}async _revokeOAuthGrant(e){try{return await this._useSession(async t=>{let{data:{session:n},error:r}=t;return r?this._returnResult({data:null,error:r}):n?(await q(this.fetch,`DELETE`,`${this.url}/user/oauth/grants`,{headers:this.headers,jwt:n.access_token,query:{client_id:e.clientId},noResolveJson:!0}),{data:{},error:null}):this._returnResult({data:null,error:new I})})}catch(e){if(N(e))return this._returnResult({data:null,error:e});throw e}}async fetchJwk(e,t={keys:[]}){let n=t.keys.find(t=>t.kid===e);if(n)return n;let r=Date.now();if(n=this.jwks.keys.find(t=>t.kid===e),n&&this.jwks_cached_at+6e5>r)return n;let{data:i,error:a}=await q(this.fetch,`GET`,`${this.url}/.well-known/jwks.json`,{headers:this.headers});if(a)throw a;return!i.keys||i.keys.length===0||(this.jwks=i,this.jwks_cached_at=r,n=i.keys.find(t=>t.kid===e),!n)?null:n}async getClaims(e,t={}){try{let n=e;if(!n){let{data:e,error:t}=await this.getSession();if(t||!e.session)return this._returnResult({data:null,error:t});n=e.session.access_token}let{header:r,payload:i,signature:a,raw:{header:o,payload:s}}=Gn(n);t?.allowExpired||er(i.exp);let c=!r.alg||r.alg.startsWith(`HS`)||!r.kid||!(`crypto`in globalThis&&`subtle`in globalThis.crypto)?null:await this.fetchJwk(r.kid,t?.keys?{keys:t.keys}:t?.jwks);if(!c){let{error:e}=await this.getUser(n);if(e)throw e;return{data:{claims:i,header:r,signature:a},error:null}}let l=tr(r.alg),u=await crypto.subtle.importKey(`jwk`,c,l,!0,[`verify`]);if(!await crypto.subtle.verify(l,u,a,Ln(`${o}.${s}`)))throw new Dn(`Invalid JWT signature`);return{data:{claims:i,header:r,signature:a},error:null}}catch(e){if(N(e))return this._returnResult({data:null,error:e});throw e}}};Jr.nextInstanceID={};var Yr=Jr,Xr=`2.100.1`,Zr=``;Zr=typeof Deno<`u`?`deno`:typeof document<`u`?`web`:typeof navigator<`u`&&navigator.product===`ReactNative`?`react-native`:`node`;var Qr={headers:{"X-Client-Info":`supabase-js-${Zr}/${Xr}`}},$r={schema:`public`},ei={autoRefreshToken:!0,persistSession:!0,detectSessionInUrl:!0,flowType:`implicit`},ti={};function ni(e){"@babel/helpers - typeof";return ni=typeof Symbol==`function`&&typeof Symbol.iterator==`symbol`?function(e){return typeof e}:function(e){return e&&typeof Symbol==`function`&&e.constructor===Symbol&&e!==Symbol.prototype?`symbol`:typeof e},ni(e)}function ri(e,t){if(ni(e)!=`object`||!e)return e;var n=e[Symbol.toPrimitive];if(n!==void 0){var r=n.call(e,t||`default`);if(ni(r)!=`object`)return r;throw TypeError(`@@toPrimitive must return a primitive value.`)}return(t===`string`?String:Number)(e)}function ii(e){var t=ri(e,`string`);return ni(t)==`symbol`?t:t+``}function ai(e,t,n){return(t=ii(t))in e?Object.defineProperty(e,t,{value:n,enumerable:!0,configurable:!0,writable:!0}):e[t]=n,e}function oi(e,t){var n=Object.keys(e);if(Object.getOwnPropertySymbols){var r=Object.getOwnPropertySymbols(e);t&&(r=r.filter(function(t){return Object.getOwnPropertyDescriptor(e,t).enumerable})),n.push.apply(n,r)}return n}function Q(e){for(var t=1;t<arguments.length;t++){var n=arguments[t]==null?{}:arguments[t];t%2?oi(Object(n),!0).forEach(function(t){ai(e,t,n[t])}):Object.getOwnPropertyDescriptors?Object.defineProperties(e,Object.getOwnPropertyDescriptors(n)):oi(Object(n)).forEach(function(t){Object.defineProperty(e,t,Object.getOwnPropertyDescriptor(n,t))})}return e}var si=e=>e?(...t)=>e(...t):(...e)=>fetch(...e),ci=()=>Headers,li=(e,t,n)=>{let r=si(n),i=ci();return async(n,a)=>{let o=await t()??e,s=new i(a?.headers);return s.has(`apikey`)||s.set(`apikey`,e),s.has(`Authorization`)||s.set(`Authorization`,`Bearer ${o}`),r(n,Q(Q({},a),{},{headers:s}))}};function ui(e){return e.endsWith(`/`)?e:e+`/`}function di(e,t){let{db:n,auth:r,realtime:i,global:a}=e,{db:o,auth:s,realtime:c,global:l}=t,u={db:Q(Q({},o),n),auth:Q(Q({},s),r),realtime:Q(Q({},c),i),storage:{},global:Q(Q(Q({},l),a),{},{headers:Q(Q({},l?.headers??{}),a?.headers??{})}),accessToken:async()=>``};return e.accessToken?u.accessToken=e.accessToken:delete u.accessToken,u}function fi(e){let t=e?.trim();if(!t)throw Error(`supabaseUrl is required.`);if(!t.match(/^https?:\/\//i))throw Error(`Invalid supabaseUrl: Must be a valid HTTP or HTTPS URL.`);try{return new URL(ui(t))}catch{throw Error(`Invalid supabaseUrl: Provided URL is malformed.`)}}var pi=class extends Yr{constructor(e){super(e)}},mi=class{constructor(e,t,n){this.supabaseUrl=e,this.supabaseKey=t;let r=fi(e);if(!t)throw Error(`supabaseKey is required.`);this.realtimeUrl=new URL(`realtime/v1`,r),this.realtimeUrl.protocol=this.realtimeUrl.protocol.replace(`http`,`ws`),this.authUrl=new URL(`auth/v1`,r),this.storageUrl=new URL(`storage/v1`,r),this.functionsUrl=new URL(`functions/v1`,r);let i=`sb-${r.hostname.split(`.`)[0]}-auth-token`,a={db:$r,realtime:ti,auth:Q(Q({},ei),{},{storageKey:i}),global:Qr},o=di(n??{},a);this.storageKey=o.auth.storageKey??``,this.headers=o.global.headers??{},o.accessToken?(this.accessToken=o.accessToken,this.auth=new Proxy({},{get:(e,t)=>{throw Error(`@supabase/supabase-js: Supabase Client is configured with the accessToken option, accessing supabase.auth.${String(t)} is not possible`)}})):this.auth=this._initSupabaseAuthClient(o.auth??{},this.headers,o.global.fetch),this.fetch=li(t,this._getAccessToken.bind(this),o.global.fetch),this.realtime=this._initRealtimeClient(Q({headers:this.headers,accessToken:this._getAccessToken.bind(this)},o.realtime)),this.accessToken&&Promise.resolve(this.accessToken()).then(e=>this.realtime.setAuth(e)).catch(e=>console.warn(`Failed to set initial Realtime auth token:`,e)),this.rest=new de(new URL(`rest/v1`,r).href,{headers:this.headers,schema:o.db.schema,fetch:this.fetch,timeout:o.db.timeout,urlLengthLimit:o.db.urlLengthLimit}),this.storage=new an(this.storageUrl.href,this.headers,this.fetch,n?.storage),o.accessToken||this._listenForAuthEvents()}get functions(){return new ee(this.functionsUrl.href,{headers:this.headers,customFetch:this.fetch})}from(e){return this.rest.from(e)}schema(e){return this.rest.schema(e)}rpc(e,t={},n={head:!1,get:!1,count:void 0}){return this.rest.rpc(e,t,n)}channel(e,t={config:{}}){return this.realtime.channel(e,t)}getChannels(){return this.realtime.getChannels()}removeChannel(e){return this.realtime.removeChannel(e)}removeAllChannels(){return this.realtime.removeAllChannels()}async _getAccessToken(){var e=this;if(e.accessToken)return await e.accessToken();let{data:t}=await e.auth.getSession();return t.session?.access_token??e.supabaseKey}_initSupabaseAuthClient({autoRefreshToken:e,persistSession:t,detectSessionInUrl:n,storage:r,userStorage:i,storageKey:a,flowType:o,lock:s,debug:c,throwOnError:l},u,d){let f={Authorization:`Bearer ${this.supabaseKey}`,apikey:`${this.supabaseKey}`};return new pi({url:this.authUrl.href,headers:Q(Q({},f),u),storageKey:a,autoRefreshToken:e,persistSession:t,detectSessionInUrl:n,storage:r,userStorage:i,flowType:o,lock:s,debug:c,throwOnError:l,fetch:d,hasCustomAuthorizationHeader:Object.keys(this.headers).some(e=>e.toLowerCase()===`authorization`)})}_initRealtimeClient(e){return new ut(this.realtimeUrl.href,Q(Q({},e),{},{params:Q(Q({},{apikey:this.supabaseKey}),e?.params)}))}_listenForAuthEvents(){return this.auth.onAuthStateChange((e,t)=>{this._handleTokenChanged(e,`CLIENT`,t?.access_token)})}_handleTokenChanged(e,t,n){(e===`TOKEN_REFRESHED`||e===`SIGNED_IN`)&&this.changedAccessToken!==n?(this.changedAccessToken=n,this.realtime.setAuth(n)):e===`SIGNED_OUT`&&(this.realtime.setAuth(),t==`STORAGE`&&this.auth.signOut(),this.changedAccessToken=void 0)}},hi=(e,t,n)=>new mi(e,t,n);function gi(){if(typeof window<`u`)return!1;let e=globalThis.process;if(!e)return!1;let t=e.version;if(t==null)return!1;let n=t.match(/^v(\d+)\./);return n?parseInt(n[1],10)<=18:!1}gi()&&console.warn(`⚠️  Node.js 18 and below are deprecated and will no longer be supported in future versions of @supabase/supabase-js. Please upgrade to Node.js 20 or later. For more information, visit: https://github.com/orgs/supabase/discussions/37217`);var _i=t({supabase:()=>$}),$=hi(`https://ciuddhzrrbjjkrwyoxfr.supabase.co`,`eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImNpdWRkaHpycmJqamtyd3lveGZyIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzQ2MzkwMjcsImV4cCI6MjA5MDIxNTAyN30.PT3SmWgES99UJtDiHIBA5DZfFA5mJ5Zd9u38-95N3e0`);function vi(){let e=document.createElement(`div`);return e.className=`login-page`,e.innerHTML=`
    <style>
      .login-page {
        display: flex;
        min-height: 100vh;
        position: relative;
      }
      
      .login-left {
        flex: 1;
        background: linear-gradient(135deg, var(--bg-secondary), var(--bg-tertiary));
        display: flex;
        align-items: center;
        justify-content: center;
        position: relative;
        overflow: hidden;
        padding: var(--space-2xl);
      }
      
      .login-shapes-container {
        position: relative;
        width: 100%;
        max-width: 400px;
        aspect-ratio: 1;
      }
      
      .login-shape {
        position: absolute;
        border-radius: var(--radius-xl);
        box-shadow: var(--shadow-float);
      }
      
      .shape-1 {
        width: 140px; height: 140px;
        background: linear-gradient(135deg, var(--clay-accent), var(--peach));
        top: 10%; left: 15%;
        border-radius: 30% 70% 70% 30% / 30% 30% 70% 70%;
        animation: float 6s ease-in-out infinite;
      }
      
      .shape-2 {
        width: 100px; height: 100px;
        background: linear-gradient(135deg, var(--blue-muted), var(--lavender));
        top: 50%; right: 10%;
        border-radius: 50%;
        animation: floatRotate 8s ease-in-out infinite;
      }
      
      .shape-3 {
        width: 120px; height: 80px;
        background: linear-gradient(135deg, var(--green-soft), var(--blue-muted));
        bottom: 15%; left: 25%;
        border-radius: 50% 50% 50% 50% / 60% 60% 40% 40%;
        animation: float 7s ease-in-out infinite;
        animation-delay: -2s;
      }
      
      .shape-4 {
        width: 70px; height: 70px;
        background: linear-gradient(135deg, var(--rose-soft), var(--clay-accent-light));
        top: 30%; right: 30%;
        border-radius: 50%;
        animation: floatSlow 5s ease-in-out infinite;
        animation-delay: -1s;
      }
      
      .shape-5 {
        width: 50px; height: 50px;
        background: linear-gradient(135deg, var(--lavender), var(--blue-muted));
        bottom: 35%; left: 10%;
        border-radius: 50%;
        animation: float 9s ease-in-out infinite;
        animation-delay: -3s;
      }
      
      .shape-6 {
        width: 180px; height: 60px;
        background: linear-gradient(135deg, var(--bg-card), rgba(255,255,255,0.5));
        top: 60%; left: 30%;
        border-radius: var(--radius-pill);
        animation: floatSlow 10s ease-in-out infinite;
        animation-delay: -4s;
        box-shadow: var(--shadow-lg);
      }
      
      .login-left-text {
        position: absolute;
        bottom: var(--space-3xl);
        left: var(--space-2xl);
        right: var(--space-2xl);
      }
      
      .login-left-text h2 {
        font-size: var(--fs-h2);
        color: var(--text-primary);
        margin-bottom: var(--space-sm);
      }
      
      .login-left-text p {
        color: var(--text-secondary);
        font-size: var(--fs-sm);
      }
      
      .login-right {
        flex: 1;
        display: flex;
        align-items: center;
        justify-content: center;
        padding: var(--space-3xl);
      }
      
      .login-form-container {
        width: 100%;
        max-width: 420px;
      }
      
      .login-form-header {
        margin-bottom: var(--space-2xl);
      }
      
      .login-form-header h1 {
        font-size: var(--fs-h1);
        margin-bottom: var(--space-xs);
      }
      
      .login-form-header p {
        color: var(--text-secondary);
      }
      
      .login-form {
        background: var(--bg-card);
        border-radius: var(--radius-lg);
        box-shadow: var(--shadow-lg);
        padding: var(--space-2xl);
      }
      
      .login-social-btns {
        display: flex;
        gap: var(--space-md);
        margin-bottom: var(--space-xl);
      }
      
      .social-btn {
        flex: 1;
        display: flex;
        align-items: center;
        justify-content: center;
        gap: var(--space-xs);
        padding: 12px;
        border-radius: var(--radius-md);
        background: var(--bg-secondary);
        box-shadow: var(--shadow-sm);
        font-size: var(--fs-sm);
        font-weight: 500;
        color: var(--text-secondary);
        cursor: pointer;
        transition: all var(--transition-base);
      }
      
      .social-btn:hover {
        transform: translateY(-3px);
        box-shadow: var(--shadow-md);
      }
      
      .social-btn:active {
        transform: translateY(0);
        box-shadow: var(--shadow-inset);
      }
      
      .login-divider {
        display: flex;
        align-items: center;
        gap: var(--space-md);
        margin-bottom: var(--space-xl);
        color: var(--text-tertiary);
        font-size: var(--fs-sm);
      }
      
      .login-divider::before,
      .login-divider::after {
        content: '';
        flex: 1;
        height: 1px;
        background: var(--bg-tertiary);
      }
      
      .login-form-footer {
        text-align: center;
        margin-top: var(--space-lg);
        font-size: var(--fs-sm);
        color: var(--text-secondary);
      }
      
      .login-form-footer a {
        color: var(--clay-accent-dark);
        font-weight: 600;
        cursor: pointer;
      }
      
      .login-form-footer a:hover {
        text-decoration: underline;
      }
      
      .login-remember {
        display: flex;
        align-items: center;
        justify-content: space-between;
        margin-bottom: var(--space-lg);
        font-size: var(--fs-sm);
        color: var(--text-secondary);
      }
      
      .login-remember label {
        display: flex;
        align-items: center;
        gap: var(--space-xs);
        cursor: pointer;
      }
      
      .login-remember a {
        color: var(--clay-accent-dark);
        font-weight: 500;
      }
      
      @media (max-width: 768px) {
        .login-page { flex-direction: column; }
        .login-left { 
          min-height: 300px;
          padding: var(--space-xl);
        }
        .login-shapes-container {
          max-width: 250px;
        }
        .login-left-text { display: none; }
        .login-right { padding: var(--space-xl); }
      }
    </style>
    
    <div class="login-left">
      <div class="login-shapes-container">
        <div class="login-shape shape-1"></div>
        <div class="login-shape shape-2"></div>
        <div class="login-shape shape-3"></div>
        <div class="login-shape shape-4"></div>
        <div class="login-shape shape-5"></div>
        <div class="login-shape shape-6"></div>
      </div>
      <div class="login-left-text">
        <h2>Make a Difference</h2>
        <p>Join thousands of volunteers creating real impact in communities worldwide.</p>
      </div>
    </div>
    
    <div class="login-right">
      <div class="login-form-container">
        <div class="login-form-header">
          <h1 id="form-title">Welcome Back</h1>
          <p id="form-subtitle">Sign in to continue your journey</p>
        </div>
        
        <div class="clay-tabs mb-xl" id="auth-tabs">
          <button class="clay-tab active" data-tab="login">Sign In</button>
          <button class="clay-tab" data-tab="signup">Sign Up</button>
        </div>
        
        <div class="login-form" id="login-form">
          <div class="login-social-btns">
            <button class="social-btn" style="width: 100%;">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
                <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
                <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/>
                <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
              </svg>
              Continue with Google
            </button>
          </div>
          
          <div class="login-divider">or continue with email</div>

          <div id="signup-extra-fields" style="display:none;">
            <div class="clay-input-group" style="margin-bottom: var(--space-md);">
              <label for="name-input">Full Name</label>
              <input type="text" id="name-input" class="clay-input" placeholder="Jane Doe" />
            </div>
            <div class="clay-input-group" style="margin-bottom: var(--space-md);">
              <label for="phone-input">Phone Number</label>
              <input type="tel" id="phone-input" class="clay-input" placeholder="+1 (555) 000-0000" />
            </div>
          </div>
          
          <div class="clay-input-group" style="margin-bottom: var(--space-md);">
            <label for="email-input">Email Address</label>
            <input type="email" id="email-input" class="clay-input" placeholder="you@example.com" />
          </div>
          
          <div class="clay-input-group" style="margin-bottom: var(--space-xl);">
            <label for="password-input">Password</label>
            <input type="password" id="password-input" class="clay-input" placeholder="••••••••" />
          </div>
          
          <div id="login-extras" class="login-remember">
            <label>
              <input type="checkbox" /> Remember me
            </label>
            <a href="#" id="forgot-password-link">Forgot password?</a>
          </div>
          
          <button class="clay-btn clay-btn-primary clay-btn-lg" style="width:100%;" id="auth-submit">
            Sign In
          </button>
          
          <div class="login-form-footer" id="auth-footer">
            Don't have an account? <a id="switch-to-signup">Sign up free</a>
          </div>
        </div>
      </div>
    </div>
  `,e}function yi(){let e=document.querySelectorAll(`#auth-tabs .clay-tab`),t=document.getElementById(`signup-extra-fields`),n=document.getElementById(`form-title`),r=document.getElementById(`form-subtitle`),i=document.getElementById(`auth-submit`),a=document.getElementById(`auth-footer`),o=document.getElementById(`login-extras`),s=document.getElementById(`switch-to-signup`),c=document.querySelector(`.social-btn`),l=document.getElementById(`forgot-password-link`),u=document.getElementById(`email-input`),d=document.getElementById(`password-input`),f=document.getElementById(`name-input`),p=document.getElementById(`phone-input`),m=`login`;function h(s){m=s,e.forEach(e=>e.classList.toggle(`active`,e.dataset.tab===m));let c=document.getElementById(`auth-error`);c&&c.remove(),m===`signup`?(t.style.display=`block`,n.textContent=`Create Account`,r.textContent=`Start your volunteering journey today`,i.textContent=`Create Account`,o.style.display=`none`,a.innerHTML=`Already have an account? <a id="switch-to-login" style="cursor:pointer; color:var(--clay-accent-dark); font-weight:600;">Sign in</a>`,document.getElementById(`switch-to-login`)?.addEventListener(`click`,()=>h(`login`))):(t.style.display=`none`,n.textContent=`Welcome Back`,r.textContent=`Sign in to continue your journey`,i.textContent=`Sign In`,o.style.display=`flex`,a.innerHTML=`Don't have an account? <a id='switch-to-signup' style='cursor:pointer; color:var(--clay-accent-dark); font-weight:600;'>Sign up free</a>`,document.getElementById(`switch-to-signup`)?.addEventListener(`click`,()=>h(`signup`)))}function g(e,n=!1){let r=document.getElementById(`auth-error`);r||(r=document.createElement(`div`),r.id=`auth-error`,r.style.fontSize=`var(--fs-sm)`,r.style.marginBottom=`var(--space-md)`,r.style.textAlign=`center`,document.getElementById(`login-form`).insertBefore(r,t)),r.style.color=n?`var(--green-soft-dark)`:`var(--rose-soft-dark)`,r.innerHTML=e}e.forEach(e=>{e.addEventListener(`click`,()=>h(e.dataset.tab))}),s?.addEventListener(`click`,()=>h(`signup`)),l?.addEventListener(`click`,async e=>{if(e.preventDefault(),m===`signup`)return;let t=u.value.trim();if(!t)return g(`Please enter your email address first, then click "Forgot password?".`);try{l.style.pointerEvents=`none`,l.textContent=`Sending...`;let{error:e}=await $.auth.resetPasswordForEmail(t,{redirectTo:window.location.origin+`/#/settings`});if(e)throw e;g(`<strong>Email Sent!</strong> Check your inbox for the password reset link.`,!0)}catch(e){g(e.message)}finally{l.style.pointerEvents=`auto`,l.textContent=`Forgot password?`}}),i?.addEventListener(`click`,async()=>{let e=u.value.trim(),t=d.value.trim();if(!e||!t)return g(`Please enter both email and password.`);try{if(i.textContent=`Processing...`,i.disabled=!0,m===`signup`){let n=f.value.trim(),r=p.value.trim();if(!n)return g(`Full name is required.`);let{data:i,error:a}=await $.auth.signUp({email:e,password:t,options:{data:{full_name:n,phone_number:r}}});if(a)throw a;i?.user&&(await $.from(`users`).insert({id:i.user.id,email:e,full_name:n,phone_number:r,role:`user`,profile_completed:!1}),await $.auth.signOut()),u.value=``,d.value=``,h(`login`),g(`<strong>Success!</strong> Please check your email and click the verification link before logging in.`,!0);return}else{let{data:n,error:r}=await $.auth.signInWithPassword({email:e,password:t});if(r)throw r}window.location.hash=`#/dashboard`}catch(e){g(e.message)}finally{i.textContent=m===`signup`?`Create Account`:`Sign In`,i.disabled=!1}}),c&&c.addEventListener(`click`,async()=>{try{let{error:e}=await $.auth.signInWithOAuth({provider:`google`,options:{redirectTo:window.location.origin}});if(e)throw e}catch(e){g(e.message)}})}var bi=[{label:`Teaching`,color:`blue`},{label:`Mentoring`,color:`green`},{label:`Web Development`,color:`lavender`},{label:`Graphic Design`,color:`peach`},{label:`Photography`,color:`rose`},{label:`Writing`,color:`blue`},{label:`Social Media`,color:`peach`},{label:`Event Planning`,color:`green`},{label:`Fundraising`,color:`rose`},{label:`First Aid`,color:`lavender`},{label:`Cooking`,color:`peach`},{label:`Translation`,color:`blue`},{label:`Counseling`,color:`green`},{label:`Music`,color:`lavender`},{label:`Animal Care`,color:`rose`},{label:`Data Analysis`,color:`blue`}],xi=[`Mon`,`Tue`,`Wed`,`Thu`,`Fri`,`Sat`,`Sun`],Si=[`Morning`,`Afternoon`,`Evening`];function Ci(){let e=document.createElement(`div`);return e.className=`profile-page`,e.innerHTML=`
    <style>
      .profile-page {
        min-height: 100vh;
        display: flex;
        align-items: center;
        justify-content: center;
        padding: var(--space-2xl);
      }
      
      .profile-container {
        width: 100%;
        max-width: 700px;
      }
      
      .profile-header {
        text-align: center;
        margin-bottom: var(--space-2xl);
      }
      
      .profile-header h1 {
        font-size: var(--fs-h1);
        margin-bottom: var(--space-xs);
      }
      
      .profile-header p {
        color: var(--text-secondary);
      }
      
      .profile-progress {
        margin-bottom: var(--space-2xl);
      }
      
      .profile-progress-steps {
        display: flex;
        justify-content: center;
        gap: var(--space-2xl);
        margin-bottom: var(--space-lg);
      }
      
      .progress-step {
        display: flex;
        flex-direction: column;
        align-items: center;
        gap: var(--space-xs);
      }
      
      .progress-step-circle {
        width: 44px;
        height: 44px;
        border-radius: 50%;
        background: var(--bg-secondary);
        box-shadow: var(--shadow-inset);
        display: flex;
        align-items: center;
        justify-content: center;
        font-weight: 700;
        font-size: var(--fs-sm);
        color: var(--text-tertiary);
        transition: all var(--transition-base);
      }
      
      .progress-step.active .progress-step-circle {
        background: var(--clay-accent);
        color: var(--text-inverse);
        box-shadow: var(--shadow-md), 0 4px 12px rgba(212, 165, 116, 0.3);
      }
      
      .progress-step.completed .progress-step-circle {
        background: var(--green-soft);
        color: var(--text-primary);
        box-shadow: var(--shadow-sm);
      }
      
      .progress-step-label {
        font-size: var(--fs-xs);
        font-weight: 500;
        color: var(--text-tertiary);
        transition: color var(--transition-base);
      }
      
      .progress-step.active .progress-step-label,
      .progress-step.completed .progress-step-label {
        color: var(--text-primary);
      }
      
      .profile-form-card {
        background: var(--bg-card);
        border-radius: var(--radius-lg);
        box-shadow: var(--shadow-lg);
        padding: var(--space-2xl);
        min-height: 350px;
      }
      
      .profile-step {
        display: none;
        animation: fadeInUp 400ms ease forwards;
      }
      
      .profile-step.active {
        display: block;
      }
      
      .profile-step h2 {
        font-size: var(--fs-h3);
        margin-bottom: var(--space-xs);
      }
      
      .profile-step > p {
        color: var(--text-secondary);
        font-size: var(--fs-sm);
        margin-bottom: var(--space-xl);
      }
      
      .skills-grid {
        display: flex;
        flex-wrap: wrap;
        gap: var(--space-sm);
        margin-bottom: var(--space-lg);
      }
      
      .availability-grid {
        display: grid;
        grid-template-columns: auto repeat(7, 1fr);
        gap: 6px;
        margin-bottom: var(--space-lg);
      }
      
      .avail-header {
        font-size: var(--fs-xs);
        font-weight: 600;
        color: var(--text-tertiary);
        text-align: center;
        padding: 8px 4px;
      }
      
      .avail-time-label {
        font-size: var(--fs-xs);
        font-weight: 500;
        color: var(--text-secondary);
        display: flex;
        align-items: center;
        padding-right: var(--space-sm);
      }
      
      .avail-cell {
        aspect-ratio: 1;
        border-radius: var(--radius-sm);
        background: var(--bg-secondary);
        box-shadow: var(--shadow-inset);
        cursor: pointer;
        transition: all var(--transition-base);
        display: flex;
        align-items: center;
        justify-content: center;
        min-height: 40px;
      }
      
      .avail-cell:hover {
        background: var(--bg-tertiary);
        transform: translateY(-2px);
        box-shadow: var(--shadow-sm);
      }
      
      .avail-cell.selected {
        background: var(--green-soft);
        box-shadow: var(--shadow-sm), 0 2px 8px rgba(184, 216, 186, 0.3);
        transform: translateY(-2px);
      }
      
      .profile-actions {
        display: flex;
        justify-content: space-between;
        margin-top: var(--space-xl);
      }
      
      .avatar-upload {
        width: 100px;
        height: 100px;
        border-radius: var(--radius-circle);
        background: var(--bg-secondary);
        box-shadow: var(--shadow-inset);
        display: flex;
        align-items: center;
        justify-content: center;
        margin: 0 auto var(--space-xl);
        cursor: pointer;
        transition: all var(--transition-base);
        font-size: 2rem;
      }
      
      .avatar-upload:hover {
        transform: translateY(-4px);
        box-shadow: var(--shadow-md);
      }
      
      @media (max-width: 480px) {
        .availability-grid {
          font-size: var(--fs-xs);
        }
        .profile-progress-steps {
          gap: var(--space-lg);
        }
      }
    </style>
    
    <div class="profile-container">
      <div class="profile-header">
        <h1>Create Your Profile</h1>
        <p>Tell us about yourself so we can find the perfect match</p>
      </div>
      
      <div class="profile-progress">
        <div class="profile-progress-steps">
          <div class="progress-step active" data-step="1">
            <div class="progress-step-circle">1</div>
            <span class="progress-step-label">Personal</span>
          </div>
          <div class="progress-step" data-step="2">
            <div class="progress-step-circle">2</div>
            <span class="progress-step-label">Skills</span>
          </div>
          <div class="progress-step" data-step="3">
            <div class="progress-step-circle">3</div>
            <span class="progress-step-label">Availability</span>
          </div>
        </div>
        <div class="clay-progress">
          <div class="clay-progress-fill" id="profile-progress-bar" style="width: 33%"></div>
        </div>
      </div>
      
      <div class="profile-form-card">
        <!-- Step 1: Personal Info -->
        <div class="profile-step active" id="step-1">
          <h2>📝 Personal Information</h2>
          <p>Let's start with the basics</p>
          
          <div class="avatar-upload" title="Upload photo">📷</div>
          
          <div class="clay-input-group">
            <label for="full-name">Full Name</label>
            <input type="text" id="full-name" class="clay-input" placeholder="Jane Doe" />
          </div>
          <div class="clay-input-group">
            <label for="bio">Short Bio</label>
            <textarea id="bio" class="clay-textarea" placeholder="Tell us a bit about yourself and why you want to volunteer..."></textarea>
          </div>
          <div class="clay-input-group">
            <label for="location">Location</label>
            <input type="text" id="location" class="clay-input" placeholder="City, Country" />
          </div>
        </div>
        
        <!-- Step 2: Skills -->
        <div class="profile-step" id="step-2">
          <h2>✨ Your Skills</h2>
          <p>Select skills you'd like to contribute (choose at least 3)</p>
          
          <div class="skills-grid" id="skills-grid">
            ${bi.map(e=>`
              <span class="clay-tag clay-tag-${e.color}" data-skill="${e.label}">${e.label}</span>
            `).join(``)}
          </div>
          
          <p style="font-size: var(--fs-sm); color: var(--text-tertiary);">
            <span id="selected-count">0</span> skills selected
          </p>
        </div>
        
        <!-- Step 3: Availability -->
        <div class="profile-step" id="step-3">
          <h2>📅 Your Availability</h2>
          <p>Click cells to mark when you're available to volunteer</p>
          
          <div class="availability-grid" id="availability-grid">
            <div class="avail-header"></div>
            ${xi.map(e=>`<div class="avail-header">${e}</div>`).join(``)}
            ${Si.map(e=>`
              <div class="avail-time-label">${e}</div>
              ${xi.map(t=>`
                <div class="avail-cell" data-day="${t}" data-time="${e}"></div>
              `).join(``)}
            `).join(``)}
          </div>
        </div>
        
        <div class="profile-actions">
          <button class="clay-btn clay-btn-secondary" id="prev-btn" style="visibility:hidden;">← Back</button>
          <button class="clay-btn clay-btn-primary" id="next-btn">Next Step →</button>
        </div>
      </div>
    </div>
  `,e}function wi(){let e=1,t=new Set,n=()=>{document.querySelectorAll(`.profile-step`).forEach(e=>e.classList.remove(`active`)),document.getElementById(`step-${e}`)?.classList.add(`active`),document.querySelectorAll(`.progress-step`).forEach(t=>{let n=parseInt(t.dataset.step);t.classList.remove(`active`,`completed`),n===e&&t.classList.add(`active`),n<e&&t.classList.add(`completed`)});let t=document.getElementById(`profile-progress-bar`);t&&(t.style.width=`${e/3*100}%`);let n=document.getElementById(`prev-btn`),r=document.getElementById(`next-btn`);n&&(n.style.visibility=e===1?`hidden`:`visible`),r&&(r.textContent=e===3?`Complete Profile ✓`:`Next Step →`)};document.getElementById(`next-btn`)?.addEventListener(`click`,async r=>{let i=r.target;if(e<3)e++,n();else try{i.textContent=`Saving...`,i.disabled=!0;let{supabase:e}=await o(async()=>{let{supabase:e}=await Promise.resolve().then(()=>_i);return{supabase:e}},void 0),n=window.currentUser;if(!n){window.location.hash=`#/login`;return}let r=document.getElementById(`bio`)?.value||``,a=document.getElementById(`location`)?.value||``,{error:s}=await e.from(`users`).update({bio:r,location:a,skills:Array.from(t),profile_completed:!0,updated_at:new Date().toISOString()}).eq(`id`,n.id);if(s)throw s;window.currentUser.profile_completed=!0,window.location.hash=`#/dashboard`}catch(e){console.error(`Error saving profile:`,e),alert(`Failed to save profile. Please try again.`),i.textContent=`Complete Profile ✓`,i.disabled=!1}}),document.getElementById(`prev-btn`)?.addEventListener(`click`,()=>{e>1&&(e--,n())}),document.querySelectorAll(`#skills-grid .clay-tag`).forEach(e=>{e.addEventListener(`click`,()=>{let n=e.dataset.skill;t.has(n)?(t.delete(n),e.classList.remove(`active`)):(t.add(n),e.classList.add(`active`));let r=document.getElementById(`selected-count`);r&&(r.textContent=t.size)})}),document.querySelectorAll(`.avail-cell`).forEach(e=>{e.addEventListener(`click`,()=>{e.classList.toggle(`selected`),e.textContent=e.classList.contains(`selected`)?`✓`:``})})}function Ti(){let e=document.querySelectorAll(`.parallax-element`);if(!e.length)return;let t=()=>{let t=window.scrollY;e.forEach(e=>{let n=-(t*(parseFloat(e.dataset.parallaxSpeed)||.3));e.style.transform=`translateY(${n}px)`})};return window.addEventListener(`scroll`,t,{passive:!0}),()=>window.removeEventListener(`scroll`,t)}function Ei(e=`.tilt-card`){document.querySelectorAll(e).forEach(e=>{let t=e.querySelector(`.tilt-card-inner`)||e;e.addEventListener(`mousemove`,n=>{let r=e.getBoundingClientRect(),i=n.clientX-r.left,a=n.clientY-r.top,o=r.width/2,s=r.height/2,c=(a-s)/s*-8,l=(i-o)/o*8;t.style.transform=`perspective(1000px) rotateX(${c}deg) rotateY(${l}deg) scale3d(1.02, 1.02, 1.02)`}),e.addEventListener(`mouseleave`,()=>{t.style.transform=`perspective(1000px) rotateX(0) rotateY(0) scale3d(1, 1, 1)`})})}var Di=[{name:`Green Earth Foundation`,cause:`Environment`,volunteers:1240,icon:`🌱`,color:`var(--green-soft)`},{name:`Teach Tomorrow`,cause:`Education`,volunteers:890,icon:`📚`,color:`var(--blue-muted)`},{name:`Health First Initiative`,cause:`Healthcare`,volunteers:2100,icon:`🏥`,color:`var(--rose-soft)`},{name:`Code for Good`,cause:`Technology`,volunteers:650,icon:`💻`,color:`var(--lavender)`},{name:`Feed the World`,cause:`Hunger Relief`,volunteers:3200,icon:`🍽️`,color:`var(--peach)`},{name:`Shelter & Hope`,cause:`Housing`,volunteers:780,icon:`🏠`,color:`var(--clay-accent-light)`}],Oi=[{quote:`Volunteering through this platform changed my life. I found my true calling in teaching underprivileged children.`,name:`Sarah Chen`,role:`Volunteer Teacher`,initials:`SC`},{quote:`The matching algorithm connected me with the perfect organization. I've been volunteering for 2 years now and couldn't be happier!`,name:`James Wilson`,role:`Community Builder`,initials:`JW`},{quote:`As an NGO, this platform helped us find skilled volunteers we never could have reached otherwise. Truly transformative.`,name:`Priya Patel`,role:`NGO Director`,initials:`PP`}];function ki(){let e=document.createElement(`div`);return e.className=`landing-page`,e.innerHTML=`
    <style>
      .landing-page {
        padding-top: var(--nav-height);
      }
      
      /* === HERO === */
      .hero {
        min-height: calc(100vh - var(--nav-height));
        display: flex;
        align-items: center;
        position: relative;
        overflow: hidden;
        padding: var(--space-3xl) 0;
      }
      
      .hero-content {
        position: relative;
        z-index: 2;
        max-width: 650px;
      }
      
      .hero-badge {
        display: inline-flex;
        align-items: center;
        gap: var(--space-xs);
        padding: 8px 20px;
        background: var(--bg-card);
        border-radius: var(--radius-pill);
        box-shadow: var(--shadow-md);
        font-size: var(--fs-sm);
        font-weight: 500;
        color: var(--text-secondary);
        margin-bottom: var(--space-xl);
        animation: floatSlow 5s ease-in-out infinite;
      }
      
      .hero h1 {
        font-size: var(--fs-hero);
        font-weight: 800;
        line-height: 1.1;
        margin-bottom: var(--space-lg);
        color: var(--text-primary);
      }
      
      .hero h1 span {
        background: linear-gradient(135deg, var(--clay-accent), var(--peach-dark));
        -webkit-background-clip: text;
        -webkit-text-fill-color: transparent;
        background-clip: text;
      }
      
      .hero-subtitle {
        font-size: 1.15rem;
        color: var(--text-secondary);
        margin-bottom: var(--space-2xl);
        line-height: 1.7;
        max-width: 520px;
      }
      
      .hero-actions {
        display: flex;
        gap: var(--space-md);
        flex-wrap: wrap;
        margin-bottom: var(--space-2xl);
      }
      
      .hero-stats {
        display: flex;
        gap: var(--space-2xl);
      }
      
      .hero-stat {
        text-align: center;
      }
      
      .hero-stat-value {
        font-family: var(--font-display);
        font-size: var(--fs-h2);
        font-weight: 800;
        color: var(--text-primary);
      }
      
      .hero-stat-label {
        font-size: var(--fs-xs);
        color: var(--text-tertiary);
        margin-top: 2px;
      }
      
      .hero-shapes {
        position: absolute;
        right: 0;
        top: 50%;
        transform: translateY(-50%);
        width: 45%;
        height: 80%;
        z-index: 1;
      }
      
      .hero-shape {
        position: absolute;
        border-radius: var(--radius-xl);
        box-shadow: var(--shadow-float);
      }
      
      .hs-1 {
        width: 200px; height: 200px;
        background: linear-gradient(135deg, var(--clay-accent), var(--peach));
        top: 5%; right: 10%;
        border-radius: 40% 60% 65% 35% / 40% 45% 55% 60%;
        animation: float 7s ease-in-out infinite;
      }
      
      .hs-2 {
        width: 150px; height: 150px;
        background: linear-gradient(135deg, var(--blue-muted), var(--lavender));
        top: 45%; right: 35%;
        border-radius: 50%;
        animation: floatRotate 9s ease-in-out infinite;
      }
      
      .hs-3 {
        width: 120px; height: 80px;
        background: linear-gradient(135deg, var(--green-soft), var(--blue-muted));
        bottom: 20%; right: 15%;
        border-radius: 50% 50% 50% 50% / 60% 60% 40% 40%;
        animation: float 6s ease-in-out infinite;
        animation-delay: -2s;
      }
      
      .hs-4 {
        width: 80px; height: 80px;
        background: linear-gradient(135deg, var(--rose-soft), var(--clay-accent-light));
        top: 25%; right: 55%;
        border-radius: 50%;
        animation: floatSlow 8s ease-in-out infinite;
      }
      
      .hs-5 {
        width: 60px; height: 60px;
        background: linear-gradient(135deg, var(--lavender), var(--rose-soft));
        bottom: 40%; right: 50%;
        border-radius: 50%;
        animation: float 10s ease-in-out infinite;
        animation-delay: -3s;
      }
      
      .hs-hands {
        width: 180px; height: 180px;
        top: 30%; right: 20%;
        font-size: 5rem;
        display: flex;
        align-items: center;
        justify-content: center;
        background: linear-gradient(135deg, rgba(245,240,235,0.6), rgba(237,231,223,0.4));
        border-radius: var(--radius-xl);
        box-shadow: var(--shadow-lg);
        animation: floatSlow 8s ease-in-out infinite;
        backdrop-filter: blur(10px);
      }
      
      /* === HOW IT WORKS === */
      .how-it-works-grid {
        display: grid;
        grid-template-columns: repeat(3, 1fr);
        gap: var(--space-xl);
      }
      
      .hiw-card {
        text-align: center;
        padding: var(--space-2xl);
        background: var(--bg-card);
        border-radius: var(--radius-lg);
        box-shadow: var(--shadow-lg);
        transition: all var(--transition-base);
      }
      
      .hiw-card:hover {
        transform: translateY(-8px);
        box-shadow: var(--shadow-xl);
      }
      
      .hiw-icon {
        width: 80px;
        height: 80px;
        border-radius: var(--radius-lg);
        margin: 0 auto var(--space-lg);
        display: flex;
        align-items: center;
        justify-content: center;
        font-size: 2rem;
        box-shadow: var(--shadow-md);
      }
      
      .hiw-card h3 {
        font-size: var(--fs-h4);
        margin-bottom: var(--space-sm);
      }
      
      .hiw-card p {
        font-size: var(--fs-sm);
        color: var(--text-secondary);
        line-height: 1.6;
      }
      
      .hiw-step-num {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        width: 28px;
        height: 28px;
        border-radius: 50%;
        background: var(--clay-accent);
        color: var(--text-inverse);
        font-size: var(--fs-xs);
        font-weight: 700;
        margin-bottom: var(--space-md);
        box-shadow: var(--shadow-sm);
      }
      
      /* === FEATURED NGOS === */
      .ngo-scroll {
        display: flex;
        gap: var(--space-xl);
        overflow-x: auto;
        padding: var(--space-md) var(--space-xs);
        scroll-snap-type: x mandatory;
        -webkit-overflow-scrolling: touch;
        scrollbar-width: none;
      }
      .ngo-scroll::-webkit-scrollbar { display: none; }
      
      .ngo-scroll .ngo-card {
        min-width: 280px;
        scroll-snap-align: start;
      }
      
      /* === TESTIMONIALS PREVIEW === */
      .testimonial-preview-grid {
        display: grid;
        grid-template-columns: repeat(3, 1fr);
        gap: var(--space-xl);
      }
      
      /* === CTA SECTION === */
      .cta-section {
        text-align: center;
        padding: var(--space-4xl) 0;
      }
      
      .cta-card {
        background: linear-gradient(135deg, var(--clay-accent), var(--peach));
        border-radius: var(--radius-xl);
        padding: var(--space-4xl) var(--space-2xl);
        box-shadow: var(--shadow-xl), 0 20px 60px rgba(212, 165, 116, 0.2);
        color: var(--text-inverse);
        position: relative;
        overflow: hidden;
      }
      
      .cta-card::before {
        content: '';
        position: absolute;
        top: 0; left: 0; right: 0;
        height: 50%;
        background: linear-gradient(to bottom, rgba(255,255,255,0.15), transparent);
        border-radius: var(--radius-xl) var(--radius-xl) 0 0;
      }
      
      .cta-card h2 {
        font-size: var(--fs-h1);
        margin-bottom: var(--space-md);
        position: relative;
      }
      
      .cta-card p {
        font-size: 1.1rem;
        opacity: 0.9;
        margin-bottom: var(--space-xl);
        max-width: 500px;
        margin-left: auto;
        margin-right: auto;
        position: relative;
      }
      
      .cta-card .clay-btn {
        background: var(--bg-card);
        color: var(--text-primary);
        position: relative;
      }
      
      @media (max-width: 768px) {
        .hero { flex-direction: column; text-align: center; }
        .hero-content { max-width: 100%; }
        .hero-shapes { display: none; }
        .hero-actions { justify-content: center; }
        .hero-stats { justify-content: center; }
        .how-it-works-grid { grid-template-columns: 1fr; }
        .testimonial-preview-grid { grid-template-columns: 1fr; }
        .hero-subtitle { margin-left: auto; margin-right: auto; }
      }
    </style>
    
    <!-- HERO -->
    <section class="hero">
      <div class="container">
        <div class="hero-content">
          <div class="hero-badge">🚀 Over 10,000+ volunteers matched</div>
          <h1>Find Your Purpose.<br/><span>Match Your Impact.</span></h1>
          <p class="hero-subtitle">Connect with NGOs and causes that align with your skills and passions. Make a real difference in your community — one volunteer hour at a time.</p>
          <div class="hero-actions">
            <a href="#/login" class="clay-btn clay-btn-primary clay-btn-lg">Get Started Free →</a>
            <a href="#/testimonials" class="clay-btn clay-btn-secondary clay-btn-lg">Read Stories</a>
          </div>
          <div class="hero-stats">
            <div class="hero-stat">
              <div class="hero-stat-value">10K+</div>
              <div class="hero-stat-label">Volunteers</div>
            </div>
            <div class="hero-stat">
              <div class="hero-stat-value">500+</div>
              <div class="hero-stat-label">NGOs</div>
            </div>
            <div class="hero-stat">
              <div class="hero-stat-value">50K+</div>
              <div class="hero-stat-label">Hours Given</div>
            </div>
          </div>
        </div>
      </div>
      <div class="hero-shapes parallax-element" data-parallax-speed="0.15">
        <div class="hero-shape hs-1"></div>
        <div class="hero-shape hs-2"></div>
        <div class="hero-shape hs-3"></div>
        <div class="hero-shape hs-4"></div>
        <div class="hero-shape hs-5"></div>
        <div class="hero-shape hs-hands">🤝</div>
      </div>
    </section>
    
    <!-- HOW IT WORKS -->
    <section class="section" id="how-it-works">
      <div class="container">
        <div class="section-header reveal">
          <h2>How It Works</h2>
          <p>Three simple steps to start making a difference today</p>
        </div>
        <div class="how-it-works-grid">
          <div class="hiw-card tilt-card reveal reveal-delay-1">
            <div class="tilt-card-inner">
              <div class="hiw-step-num">1</div>
              <div class="hiw-icon" style="background: linear-gradient(135deg, var(--blue-muted), var(--lavender));">🔍</div>
              <h3>Discover</h3>
              <p>Browse hundreds of volunteer opportunities matched to your unique skills and interests.</p>
            </div>
          </div>
          <div class="hiw-card tilt-card reveal reveal-delay-2">
            <div class="tilt-card-inner">
              <div class="hiw-step-num">2</div>
              <div class="hiw-icon" style="background: linear-gradient(135deg, var(--green-soft), var(--blue-muted));">🎯</div>
              <h3>Match</h3>
              <p>Our smart algorithm finds the perfect fit between your profile and organization needs.</p>
            </div>
          </div>
          <div class="hiw-card tilt-card reveal reveal-delay-3">
            <div class="tilt-card-inner">
              <div class="hiw-step-num">3</div>
              <div class="hiw-icon" style="background: linear-gradient(135deg, var(--clay-accent), var(--peach));">⚡</div>
              <h3>Impact</h3>
              <p>Start volunteering, track your hours, and see the real impact you're making in the world.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
    
    <!-- FEATURED NGOS -->
    <section class="section" id="featured-ngos">
      <div class="container">
        <div class="section-header reveal">
          <h2>Featured Organizations</h2>
          <p>Trusted nonprofits making a difference every day</p>
        </div>
        <div class="ngo-scroll">
          ${Di.map((e,t)=>`
            <div class="ngo-card reveal reveal-delay-${t%4+1}" style="animation-delay: ${t*-1.2}s;">
              <div class="ngo-card-logo" style="background: ${e.color};">${e.icon}</div>
              <h3>${e.name}</h3>
              <p>${e.cause}</p>
              <div class="flex flex-between" style="align-items:center;">
                <span class="clay-badge clay-badge-accent">${e.volunteers.toLocaleString()} volunteers</span>
                <a href="#/opportunity" class="clay-btn clay-btn-sm clay-btn-secondary">View →</a>
              </div>
            </div>
          `).join(``)}
        </div>
      </div>
    </section>
    
    <!-- TESTIMONIALS PREVIEW -->
    <section class="section">
      <div class="container">
        <div class="section-header reveal">
          <h2>What Volunteers Say</h2>
          <p>Real stories from real changemakers</p>
        </div>
        <div class="testimonial-preview-grid">
          ${Oi.map((e,t)=>`
            <div class="testimonial-card reveal reveal-delay-${t+1}">
              <div class="testimonial-card-quote">${e.quote}</div>
              <div class="testimonial-card-author">
                <div class="clay-avatar">${e.initials}</div>
                <div class="testimonial-card-author-info">
                  <h4>${e.name}</h4>
                  <p>${e.role}</p>
                </div>
              </div>
            </div>
          `).join(``)}
        </div>
        <div class="text-center mt-xl reveal">
          <a href="#/testimonials" class="clay-btn clay-btn-secondary">View All Stories →</a>
        </div>
      </div>
    </section>
    
    <!-- CTA -->
    <section class="cta-section">
      <div class="container">
        <div class="cta-card reveal">
          <h2>Ready to Make an Impact?</h2>
          <p>Join thousands of volunteers who are already creating change. Your skills matter.</p>
          <a href="#/login" class="clay-btn clay-btn-lg">Start Volunteering Today →</a>
        </div>
      </div>
    </section>
  `,e}function Ai(){Ei(),Ti()}var ji=[{title:`Beach Cleanup Drive`,org:`Green Earth Foundation`,match:95,skills:[`Event Planning`,`Photography`],gradient:`linear-gradient(135deg, #a8d8ea, #a8c5da)`,icon:`🏖️`,date:`Apr 5, 2026`},{title:`Code Mentorship Program`,org:`Code for Good`,match:88,skills:[`Web Development`,`Mentoring`],gradient:`linear-gradient(135deg, #c5b8d8, #a898c4)`,icon:`💻`,date:`Apr 8, 2026`},{title:`Community Health Workshop`,org:`Health First Initiative`,match:82,skills:[`First Aid`,`Teaching`],gradient:`linear-gradient(135deg, #e0b4b7, #d4989c)`,icon:`🏥`,date:`Apr 12, 2026`},{title:`Food Distribution Drive`,org:`Feed the World`,match:78,skills:[`Event Planning`,`Cooking`],gradient:`linear-gradient(135deg, #f0c9a8, #e8c9a8)`,icon:`🍽️`,date:`Apr 15, 2026`},{title:`Children's Reading Program`,org:`Teach Tomorrow`,match:91,skills:[`Teaching`,`Mentoring`],gradient:`linear-gradient(135deg, #b8d8ba, #8cc08f)`,icon:`📚`,date:`Apr 18, 2026`},{title:`Shelter Renovation`,org:`Shelter & Hope`,match:73,skills:[`Event Planning`],gradient:`linear-gradient(135deg, #d4a574, #e8c9a8)`,icon:`🏠`,date:`Apr 22, 2026`}],Mi=[{icon:`🏠`,label:`Home`,path:`/dashboard`},{icon:`🔍`,label:`Opportunities`,path:`/opportunity`},{icon:`🌟`,label:`Impact`,path:`/impact`},{icon:`📅`,label:`Calendar`,path:`/calendar`},{icon:`⚙️`,label:`Settings`,path:`/settings`}],Ni=[`Su`,`Mo`,`Tu`,`We`,`Th`,`Fr`,`Sa`],Pi=[5,8,12,15,18,22,27];function Fi(){let e=new Date,t=e.getFullYear(),n=e.getMonth(),r=e.getDate(),i=new Date(t,n,1).getDay(),a=new Date(t,n+1,0).getDate(),o=e.toLocaleDateString(`en-US`,{month:`long`,year:`numeric`}),s=``;for(let e=0;e<i;e++)s+=`<div class="calendar-day empty"></div>`;for(let e=1;e<=a;e++){let t=e===r,n=Pi.includes(e);s+=`<div class="calendar-day ${t?`today`:``} ${n?`has-event`:``}">${e}</div>`}return{monthName:o,dayHeaders:Ni,cells:s}}function Ii(){let e=Fi(),t=document.createElement(`div`);return t.className=`dashboard-layout`,t.innerHTML=`
    <style>
      .dash-greeting {
        margin-bottom: var(--space-2xl);
      }
      .dash-greeting h1 {
        font-size: var(--fs-h1);
        margin-bottom: var(--space-xs);
      }
      .dash-greeting p {
        color: var(--text-secondary);
        font-size: var(--fs-body);
      }
      
      .dash-section-title {
        font-size: var(--fs-h3);
        margin-bottom: var(--space-lg);
        display: flex;
        align-items: center;
        justify-content: space-between;
      }
      
      .dash-opportunities {
        display: grid;
        grid-template-columns: repeat(auto-fill, minmax(320px, 1fr));
        gap: var(--space-xl);
        margin-bottom: var(--space-2xl);
      }
      
      .dash-opp-card {
        background: var(--bg-card);
        border-radius: var(--radius-lg);
        box-shadow: var(--shadow-lg);
        overflow: hidden;
        transition: all var(--transition-base);
        cursor: pointer;
      }
      
      .dash-opp-card:hover {
        transform: translateY(-6px);
        box-shadow: var(--shadow-xl);
      }
      
      .dash-opp-image {
        height: 120px;
        display: flex;
        align-items: center;
        justify-content: center;
        font-size: 3rem;
        position: relative;
      }
      
      .dash-opp-body {
        padding: var(--space-lg);
      }
      
      .dash-opp-org {
        font-size: var(--fs-xs);
        color: var(--text-tertiary);
        margin-bottom: 4px;
      }
      
      .dash-opp-body h3 {
        font-size: var(--fs-h4);
        margin-bottom: var(--space-xs);
      }
      
      .dash-opp-date {
        font-size: var(--fs-sm);
        color: var(--text-secondary);
        margin-bottom: var(--space-md);
      }
      
      .dash-opp-tags {
        display: flex;
        flex-wrap: wrap;
        gap: var(--space-xs);
        margin-bottom: var(--space-md);
      }
      
      .dash-opp-footer {
        display: flex;
        align-items: center;
        justify-content: space-between;
      }
      
      .match-badge {
        display: inline-flex;
        align-items: center;
        gap: 4px;
        padding: 6px 14px;
        border-radius: var(--radius-pill);
        font-size: var(--fs-xs);
        font-weight: 700;
      }
      
      .match-badge.high {
        background: rgba(184, 216, 186, 0.3);
        color: var(--green-soft-dark);
      }
      
      .match-badge.medium {
        background: rgba(240, 201, 168, 0.3);
        color: var(--peach-dark);
      }
      
      .dash-bottom-row {
        display: grid;
        grid-template-columns: 1fr 1fr;
        gap: var(--space-xl);
      }

      .dash-match-overview {
        background: var(--bg-card);
        border-radius: var(--radius-lg);
        box-shadow: var(--shadow-md);
        padding: var(--space-xl);
      }
      
      .match-ring-container {
        display: flex;
        align-items: center;
        gap: var(--space-xl);
      }
      
      .match-ring-info h4 {
        font-size: var(--fs-h4);
        margin-bottom: var(--space-xs);
      }
      
      .match-ring-info p {
        font-size: var(--fs-sm);
        color: var(--text-secondary);
        margin-bottom: var(--space-md);
      }
      
      .sidebar-badge {
        width: 20px; height: 20px;
        background: var(--rose-soft);
        color: var(--text-inverse);
        border-radius: 50%;
        font-size: 10px;
        display: flex;
        align-items: center;
        justify-content: center;
        font-weight: 700;
        margin-left: auto;
        box-shadow: 0 2px 6px rgba(224,180,183,0.4);
      }
      
      @media (max-width: 1024px) {
        .dash-bottom-row { grid-template-columns: 1fr; }
      }
      @media (max-width: 768px) {
        .dash-opportunities { grid-template-columns: 1fr; }
      }
    </style>
    
    <!-- SIDEBAR -->
    <aside class="sidebar" id="dashboard-sidebar">
      ${Mi.map((e,t)=>`
        <a href="#${e.path}" class="sidebar-link ${t===0?`active`:``}">
          <div class="sidebar-link-icon">${e.icon}</div>
          <span>${e.label}</span>
          ${e.label===`Opportunities`?`<div class="sidebar-badge">3</div>`:``}
        </a>
      `).join(``)}
      <div class="sidebar-spacer"></div>
      <a href="#" class="sidebar-link" id="sidebar-logout-btn">
        <div class="sidebar-link-icon">🚪</div>
        <span>Logout</span>
      </a>
    </aside>
    
    <!-- MAIN CONTENT -->
    <main class="dashboard-main">
      <div class="dash-greeting reveal">
        <h1>Good Evening, Jane 👋</h1>
        <p>You have <strong>3 new matches</strong> and <strong>2 upcoming events</strong> this week.</p>
      </div>
      
      <!-- Recommended Opportunities -->
      <div class="dash-section-title reveal">
        <h2>Recommended for You</h2>
        <a href="#/opportunity" class="clay-btn clay-btn-sm clay-btn-secondary">View All →</a>
      </div>
      
      <div class="dash-opportunities">
        ${ji.map((e,t)=>`
          <div class="dash-opp-card tilt-card reveal reveal-delay-${t%4+1}">
            <div class="tilt-card-inner">
              <div class="dash-opp-image" style="background: ${e.gradient};">${e.icon}</div>
              <div class="dash-opp-body">
                <div class="dash-opp-org">${e.org}</div>
                <h3>${e.title}</h3>
                <div class="dash-opp-date">📅 ${e.date}</div>
                <div class="dash-opp-tags">
                  ${e.skills.map(e=>`<span class="clay-tag clay-tag-blue" style="animation:none;font-size:var(--fs-xs);padding:4px 12px;">${e}</span>`).join(``)}
                </div>
                <div class="dash-opp-footer">
                  <span class="match-badge ${e.match>=85?`high`:`medium`}">${e.match>=85?`🎯`:`📊`} ${e.match}% match</span>
                  <a href="#/opportunity" class="clay-btn clay-btn-sm clay-btn-primary">Details</a>
                </div>
              </div>
            </div>
          </div>
        `).join(``)}
      </div>
      
      <!-- Bottom Row -->
      <div class="dash-bottom-row">
        <!-- Match Overview -->
        <div class="dash-match-overview reveal">
          <h3 style="margin-bottom: var(--space-lg);">Your Match Score</h3>
          <div class="match-ring-container">
            <div class="clay-circular-progress" id="match-ring">
              <svg viewBox="0 0 100 100">
                <circle class="track" cx="50" cy="50" r="45" />
                <circle class="fill" cx="50" cy="50" r="45" id="match-ring-fill" />
              </svg>
              <div class="value" id="match-ring-value">0%</div>
            </div>
            <div class="match-ring-info">
              <h4>Excellent Match!</h4>
              <p>Your profile is well-aligned with available opportunities. Keep your skills updated for better matches.</p>
              <a href="#/profile" class="clay-btn clay-btn-sm clay-btn-green">Update Skills</a>
            </div>
          </div>
        </div>
        
        <!-- Calendar -->
        <div class="calendar-widget reveal">
          <div class="calendar-header">
            <button class="calendar-nav-btn">‹</button>
            <h3 style="font-size: var(--fs-h4);">${e.monthName}</h3>
            <button class="calendar-nav-btn">›</button>
          </div>
          <div class="calendar-grid">
            ${e.dayHeaders.map(e=>`<div class="calendar-day-header">${e}</div>`).join(``)}
            ${e.cells}
          </div>
        </div>
      </div>
    </main>
  `,t}function Li(){Ei();let e=document.getElementById(`sidebar-logout-btn`);e&&e.addEventListener(`click`,async e=>{e.preventDefault();try{let{supabase:e}=await o(async()=>{let{supabase:e}=await Promise.resolve().then(()=>_i);return{supabase:e}},void 0);await e.auth.signOut(),window.location.hash=`#/login`}catch(e){console.error(`Logout error:`,e)}}),setTimeout(()=>{let e=document.getElementById(`match-ring-fill`),t=document.getElementById(`match-ring-value`);if(e&&(e.style.strokeDashoffset=36.78999999999999),t){let e=0,n=setInterval(()=>{e++,t.textContent=`${e}%`,e>=87&&clearInterval(n)},20)}},500);let t=document.querySelector(`.navbar-mobile-toggle`),n=document.getElementById(`dashboard-sidebar`);t&&n&&t.addEventListener(`click`,()=>n.classList.toggle(`open`))}function Ri(){let e=document.createElement(`div`);return e.className=`opportunity-page`,e.innerHTML=`
    <style>
      .opportunity-page {
        padding-top: calc(var(--nav-height) + var(--space-2xl));
        padding-bottom: var(--space-4xl);
      }
      
      .opp-breadcrumb {
        display: flex;
        align-items: center;
        gap: var(--space-xs);
        font-size: var(--fs-sm);
        color: var(--text-tertiary);
        margin-bottom: var(--space-xl);
      }
      
      .opp-breadcrumb a {
        color: var(--clay-accent-dark);
        font-weight: 500;
      }
      
      .opp-hero-card {
        background: var(--bg-card);
        border-radius: var(--radius-xl);
        box-shadow: var(--shadow-xl);
        overflow: hidden;
        margin-bottom: var(--space-2xl);
      }
      
      .opp-hero-image {
        height: 280px;
        background: linear-gradient(135deg, #a8d8ea, #c5b8d8, #f0c9a8);
        display: flex;
        align-items: center;
        justify-content: center;
        font-size: 6rem;
        position: relative;
      }
      
      .opp-hero-image::after {
        content: '';
        position: absolute;
        bottom: 0; left: 0; right: 0;
        height: 80px;
        background: linear-gradient(to top, var(--bg-card), transparent);
      }
      
      .opp-hero-body {
        padding: var(--space-2xl);
      }
      
      .opp-hero-badge {
        display: inline-flex;
        align-items: center;
        gap: 6px;
        padding: 6px 16px;
        background: rgba(184, 216, 186, 0.3);
        border-radius: var(--radius-pill);
        font-size: var(--fs-xs);
        font-weight: 600;
        color: var(--green-soft-dark);
        margin-bottom: var(--space-md);
      }
      
      .opp-hero-body h1 {
        font-size: var(--fs-h1);
        margin-bottom: var(--space-md);
      }
      
      .opp-meta {
        display: flex;
        flex-wrap: wrap;
        gap: var(--space-lg);
        margin-bottom: var(--space-xl);
        font-size: var(--fs-sm);
        color: var(--text-secondary);
      }
      
      .opp-meta-item {
        display: flex;
        align-items: center;
        gap: var(--space-xs);
      }
      
      .opp-content-grid {
        display: grid;
        grid-template-columns: 2fr 1fr;
        gap: var(--space-2xl);
      }
      
      .opp-description {
        background: var(--bg-card);
        border-radius: var(--radius-lg);
        box-shadow: var(--shadow-md);
        padding: var(--space-2xl);
      }
      
      .opp-description h2 {
        font-size: var(--fs-h3);
        margin-bottom: var(--space-lg);
      }
      
      .opp-description p {
        color: var(--text-secondary);
        line-height: 1.8;
        margin-bottom: var(--space-lg);
      }
      
      .opp-skills-section {
        margin-bottom: var(--space-xl);
      }
      
      .opp-skills-section h3 {
        font-size: var(--fs-h4);
        margin-bottom: var(--space-md);
      }
      
      .opp-skills-tags {
        display: flex;
        flex-wrap: wrap;
        gap: var(--space-sm);
      }
      
      .opp-sidebar-card {
        background: var(--bg-card);
        border-radius: var(--radius-lg);
        box-shadow: var(--shadow-md);
        padding: var(--space-xl);
        margin-bottom: var(--space-xl);
        position: sticky;
        top: calc(var(--nav-height) + var(--space-xl));
      }
      
      .opp-ngo-card {
        display: flex;
        align-items: center;
        gap: var(--space-md);
        padding: var(--space-lg);
        background: var(--bg-secondary);
        border-radius: var(--radius-md);
        box-shadow: var(--shadow-inset);
        margin-bottom: var(--space-xl);
      }
      
      .opp-ngo-logo {
        width: 56px;
        height: 56px;
        border-radius: var(--radius-md);
        background: linear-gradient(135deg, var(--green-soft), var(--blue-muted));
        display: flex;
        align-items: center;
        justify-content: center;
        font-size: 1.5rem;
        box-shadow: var(--shadow-sm);
        flex-shrink: 0;
      }
      
      .opp-ngo-info h4 { font-size: var(--fs-sm); margin-bottom: 2px; }
      .opp-ngo-info p { font-size: var(--fs-xs); color: var(--text-tertiary); }
      
      .opp-join-btn {
        width: 100%;
        padding: 18px;
        font-size: 1.1rem;
        text-align: center;
      }
      
      .opp-details-list {
        margin-bottom: var(--space-lg);
      }
      
      .opp-detail-row {
        display: flex;
        justify-content: space-between;
        padding: var(--space-sm) 0;
        border-bottom: 1px solid var(--bg-tertiary);
        font-size: var(--fs-sm);
      }
      
      .opp-detail-row:last-child { border-bottom: none; }
      .opp-detail-label { color: var(--text-tertiary); }
      .opp-detail-value { font-weight: 600; color: var(--text-primary); }
      
      @media (max-width: 768px) {
        .opp-content-grid { grid-template-columns: 1fr; }
        .opp-sidebar-card { position: static; }
        .opp-hero-image { height: 200px; font-size: 4rem; }
      }
    </style>
    
    <div class="container">
      <!-- Breadcrumb -->
      <div class="opp-breadcrumb reveal">
        <a href="#/dashboard">Dashboard</a>
        <span>›</span>
        <a href="#/dashboard">Opportunities</a>
        <span>›</span>
        <span>Beach Cleanup Drive</span>
      </div>
      
      <!-- Hero Card -->
      <div class="opp-hero-card reveal">
        <div class="opp-hero-image">🏖️</div>
        <div class="opp-hero-body">
          <div class="opp-hero-badge">🟢 Open for Registration</div>
          <h1>Beach Cleanup Drive</h1>
          <div class="opp-meta">
            <div class="opp-meta-item">📍 Miami Beach, FL</div>
            <div class="opp-meta-item">📅 April 5, 2026</div>
            <div class="opp-meta-item">⏰ 9:00 AM — 2:00 PM</div>
            <div class="opp-meta-item">👥 42 / 60 volunteers</div>
          </div>
        </div>
      </div>
      
      <!-- Content Grid -->
      <div class="opp-content-grid">
        <!-- Left - Description -->
        <div>
          <div class="opp-description reveal">
            <h2>About This Opportunity</h2>
            <p>Join us for a community-driven beach cleanup event! We're looking for passionate volunteers who care about our oceans and want to make a tangible impact on marine conservation. This event is part of our monthly environmental initiative.</p>
            <p>You'll work alongside fellow volunteers to remove debris, classify waste for research purposes, and help educate beachgoers about sustainable practices. All cleaning supplies and refreshments will be provided.</p>
            
            <div class="opp-skills-section">
              <h3>Skills Needed</h3>
              <div class="opp-skills-tags">
                <span class="clay-tag clay-tag-blue" style="animation:none;">Event Planning</span>
                <span class="clay-tag clay-tag-green" style="animation:none;">Photography</span>
                <span class="clay-tag clay-tag-lavender" style="animation:none;">Social Media</span>
                <span class="clay-tag clay-tag-peach" style="animation:none;">Teaching</span>
              </div>
            </div>
            
            <h2>What You'll Do</h2>
            <p>• Collect and sort debris from the coastline<br/>
               • Document findings for environmental research<br/>
               • Engage with community members about ocean health<br/>
               • Help set up and tear down event stations<br/>
               • Capture photos for social media outreach</p>
          </div>
        </div>
        
        <!-- Right - Sidebar -->
        <div>
          <div class="opp-sidebar-card reveal">
            <!-- NGO Info -->
            <div class="opp-ngo-card">
              <div class="opp-ngo-logo">🌱</div>
              <div class="opp-ngo-info">
                <h4>Green Earth Foundation</h4>
                <p>1,240 volunteers • Environmental</p>
              </div>
            </div>
            
            <!-- Details -->
            <div class="opp-details-list">
              <div class="opp-detail-row">
                <span class="opp-detail-label">Duration</span>
                <span class="opp-detail-value">5 hours</span>
              </div>
              <div class="opp-detail-row">
                <span class="opp-detail-label">Difficulty</span>
                <span class="opp-detail-value">Beginner Friendly</span>
              </div>
              <div class="opp-detail-row">
                <span class="opp-detail-label">Match Score</span>
                <span class="opp-detail-value" style="color: var(--green-soft-dark);">95%</span>
              </div>
              <div class="opp-detail-row">
                <span class="opp-detail-label">Category</span>
                <span class="opp-detail-value">Environment</span>
              </div>
              <div class="opp-detail-row">
                <span class="opp-detail-label">Spots Left</span>
                <span class="opp-detail-value">18 remaining</span>
              </div>
            </div>
            
            <!-- Join Button -->
            <button class="clay-btn clay-btn-primary opp-join-btn" id="join-btn">
              Join This Event 🎉
            </button>
            
            <p style="text-align:center;font-size:var(--fs-xs);color:var(--text-tertiary);margin-top:var(--space-sm);">
              Free to join • No commitment required
            </p>
          </div>
        </div>
      </div>
    </div>
  `,e}function zi(){let e=document.getElementById(`join-btn`);e&&e.addEventListener(`click`,()=>{e.textContent=`✓ You're In!`,e.classList.remove(`clay-btn-primary`),e.classList.add(`clay-btn-green`),e.style.pointerEvents=`none`})}function Bi(){let e=document.querySelectorAll(`[data-counter]`),t=new IntersectionObserver(e=>{e.forEach(e=>{if(e.isIntersecting){let n=e.target,r=parseInt(n.dataset.counter,10),i=n.dataset.suffix||``;Vi(n,r,n.dataset.prefix||``,i,parseInt(n.dataset.duration,10)||2e3),t.unobserve(n)}})},{threshold:.3});e.forEach(e=>t.observe(e))}function Vi(e,t,n,r,i){let a=performance.now();function o(s){let c=s-a,l=Math.min(c/i,1),u=1-(1-l)**3;e.textContent=`${n}${Math.round(0+(t-0)*u).toLocaleString()}${r}`,l<1&&requestAnimationFrame(o)}requestAnimationFrame(o)}var Hi=[{icon:`🌟`,label:`First Steps`,desc:`Complete your first volunteer session`},{icon:`🔥`,label:`On Fire`,desc:`5 sessions in a row`},{icon:`💎`,label:`Diamond`,desc:`100+ hours volunteered`},{icon:`🌍`,label:`Global Citizen`,desc:`Help 3 different causes`},{icon:`🏅`,label:`Top Volunteer`,desc:`Reach top 10% match score`},{icon:`❤️`,label:`Big Heart`,desc:`Help 50+ people`},{icon:`📚`,label:`Knowledge Sharer`,desc:`Teach 10 workshops`},{icon:`🤝`,label:`Team Player`,desc:`Join 5 group events`}],Ui=[{title:`Beach Cleanup Drive`,org:`Green Earth Foundation`,date:`Mar 22, 2026`,hours:5,icon:`🏖️`},{title:`Code Mentorship Session`,org:`Code for Good`,date:`Mar 18, 2026`,hours:3,icon:`💻`},{title:`Food Packing Event`,org:`Feed the World`,date:`Mar 12, 2026`,hours:4,icon:`🍽️`},{title:`Children's Reading Hour`,org:`Teach Tomorrow`,date:`Mar 8, 2026`,hours:2,icon:`📚`}],Wi=[{label:`Jan`,value:12,color:`var(--blue-muted)`},{label:`Feb`,value:18,color:`var(--green-soft)`},{label:`Mar`,value:24,color:`var(--clay-accent)`},{label:`Apr`,value:8,color:`var(--lavender)`},{label:`May`,value:15,color:`var(--peach)`},{label:`Jun`,value:22,color:`var(--rose-soft)`},{label:`Jul`,value:30,color:`var(--blue-muted)`},{label:`Aug`,value:20,color:`var(--green-soft)`}];function Gi(){let e=Math.max(...Wi.map(e=>e.value)),t=document.createElement(`div`);return t.className=`impact-page`,t.innerHTML=`
    <style>
      .impact-page {
        padding-top: calc(var(--nav-height) + var(--space-2xl));
        padding-bottom: var(--space-4xl);
      }
      
      .impact-header {
        margin-bottom: var(--space-2xl);
      }
      
      .impact-header h1 {
        font-size: var(--fs-h1);
        margin-bottom: var(--space-xs);
      }
      
      .impact-header p {
        color: var(--text-secondary);
      }
      
      .stats-grid {
        display: grid;
        grid-template-columns: repeat(4, 1fr);
        gap: var(--space-xl);
        margin-bottom: var(--space-2xl);
      }
      
      .impact-bottom {
        display: grid;
        grid-template-columns: 1.5fr 1fr;
        gap: var(--space-2xl);
        margin-bottom: var(--space-2xl);
      }
      
      .chart-card {
        background: var(--bg-card);
        border-radius: var(--radius-lg);
        box-shadow: var(--shadow-md);
        padding: var(--space-2xl);
      }
      
      .chart-card h3 {
        font-size: var(--fs-h3);
        margin-bottom: var(--space-xl);
      }
      
      .activity-card {
        background: var(--bg-card);
        border-radius: var(--radius-lg);
        box-shadow: var(--shadow-md);
        padding: var(--space-xl);
      }
      
      .activity-card h3 {
        font-size: var(--fs-h3);
        margin-bottom: var(--space-lg);
      }
      
      .activity-item {
        display: flex;
        align-items: center;
        gap: var(--space-md);
        padding: var(--space-md);
        border-radius: var(--radius-md);
        transition: all var(--transition-base);
        margin-bottom: var(--space-sm);
      }
      
      .activity-item:hover {
        background: var(--bg-secondary);
        transform: translateX(4px);
      }
      
      .activity-icon {
        width: 44px;
        height: 44px;
        border-radius: var(--radius-sm);
        background: var(--bg-secondary);
        box-shadow: var(--shadow-inset);
        display: flex;
        align-items: center;
        justify-content: center;
        font-size: 1.2rem;
        flex-shrink: 0;
      }
      
      .activity-info { flex: 1; }
      .activity-info h4 { font-size: var(--fs-sm); margin-bottom: 2px; }
      .activity-info p { font-size: var(--fs-xs); color: var(--text-tertiary); }
      
      .activity-hours {
        font-family: var(--font-display);
        font-weight: 700;
        font-size: var(--fs-sm);
        color: var(--clay-accent-dark);
        white-space: nowrap;
      }
      
      .achievements-section {
        margin-top: var(--space-2xl);
      }
      
      .achievements-section h2 {
        font-size: var(--fs-h2);
        margin-bottom: var(--space-xl);
      }
      
      .achievements-grid {
        display: grid;
        grid-template-columns: repeat(4, 1fr);
        gap: var(--space-xl);
      }
      
      .achievement-desc {
        font-size: 11px;
        color: var(--text-tertiary);
        margin-top: 2px;
      }
      
      @media (max-width: 1024px) {
        .stats-grid { grid-template-columns: repeat(2, 1fr); }
        .impact-bottom { grid-template-columns: 1fr; }
        .achievements-grid { grid-template-columns: repeat(2, 1fr); }
      }
      @media (max-width: 480px) {
        .stats-grid { grid-template-columns: 1fr; }
        .achievements-grid { grid-template-columns: repeat(2, 1fr); }
      }
    </style>
    
    <div class="container">
      <div class="impact-header reveal">
        <h1>Your Impact 🌟</h1>
        <p>See the difference you're making in the world</p>
      </div>
      
      <!-- Stats -->
      <div class="stats-grid">
        <div class="stat-card reveal reveal-delay-1">
          <div class="stat-card-icon" style="background: linear-gradient(135deg, var(--blue-muted), var(--lavender));">⏱️</div>
          <div class="stat-card-value" data-counter="156" data-suffix="h">0h</div>
          <div class="stat-card-label">Hours Volunteered</div>
        </div>
        <div class="stat-card reveal reveal-delay-2">
          <div class="stat-card-icon" style="background: linear-gradient(135deg, var(--green-soft), var(--blue-muted));">👥</div>
          <div class="stat-card-value" data-counter="340" data-suffix="+">0+</div>
          <div class="stat-card-label">People Helped</div>
        </div>
        <div class="stat-card reveal reveal-delay-3">
          <div class="stat-card-icon" style="background: linear-gradient(135deg, var(--clay-accent), var(--peach));">📋</div>
          <div class="stat-card-value" data-counter="28">0</div>
          <div class="stat-card-label">Projects Completed</div>
        </div>
        <div class="stat-card reveal reveal-delay-4">
          <div class="stat-card-icon" style="background: linear-gradient(135deg, var(--rose-soft), var(--clay-accent-light));">✨</div>
          <div class="stat-card-value" data-counter="12">0</div>
          <div class="stat-card-label">Skills Shared</div>
        </div>
      </div>
      
      <!-- Chart + Activity -->
      <div class="impact-bottom">
        <div class="chart-card reveal">
          <h3>Hours by Month</h3>
          <div class="chart-bar-container" style="padding-bottom: var(--space-2xl);">
            ${Wi.map(t=>`
              <div class="chart-bar" style="height: ${t.value/e*100}%; background: ${t.color};">
                <div class="chart-bar-label">${t.label}</div>
              </div>
            `).join(``)}
          </div>
        </div>
        
        <div class="activity-card reveal">
          <h3>Recent Activity</h3>
          ${Ui.map(e=>`
            <div class="activity-item">
              <div class="activity-icon">${e.icon}</div>
              <div class="activity-info">
                <h4>${e.title}</h4>
                <p>${e.org} • ${e.date}</p>
              </div>
              <div class="activity-hours">${e.hours}h</div>
            </div>
          `).join(``)}
        </div>
      </div>
      
      <!-- Achievements -->
      <div class="achievements-section reveal">
        <h2>Achievements</h2>
        <div class="achievements-grid">
          ${Hi.map((e,t)=>`
            <div class="achievement-badge reveal reveal-delay-${t%4+1}">
              <div class="achievement-badge-icon">${e.icon}</div>
              <div class="achievement-badge-label">${e.label}</div>
              <div class="achievement-desc">${e.desc}</div>
            </div>
          `).join(``)}
        </div>
      </div>
    </div>
  `,t}function Ki(){Bi()}var qi=[{quote:`Volunteering through VolunteerMatch changed my life. I found my true purpose in teaching underprivileged children. The platform made it incredibly easy to find the right opportunity.`,name:`Sarah Chen`,role:`Volunteer Teacher`,initials:`SC`,color:`var(--blue-muted)`},{quote:`The matching algorithm connected me with the perfect organization. I've been volunteering for 2 years now and couldn't be happier! Every Saturday morning feels meaningful.`,name:`James Wilson`,role:`Community Builder`,initials:`JW`,color:`var(--green-soft)`},{quote:`As an NGO director, this platform helped us find skilled volunteers we never could have reached otherwise. Our capacity has tripled since joining.`,name:`Priya Patel`,role:`NGO Director`,initials:`PP`,color:`var(--clay-accent)`},{quote:`I was looking for a way to use my coding skills for good. This platform matched me with a nonprofit that needed a website. Best project I've ever worked on.`,name:`Marcus Johnson`,role:`Web Developer`,initials:`MJ`,color:`var(--lavender)`},{quote:`The impact dashboard keeps me motivated. Seeing my hours stack up and the badges I've earned makes volunteering feel like a rewarding journey.`,name:`Emily Rodriguez`,role:`Healthcare Volunteer`,initials:`ER`,color:`var(--rose-soft)`},{quote:`I recommend this to everyone. Whether you have 2 hours or 20 hours a week, there's something for you. The flexibility is unmatched.`,name:`David Kim`,role:`Student Mentor`,initials:`DK`,color:`var(--peach)`},{quote:`Our animal shelter was struggling for help. Within a week of posting on VolunteerMatch, we had 15 new dedicated volunteers. This platform is a game changer.`,name:`Lisa Thompson`,role:`Shelter Manager`,initials:`LT`,color:`var(--green-soft)`},{quote:`The onboarding process was smooth and the skill matching is spot on. I was matched with an organization that perfectly aligned with my graphic design skills.`,name:`Ahmed Hassan`,role:`Creative Volunteer`,initials:`AH`,color:`var(--blue-muted)`},{quote:`Volunteering has become a family activity for us. My kids and I spend weekends at community gardens thanks to VolunteerMatch. It's brought us closer together.`,name:`Rachel Foster`,role:`Family Volunteer`,initials:`RF`,color:`var(--clay-accent)`}],Ji=[0,-1,1.5,-.5,1,-1.5,.5,-1,.8];function Yi(){let e=document.createElement(`div`);return e.className=`testimonials-page`,e.innerHTML=`
    <style>
      .testimonials-page {
        padding-top: calc(var(--nav-height) + var(--space-2xl));
        padding-bottom: var(--space-4xl);
      }
      
      .testimonials-header {
        text-align: center;
        margin-bottom: var(--space-3xl);
      }
      
      .testimonials-header h1 {
        font-size: var(--fs-h1);
        margin-bottom: var(--space-sm);
      }
      
      .testimonials-header p {
        color: var(--text-secondary);
        font-size: 1.1rem;
        max-width: 550px;
        margin: 0 auto;
      }
      
      .testimonials-grid {
        columns: 3;
        column-gap: var(--space-xl);
      }
      
      .testimonial-grid-item {
        break-inside: avoid;
        margin-bottom: var(--space-xl);
      }
      
      .testimonial-lg-quote {
        font-size: 1.05rem;
        line-height: 1.85;
      }
      
      .testimonial-avatar-pop {
        width: 56px;
        height: 56px;
        border-radius: 50%;
        display: flex;
        align-items: center;
        justify-content: center;
        font-family: var(--font-display);
        font-weight: 700;
        color: var(--text-inverse);
        font-size: 1.1rem;
        box-shadow: var(--shadow-lg);
        transform: translateY(-6px);
        transition: all var(--transition-base);
        flex-shrink: 0;
      }
      
      .testimonial-card:hover .testimonial-avatar-pop {
        transform: translateY(-10px) scale(1.12);
        box-shadow: var(--shadow-xl);
      }
      
      .testimonials-cta {
        text-align: center;
        margin-top: var(--space-3xl);
      }
      
      .testimonials-cta-card {
        background: var(--bg-card);
        border-radius: var(--radius-xl);
        box-shadow: var(--shadow-lg);
        padding: var(--space-3xl);
        max-width: 600px;
        margin: 0 auto;
      }
      
      .testimonials-cta-card h2 {
        font-size: var(--fs-h2);
        margin-bottom: var(--space-sm);
      }
      
      .testimonials-cta-card p {
        color: var(--text-secondary);
        margin-bottom: var(--space-xl);
      }
      
      @media (max-width: 1024px) {
        .testimonials-grid { columns: 2; }
      }
      @media (max-width: 768px) {
        .testimonials-grid { columns: 1; }
      }
    </style>
    
    <div class="container">
      <div class="testimonials-header reveal">
        <h1>Stories of Impact 💬</h1>
        <p>Real voices from volunteers and organizations who found their match</p>
      </div>
      
      <div class="testimonials-grid">
        ${qi.map((e,t)=>`
          <div class="testimonial-grid-item reveal reveal-delay-${t%4+1}">
            <div class="testimonial-card" style="transform: rotate(${Ji[t]}deg);">
              <div class="testimonial-card-quote testimonial-lg-quote">${e.quote}</div>
              <div class="testimonial-card-author">
                <div class="testimonial-avatar-pop" style="background: linear-gradient(135deg, ${e.color}, var(--bg-tertiary));">
                  ${e.initials}
                </div>
                <div class="testimonial-card-author-info">
                  <h4>${e.name}</h4>
                  <p>${e.role}</p>
                </div>
              </div>
            </div>
          </div>
        `).join(``)}
      </div>
      
      <div class="testimonials-cta reveal">
        <div class="testimonials-cta-card">
          <h2>Your Story Starts Here</h2>
          <p>Join thousands of people who have found purpose through volunteering.</p>
          <a href="#/login" class="clay-btn clay-btn-primary clay-btn-lg">Get Started Free →</a>
        </div>
      </div>
    </div>
  `,e}function Xi(){}var Zi=()=>{let e=document.createElement(`div`);return e.innerHTML=`
  <div class="calendar-page fade-in-up">
    <!-- Header -->
    <header class="calendar-header">
      <div class="calendar-controls clay-card-raised">
        <button class="icon-btn clay-btn" id="prev-month">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <path d="M15 18l-6-6 6-6"/>
          </svg>
        </button>
        <h2 id="current-month" class="month-title">April 2026</h2>
        <button class="icon-btn clay-btn" id="next-month">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <path d="M9 18l6-6-6-6"/>
          </svg>
        </button>
      </div>
      <button class="clay-btn btn-primary new-event-btn">+ Add Event</button>
    </header>

    <div class="calendar-layout">
      <!-- Main Calendar Grid -->
      <div class="calendar-main clay-card">
        <div class="weekdays">
          <span>Sun</span><span>Mon</span><span>Tue</span><span>Wed</span><span>Thu</span><span>Fri</span><span>Sat</span>
        </div>
        <div class="days-grid" id="days-grid">
          <!-- Days will be generated by JS -->
        </div>
      </div>

      <!-- Sidebar -->
      <aside class="calendar-sidebar clay-card-raised">
        <h3>Upcoming Shifts</h3>
        <div class="upcoming-events-list">
          <div class="event-card clay-card" style="animation-delay: 0.1s">
            <div class="event-date">
              <span class="month">Apr</span>
              <span class="day">12</span>
            </div>
            <div class="event-info">
              <h4>Community Health Workshop</h4>
              <p>9:00 AM - 1:00 PM</p>
            </div>
          </div>
          <div class="event-card clay-card" style="animation-delay: 0.2s">
            <div class="event-date">
              <span class="month">Apr</span>
              <span class="day">18</span>
            </div>
            <div class="event-info">
              <h4>Code Mentorship</h4>
              <p>2:00 PM - 5:00 PM</p>
            </div>
          </div>
        </div>
      </aside>
    </div>
  </div>
  `,e},Qi=()=>{let e=document.getElementById(`days-grid`);if(!e)return;let t={5:[{title:`Beach Cleanup`,color:`#B8D8BA`}],8:[{title:`Code Mentorship`,color:`#A8C5DA`}],12:[{title:`Health Workshop`,color:`#D4A574`}],18:[{title:`Code Mentorship`,color:`#A8C5DA`}],25:[{title:`Food Drive Prep`,color:`#C6A8D5`}]},n=``;for(let e=0;e<35;e++){let r=e-3+1,i=`day-cell clay-card-embossed`,a=``;if(r>0&&r<=30){r===12&&(i+=` today`);let e=``;t[r]&&(e=t[r].map(e=>`<div class="day-event float-hover" style="background: ${e.color}">${e.title}</div>`).join(``)),a=`
        <span class="day-number">${r}</span>
        <div class="day-events">${e}</div>
      `}else i+=` empty`;n+=`<div class="${i}">${a}</div>`}e.innerHTML=n},$i=()=>{let e=document.createElement(`div`);return e.innerHTML=`
  <div class="settings-page fade-in-up">
    <div class="settings-layout">
      <!-- Sidebar Navigation -->
      <aside class="settings-sidebar clay-card">
        <nav class="settings-nav">
          <a href="#/settings" class="nav-item active">
            <span class="icon">👤</span> Profile
          </a>
          <a href="#/settings" class="nav-item">
            <span class="icon">⚙️</span> Account
          </a>
          <a href="#/settings" class="nav-item">
            <span class="icon">🔔</span> Notifications
          </a>
          <a href="#/settings" class="nav-item">
            <span class="icon">🔒</span> Privacy
          </a>
        </nav>
      </aside>

      <!-- Main Content -->
      <div class="settings-main">
        <div class="settings-section clay-card-raised">
          <div class="section-header">
            <h2>Public Profile</h2>
            <p>Update your photo and personal details.</p>
          </div>

          <div class="profile-photo-edit">
            <div class="avatar-large clay-card-raised">
              <img src="https://i.pravatar.cc/150?u=jane" alt="Profile" />
            </div>
            <button class="clay-btn btn-secondary">Upload New</button>
            <button class="clay-btn btn-text">Remove</button>
          </div>

          <form class="settings-form clay-form">
            <div class="form-row">
              <div class="form-group">
                <label>First Name</label>
                <input type="text" class="clay-input" value="Jane" />
              </div>
              <div class="form-group">
                <label>Last Name</label>
                <input type="text" class="clay-input" value="Doe" />
              </div>
            </div>

            <div class="form-group">
              <label>Headline / Bio</label>
              <textarea class="clay-input" rows="3">Curious developer passionate about using tech for social good.</textarea>
            </div>

            <div class="form-group">
              <label>Location</label>
              <input type="text" class="clay-input" value="San Francisco, CA" />
            </div>
          </form>
        </div>

        <div class="settings-section clay-card-raised mt-4">
          <div class="section-header">
            <h2>Notifications</h2>
            <p>Choose what we notify you about.</p>
          </div>

          <div class="toggle-list">
            <div class="toggle-item">
              <div class="toggle-info">
                <h4>New Opportunity Matches</h4>
                <p>When an NGO posts a role matching your skills.</p>
              </div>
              <label class="clay-toggle">
                <input type="checkbox" checked />
                <span class="toggle-slider"></span>
              </label>
            </div>
            
            <div class="toggle-item">
              <div class="toggle-info">
                <h4>Shift Reminders</h4>
                <p>24h before your scheduled volunteer shift.</p>
              </div>
              <label class="clay-toggle">
                <input type="checkbox" checked />
                <span class="toggle-slider"></span>
              </label>
            </div>

            <div class="toggle-item">
              <div class="toggle-info">
                <h4>Weekly Impact Report</h4>
                <p>A summary of your stats and impact.</p>
              </div>
              <label class="clay-toggle">
                <input type="checkbox" />
                <span class="toggle-slider"></span>
              </label>
            </div>
          </div>
        </div>

        <div class="settings-actions">
          <button class="clay-btn btn-primary w-full">Save Changes</button>
        </div>
      </div>
    </div>
  </div>
  `,e},ea=()=>{let e=document.querySelectorAll(`.settings-nav .nav-item`);e.forEach(t=>{t.addEventListener(`click`,n=>{n.preventDefault(),e.forEach(e=>e.classList.remove(`active`)),t.classList.add(`active`)})})},ta=new n({"/":{render:ki,init:Ai,showNav:!0,redirectIfAuth:!0},"/login":{render:vi,init:yi,showNav:!1,redirectIfAuth:!0},"/profile":{render:Ci,init:wi,showNav:!1,protected:!0},"/dashboard":{render:Ii,init:Li,showNav:!0,protected:!0},"/opportunity":{render:Ri,init:zi,showNav:!0,protected:!0},"/impact":{render:Gi,init:Ki,showNav:!0,protected:!0},"/testimonials":{render:Yi,init:Xi,showNav:!0},"/calendar":{render:Zi,init:Qi,showNav:!0,protected:!0},"/settings":{render:$i,init:ea,showNav:!0,protected:!0}});ta.setNavModule(s);var na=!1;$.auth.onAuthStateChange(async(e,t)=>{let n=t?.user||null;if(n)try{let{data:e,error:t}=await $.from(`users`).select(`*`).eq(`id`,n.id).single();!t&&e?window.currentUser={...n,...e}:window.currentUser=n}catch(e){console.error(`Error fetching user profile`,e),window.currentUser=n}else window.currentUser=null;na?(e===`SIGNED_IN`||e===`SIGNED_OUT`)&&ta.navigate():(na=!0,ta.navigate())});