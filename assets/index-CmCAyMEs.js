(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const o of document.querySelectorAll('link[rel="modulepreload"]'))s(o);new MutationObserver(o=>{for(const a of o)if(a.type==="childList")for(const c of a.addedNodes)c.tagName==="LINK"&&c.rel==="modulepreload"&&s(c)}).observe(document,{childList:!0,subtree:!0});function n(o){const a={};return o.integrity&&(a.integrity=o.integrity),o.referrerPolicy&&(a.referrerPolicy=o.referrerPolicy),o.crossOrigin==="use-credentials"?a.credentials="include":o.crossOrigin==="anonymous"?a.credentials="omit":a.credentials="same-origin",a}function s(o){if(o.ep)return;o.ep=!0;const a=n(o);fetch(o.href,a)}})();const he=window.matchMedia("(max-width: 768px), (max-height: 500px) and (pointer: coarse)"),K=()=>he.matches;function Pe(){document.documentElement.classList.toggle("cb-narrow",he.matches)}Pe();he.addEventListener("change",()=>{Pe(),window.dispatchEvent(new CustomEvent("cb:narrowChanged"))});const B={};function H(e,t){B[e]=t}function Z(e){window.location.hash=e}function Ee(){var o,a;const e=window.location.hash.slice(1)||"/",t=e.match(/^\/domain\/([^?]+)/);if(t){(o=B["/domain/:id"])==null||o.call(B,{id:decodeURIComponent(t[1])});return}const[n,s]=e.split("?");(a=B[n])==null||a.call(B,Object.fromEntries(new URLSearchParams(s||"")))}function Ke(){window.addEventListener("hashchange",Ee),Ee()}const ce={en:{"app.title":"Zinets","app.tagline":"Learn Chinese characters the LEGO way","nav.about":"About","nav.settings":"Settings","home.subtitle":"Explore the Chinese character graph","home.filter.all":"All","home.filter.level":"Level","card.nodes":"nodes","card.edges":"edges","card.explore":"Explore Concept-Graph","card.read":"Read book","domain.back":"← Back","domain.openFullscreen":"Open fullscreen","about.title":"About Zinets","view.graph":"Graph","view.read":"Read","offline.download":"Download for offline ({lang})","offline.downloading":"Downloading…","offline.update":"Update offline copy ({lang})","offline.retry":"Retry download ({lang})","offline.incomplete":"Incomplete. Tap retry to continue.","offline.done":"Saved {date}","offline.hint":"Saves the graphs and pages in this language for reading without a network. Other languages are saved separately.","panel.no_page":"There is no page for this yet.",loading:"Loading…"}};let be=localStorage.getItem("cb-lang")||"en";function D(e,t){const n=(ce[be]||ce.en)[e]??ce.en[e]??e;return t?n.replace(/\{(\w+)\}/g,(s,o)=>o in t?t[o]:s):n}function Fe(e){be=e,localStorage.setItem("cb-lang",e)}function te(){return be}const fe=[{code:"en",label:"English *"},{code:"zh",label:"中文 (Chinese)"},{code:"es",label:"Español (Spanish)"},{code:"fr",label:"Français (French)"},{code:"de",label:"Deutsch (German)"},{code:"pt",label:"Português (Portuguese)"},{code:"ar",label:"العربية (Arabic)"},{code:"hi",label:"हिन्दी (Hindi)"},{code:"ja",label:"日本語 (Japanese)"},{code:"ko",label:"한국어 (Korean)"}];function We(){const e=document.createElement("select");e.className="cb-lang-picker",e.title="Content language";const t=te();return fe.forEach(({code:n,label:s})=>{const o=document.createElement("option");o.value=n,o.textContent=s,n===t&&(o.selected=!0),e.appendChild(o)}),e.addEventListener("change",()=>Fe(e.value)),e}const ge="cb_token",ye="cb_user";function ve(){return localStorage.getItem(ge)}function _e(e){localStorage.setItem(ge,e)}function qe(){localStorage.removeItem(ge)}function ze(){try{return JSON.parse(localStorage.getItem(ye)||"null")}catch{return null}}function we(e){localStorage.setItem(ye,JSON.stringify(e))}function Oe(){localStorage.removeItem(ye)}function Je(){const e=ve();return e?{"X-CB-Token":e}:{}}async function Ze(){const e=ve();if(!e)return null;try{const t=await fetch("/api/auth/me",{headers:{"X-CB-Token":e}});if(t.ok){const n=await t.json();return we(n),n}return qe(),Oe(),null}catch{return null}}function J({domainName:e=""}={}){const t=document.createElement("header");t.className="cb-header";const n=document.createElement("div");n.className="cb-header__top";const s=document.createElement("a");s.className="cb-header__logo",s.href="#/";const o=document.createElement("img");if(o.className="cb-header__logo-mark",o.src="/cb-zinets/brand/seal-zi-logo.png",o.alt="",s.appendChild(o),s.appendChild(document.createTextNode(D("app.title").replace(/^字\s*/,""))),n.appendChild(s),e){const m=document.createElement("span");m.className="cb-header__sep",m.textContent="›",n.appendChild(m);const l=document.createElement("span");l.className="cb-header__domain",l.textContent=e,n.appendChild(l)}const a=document.createElement("span");a.className="cb-header__spacer",n.appendChild(a);const c=document.createElement("nav");c.className="cb-header__nav",c.innerHTML=`<a href="#/graph" class="cb-author-only">Graph</a> <a href="#/resources">Resources</a> <a href="#/settings" class="cb-author-only">${D("nav.settings")}</a> <a href="#/about">About</a>`,n.appendChild(c),n.appendChild(We());const i=ze();if(i){const m=document.createElement("span");m.className="cb-header__user",m.textContent=`${i.username} (${i.role})`,n.appendChild(m);const l=document.createElement("button");l.className="cb-btn",l.style.cssText="padding:4px 10px;font-size:.8rem;margin-left:8px",l.textContent="Logout",l.addEventListener("click",async()=>{const r=ve();if(r)try{await fetch("/api/auth/logout",{method:"POST",headers:{"X-CB-Token":r}})}catch{}qe(),Oe(),window.location.hash="/login"}),n.appendChild(l)}return t.appendChild(n),t}let Y=null;function xe(e,t,n,s){if(e.includes(s))return!0;const o=s.toLowerCase();return!!(t&&t.includes(o)||n&&n.includes(o))}async function Re(){try{const e=await fetch("/cb-zinets/domains/catalog.json",{cache:"no-cache"});if(!e.ok)throw new Error(`Failed to load catalog: ${e.status}`);return Y=await e.json(),Y}catch(e){if(Y)return Y;throw e}}function Ve(e,t,n){return`output/${e}.${t}/${n}/html`}function oe(e){var s;const t=e.split("/");if(t.length<4)return null;const n=(s=t[1])==null?void 0:s.match(/^([^.]+)\.(.+)$/);return n?{level:n[1],language:n[2],model:t[2]}:null}function V(e,t,n,s){return`concepts/${e}.${t}/${n}/concept_${s}.html`}function He(e,t,n,s){const o=s.startsWith("phrase_")?s:`book_${s}`;return`output/${e}.${t}/${n}/html/${o}.html`}const X="/cb-zinets/",Xe=`cb-content:${X}`,je=e=>`cb-offline:${X}:${e}`,Qe=6,pe=new Set,R={running:!1,finished:0,total:0,failed:!1,lang:""},Ye=()=>"serviceWorker"in navigator&&"caches"in window;function et(){"serviceWorker"in navigator&&navigator.serviceWorker.register(`${X}sw.js`).catch(e=>console.warn("Service worker:",e))}function Be(e){try{return JSON.parse(localStorage.getItem(je(e)))||{}}catch{return{}}}function Se(e,t){try{localStorage.setItem(je(e),JSON.stringify(t))}catch{}}function tt(e){return pe.add(e),()=>pe.delete(e)}const ie=()=>pe.forEach(e=>e());function nt(e,t){const n=new Set,s=a=>a.split("/").map(encodeURIComponent).join("/"),o=a=>n.add(new URL(`${X}${s(a)}`,location.href).href);for(const a of e){a.has_navigator&&o(`domains/${a.id}/output/graph.html`);for(const c of[...a.generated_concepts||[],...a.books||[]]){const i=c.file&&oe(c.file);if(!i||i.language!==t||i.model==="default")continue;const m=c.file.split("/").pop();m.startsWith("concept_")?o(V(i.level,i.language,i.model,decodeURIComponent(m.replace(/^concept_/,"").replace(/\.html$/,"")))):o(`domains/${a.id}/${c.file}`)}}return n}async function Le(e){const t=await fetch(e,{cache:"no-cache",headers:{"x-cb-download":"1"}});if(t.status===404)return null;if(!t.ok)throw new Error(`${t.status} ${e}`);return t}async function Te(e,t,n,s){await e.put(t,new Response(await n.blob(),{headers:{"content-type":n.headers.get("content-type")||"text/html","x-cb-run":s}}))}async function at(e){var s,o;if(R.running)return;const t=Be(e),n=t.run||String(Date.now());Se(e,{...t,run:n}),Object.assign(R,{running:!0,finished:0,total:0,failed:!1,lang:e}),ie();try{(o=(s=navigator.storage)==null?void 0:s.persist)==null||o.call(s).catch(()=>{});const a=await caches.open(Xe),c=new URL(`${X}domains/catalog.json`,location.href).href,i=await Le(c),m=await i.clone().json(),l=nt(m,e);R.total=l.size;const r=[...l],h=async()=>{for(;r.length&&!R.failed;){const p=r.shift();try{const f=await a.match(p);if((f==null?void 0:f.headers.get("x-cb-run"))!==n){const u=await Le(p);u&&await Te(a,p,u,n)}R.finished++}catch{R.failed=!0}ie()}};await Promise.all(Array.from({length:Qe},h)),R.failed||(await Te(a,c,i,n),Se(e,{done:new Date().toISOString()}))}catch{R.failed=!0}R.running=!1,ie()}function ot(){const e=document.createElement("div");e.className="cb-home-tools cb-narrow-only";const t=document.createElement("button");t.type="button",t.className="cb-btn cb-home-tools__download",t.addEventListener("click",()=>at(te()));const n=document.createElement("span");n.className="cb-home-tools__status",n.setAttribute("role","status");const s=document.createElement("p");s.className="cb-home-tools__hint",s.textContent=D("offline.hint"),Ye()&&e.append(t,n,s);function o(){var f;const c=te(),i=((f=fe.find(u=>u.code===c))==null?void 0:f.label.replace(/\s*\*$/,""))||c,{run:m,done:l}=Be(c),{running:r,finished:h,total:p}=R;t.disabled=r,t.textContent=D(r?"offline.downloading":m?"offline.retry":l?"offline.update":"offline.download",{lang:i}),n.textContent=r?`${h} / ${p||"…"}`:m?D("offline.incomplete"):l?D("offline.done",{date:new Date(l).toLocaleString(c,{dateStyle:"medium",timeStyle:"short"})}):""}o(),window.addEventListener("storage",o),document.addEventListener("change",c=>{var i;e.isConnected&&((i=c.target.classList)!=null&&i.contains("cb-lang-picker"))&&o()});const a=tt(()=>e.isConnected?o():a());return e}function st(e){return e.name.startsWith("phrase_")}function Ge(e){return[...e].length===1}function ct(e){const t=new Map;for(const n of e){const s=new Set;for(const o of n.generated_concepts||[]){if(st(o)||!Ge(o.name)||s.has(o.name))continue;s.add(o.name);let a=t.get(o.name);a||(a={char:o.name,count:0,domain:n.id,file:o.file,pinyin:o.pinyin},t.set(o.name,a)),a.count+=1}}return[...t.values()].sort((n,s)=>s.count-n.count||n.char.localeCompare(s.char,"zh"))}async function it(e){try{const t=await fetch("/api/browse/concepts");if(!t.ok)throw new Error;const{concepts:n}=await t.json();return n.filter(s=>!e.has(s.char)).map(s=>({char:s.char,count:0,domain:"",file:s.file,pinyin:null}))}catch{return[]}}function lt(e){return e>=5?"cb-concept-tile--hot":e>=2?"cb-concept-tile--warm":""}function Ne(e,t,n){const s=n.trim(),o=s?t.filter(a=>xe(a.name,a.pinyin,a.pinyin_initials,s)):t;e.innerHTML=o.length?"":'<div class="cb-home-empty">No phrases match.</div>',o.forEach(a=>{const c=document.createElement("a");c.className="cb-home-link",c.href="#",c.textContent=a.name,c.addEventListener("click",i=>{i.preventDefault(),Z(`/domain/${encodeURIComponent(a.id)}`)}),e.appendChild(c)})}function $e(e,t,n){const s=n.trim(),o=s?t.filter(a=>xe(a.char,a.pinyin,null,s)):t;e.innerHTML=o.length?"":'<div class="cb-home-empty">No concepts match.</div>',o.forEach(a=>{const c=document.createElement("button");c.className=`cb-concept-tile ${lt(a.count)}`.trim(),c.title=a.count===0?`${a.char} — standalone concept (no phrase yet)`:`${a.char} — appears in ${a.count} phrase${a.count===1?"":"s"}`;const i=a.count===0?"":`<span class="cb-concept-tile__badge">${a.count}</span>`;c.innerHTML=`<span class="cb-concept-tile__char">${a.char}</span>${i}`,c.addEventListener("click",()=>Z(`/book?domain=${encodeURIComponent(a.domain)}&file=${encodeURIComponent(a.file)}`)),e.appendChild(c)})}function rt(e){e.innerHTML="",e._renderKey=Symbol();const t=e._renderKey;e.appendChild(J()),e.appendChild(ot());const n=document.createElement("main");n.className="cb-home cb-phrase-home",n.innerHTML=`
    <div class="cb-welcome" style="margin:0 auto 20px">
      <p style="text-align:center;color:#1e40af;font-weight:500">Explore Chinese characters and phrases through concept graphs<br>Understand structure and semantics with AI-generated explanations in multiple languages</p>
    </div>
    <div class="cb-phrase-input-wrap">
      <div class="cb-phrase-input-row">
        <input
          id="cb-phrase-input"
          class="cb-phrase-input cb-author-only"
          type="text"
          placeholder="例如：不见不散"
          value=""
          autocomplete="off"
        />
        <button id="cb-phrase-btn" class="cb-phrase-btn cb-author-only">Build Concept Graph</button>
        <input id="cb-home-search" class="cb-home-search cb-home-search--inline" type="text" placeholder="Search phrases or pinyin…" autocomplete="off" />
      </div>
      <div id="cb-phrase-error" class="cb-phrase-error" style="display:none"></div>
    </div>
    <div class="cb-home-sections">
      <section class="cb-home-section">
        <div class="cb-home-section__header">
          <h2 class="cb-home-section__title">Phrases <span id="cb-phrase-count" class="cb-home-section__count"></span></h2>
        </div>
        <div id="cb-phrase-list" class="cb-phrase-list"><div class="cb-home-empty">Loading…</div></div>
      </section>
      <section class="cb-home-section">
        <div class="cb-home-section__header">
          <h2 class="cb-home-section__title">Concepts <span id="cb-concept-count" class="cb-home-section__count"></span></h2>
        </div>
        <p class="cb-home-section__hint">Sorted by how many phrases each character unlocks — learn the high-count ones first.</p>
        <div id="cb-concept-grid" class="cb-concept-grid"><div class="cb-home-empty">Loading…</div></div>
      </section>
    </div>
  `,e.appendChild(n);const s=document.createElement("footer");s.className="cb-home-footer",s.innerHTML='<p class="cb-welcome__license">Powered by <a href="https://github.com/digital-duck/SPL.py" target="_blank" rel="noopener">SPL</a> · Open source · <a href="https://www.apache.org/licenses/LICENSE-2.0" target="_blank" rel="noopener">Apache 2.0</a></p>',e.appendChild(s);const o=n.querySelector("#cb-phrase-input");K()||o.focus();const a=n.querySelector("#cb-phrase-btn"),c=n.querySelector("#cb-phrase-error"),i=n.querySelector("#cb-phrase-list"),m=n.querySelector("#cb-concept-grid"),l=n.querySelector("#cb-home-search"),r=n.querySelector("#cb-phrase-count"),h=n.querySelector("#cb-concept-count");Re().then(async f=>{if(e._renderKey!==t)return;const u=f.filter(C=>!Ge(C.name||C.id)).map(C=>({id:C.id,name:C.name||C.id,pinyin:C.pinyin,pinyin_initials:C.pinyin_initials})).sort((C,A)=>C.name.localeCompare(A.name,"zh")),N=ct(f),L=await it(new Set(N.map(C=>C.char)));e._renderKey===t&&(N.push(...L.sort((C,A)=>C.char.localeCompare(A.char,"zh"))),r.textContent=`(${u.length})`,h.textContent=`(${N.length})`,Ne(i,u,""),$e(m,N,""),l.addEventListener("input",()=>{Ne(i,u,l.value),$e(m,N,l.value)}))}).catch(()=>{e._renderKey===t&&(i.innerHTML='<div class="cb-home-empty">Failed to load phrases.</div>',m.innerHTML='<div class="cb-home-empty">Failed to load concepts.</div>')});async function p(){const f=o.value.trim()||l.value.trim();if(f){a.disabled=!0,a.textContent="生成中…",c.style.display="none";try{const u=await fetch("/api/phrase/graph",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({phrase:f})});if(!u.ok){const L=await u.text();throw new Error(L)}const{domain_id:N}=await u.json();Z(`/domain/${encodeURIComponent(N)}`)}catch(u){c.textContent=`错误：${u.message}`,c.style.display="block",a.disabled=!1,a.textContent="构建图"}}}a.addEventListener("click",p),o.addEventListener("keydown",f=>{f.key==="Enter"&&p()})}const G=new Map;function De(){G.clear()}function dt(e){for(const t of e)G.set(t,!0)}async function le(e){if(G.has(e))return G.get(e);try{const t=await fetch(e,{headers:{Range:"bytes=0-511"}});if(!t.ok&&t.status!==206)return G.set(e,!1),!1;const s=!(await t.text()).includes('id="app"');return G.set(e,s),s}catch{return G.set(e,!1),!1}}function pt(e,{level:t="intro",lang:n="en"}={}){const{id:s,books:o=[],generated_concepts:a=[]}=e;dt(o.filter(b=>b.file).map(b=>`/cb-zinets/domains/${s}/${b.file}`));const c=new Map;a.forEach(b=>{b.name&&b.pinyin&&!c.has(b.name)&&c.set(b.name,b.pinyin.toLowerCase())});const i=document.createElement("div");i.className="cb-graph-viewer";const m=document.createElement("div");m.className="cb-graph-topbar";const l=document.createElement("div");l.className="cb-graph-topbar__search";const r=document.createElement("input");r.type="text",r.placeholder="Search character or pinyin…",r.className="cb-graph-topbar__input";const h=document.createElement("button");h.type="button",h.textContent="Search",h.className="cb-btn cb-graph-topbar__search-btn",l.append(r,h);const p=document.createElement("div");p.className="cb-graph-topbar__view-controls";const f=document.createElement("button");f.type="button",f.textContent="Zoom −",f.title="Zoom out",f.className="cb-btn cb-graph-topbar__zoom";const u=document.createElement("button");u.type="button",u.textContent="Zoom +",u.title="Zoom in",u.className="cb-btn cb-graph-topbar__zoom";const N=document.createElement("button");N.type="button",N.textContent="Re-Center",N.className="cb-btn cb-graph-topbar__recenter",p.append(f,u,N),m.append(l,p),i.appendChild(m);const L=document.createElement("iframe");L.className="cb-graph-viewer__frame";const C=localStorage.getItem("cb_graph_layout")||"compact";L.src=`/cb-zinets/domains/${s}/output/graph.html?layout=${C}`,L.title=`${s} concept graph`,L.setAttribute("allowfullscreen","");function A(){var E,v,g,T;const b=r.value.trim().toLowerCase();if(!b)return;const d=L.contentWindow,_=(((E=d==null?void 0:d.__cb_RAW)==null?void 0:E.nodes)||[]).find(S=>{var I;return S.label.toLowerCase().includes(b)||S.id.toLowerCase().includes(b)||((I=c.get(S.id))==null?void 0:I.includes(b))});r.classList.remove("cb-graph-topbar__input--notfound"),_?((v=d.selectNode)==null||v.call(d,_.id),(T=(g=d.__cb_network)==null?void 0:g.focus)==null||T.call(g,_.id,{scale:1,animation:{duration:400,easingFunction:"easeInOutQuad"}})):(r.classList.add("cb-graph-topbar__input--notfound"),setTimeout(()=>r.classList.remove("cb-graph-topbar__input--notfound"),1200))}h.addEventListener("click",A),r.addEventListener("keydown",b=>{b.key==="Enter"&&(b.preventDefault(),A())}),N.addEventListener("click",()=>{var b,d;try{K()?Me(L.contentWindow):(d=(b=L.contentWindow)==null?void 0:b.reCenterGraph)==null||d.call(b)}catch{}});const M=.1,z=4;function P(b){var d;try{const y=(d=L.contentWindow)==null?void 0:d.__cb_network;if(!y)return;const _=Math.min(z,Math.max(M,y.getScale()*b));y.moveTo({scale:_,animation:{duration:150,easingFunction:"easeInOutQuad"}})}catch{}}u.addEventListener("click",()=>P(1.25)),f.addEventListener("click",()=>P(.8));let q=null;function k(){try{const b=L.contentWindow,d=b==null?void 0:b.__cb_network;if(!d)return;const y=K();b.document.documentElement.classList.toggle("cb-narrow",y),y?(q??(q=d.getPositions()),d.redraw(),mt(d,q),Me(b)):q&&(Object.entries(q).forEach(([_,{x:E,y:v}])=>d.moveNode(_,E,v)),q=null,d.setSize("100%","100%"),d.fit({animation:!1}))}catch{}}return window.addEventListener("cb:narrowChanged",k),L.addEventListener("load",()=>{var b;try{const d=L.contentWindow;if(!d)return;d.eval("window.__cb_RAW = RAW; window.__cb_nodeIndex = nodeIndex; window.__cb_network = network");const y=(((b=d.__cb_RAW)==null?void 0:b.nodes)||[]).map(E=>({id:E.id,label:E.label,kind:E.kind,tier:E.tier??0}));window.dispatchEvent(new CustomEvent("cb:graphLoaded",{detail:{concepts:y}}));const _=d.handleSelect;d.handleSelect=function(E){var g;_.call(d,E);const v=(g=d.__cb_nodeIndex)==null?void 0:g[E];v&&window.dispatchEvent(new CustomEvent("cb:nodeSelected",{detail:{nodeId:E,node:v}}))},bt(L.contentDocument),d.__cb_network.once("afterDrawing",k),d.__cb_network.redraw(),C==="hierarchical"&&d.network&&d.eval(`
          network.setOptions({ layout: { hierarchical: {
            enabled: true, direction: 'UD', sortMethod: 'directed',
            levelSeparation: 120, nodeSpacing: 180
          }}});
          network.fit({ animation: false });
        `)}catch{}}),i.appendChild(L),i.selectNode=b=>{var d,y;try{(y=(d=L.contentWindow)==null?void 0:d.selectNode)==null||y.call(d,b)}catch{}},i.getPath=b=>{var d;try{const y=L.contentWindow,_=(d=y==null?void 0:y.__cb_nodeIndex)==null?void 0:d[b];if(!_)return null;const v=(y.getAncestors?[...y.getAncestors(b)]:[]).map(g=>y.__cb_nodeIndex[g]).filter(Boolean);return{nodeId:b,node:_,path:v}}catch{return null}},i}const ut=3;function mt(e,t){const n=new Map;Object.entries(t).forEach(([a,{x:c,y:i}])=>n.set(i,[...n.get(i)||[],{id:a,x:c}]));const s=14;let o=0;[...n.keys()].sort((a,c)=>a-c).forEach(a=>{const c=n.get(a).sort((m,l)=>m.x-l.x).map(({id:m})=>{const l=e.getBoundingBox(m);return{id:m,w:l.right-l.left,h:l.bottom-l.top}}),i=Math.ceil(c.length/ut);for(let m=0;m<i;m++){const l=c.splice(0,Math.ceil(c.length/(i-m))),r=Math.max(...l.map(p=>p.h));let h=-(l.reduce((p,f)=>p+f.w,0)+s*(l.length-1))/2;l.forEach(p=>{e.moveNode(p.id,h+p.w/2,o+r/2),h+=p.w+s}),o+=r+24}o+=12})}const ht=.8;function Me(e){const t=e==null?void 0:e.__cb_network,n=e==null?void 0:e.document.getElementById("graph-container");if(!t||!n)return;t.setSize("100%","100%"),t.redraw();const s=e.__cb_RAW.nodes.map(p=>t.getBoundingBox(p.id)),o=Math.min(...s.map(p=>p.left))-8,a=Math.max(...s.map(p=>p.right))+8,c=Math.min(...s.map(p=>p.top))-8,i=Math.max(...s.map(p=>p.bottom))+8,m=n.clientWidth/(a-o),l=n.clientHeight/(i-c),r=Math.min(m,Math.max(l,ht),1.2),h=l>=r?(c+i)/2:c+n.clientHeight/2/r;t.moveTo({position:{x:(o+a)/2,y:h},scale:r,animation:!1})}function bt(e){if(e.querySelector("#cb-ide-layout"))return;const t=e.createElement("style");t.id="cb-ide-layout",t.textContent=`
    #path-sidebar, #explain-panel, .graph-recenter-btn { display: none !important; }
    .app {
      display: flex !important;
      flex-direction: column !important;
      height: 100vh !important;
    }
    #graph-panel { flex: 0 0 80%; min-height: 0; border-bottom: none !important; }
    #notes-sidebar {
      flex: 1;
      min-height: 0;
      width: 100% !important;
      border-left: none !important;
      border-top: 1px solid rgba(0,0,0,0.12) !important;
      overflow-y: auto !important;
      display: flex;
      flex-direction: column;
    }
    /* One-line entry — leaves more room for the notes history list below,
       instead of the default fixed 100px textarea. */
    #notes-textarea {
      flex: 0 0 auto !important;
      height: 32px !important;
      padding: 6px 12px !important;
    }
    .cb-notes-gutter {
      height: 6px; flex-shrink: 0; cursor: row-resize;
      background: rgba(0,0,0,0.1); touch-action: none;
      transition: background 0.15s;
    }
    .cb-notes-gutter:hover, .cb-notes-gutter:active { background: #60a5fa; }
    /* Phone layout: the graph gets the full height (set by _arrange()). */
    .cb-narrow #notes-sidebar, .cb-narrow .cb-notes-gutter { display: none !important; }
    .cb-narrow #graph-panel { flex: 1 1 100% !important; }
  `,e.head.appendChild(t);const n=e.querySelector("#graph-panel"),s=e.querySelector("#notes-sidebar"),o=e.querySelector(".app");if(n&&s&&o&&!e.querySelector(".cb-notes-gutter")){const a=e.createElement("div");a.className="cb-notes-gutter",a.title="Drag to resize",n.insertAdjacentElement("afterend",a),ft(a,n,o)}}function ft(e,t,n){e.addEventListener("pointerdown",a=>{a.preventDefault(),e.setPointerCapture(a.pointerId);const c=m=>{const l=n.getBoundingClientRect(),r=Math.min(.92,Math.max(.3,(m.clientY-l.top)/l.height));t.style.flex=`0 0 ${(r*100).toFixed(2)}%`},i=m=>{e.releasePointerCapture(m.pointerId),e.removeEventListener("pointermove",c),e.removeEventListener("pointerup",i),e.removeEventListener("pointercancel",i)};e.addEventListener("pointermove",c),e.addEventListener("pointerup",i),e.addEventListener("pointercancel",i)})}function ue(e){const t=oe(e);if(t)return{level:t.level,lang:t.language};const n=e.match(/output\/([^.]+)\.([^/]+)\//);return n?{level:n[1],lang:n[2]}:{level:"college",lang:"en"}}function me(e){var t;return((t=oe(e))==null?void 0:t.model)??""}function U(e){return e.replace(/^.*\//,"")}function ne(e){return decodeURIComponent(U(e).replace(/^concept_/,"").replace(/\.html$/,""))}function Ie(e,t,n,s,o){const a=U(t),c=o?Ve(n,s,o):`output/${n}.${s}/html`;return`/cb-zinets/domains/${e}/${c}/${a}`}function Ae(e,t,n,s){const o=decodeURIComponent(e).replace(/^(?:concept|book)_/,"").replace(/_/g," ").replace(/\.html$/,"");return`<!DOCTYPE html><html><body style="font-family:system-ui,sans-serif;padding:48px 40px;color:#374151;background:#fafafa;min-height:100vh">
    <h2 style="color:#1e3a5f;margin:0 0 16px;font-size:1.3rem">Content Not Available</h2>
    <p style="margin:0 0 12px;font-size:0.9rem;color:#6b7280">No page exists for this combination:</p>
    <div style="background:#fff;border:1px solid #e0e3e8;border-radius:8px;padding:16px 20px;margin-bottom:24px;display:inline-block">
      <div style="margin-bottom:6px"><span style="font-weight:600;color:#374151;min-width:80px;display:inline-block">Model:</span><span style="color:#2563eb">${t||"default"}</span></div>
      <div style="margin-bottom:6px"><span style="font-weight:600;color:#374151;min-width:80px;display:inline-block">Level:</span><span style="color:#2563eb">${s}</span></div>
      <div><span style="font-weight:600;color:#374151;min-width:80px;display:inline-block">Language:</span><span style="color:#2563eb">${n}</span></div>
    </div>
    <p style="color:#6b7280;font-size:0.88rem;line-height:1.6">Please generate the concept book for <strong style="color:#1e3a5f">${o}</strong> first — use the Generate bar above.</p>
  </body></html>`}const gt=["sonnet","gemma4","gemma3","gemma4_27b"];async function yt(e,t,n,s,o){const a=U(t);if(e){const c=a.startsWith("phrase_")?[t,t.replace(/[^/]+$/,`book_${a}`)]:[t];for(const i of c){const m=Ie(e,i,n,s,o);if(await le(m))return m;if(!a.startsWith("concept_"))for(const l of gt){if(l===o)continue;const r=Ie(e,i,n,s,l);if(await le(r))return r}}}if(o&&a.startsWith("concept_")){const c=ne(a),i=`/cb-zinets/${V(n,s,o,c)}`;if(await le(i))return i}return null}function vt(e){try{const t=e.contentDocument;if(!t)return;const n=t.createElement("style");n.textContent=`
      nav.toc{display:none!important}
      .page{display:block!important;max-width:780px!important;margin:0 auto!important;padding:40px 32px!important;width:auto!important}
      .page main,article,.content,main{padding:0!important;max-width:none!important}
      h1.book-title{font-size:1.45rem!important;margin:0 0 12px!important}
      .subtitle{margin-bottom:24px!important}
      .cb-narrow .page{padding:20px 16px!important}
      .cb-narrow body{overflow-wrap:break-word}
      .cb-narrow table,.cb-narrow pre{display:block;max-width:100%;overflow-x:auto}
      .cb-narrow mjx-container{max-width:100%;overflow-x:auto;overflow-y:hidden}
    `,t.head.appendChild(n),t.documentElement.classList.toggle("cb-narrow",K());const s=c=>((c==null?void 0:c.textContent)||"").replace(/[^\p{L}\p{N}]/gu,"").toLowerCase(),o=[...t.querySelectorAll("h1.book-title, h2")],a=o.find(c=>c.matches("h1.book-title"));a&&o.forEach(c=>{c!==a&&s(c)&&s(c)===s(a)&&(c.style.display="none")})}catch{}}function _t(e,t,n){const s="font-family:system-ui,sans-serif",o=document.createElement("div");o.style.cssText="margin-top:14px;padding-top:12px;border-top:1px solid var(--color-border,#e0e3e8)";const a=document.createElement("div");a.style.cssText=`font-size:.72rem;letter-spacing:.08em;text-transform:uppercase;color:#6b7280;margin-bottom:8px;${s};font-weight:700`,a.textContent="💬 Reviewer Chat",o.appendChild(a);const c=document.createElement("div");c.style.cssText="max-height:220px;overflow-y:auto;margin-bottom:8px;display:flex;flex-direction:column;gap:6px";function i(){c.innerHTML="",t.forEach(({role:p,text:f})=>{const u=document.createElement("div"),N=p==="user";u.style.cssText=[`font-size:.8rem;line-height:1.4;${s}`,"padding:6px 8px;border-radius:6px;word-break:break-word;white-space:pre-wrap",N?"background:#dbeafe;color:#1e3a5f;align-self:flex-end;text-align:right":"background:#f0f2f5;color:#374151;align-self:flex-start"].join(";"),u.textContent=f,c.appendChild(u)}),c.scrollTop=c.scrollHeight}i(),o.appendChild(c);const m=document.createElement("div");m.style.cssText="display:flex;flex-direction:column;gap:6px";const l=document.createElement("textarea");l.rows=4,l.placeholder="Ask about this concept…",l.style.cssText=[`width:100%;box-sizing:border-box;resize:vertical;${s};font-size:.8rem`,"border:1px solid #d1d5db;border-radius:5px","background:#fff;color:#374151","padding:5px 7px;outline:none"].join(";");const r=document.createElement("button");r.textContent="Send",r.style.cssText=[`${s};font-size:.75rem;font-weight:600;align-self:flex-end`,"padding:5px 14px;border:none;border-radius:5px","background:#3b82f6;color:#fff;cursor:pointer;white-space:nowrap"].join(";");async function h(){const p=l.value.trim();if(!p||r.disabled)return;l.value="",r.disabled=!0,r.textContent="…";let f="";try{const u=e.contentDocument,N=(u==null?void 0:u.querySelector("main"))||(u==null?void 0:u.body);N&&(f=(N.innerText||"").slice(0,3e3))}catch{}await n(p,f,i),r.disabled=!1,r.textContent="Send",i()}return r.addEventListener("click",h),l.addEventListener("keydown",p=>{p.key==="Enter"&&!p.shiftKey&&(p.preventDefault(),h())}),m.appendChild(l),m.appendChild(r),o.appendChild(m),o}function wt(e,t,{tocItems:n,isAdmin:s=!1,chatHistory:o=[],onChatSend:a=null,onConceptClick:c}){if(e.innerHTML="",!n||!n.length){e.innerHTML='<p class="cb-panel__hint">No concepts found on this path.</p>';return}const i=document.createElement("ul");i.className="cb-ide-toc__list",n.forEach(({href:m,label:l,isTarget:r})=>{const h=document.createElement("li"),p=document.createElement("a");p.href="#",p.textContent=l,r&&(p.className="cb-ide-toc__current"),p.addEventListener("click",f=>{f.preventDefault(),c(m)}),h.appendChild(p),i.appendChild(h)}),e.appendChild(i),s&&a&&e.appendChild(_t(t,o,a))}const xt={application:"🌸",primitive:"🌱"};function Ct(e,t,{embedded:n=!1,graphViewer:s=null,onNodeChange:o=null}={}){var b;const{domain:a,file:c}=t||{};e.innerHTML="",e._renderKey=Symbol(),e.style.cssText="",e.className=n?"cb-book-embed":"cb-book-page",n||e.appendChild(J());const i=document.createElement("div");i.className="cb-ide-body",e.appendChild(i);const m=kt();i.appendChild(m);const l=document.createElement("div");l.className="cb-ide-content",i.appendChild(l);const r=ue(c||"");let h=c,p=null,f=null;const u={level:r.level,lang:r.lang,model:me(c||"")},N=((b=ze())==null?void 0:b.role)==="admin",L=[];async function C(d,y,_){L.push({role:"user",text:d}),_();try{const E=y?`You are a reviewer assistant for Chinese character concept books.

Current concept page content:
${y}

Help the reviewer understand, critique, and improve the content.`:"You are a reviewer assistant for Chinese character concept books.",v=await fetch("/api/chat",{method:"POST",headers:{"Content-Type":"application/json",...Je()},body:JSON.stringify({message:d,system:E,history:L.slice(0,-1).map(T=>({role:T.role,text:T.text}))})}),g=await v.json();L.push({role:"assistant",text:v.ok?g.response:`Error: ${g.detail||v.status}`})}catch(E){L.push({role:"assistant",text:`Error: ${E.message}`})}}function A(){if(!s||!p)return null;const d=s.getPath(p),y=[...(d==null?void 0:d.path)||[],f].filter(Boolean),_=new Set,E=y.filter(g=>!_.has(g.id)&&_.add(g.id)).sort((g,T)=>g.label.localeCompare(T.label)),v=ne(U(h||""));return E.map(g=>{const T=xt[g.kind];return{href:U(V(u.level,u.lang,u.model||"gemma4",g.id)),label:T?`${T} ${g.label}`:g.label,isTarget:g.id===v}})}function M(){l.innerHTML="",m.tocSection.innerHTML='<p class="cb-panel__hint">Loading…</p>';const d=document.createElement("iframe");d.className="cb-ide-content__frame",l.appendChild(d);let y=!1,_=0;d.addEventListener("load",()=>{var v;if(!y){try{if((v=d.contentDocument)!=null&&v.querySelector("#app")){y=!0,d.removeAttribute("src"),d.srcdoc=Ae(U(h),u.model,u.lang,u.level);return}}catch{}vt(d),wt(m.tocSection,d,{isAdmin:N,chatHistory:L,onChatSend:C,tocItems:A(),onConceptClick:g=>{g&&(h=h.replace(/[^/]+\.html$/,g),o&&o(ne(g)),E())}})}});function E(){const v=++_;yt(a,h,u.level,u.lang,u.model).then(g=>{v===_&&(y=!g,g?d.src=g:(d.removeAttribute("src"),d.srcdoc=Ae(U(h),u.model,u.lang,u.level)))})}E()}function z(d){if(!d)return;h=d;const y=ue(d);u.level=y.level,u.lang=y.lang;const _=me(d);_&&(u.model=_),M()}function P(d,y){p=d,f=y}function q({model:d,lang:y}={}){d!==void 0&&(u.model=d),y!==void 0&&(u.lang=y),h&&M()}function k(){De(),h&&M()}return c?M():n&&(l.innerHTML='<p class="cb-panel__hint">Click any node in the graph to see its content.</p>'),{openFile:z,setAnchor:P,setViewParams:q,refresh:k}}function kt(){const e=document.createElement("nav");e.className="cb-ide-toc";const t=document.createElement("div");return t.className="cb-ide-toc__section",t.innerHTML='<p class="cb-panel__hint">Select a node in the graph to see its contents.</p>',e.appendChild(t),e.tocSection=t,e}function Et(e){return/^phrase_/.test(e)||[...e].length>1?"book":"concept"}const St=[{value:"gemma3",label:"gemma3 — local (Ollama)"},{value:"gemma4",label:"gemma4 — local (Ollama)"},{value:"sonnet",label:"sonnet — default (Claude API)"}];function Lt(e,t,{level:n="intro",lang:s="en",onDone:o,onViewChange:a,onRefresh:c,models:i=null,languages:m=null}={}){const l=document.createElement("div");l.className="cb-gen-bar cb-gen-bar__row";const r=document.createElement("select");r.className="cb-gen-bar__select cb-gen-bar__target",r.style.display="none",r.innerHTML='<option value="">Select target to generate…</option>',[...t].sort((k,b)=>k.label.localeCompare(b.label)).forEach(k=>{const b=document.createElement("option");b.value=k.id,b.textContent=k.label,r.appendChild(b)}),l.appendChild(r);const h=document.createElement("select");h.className="cb-gen-bar__select",St.forEach(k=>{const b=document.createElement("option");b.value=k.value,b.textContent=k.label,k.value==="sonnet"&&(b.selected=!0),h.appendChild(b)}),l.appendChild(h),K()&&(i!=null&&i.length)&&([...h.options].forEach(k=>{i.includes(k.value)||k.remove()}),i.includes(h.value)||(h.value=i.includes("sonnet")?"sonnet":i[0]),h.classList.toggle("cb-single",h.options.length<2));const p=document.createElement("select");p.className="cb-gen-bar__select",fe.forEach(k=>{const b=document.createElement("option");b.value=k.code,b.textContent=k.label,k.code===s&&(b.selected=!0),p.appendChild(b)}),l.appendChild(p),K()&&(m!=null&&m.length)&&([...p.options].forEach(k=>{m.includes(k.value)||k.remove()}),m.includes(p.value)||(p.value=m.includes("en")?"en":m[0]),p.classList.toggle("cb-single",p.options.length<2)),a&&(h.addEventListener("change",()=>a(h.value,p.value)),p.addEventListener("change",()=>a(h.value,p.value)));const f=document.createElement("button");f.type="button",f.className="cb-book-pane__refresh cb-author-only",f.title="Refresh — re-check for content that just finished generating",f.textContent="🔄",c&&f.addEventListener("click",c),l.appendChild(f);const u=document.createElement("button");u.type="button",u.className="cb-btn cb-btn--primary cb-author-only",u.textContent="Generate",u.disabled=!0,l.appendChild(u);const N=document.createElement("label");N.className="cb-gen-bar__skip-cache cb-author-only";const L=document.createElement("input");L.type="checkbox",N.appendChild(L),N.appendChild(document.createTextNode("Skip cache")),l.appendChild(N);const C=document.createElement("button");C.type="button",C.className="cb-btn cb-gen-bar__pdf-btn cb-author-only",C.textContent="Export PDF",C.disabled=!0,l.appendChild(C);const A=document.createElement("div");A.className="cb-ide-log-wrap",A.style.display="none";const M=document.createElement("pre");M.className="cb-ide-log";const z=document.createElement("button");z.type="button",z.className="cb-ide-log-copy",z.textContent="Copy",z.addEventListener("click",()=>{navigator.clipboard.writeText(M.textContent).then(()=>{z.textContent="Copied!",setTimeout(()=>{z.textContent="Copy"},1500)})}),A.append(M,z),r.addEventListener("change",()=>{u.disabled=!r.value,C.disabled=!r.value,C.textContent="Export PDF"}),l.setTarget=k=>{[...r.options].some(b=>b.value===k)&&(r.value=k,u.disabled=!1,C.disabled=!1)},l.syncView=({model:k,lang:b}={})=>{k&&[...h.options].some(d=>d.value===k)&&(h.value=k),b&&[...p.options].some(d=>d.value===b)&&(p.value=b)},C.addEventListener("click",async()=>{const k=r.value;if(!k)return;const b=n,d=p.value,y=h.value;C.disabled=!0,C.textContent="Generating…";try{const _=`/api/pdf?domain=${encodeURIComponent(e)}&target=${encodeURIComponent(k)}&level=${encodeURIComponent(b)}&language=${encodeURIComponent(d)}&model=${encodeURIComponent(y)}`,E=await fetch(_),v=await E.json();if(!E.ok)throw new Error(v.detail||"PDF generation failed");const g=`/cb-zinets/domains/${e}/${v.file}`;C.textContent="Export PDF ✓",C.disabled=!1,window.open(g,"_blank","noopener")}catch(_){C.textContent="Error",C.title=_.message,setTimeout(()=>{C.textContent="Export PDF",C.disabled=!1},3e3)}}),u.addEventListener("click",async()=>{const k=r.value;if(!k)return;const b=h.value,d=n,y=p.value,_=L.checked,E=Et(k);u.disabled=!0,u.textContent="Queuing…",A.style.display="block",M.textContent="";let v;try{const T=await fetch("/api/generate",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({domain:e,target:k,level:d,language:y,model:b,skip_cache:_,kind:E})});if(!T.ok)throw new Error(`Queue failed: ${T.status}`);v=(await T.json()).task_id,u.textContent="Generating…"}catch(T){M.textContent=`✗ ${T.message}
  Run: bash scripts/start-api.sh`,u.disabled=!1,u.textContent="Retry";return}const g=new EventSource(`/api/tasks/${v}/stream`);g.addEventListener("log",T=>{const{message:S}=JSON.parse(T.data);M.textContent+=S+`
`,M.scrollTop=M.scrollHeight}),g.addEventListener("done",T=>{g.close();const S=JSON.parse(T.data),I=S.model||b;M.textContent+=`
✓ Done`,u.textContent="Generate",u.disabled=!1,De(),o&&o(E==="concept"?V(d,y,I,S.target):He(d,y,I,S.target))}),g.addEventListener("gen_error",T=>{g.close(),M.textContent+=`
✗ ${JSON.parse(T.data).message}`,u.disabled=!1,u.textContent="Retry"}),g.onerror=()=>{g.readyState!==EventSource.CLOSED&&(g.close(),M.textContent+=`
✗ Connection lost`,u.disabled=!1,u.textContent="Retry")}});const P=()=>h.value,q=()=>p.value;return{bar:l,logWrap:A,setTarget:l.setTarget,syncView:l.syncView,getModel:P,getLang:q}}function Tt(){return te()}const Nt=new Set(["anthropic","gemini","openai","qwen","z","openrouter"]),ae={claude_cli:{label:"Claude CLI",models:[{value:"claude-sonnet-4-6",label:"Sonnet 4.6"},{value:"claude-haiku-4-5-20251001",label:"Haiku 4.5"},{value:"claude-opus-4-8",label:"Opus 4.8"}]},anthropic:{label:"Anthropic",models:[{value:"claude-sonnet-4-6",label:"Claude Sonnet 4.6"},{value:"claude-haiku-4-5-20251001",label:"Claude Haiku 4.5"},{value:"claude-opus-4-8",label:"Claude Opus 4.8"}]},gemini:{label:"Gemini",models:[{value:"gemini-2.5-pro",label:"Gemini 2.5 Pro"},{value:"gemini-2.5-flash",label:"Gemini 2.5 Flash"},{value:"gemini-3.5-flash",label:"Gemini 3.5 Flash"}]},openai:{label:"OpenAI",models:[{value:"gpt-4.1",label:"GPT-4.1"},{value:"gpt-5.4-mini",label:"GPT 5.4 Mini"},{value:"o3-mini",label:"o3-mini"}]},qwen:{label:"Qwen",models:[{value:"qwen3.5-35b-a3b",label:"Qwen 3.5 35B"},{value:"qwen3.6-35b-a3b",label:"Qwen 3.6 35B"}]},z:{label:"Z (Zhipu)",models:[{value:"glm-5.2",label:"GLM 5.2"}]},openrouter:{label:"OpenRouter",models:[{value:"anthropic/claude-sonnet-4-6",label:"Claude Sonnet 4.6"},{value:"anthropic/claude-haiku-4-5-20251001",label:"Claude Haiku 4.5"},{value:"anthropic/claude-opus-4-8",label:"Claude Opus 4.8"},{value:"google/gemini-2.5-pro",label:"Gemini 2.5 Pro"},{value:"google/gemini-2.5-flash",label:"Gemini 2.5 Flash"},{value:"google/gemini-3.5-flash",label:"Gemini 3.5 Flash"},{value:"openai/gpt-4.1",label:"GPT-4.1"},{value:"openai/gpt-5.4-mini",label:"GPT 5.4 Mini"},{value:"openai/o3-mini",label:"o3-mini"},{value:"deepseek/deepseek-r1",label:"DeepSeek R1"},{value:"meta-llama/llama-4-maverick",label:"Llama 4 Maverick"},{value:"z-ai/glm-5.2",label:"GLM 5.2"},{value:"qwen/qwen3.5-35b-a3b",label:"Qwen 3.5 35B"},{value:"qwen/qwen3.6-35b-a3b",label:"Qwen 3.6 35B"},{value:"nvidia/nemotron-3-ultra-550b-a55b:free",label:"Nemotron 3 Ultra 550B"},{value:"moonshotai/kimi-k2.6",label:"Kimi 2.6"}]},ollama:{label:"Ollama (local)",models:null}};async function re(e,t){const n=ae[e.value];if(t.innerHTML="",!n)return;let s=n.models;if(e.value==="ollama"&&!s){try{const o=await fetch("/api/settings/ollama-models");o.ok&&(s=await o.json())}catch{}if(!s||s.length===0){const o=document.createElement("option");o.value="",o.textContent="(ollama not available)",t.appendChild(o);return}ae.ollama.models=s}for(const o of s){const a=document.createElement("option");a.value=o.value,a.textContent=o.label,t.appendChild(a)}}function de(e){if(e===0)return"never expires";if(e<1)return`${Math.round(e*60)} min`;if(e===1)return"1 hour";if(e<24)return`${e} hours`;const t=e/24;return Number.isInteger(t)?`${t} day${t>1?"s":""}`:`${e} hours`}async function $t(e){e.innerHTML="",e._renderKey=Symbol(),e.appendChild(J());const t=document.createElement("main");t.className="cb-settings",t.innerHTML=`
    <h2>Settings</h2>

    <div class="cb-settings__tabs">
      <button class="cb-settings__tab cb-settings__tab--active" data-tab="app">App-specific</button>
      <button class="cb-settings__tab" data-tab="llm">LLM Model</button>
    </div>

    <div class="cb-settings__grid cb-settings__grid--stacked" data-tab-panel="llm" style="display:none">

      <section class="cb-settings__section">
        <div class="cb-settings__section-title">SPL Adapter and Model Configuration</div>
        <div class="cb-settings__pair">
          <div class="cb-settings__field">
            <label class="cb-settings__label">Adapter</label>
            <select id="cb-adapter" class="cb-settings__select">
              ${Object.entries(ae).map(([w,x])=>`<option value="${w}">${x.label}</option>`).join("")}
            </select>
          </div>
          <div class="cb-settings__field cb-settings__field--grow">
            <label class="cb-settings__label">Model</label>
            <select id="cb-model" class="cb-settings__select"></select>
          </div>
        </div>
        <div class="cb-settings__pair" id="cb-api-key-row" style="margin-top:12px">
          <div class="cb-settings__field cb-settings__field--grow">
            <label class="cb-settings__label">API Key</label>
            <div class="cb-settings__row">
              <input id="cb-api-key" type="password" class="cb-settings__input" style="flex:1;min-width:140px"
                autocomplete="off" placeholder="Not set">
              <button id="cb-api-key-save" class="cb-btn">Save</button>
              <button id="cb-api-key-clear" class="cb-btn-ghost">Clear</button>
              <span id="cb-api-key-status" class="cb-settings__status"></span>
            </div>
            <span id="cb-api-key-hint" style="font-size:0.78rem;color:#6b7280">
              Stored in a local .env file (never committed to git) and applied to
              generation jobs immediately — no restart needed. Write-only: once
              saved, only a masked preview is ever shown again.
            </span>
          </div>
        </div>
        <div class="cb-settings__row" style="margin-top:16px">
          <button id="cb-settings-save" class="cb-btn">Save</button>
          <span id="cb-settings-status" class="cb-settings__status"></span>
        </div>
        <div class="cb-settings__current" id="cb-current-llm"></div>
      </section>

      <section class="cb-settings__section">
        <div class="cb-settings__section-title">SPL Execution Limits</div>
        <div class="cb-settings__pair">
          <div class="cb-settings__field">
            <label class="cb-settings__label">While Max Iterations</label>
            <input id="cb-while-max-iter" type="number" min="1" step="1" value="50"
              class="cb-settings__select" style="width:100px"
              title="SPL_WHILE_MAX_ITER — max loop iterations before abort (default 15).">
          </div>
          <div class="cb-settings__field">
            <label class="cb-settings__label">Max LLM Calls</label>
            <input id="cb-max-llm-calls" type="number" min="1" step="1" value="50"
              class="cb-settings__select" style="width:100px"
              title="SPL_MAX_LLM_CALLS — max LLM GENERATE calls per workflow run.">
          </div>
          <div class="cb-settings__field">
            <label class="cb-settings__label">Max Tokens / LLM Call</label>
            <input id="cb-max-tokens" type="number" min="100" step="100" value="4000"
              class="cb-settings__select" style="width:100px"
              title="--max-tokens passed to spl3 — max output tokens per LLM GENERATE call. SPL.py default is 1000 (causes truncation); 4000 recommended.">
          </div>
          <div class="cb-settings__field">
            <label class="cb-settings__label">Parallel Tasks</label>
            <input id="cb-max-concurrent" type="number" min="1" max="8" step="1" value="2"
              class="cb-settings__select" style="width:80px"
              title="Max concurrent spl3 generation jobs. 1 = serial, 2 = sonnet + gemma3 simultaneously.">
          </div>
        </div>
        <div class="cb-settings__row" style="margin-top:16px">
          <button id="cb-spl-limits-save" class="cb-btn">Save</button>
          <span id="cb-spl-limits-status" class="cb-settings__status"></span>
        </div>
      </section>

    </div>

    <div class="cb-settings__grid" data-tab-panel="app">

      <section class="cb-settings__section">
        <div class="cb-settings__section-title">Graph Layout</div>
        <div class="cb-settings__pair">
          <div class="cb-settings__field">
            <label class="cb-settings__label">Layout style</label>
            <select id="cb-graph-layout" class="cb-settings__select">
              <option value="compact">Compact Grid (current default)</option>
              <option value="hierarchical">Hierarchical DAG (tier-based tree)</option>
            </select>
          </div>
        </div>
        <div class="cb-settings__row" style="margin-top:16px">
          <button id="cb-graph-layout-save" class="cb-btn">Save</button>
          <span id="cb-graph-layout-status" class="cb-settings__status"></span>
        </div>
      </section>

      <section class="cb-settings__section">
        <div class="cb-settings__section-title">AI Semantic Compare Cache</div>
        <div class="cb-settings__pair">
          <div class="cb-settings__field">
            <label class="cb-settings__label">TTL (hours)</label>
            <input id="cb-cache-ttl" type="number" min="0" step="1" value="24"
              class="cb-settings__select" style="width:100px"
              title="How long a cached comparison result is reused. 0 = never expire.">
          </div>
          <div class="cb-settings__field" style="align-self:flex-end;padding-bottom:4px">
            <span id="cb-cache-ttl-hint" style="font-size:0.82rem;color:#6b7280"></span>
          </div>
        </div>
        <div class="cb-settings__row" style="margin-top:16px">
          <button id="cb-cache-save" class="cb-btn">Save</button>
          <span id="cb-cache-status" class="cb-settings__status"></span>
        </div>
      </section>

      <section class="cb-settings__section">
        <div class="cb-settings__section-title">Concept Cache</div>
        <p class="cb-settings__desc">
          Stores generated concept sections in SQLite so the same concept is only
          sent to the LLM once, regardless of which domain requests it.
          Cache key: (concept, level, language, model).
        </p>
        <div class="cb-settings__toggle-row">
          <label class="cb-toggle" for="cb-concept-cache-enabled">
            <input type="checkbox" id="cb-concept-cache-enabled">
            <span class="cb-toggle__slider"></span>
          </label>
          <span id="cb-concept-cache-label" class="cb-toggle__label">Disabled</span>
        </div>
        <div class="cb-settings__row" style="margin-top:16px">
          <button id="cb-concept-cache-save" class="cb-btn">Save</button>
          <span id="cb-concept-cache-status" class="cb-settings__status"></span>
        </div>
      </section>

      <section class="cb-settings__section">
        <div class="cb-settings__section-title">Catalog Sync</div>
        <p class="cb-settings__desc">
          The catalog powers Home search and the domain pickers. It is updated
          automatically after every generation, but if it ever drifts from
          what's on disk (interrupted batch runs, hand-edited files, missing
          pinyin in search), Sync rebuilds it from the generated content and
          refreshes the "default → sonnet" baseline-model symlinks for any
          newly generated domain/language.
          Idempotent and safe to run anytime, even during generation.
        </p>
        <div class="cb-settings__row" style="margin-top:16px">
          <button id="cb-catalog-sync" class="cb-btn">Sync Catalog</button>
          <span id="cb-catalog-sync-status" class="cb-settings__status"></span>
        </div>
      </section>

    </div>
  `,e.appendChild(t);const n=t.querySelectorAll(".cb-settings__tab"),s=t.querySelectorAll("[data-tab-panel]");n.forEach(w=>{w.addEventListener("click",()=>{n.forEach(x=>x.classList.toggle("cb-settings__tab--active",x===w)),s.forEach(x=>{x.style.display=x.dataset.tabPanel===w.dataset.tab?"":"none"})})});const o=t.querySelector("#cb-adapter"),a=t.querySelector("#cb-model"),c=t.querySelector("#cb-settings-save"),i=t.querySelector("#cb-settings-status"),m=t.querySelector("#cb-current-llm"),l=t.querySelector("#cb-api-key-row"),r=t.querySelector("#cb-api-key"),h=t.querySelector("#cb-api-key-save"),p=t.querySelector("#cb-api-key-clear"),f=t.querySelector("#cb-api-key-status");let u={};function N(){const w=o.value,x=Nt.has(w);if(l.style.display=x?"":"none",!x)return;r.value="";const $=u[w];r.placeholder=$!=null&&$.configured?`Configured (${$.masked})`:"Not set"}o.addEventListener("change",()=>{re(o,a),N()}),await re(o,a);try{const w=await fetch("/api/settings/api-keys");w.ok&&(u=await w.json())}catch{}N(),h.addEventListener("click",async()=>{const w=o.value,x=r.value.trim();if(!x){f.textContent="Enter a key first",f.style.color="#dc2626",setTimeout(()=>{f.textContent=""},3e3);return}try{const $=await fetch("/api/settings/api-keys",{method:"PUT",headers:{"Content-Type":"application/json"},body:JSON.stringify({provider:w,api_key:x})}),O=await $.json();if(!$.ok)throw new Error(O.detail||`HTTP ${$.status}`);u[w]={configured:!0,masked:O.masked},r.value="",r.placeholder=`Configured (${O.masked})`,f.textContent="Saved",f.style.color="#16a34a"}catch($){f.textContent=`Failed: ${$.message}`,f.style.color="#dc2626"}setTimeout(()=>{f.textContent=""},3e3)}),p.addEventListener("click",async()=>{const w=o.value;try{const x=await fetch(`/api/settings/api-keys/${w}`,{method:"DELETE"});if(!x.ok)throw new Error(`HTTP ${x.status}`);u[w]={configured:!1,masked:null},r.value="",r.placeholder="Not set",f.textContent="Cleared",f.style.color="#16a34a"}catch(x){f.textContent=`Failed: ${x.message}`,f.style.color="#dc2626"}setTimeout(()=>{f.textContent=""},3e3)});const L=t.querySelector("#cb-while-max-iter"),C=t.querySelector("#cb-max-llm-calls"),A=t.querySelector("#cb-max-tokens"),M=t.querySelector("#cb-max-concurrent"),z=t.querySelector("#cb-spl-limits-save"),P=t.querySelector("#cb-spl-limits-status"),q=t.querySelector("#cb-graph-layout"),k=t.querySelector("#cb-graph-layout-save"),b=t.querySelector("#cb-graph-layout-status");q.value=localStorage.getItem("cb_graph_layout")||"compact",k.addEventListener("click",()=>{localStorage.setItem("cb_graph_layout",q.value),b.textContent="Saved — reload the graph page to apply",b.style.color="#16a34a",setTimeout(()=>{b.textContent=""},4e3)});const d=t.querySelector("#cb-cache-ttl"),y=t.querySelector("#cb-cache-ttl-hint"),_=t.querySelector("#cb-cache-save"),E=t.querySelector("#cb-cache-status");d.addEventListener("input",()=>{const w=Number(d.value);y.textContent=isNaN(w)||w<0?"":de(w)});const v=t.querySelector("#cb-concept-cache-enabled"),g=t.querySelector("#cb-concept-cache-label"),T=t.querySelector("#cb-concept-cache-save"),S=t.querySelector("#cb-concept-cache-status");function I(){const w=v.checked;g.textContent=w?"Enabled":"Disabled",g.style.color=w?"#16a34a":"var(--color-muted)"}v.addEventListener("change",I);const se=t.querySelector("#cb-catalog-sync"),W=t.querySelector("#cb-catalog-sync-status");se.addEventListener("click",async()=>{var w;se.disabled=!0,W.style.color="var(--color-muted)",W.textContent="Syncing…";try{const x=await fetch("/api/catalog/sync",{method:"POST"}),$=await x.json();if(!x.ok||!$.ok)throw new Error($.detail||`HTTP ${x.status}`);const O=[`${$.scanned} domains scanned`,$.added?`${$.added} added`:null,`${$.refreshed} refreshed`,`${$.books} books`,`${$.concepts} concepts`,$.concepts_without_pinyin?`${$.concepts_without_pinyin} without pinyin`:null,(w=$.default_symlinks)!=null&&w.linked?`${$.default_symlinks.linked} default symlinks created`:null].filter(Boolean);W.style.color="#16a34a",W.textContent=`Synced — ${O.join(", ")}`}catch(x){W.style.color="#dc2626",W.textContent=`Sync failed: ${x.message}`}finally{se.disabled=!1}});try{const w=await fetch("/api/settings");if(w.ok){const x=await w.json();m.textContent=`Current: ${x.llm}`;const[$,...O]=x.llm.split(":"),Q=O.join(":");ae[$]&&(o.value=$,await re(o,a),[...a.options].some(Ue=>Ue.value===Q)&&(a.value=Q)),x.spl_while_max_iter&&(L.value=x.spl_while_max_iter),x.spl_max_llm_calls&&(C.value=x.spl_max_llm_calls),x.spl_max_tokens&&(A.value=x.spl_max_tokens),x.task_max_concurrent&&(M.value=x.task_max_concurrent);const ke=Math.round(x.compare_cache_ttl/3600);d.value=ke,y.textContent=de(ke),x.use_concept_cache!==void 0&&(v.checked=!!x.use_concept_cache,I())}}catch{i.textContent="API not reachable — run the backend to change settings",i.style.color="#dc2626"}c.addEventListener("click",async()=>{const w=`${o.value}:${a.value}`;try{(await fetch("/api/settings",{method:"PUT",headers:{"Content-Type":"application/json"},body:JSON.stringify({llm:w})})).ok?(m.textContent=`Current: ${w}`,i.textContent="Saved",i.style.color="#16a34a"):(i.textContent="Save failed",i.style.color="#dc2626")}catch{i.textContent="API not reachable",i.style.color="#dc2626"}setTimeout(()=>{i.textContent=""},3e3)}),z.addEventListener("click",async()=>{const w=Number(L.value),x=Number(C.value),$=Number(A.value),O=Number(M.value);if(!Number.isInteger(w)||w<1||!Number.isInteger(x)||x<1||!Number.isInteger($)||$<100||!Number.isInteger(O)||O<1){P.textContent="Enter valid integers (iterations/calls ≥ 1, tokens ≥ 100, parallel ≥ 1)",P.style.color="#dc2626",setTimeout(()=>{P.textContent=""},3e3);return}try{(await fetch("/api/settings",{method:"PUT",headers:{"Content-Type":"application/json"},body:JSON.stringify({spl_while_max_iter:w,spl_max_llm_calls:x,spl_max_tokens:$,task_max_concurrent:O})})).ok?(P.textContent="Saved",P.style.color="#16a34a"):(P.textContent="Save failed",P.style.color="#dc2626")}catch{P.textContent="API not reachable",P.style.color="#dc2626"}setTimeout(()=>{P.textContent=""},3e3)}),_.addEventListener("click",async()=>{const w=Number(d.value);if(isNaN(w)||w<0){E.textContent="Enter a valid number ≥ 0",E.style.color="#dc2626",setTimeout(()=>{E.textContent=""},3e3);return}const x=Math.round(w*3600);try{(await fetch("/api/settings",{method:"PUT",headers:{"Content-Type":"application/json"},body:JSON.stringify({compare_cache_ttl:x})})).ok?(y.textContent=de(w),E.textContent="Saved",E.style.color="#16a34a"):(E.textContent="Save failed",E.style.color="#dc2626")}catch{E.textContent="API not reachable",E.style.color="#dc2626"}setTimeout(()=>{E.textContent=""},3e3)}),T.addEventListener("click",async()=>{try{(await fetch("/api/settings",{method:"PUT",headers:{"Content-Type":"application/json"},body:JSON.stringify({use_concept_cache:v.checked})})).ok?(S.textContent="Saved",S.style.color="#16a34a"):(S.textContent="Save failed",S.style.color="#dc2626")}catch{S.textContent="API not reachable",S.style.color="#dc2626"}setTimeout(()=>{S.textContent=""},3e3)})}async function Ce(e,{id:t,file:n}={}){var E;(E=e._abortController)==null||E.abort();const s=new AbortController;e._abortController=s,e.innerHTML="",e.className="";const o=Symbol();e._renderKey=o;let a=null,c=[];try{c=await Re(),t&&(a=c.find(v=>v.id===t)??{id:t,name:t,has_book:!1,books:[],generated_concepts:[],capstone:null})}catch{}if(e._renderKey!==o)return;const i=document.createElement("div");i.className="cb-domain-page",i.style.cssText="display:flex;flex-direction:column;height:100vh;overflow:hidden",e.appendChild(i),i.appendChild(J({domainName:(a==null?void 0:a.name)||""}));const m=document.createElement("div");m.className="cb-domain-picker-bar";const l=document.createElement("span");l.className="cb-domain-picker-bar__label",l.textContent="Domain",m.appendChild(l);const r=document.createElement("input");r.type="text",r.placeholder="Search phrase or pinyin…",r.autocomplete="off",r.className="cb-domain-picker-bar__select",m.appendChild(r);const h=document.createElement("select");h.className="cb-domain-picker-bar__select";function p(){const v=r.value.trim(),g=v?c.filter(S=>xe(S.name||S.id,S.pinyin,S.pinyin_initials,v)):c;h.innerHTML="";const T=document.createElement("option");return T.value="",T.textContent=g.length?"Select domain…":"No match",h.appendChild(T),[...g].sort((S,I)=>S.id.localeCompare(I.id,"zh")).forEach(S=>{const I=document.createElement("option");I.value=S.id,I.textContent=S.name||S.id,S.id===t&&(I.selected=!0),h.appendChild(I)}),g}let f=p();r.addEventListener("input",()=>{f=p()}),r.addEventListener("keydown",v=>{v.key==="Enter"&&f.length&&(window.location.hash=`/domain/${encodeURIComponent(f[0].id)}`)});function u(){h.value&&(window.location.hash=`/domain/${encodeURIComponent(h.value)}`)}h.addEventListener("change",u),m.appendChild(h);const N=document.createElement("button");if(N.type="button",N.className="cb-btn cb-btn--primary cb-domain-picker-bar__load",N.textContent="Load",N.addEventListener("click",u),m.appendChild(N),i.appendChild(m),!t||!a)return;if(a.source){const v=document.createElement("div");v.className="cb-attribution",v.innerHTML=`Source: <a href="${a.source.url}" target="_blank">${a.source.title}</a> by ${a.source.authors} (${a.source.license}). ${a.source.attribution}`,i.appendChild(v)}const L=a.default_level||"intro",C=Tt(),A=document.createElement("main");A.className="cb-ide-layout";const M=document.createElement("div");M.className="cb-ide-left";const z=parseFloat(localStorage.getItem("cb_ide_split"))||40;M.style.flex=`0 0 ${z}%`;const P=pt(a,{level:L,lang:C});M.appendChild(P);const q=document.createElement("div");q.className="cb-ide-gutter",q.title="Drag to resize";const k=document.createElement("div");k.className="cb-ide-right";const b=document.createElement("div");k.appendChild(b);const d=document.createElement("div");k.appendChild(d);const y=Ct(d,{domain:t,file:n},{embedded:!0,graphViewer:P,onNodeChange:v=>_==null?void 0:_.setTarget(v)});A.append(M,q,k),i.appendChild(A),i.appendChild(Mt(A,s.signal)),It(q,M,A,s.signal);let _=null;window.addEventListener("cb:graphLoaded",v=>{if(_)return;const g=v.detail.concepts||[],T={models:new Set,languages:new Set};if([...a.books||[],...a.generated_concepts||[]].forEach(S=>{const I=S.file&&oe(S.file);I&&I.model!=="default"&&(T.models.add(I.model),T.languages.add(I.language))}),_=Lt(t,g,{level:L,lang:C,models:[...T.models],languages:[...T.languages],onDone:S=>y.openFile(S),onViewChange:(S,I)=>y.setViewParams({model:S,lang:I}),onRefresh:()=>y.refresh()}),b.appendChild(_.bar),k.appendChild(_.logWrap),n){const{lang:S}=ue(n),I=me(n);_.syncView({model:I,lang:S}),_.setTarget(ne(n))}},{signal:s.signal}),window.addEventListener("cb:nodeSelected",v=>{const{nodeId:g,node:T}=v.detail;y.setAnchor(g,T);const S=(_==null?void 0:_.getModel())??"sonnet",I=g.startsWith("phrase_")?He(L,C,S,g):V(L,C,S,g);y.openFile(I),_==null||_.setTarget(g)},{signal:s.signal})}function Mt(e,t){const n=document.createElement("nav");n.className="cb-view-bar cb-narrow-only";const s=["graph","read"].map(c=>{const i=document.createElement("button");return i.type="button",i.dataset.view=c,i.textContent=D(`view.${c}`),i.addEventListener("click",()=>a(c)),n.appendChild(i),i});function o(c){e.dataset.view=c,s.forEach(i=>i.setAttribute("aria-current",String(i.dataset.view===c)))}function a(c){!K()||e.dataset.view===c||(history.pushState({cbView:c},""),o(c))}return history.replaceState({cbView:"graph"},""),o("graph"),window.addEventListener("popstate",c=>{var i;return o(((i=c.state)==null?void 0:i.cbView)||"graph")},{signal:t}),window.addEventListener("cb:nodeSelected",()=>a("read"),{signal:t}),n}function It(e,t,n,s){e.addEventListener("pointerdown",c=>{c.preventDefault(),e.setPointerCapture(c.pointerId),document.body.style.cursor="col-resize",document.body.style.userSelect="none";let i=null;const m=r=>{const h=n.getBoundingClientRect(),p=Math.min(.8,Math.max(.2,(r.clientX-h.left)/h.width));i=p,t.style.flex=`0 0 ${(p*100).toFixed(2)}%`},l=r=>{e.releasePointerCapture(r.pointerId),document.body.style.cursor="",document.body.style.userSelect="",i!=null&&localStorage.setItem("cb_ide_split",(i*100).toFixed(2)),e.removeEventListener("pointermove",m),e.removeEventListener("pointerup",l),e.removeEventListener("pointercancel",l)};e.addEventListener("pointermove",m,{signal:s}),e.addEventListener("pointerup",l,{signal:s}),e.addEventListener("pointercancel",l,{signal:s})},{signal:s})}function At(e){e.innerHTML="",e._renderKey=Symbol(),e.appendChild(J());const t=document.createElement("main");t.className="cb-about",t.innerHTML=`
    <h1>About ZiNets ConceptBook</h1>
    <p>
      Chinese characters can feel overwhelming — thousands of symbols with no obvious pattern.
      <strong>ZiNets ConceptBook</strong> changes that. Our mission is to simplify the Chinese
      learning experience by revealing the hidden structure inside every character: a small set
      of elemental radicals combine and build meaning, layer by layer, like molecules built from
      atoms. Once you see the pattern, characters stop being random and start making sense.
    </p>
    <p>
      The tool at the center is the <em>concept graph</em> — a visual map that shows how each
      character decomposes into its building blocks and how those blocks connect to others.
      Navigation replaces memorization: follow the graph, and the learning sequence emerges
      naturally.
    </p>

    <h2>How to learn with it</h2>
    <ol>
      <li>Type any Chinese character, word, phrase, or sentence on the home page and click <strong>Build Concept Graph</strong></li>
      <li>Explore the graph — each node is a building block of the input you entered; for a sentence, see how individual characters link together to carry the full meaning (try a line from a classical poem)</li>
      <li>Click any node to open its concept book: etymology, meaning, usage, and examples</li>
      <li>Use the learning path sidebar to follow the sequence from elementals up to the full character</li>
    </ol>

    <h2>Why Chinese characters?</h2>
    <p>
      Chinese characters are not arbitrary — they follow deep structural patterns.
      Mastering a few hundred elemental characters gives you a key that unlocks
      thousands of compound characters by structure alone, the same way knowing chemical
      elements lets you read a molecular formula. ZiNets makes that key visible and learnable
      in a fraction of the time traditional methods require.
    </p>

    <h2>Pre-generated Baseline Content</h2>
    <p>
      This app ships with rich, ready-to-explore content so learners can get started immediately
      — no API key required:
    </p>
    <ul>
      <li>
        <strong>100+ Chinese idioms (成语)</strong> — concept books generated in 6 languages:
        English (EN), Chinese (ZH), Spanish (ES), French (FR), German (DE), Arabic (AR), Korean (KO)
        using <em>Claude Sonnet 4.6</em> and <em>Gemma4</em>.
      </li>
      <li>
        <strong>422 elemental characters</strong> — concept books generated in 8 languages:
        English (EN), Chinese (ZH), Spanish (ES), French (FR), German (DE), Arabic (AR), Korean (KO), Portuguese (PT)
        using <em>Claude Sonnet 4.6</em> and <em>Gemma4</em>.
      </li>
    </ul>
    <p>
      The baseline content is provided as a reference and learning foundation.
      As learners advance on their journey, they can generate concept books for any character,
      word, or phrase <em>outside the baseline scope</em> by supplying their own LLM API token
      in the Settings page — unlocking the full power of the content engine at their own pace.
    </p>

    <h2>Why Claude Sonnet 4.6 and Gemma4 ?</h2>
    <p>
      Two complementary models were chosen deliberately to validate content quality across
      the proprietary/open-source divide:
    </p>
    <ul>
      <li>
        <strong>Claude Sonnet 4.6</strong> (<a href="https://www.anthropic.com" target="_blank" rel="noopener">Anthropic</a>)
        — excels at nuanced multilingual reasoning, cultural context, and etymology. Its deep
        understanding of Chinese characters and idiomatic expressions makes it the benchmark
        for high-quality concept-book content.
      </li>
      <li>
        <strong>Gemma4</strong> (<a href="https://deepmind.google" target="_blank" rel="noopener">Google DeepMind</a>)
        — a capable open-weights model that can be run locally or via free/low-cost APIs.
        Including Gemma4 keeps the baseline accessible and demonstrates that quality concept
        books are achievable without proprietary API costs.
      </li>
    </ul>
    <p>
      The concept book page includes a built-in <strong>Compare</strong> feature — a hidden gem
      worth exploring. Side-by-side comparison works in two dimensions: place two AI models next
      to each other to evaluate content quality, or place two languages next to each other to
      support bilingual learning. Mix and match model and language pairings to find what best
      fits your budget and learning goals.
    </p>

    <h2>The research behind it</h2>
    <p>
      ZiNets ConceptBook grew out of original research published on arXiv:
      <a href="https://arxiv.org/abs/2502.19428" target="_blank" rel="noopener">A New Exploration into Chinese Characters: from Simplification to Deeper Understanding</a>.
      That paper introduced the concept graph model for Chinese characters and validated it as a
      more effective path to character literacy than traditional stroke-order and radical-list
      memorization. Everything in this app — the graph structure, the elemental characters, the
      learning path — traces back to that foundational work.
    </p>

    <h2>The content engine</h2>
    <p>
      All domain graphs and concept-book text are generated by
      <a href="https://github.com/digital-duck/SPL.py" target="_blank" rel="noopener">SPL</a>
      — a structured programming language for LLM-driven content generation with math verification.
      concept-book is the web-app layer that hosts and presents what SPL.py produces.
    </p>

    <h2>Open source</h2>
    <p>The following repositories are open source under the Apache 2.0 license:</p>
    <ul>
      <li>
        <a href="https://github.com/digital-duck/cb-zinets" target="_blank" rel="noopener">cb-zinets</a>
        — this app for the Chinese characters use-case
      </li>
      <li>
        <a href="https://github.com/digital-duck/concept-book" target="_blank" rel="noopener">concept-book</a>
        — the core concept-book framework
      </li>
    </ul>
  `,e.appendChild(t)}let ee=null;async function Pt(){if(ee)return ee;const e=await fetch("/cb-zinets/resources.json",{cache:"no-cache"});if(!e.ok)throw new Error(`Failed to load resources: ${e.status}`);return ee=await e.json(),ee}function qt(e,t){e.innerHTML=`
    <table class="cb-resources-table">
      <thead>
        <tr>
          <th>Resource</th>
          <th>Description</th>
        </tr>
      </thead>
      <tbody>
        ${t.map(n=>`
          <tr>
            <td><a href="${n.url}" target="_blank" rel="noopener">${n.name}</a></td>
            <td>${n.description}</td>
          </tr>
        `).join("")}
      </tbody>
    </table>
  `}function zt(e){e.innerHTML="",e._renderKey=Symbol();const t=e._renderKey;e.appendChild(J());const n=document.createElement("main");n.className="cb-resources",n.innerHTML=`
    <h1>Resources</h1>
    <p>
      Great dictionaries and reference sites for looking up Chinese characters and phrases.
      Sites marked for concept pages are also linked directly from each character's concept page;
      the remaining entries are general references available here for browsing.
    </p>
    <div id="cb-resources-table-wrap" class="cb-resources-table-wrap">
      <div class="cb-home-empty">Loading…</div>
    </div>
  `,e.appendChild(n);const s=n.querySelector("#cb-resources-table-wrap");Pt().then(o=>{e._renderKey===t&&qt(s,o)}).catch(()=>{e._renderKey===t&&(s.innerHTML='<div class="cb-home-empty">Failed to load resources.</div>')})}function Ot(e,t={}){e.innerHTML="";const n=document.createElement("div");n.style.cssText="display:flex;align-items:center;justify-content:center;min-height:100vh;background:#f9fafb";const s=document.createElement("div");s.style.cssText=["background:#fff","border:1px solid #e5e7eb","border-radius:8px","padding:40px","width:340px","box-shadow:0 2px 8px rgba(0,0,0,.08)"].join(";"),s.innerHTML=`
    <h1 style="margin:0 0 6px;display:flex;align-items:center;gap:8px;font-size:1.3rem;font-weight:700;color:#111;font-family:system-ui,sans-serif">
      <img src="/cb-zinets/brand/seal-zi-logo.png" alt="" style="height:28px;width:auto;display:block">ConceptBook
    </h1>
    <p style="margin:0 0 28px;font-size:.85rem;color:#6b7280;font-family:system-ui,sans-serif">Sign in to continue</p>
    <div style="margin-bottom:16px">
      <label style="display:block;font-size:.875rem;font-weight:500;color:#374151;margin-bottom:4px;font-family:system-ui,sans-serif">Username</label>
      <input id="cb-login-user" type="text" autocomplete="username"
        style="width:100%;box-sizing:border-box;border:1px solid #d1d5db;border-radius:6px;padding:8px 12px;font-size:1rem;outline:none;font-family:system-ui,sans-serif">
    </div>
    <div style="margin-bottom:24px">
      <label style="display:block;font-size:.875rem;font-weight:500;color:#374151;margin-bottom:4px;font-family:system-ui,sans-serif">Password</label>
      <input id="cb-login-pass" type="password" autocomplete="current-password"
        style="width:100%;box-sizing:border-box;border:1px solid #d1d5db;border-radius:6px;padding:8px 12px;font-size:1rem;outline:none;font-family:system-ui,sans-serif">
    </div>
    <button id="cb-login-btn" class="cb-btn" style="width:100%;padding:10px;font-size:1rem">Sign in</button>
    <div id="cb-login-google-wrap" style="display:none">
      <div style="display:flex;align-items:center;gap:10px;margin:18px 0;color:#9ca3af;font-size:.8rem;font-family:system-ui,sans-serif">
        <span style="flex:1;height:1px;background:#e5e7eb"></span>or<span style="flex:1;height:1px;background:#e5e7eb"></span>
      </div>
      <button id="cb-login-google" style="width:100%;display:flex;align-items:center;justify-content:center;gap:10px;padding:10px;font-size:.95rem;font-family:system-ui,sans-serif;background:#fff;color:#374151;border:1px solid #d1d5db;border-radius:6px;cursor:pointer">
        <svg width="18" height="18" viewBox="0 0 48 48"><path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z"/><path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z"/><path fill="#FBBC05" d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z"/><path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z"/></svg>
        Continue with Google
      </button>
    </div>
    <div id="cb-login-err" style="margin-top:12px;font-size:.875rem;color:#dc2626;text-align:center;min-height:20px;font-family:system-ui,sans-serif"></div>
    <p style="margin:16px 0 0;text-align:center;font-size:.875rem;color:#6b7280;font-family:system-ui,sans-serif">
      Don't have an account? <a href="#/signup" style="color:#2563eb;text-decoration:none">Sign up</a>
    </p>
  `,n.appendChild(s),e.appendChild(n);const o=s.querySelector("#cb-login-user"),a=s.querySelector("#cb-login-pass"),c=s.querySelector("#cb-login-btn"),i=s.querySelector("#cb-login-err"),m=s.querySelector("#cb-login-google-wrap"),l=s.querySelector("#cb-login-google");o.focus(),t.error&&(i.textContent=decodeURIComponent(t.error)),fetch("/api/auth/providers").then(h=>h.ok?h.json():null).then(h=>{h!=null&&h.google&&(m.style.display="")}).catch(()=>{}),l.addEventListener("click",()=>{window.location.href="/api/auth/google/login"});async function r(){i.textContent="",c.disabled=!0,c.textContent="Signing in…";try{const h=await fetch("/api/auth/login",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({username:o.value.trim(),password:a.value})});if(h.ok){const p=await h.json();_e(p.token),we(p.user),window.location.hash="/"}else{const p=await h.json().catch(()=>({}));i.textContent=p.detail||"Login failed"}}catch{i.textContent="Cannot connect to server"}finally{c.disabled=!1,c.textContent="Sign in"}}c.addEventListener("click",r),a.addEventListener("keydown",h=>{h.key==="Enter"&&r()}),o.addEventListener("keydown",h=>{h.key==="Enter"&&a.focus()})}function Rt(e){e.innerHTML="";const t=document.createElement("div");t.style.cssText="display:flex;align-items:center;justify-content:center;min-height:100vh;background:#f9fafb";const n=document.createElement("div");n.style.cssText=["background:#fff","border:1px solid #e5e7eb","border-radius:8px","padding:40px","width:340px","box-shadow:0 2px 8px rgba(0,0,0,.08)"].join(";"),n.innerHTML=`
    <h1 style="margin:0 0 6px;display:flex;align-items:center;gap:8px;font-size:1.3rem;font-weight:700;color:#111;font-family:system-ui,sans-serif">
      <img src="/cb-zinets/brand/seal-zi-logo.png" alt="" style="height:28px;width:auto;display:block">ConceptBook
    </h1>
    <p style="margin:0 0 28px;font-size:.85rem;color:#6b7280;font-family:system-ui,sans-serif">Create an account</p>
    <div style="margin-bottom:16px">
      <label style="display:block;font-size:.875rem;font-weight:500;color:#374151;margin-bottom:4px;font-family:system-ui,sans-serif">Username</label>
      <input id="cb-su-user" type="text" autocomplete="username"
        style="width:100%;box-sizing:border-box;border:1px solid #d1d5db;border-radius:6px;padding:8px 12px;font-size:1rem;outline:none;font-family:system-ui,sans-serif">
    </div>
    <div style="margin-bottom:16px">
      <label style="display:block;font-size:.875rem;font-weight:500;color:#374151;margin-bottom:4px;font-family:system-ui,sans-serif">Password</label>
      <input id="cb-su-pass" type="password" autocomplete="new-password"
        style="width:100%;box-sizing:border-box;border:1px solid #d1d5db;border-radius:6px;padding:8px 12px;font-size:1rem;outline:none;font-family:system-ui,sans-serif">
    </div>
    <div style="margin-bottom:24px">
      <label style="display:block;font-size:.875rem;font-weight:500;color:#374151;margin-bottom:4px;font-family:system-ui,sans-serif">Email <span style="font-weight:400;color:#9ca3af">(optional)</span></label>
      <input id="cb-su-email" type="email" autocomplete="email"
        style="width:100%;box-sizing:border-box;border:1px solid #d1d5db;border-radius:6px;padding:8px 12px;font-size:1rem;outline:none;font-family:system-ui,sans-serif">
    </div>
    <button id="cb-su-btn" class="cb-btn" style="width:100%;padding:10px;font-size:1rem">Create account</button>
    <div id="cb-su-err" style="margin-top:12px;font-size:.875rem;color:#dc2626;text-align:center;min-height:20px;font-family:system-ui,sans-serif"></div>
    <p style="margin:16px 0 0;text-align:center;font-size:.875rem;color:#6b7280;font-family:system-ui,sans-serif">
      Already have an account? <a href="#/login" style="color:#2563eb;text-decoration:none">Sign in</a>
    </p>
  `,t.appendChild(n),e.appendChild(t);const s=n.querySelector("#cb-su-user"),o=n.querySelector("#cb-su-pass"),a=n.querySelector("#cb-su-email"),c=n.querySelector("#cb-su-btn"),i=n.querySelector("#cb-su-err");s.focus();async function m(){i.textContent="",c.disabled=!0,c.textContent="Creating…";try{const l=await fetch("/api/auth/signup",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({username:s.value.trim(),password:o.value,email:a.value.trim()||null})});if(l.ok){const r=await l.json();_e(r.token),we(r.user),window.location.hash="/"}else{const r=await l.json().catch(()=>({}));i.textContent=r.detail||"Sign up failed"}}catch{i.textContent="Cannot connect to server"}finally{c.disabled=!1,c.textContent="Create account"}}c.addEventListener("click",m),o.addEventListener("keydown",l=>{l.key==="Enter"&&m()}),s.addEventListener("keydown",l=>{l.key==="Enter"&&o.focus()})}const j=document.getElementById("app");async function F(e){{e();return}}H("/",()=>F(()=>rt(j)));H("/graph",()=>F(()=>Ce(j,{})));H("/about",()=>F(()=>At(j)));H("/resources",()=>F(()=>zt(j)));H("/settings",()=>F(()=>$t(j)));H("/domain/:id",e=>F(()=>Ce(j,e)));H("/book",e=>F(()=>Ce(j,{id:e.domain,file:e.file})));H("/login",e=>Ot(j,e));H("/signup",()=>Rt(j));H("/auth/callback",async e=>{e.token?(_e(e.token),await Ze(),Z("/")):Z("/login")});Ke();et();
