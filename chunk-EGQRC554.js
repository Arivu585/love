import{a as ae,b as de}from"./chunk-2YJATOBA.js";import{b as le,c as se,d as ce,e as pe}from"./chunk-2MPEU7CD.js";import{a as oe}from"./chunk-NJN55UGG.js";import"./chunk-B76SFUCQ.js";import{b as G,c as C,e as W,f as Y,l as K,m as Q,o as X,q as Z,s as te,t as ie}from"./chunk-RQFMJ57E.js";import"./chunk-NUFON3IH.js";import{d as ne,e as re}from"./chunk-ZMM727P3.js";import"./chunk-TB6L5FM2.js";import{s as ee}from"./chunk-FXGVM4H5.js";import{b as H}from"./chunk-SW25KMMQ.js";import{Ca as I,Dc as J,Eb as z,Fa as o,Fd as O,Gb as m,Hb as F,Ib as S,Jb as a,Jd as D,Kb as y,Lb as P,O as v,Qa as U,Qb as L,Rb as $,U as x,V as _,Va as w,_a as f,a as E,b as N,bb as R,cb as A,ea as g,fb as j,gb as B,hb as b,ib as n,jb as r,kb as c,rb as M,tb as p,tc as V,vb as h,wc as q}from"./chunk-BMOK6NN5.js";var fe=()=>({width:"430px",maxWidth:"92vw"}),he=(s,t)=>t._id;function ve(s,t){if(s&1&&(n(0,"span",75),c(1,"i",76),a(2),r()),s&2){let i=t.ngIf;o(2),P("/US/dr/",i," ")}}function ye(s,t){if(s&1&&(n(0,"span"),a(1),r()),s&2){let i=h(2);o(),y(i.uploadedMediaUrls()[0].split("/").pop())}}function xe(s,t){if(s&1&&(n(0,"span"),a(1),r()),s&2){let i=h(2);o(),P("Copy ",i.uploadedMediaUrls().length," Paths")}}function _e(s,t){if(s&1){let i=M();n(0,"button",77),p("click",function(){x(i);let l=h();return _(l.copyAllUploadedUrls())}),c(1,"i",78),w(2,ye,2,1,"span",79)(3,xe,2,1,"span",79),r()}if(s&2){let i=h();o(2),b("ngIf",i.uploadedMediaUrls().length===1),o(),b("ngIf",i.uploadedMediaUrls().length>1)}}function we(s,t){if(s&1){let i=M();n(0,"button",80),p("click",function(){x(i);let l=h();return _(l.confirmDelete())}),c(1,"i",81),n(2,"span"),a(3,"Delete"),r()()}}function Me(s,t){s&1&&(n(0,"span",89),a(1,"ACTIVE"),r())}function Pe(s,t){if(s&1){let i=M();n(0,"button",82),p("click",function(){let l=x(i).$implicit,d=h();return _(d.selectNode(l._id,!0))}),n(1,"div",83),c(2,"i",84),n(3,"div",85)(4,"span",86),a(5),r(),n(6,"span",87),a(7),r()()(),w(8,Me,2,0,"span",88),r()}if(s&2){let i=t.$implicit,e=h();m("active-file",e.activeNodeId()===i._id),f("aria-selected",e.activeNodeId()===i._id),o(2),m("text-pink-400",e.activeNodeId()===i._id),o(3),y(i.nodeId),o(2),y(i.title),o(),b("ngIf",e.activeNodeId()===i._id)}}function Ce(s,t){if(s&1&&c(0,"iframe",72),s&2){let i=h();b("src",i.previewUrl(),I)}}function ke(s,t){s&1&&(n(0,"div",73),c(1,"i",90),a(2,"Compiling sandbox memory... "),r())}var me=class s{fb=v(X);http=v(J);sanitizer=v(H);confirmationService=v(O);messageService=v(D);mediaUrl=v(oe);hostBase=this.mediaUrl.hostBase;apiBase=`${this.hostBase}/api/love/dynamic-renders`;mediaApiBase=this.mediaUrl.mediaApiBase;nodes=g([]);activeNodeId=g(null);isLoading=g(!1);isSubmitting=g(!1);isUploadingMedia=g(!1);uploadProgress=g("");uploadedMediaUrls=g([]);activeCodeTab=g("html");previewDevice=g("desktop");mobileActivePane=g("editor");activeBlobUrl=null;previewUrl=g(null);editorForm=this.fb.group({nodeId:["",[C.required,C.pattern(/^[a-z0-9-]+$/)]],title:["",C.required],html:["",C.required],css:[""],js:[""]});ngOnInit(){this.fetchNodes()}ngOnDestroy(){this.revokeBlob()}setMobilePane(t){this.mobileActivePane.set(t),t==="preview"&&this.recompilePreview()}runAndPreview(){this.recompilePreview(),typeof window<"u"&&window.innerWidth<=768&&this.mobileActivePane.set("preview")}fetchNodes(){this.isLoading.set(!0),this.http.get(this.apiBase).subscribe({next:t=>{t.success&&Array.isArray(t.data)&&(this.nodes.set(t.data),t.data.length>0&&!this.activeNodeId()&&this.selectNode(t.data[0]._id,!1)),this.isLoading.set(!1)},error:()=>{this.isLoading.set(!1),this.messageService.add({severity:"error",summary:"Fetch Error",detail:"Failed to retrieve dynamic render modules from server."})}})}selectNode(t,i=!0){this.isLoading.set(!0),this.http.get(`${this.apiBase}/${t}`).subscribe({next:e=>{e.success&&e.data&&(this.activeNodeId.set(t),this.editorForm.patchValue({nodeId:e.data.nodeId,title:e.data.title,html:e.data.html||"",css:e.data.css||"",js:e.data.js||""}),this.recompilePreview(),i&&this.mobileActivePane.set("editor")),this.isLoading.set(!1)},error:()=>this.isLoading.set(!1)})}normalizeMediaPathsInCode(t){return t?t.replace(/(?:https?:\/\/[^"'\s)]+)?(\/api\/love\/media\/[^"'\s?)]+)(?:\?[^"'\s)]*)?/g,"$1"):""}readFileAsBase64(t){return new Promise((i,e)=>{let l=new FileReader;l.onload=()=>i(String(l.result||"")),l.onerror=()=>e(new Error(`Failed to read ${t.name}`)),l.readAsDataURL(t)})}async onAlbumMediaSelected(t){let i=t.target,e=Array.from(i.files||[]);if(e.length===0)return;let l=e.filter(u=>u.size<=15*1024*1024);if(l.length<e.length&&this.messageService.add({severity:"warn",summary:"Skipped Large Files",detail:`${e.length-l.length} file(s) exceeded 15 MB and were skipped.`}),l.length===0){i.value="";return}this.isUploadingMedia.set(!0);let d=[];try{for(let u=0;u<l.length;u++){let T=l[u];this.uploadProgress.set(`${u+1}/${l.length}`);let ue=await this.readFileAsBase64(T),k=await new Promise((ge,be)=>{this.http.post(`${this.mediaApiBase}/upload`,{filename:T.name,base64Content:ue,folder:"albums"}).subscribe({next:ge,error:be})});k?.success&&k.data?.url&&d.push(this.mediaUrl.normalizeForStorage(k.data.url))}d.length>0&&(this.uploadedMediaUrls.set(d),this.copyAllUploadedUrls(!1),this.messageService.add({severity:"success",summary:`${d.length} Photo(s) Uploaded`,detail:d.length===1?`${d[0]} copied to clipboard.`:`All ${d.length} paths copied as JS array items.`}))}catch(u){this.messageService.add({severity:"error",summary:"Upload Interrupted",detail:u?.error?.message||"Stopped while uploading to private repository."})}finally{this.isUploadingMedia.set(!1),this.uploadProgress.set(""),i.value=""}}copyAllUploadedUrls(t=!0){let i=this.uploadedMediaUrls();if(i.length===0)return;let e=i.length===1?i[0]:i.map(l=>`  "${l}"`).join(`,
`);navigator.clipboard?.writeText(e),t&&this.messageService.add({severity:"info",summary:"Copied",detail:i.length===1?"Media path copied to clipboard.":`${i.length} media paths copied as JS array items.`,life:1800})}buildPreviewMediaBridge(){let t=this.mediaUrl.getActiveToken();return`<script>
      (function () {
        var API_BASE = ${JSON.stringify(this.hostBase)};
        var TOKEN = ${JSON.stringify(t)};

        function resolveVaultMedia(url) {
          if (typeof url !== 'string') return url;
          var trimmed = url.trim();
          var idx = trimmed.indexOf('/api/love/media/');
          if (idx === -1) return url;

          var cleanPath = trimmed.slice(idx).replace(/([?&])token=[^&]*(&|$)/, '$1').replace(/[?&]$/, '');
          var sep = cleanPath.indexOf('?') === -1 ? '?' : '&';
          return API_BASE + cleanPath + (TOKEN ? sep + 'token=' + encodeURIComponent(TOKEN) : '');
        }

        window.resolveVaultMedia = resolveVaultMedia;

        function rewriteElement(el) {
          if (!el || el.nodeType !== 1) return;
          if (el.tagName === 'IMG') {
            var rawSrc = el.getAttribute('src');
            if (rawSrc && rawSrc.indexOf('/api/love/media/') !== -1) {
              var resolved = resolveVaultMedia(rawSrc);
              if (rawSrc !== resolved) el.setAttribute('src', resolved);
            }
          }
          var bg = el.style && el.style.backgroundImage;
          if (bg && bg.indexOf('/api/love/media/') !== -1) {
            el.style.backgroundImage = bg.replace(/(['"]?)([^'"\\)]*\\/api\\/love\\/media\\/[^'"\\)]+)\\1/g, function (_, q, u) {
              return q + resolveVaultMedia(u) + q;
            });
          }
        }

        var imgDesc = Object.getOwnPropertyDescriptor(HTMLImageElement.prototype, 'src');
        if (imgDesc && imgDesc.set) {
          Object.defineProperty(HTMLImageElement.prototype, 'src', {
            get: imgDesc.get,
            set: function (val) {
              imgDesc.set.call(this, resolveVaultMedia(val));
            }
          });
        }

        var origSetAttr = Element.prototype.setAttribute;
        Element.prototype.setAttribute = function (name, val) {
          if (name && name.toLowerCase() === 'src') {
            val = resolveVaultMedia(val);
          }
          return origSetAttr.call(this, name, val);
        };

        var observer = new MutationObserver(function (mutations) {
          mutations.forEach(function (m) {
            m.addedNodes.forEach(function (node) {
              if (node.nodeType !== 1) return;
              rewriteElement(node);
              if (node.querySelectorAll) {
                node.querySelectorAll('img, [style*="/api/love/media/"]').forEach(rewriteElement);
              }
            });
          });
        });

        observer.observe(document.documentElement, { childList: true, subtree: true });

        document.addEventListener('DOMContentLoaded', function () {
          document.querySelectorAll('img, [style*="/api/love/media/"]').forEach(rewriteElement);
        });
      })();
    <\/script>`}recompilePreview(){this.revokeBlob();let t=this.editorForm.get("html")?.value||"",i=this.editorForm.get("css")?.value||"",e=(this.editorForm.get("js")?.value||"").replace(/<\/script>/gi,"<\\/script>"),d=`<!DOCTYPE html>
  <html lang="en">
  <head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    ${this.buildPreviewMediaBridge()}
    <style>
      ${i}
    </style>
  </head>
  <body>
    ${t}
    <script>
      window.onerror = function(msg, url, line) {
        console.warn("Dynamic Sandbox Error: " + msg + " at line " + line);
        return false;
      };

      ${e}
    <\/script>
  </body>
  </html>`,u=new Blob([d],{type:"text/html;charset=utf-8"});this.activeBlobUrl=URL.createObjectURL(u),this.previewUrl.set(this.sanitizer.bypassSecurityTrustResourceUrl(this.activeBlobUrl))}revokeBlob(){this.activeBlobUrl&&(URL.revokeObjectURL(this.activeBlobUrl),this.activeBlobUrl=null)}loadPreset(t){t==="starmap"?this.editorForm.patchValue({html:`<div class="sky-container">
  <div class="glass-dialog">
    <span class="station-tag">COORDINATES // 13\xB004'N 80\xB014'E</span>
    <h2>The Night We Met</h2>
    <p>Every single star aligned exactly right on this coordinate.</p>
    <button id="revealBtn">Read Hidden Message</button>
    <div id="hidden-box" class="secret-text" style="display: none;">
      Forever wasn't long enough until you.
    </div>
  </div>
</div>`,css:`body {
  margin: 0;
  height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  background: radial-gradient(circle at center, #1b1035 0%, #06050e 100%);
  color: #fff;
  font-family: system-ui, -apple-system, sans-serif;
  overflow: hidden;
}
.glass-dialog {
  background: rgba(255, 255, 255, 0.05);
  border: 1px solid rgba(244, 114, 182, 0.3);
  padding: 2.5rem;
  border-radius: 24px;
  backdrop-filter: blur(16px);
  text-align: center;
  box-shadow: 0 0 40px rgba(236, 72, 153, 0.25);
  max-width: 400px;
}
.station-tag { font-size: 0.65rem; color: #a78bfa; letter-spacing: 0.15em; font-family: monospace; display: block; margin-bottom: 0.5rem; }
h2 { margin: 0 0 0.8rem; font-size: 1.6rem; color: #fff; }
p { font-size: 0.9rem; color: #cbd5e1; line-height: 1.5; }
button {
  background: linear-gradient(135deg, #a855f7, #ec4899);
  color: #fff;
  border: none;
  padding: 0.65rem 1.4rem;
  border-radius: 9999px;
  cursor: pointer;
  font-weight: 600;
  margin-top: 1rem;
}
.secret-text {
  margin-top: 1rem;
  color: #f472b6;
  font-weight: bold;
}`,js:`const btn = document.getElementById('revealBtn');
const box = document.getElementById('hidden-box');

if (btn && box) {
  btn.addEventListener('click', function() {
    box.style.display = box.style.display === 'none' ? 'block' : 'none';
  });
}`}):t==="polaroid"&&this.editorForm.patchValue({html:`<div class="polaroid-wrapper">
  <div class="polaroid-card" id="polaroidCard">
    <div class="photo-placeholder">\u{1F4F8}</div>
    <div class="caption">Our First Coffee Date \u2615</div>
  </div>
</div>`,css:`body {
  margin: 0;
  height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  background: #09090b;
}
.polaroid-card {
  background: #fbf7ee;
  padding: 1.25rem 1.25rem 2rem;
  border-radius: 6px;
  box-shadow: 0 15px 35px rgba(0,0,0,0.6);
  transform: rotate(-3deg);
  text-align: center;
  cursor: pointer;
  transition: transform 0.3s ease;
}
.polaroid-card:hover { transform: rotate(0deg) scale(1.05); }
.photo-placeholder {
  width: 240px;
  height: 240px;
  background: #18181b;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 3rem;
  border-radius: 4px;
}
.caption { margin-top: 1rem; color: #27272a; font-family: cursive, sans-serif; font-size: 1.2rem; }`,js:`const card = document.getElementById('polaroidCard');
if (card) {
  card.addEventListener('click', function() {
    alert('Every day with you is special.');
  });
}`}),this.mobileActivePane.set("editor"),this.recompilePreview()}createNewNodeTemplate(){this.activeNodeId.set(null),this.editorForm.reset({nodeId:`secret-${Date.now().toString().slice(-4)}`,title:"New Surprise Canvas",html:`<div class="vault-surprise-box">
  <h2>\u2728 Under the Same Sky \u2728</h2>
  <p>Tap below to decrypt this hidden memory coordinate.</p>
  <button id="actionBtn" class="action-btn">Reveal Memory</button>
  <div id="secret-target" class="hidden-note" style="display: none;">
    Every second spent with you is my favorite memory.
  </div>
</div>`,css:`body {
  margin: 0;
  height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  background: radial-gradient(circle at center, #1b1338 0%, #070712 100%);
  color: #fff;
  font-family: system-ui, sans-serif;
  text-align: center;
}
.vault-surprise-box {
  padding: 2.5rem;
  background: rgba(255, 255, 255, 0.05);
  border: 1px solid rgba(244, 114, 182, 0.3);
  border-radius: 20px;
  backdrop-filter: blur(16px);
  box-shadow: 0 0 35px rgba(236, 72, 153, 0.2);
}
.action-btn {
  background: linear-gradient(135deg, #a855f7, #ec4899);
  color: #fff;
  border: none;
  padding: 0.65rem 1.4rem;
  border-radius: 9999px;
  cursor: pointer;
  font-weight: 600;
  margin-top: 1rem;
}
.hidden-note {
  margin-top: 1.25rem;
  color: #f472b6;
  font-size: 1.1rem;
  font-weight: 500;
}`,js:`const btn = document.getElementById('actionBtn');
const target = document.getElementById('secret-target');

if (btn && target) {
  btn.onclick = function() {
    target.style.display = target.style.display === 'none' ? 'block' : 'none';
  };
}`}),this.activeCodeTab.set("html"),this.mobileActivePane.set("editor"),this.recompilePreview()}saveNode(){if(this.editorForm.invalid){this.editorForm.markAllAsTouched(),this.mobileActivePane.set("editor");return}let t=this.editorForm.value,i=N(E({},t),{html:this.normalizeMediaPathsInCode(t.html),css:this.normalizeMediaPathsInCode(t.css),js:this.normalizeMediaPathsInCode(t.js)}),e=this.activeNodeId();if(e){this.confirmationService.confirm({header:"Confirm Payload Update",message:`Are you sure you want to sync and overwrite "/US/dr/${i.nodeId}" (${i.title})?`,icon:"pi pi-cloud-upload",acceptLabel:"Yes, Sync Changes",rejectLabel:"Cancel",acceptButtonStyleClass:"p-button-sm confirm-edit-btn",rejectButtonStyleClass:"p-button-text p-button-sm text-secondary",accept:()=>this.executeSaveNode(i,e)});return}this.executeSaveNode(i,null)}executeSaveNode(t,i){this.isSubmitting.set(!0),(i?this.http.put(`${this.apiBase}/${i}`,t):this.http.post(this.apiBase,t)).subscribe({next:l=>{this.isSubmitting.set(!1),this.editorForm.patchValue({html:t.html,css:t.css,js:t.js}),this.recompilePreview(),this.messageService.add({severity:"success",summary:i?"Payload Synced":"Node Initialized",detail:`Node "/US/dr/${t.nodeId}" committed successfully.`}),!i&&l.data?._id&&this.activeNodeId.set(l.data._id),this.fetchNodes()},error:l=>{this.isSubmitting.set(!1);let d=l.status===409?"Node slug identifier already exists.":"Failed to save node.";this.messageService.add({severity:"error",summary:"Save Error",detail:d})}})}confirmDelete(){let t=this.activeNodeId();if(!t)return;let i=this.editorForm.get("nodeId")?.value;this.confirmationService.confirm({message:`Permanently delete secret node "/US/dr/${i}"? Linked buttons in timeline and letters will point to empty routes.`,header:"Delete Dynamic Render Payload",icon:"pi pi-exclamation-triangle",acceptLabel:"Yes, Delete",rejectLabel:"Cancel",acceptButtonStyleClass:"p-button-danger p-button-sm",rejectButtonStyleClass:"p-button-text p-button-sm text-secondary",accept:()=>{this.http.delete(`${this.apiBase}/${t}`).subscribe({next:()=>{this.messageService.add({severity:"info",summary:"Node Purged",detail:`Node "${i}" deleted.`}),this.activeNodeId.set(null),this.fetchNodes()},error:()=>{this.messageService.add({severity:"error",summary:"Delete Failed",detail:"Server rejected deletion request."})}})}})}static \u0275fac=function(i){return new(i||s)};static \u0275cmp=U({type:s,selectors:[["app-dynamic-render-manager"]],features:[L([O,D])],decls:116,vars:55,consts:[["albumPicker",""],["position","top-right"],[1,"ide-workspace-layout","pb-4"],[1,"ide-top-ribbon","d-flex","justify-content-between","align-items-center","flex-wrap","gap-2","mb-3","px-3","py-2"],[1,"d-flex","align-items-center","gap-2","min-w-0"],[1,"terminal-dots","d-none","d-sm-flex","gap-1"],[1,"dot-red"],[1,"dot-yellow"],[1,"dot-green"],[1,"ide-brand","font-monospace","text-truncate"],["class","route-slug-pill font-monospace text-truncate",4,"ngIf"],[1,"ribbon-actions-scroll","d-flex","align-items-center","gap-2"],[1,"preset-dropdown-group","d-flex","align-items-center","gap-1"],[1,"font-monospace","small","text-muted","me-1","d-none","d-md-inline"],["type","button","aria-label","Load Star Map Preset","pTooltip","Load Star Map Surprise",1,"preset-chip",3,"click"],["type","button","aria-label","Load Polaroid Preset","pTooltip","Load Polaroid Photo Surprise",1,"preset-chip",3,"click"],["type","file","accept","image/*","multiple","",1,"d-none",3,"change"],["type","button","aria-label","Upload Photos to Private Vault","pTooltip","Select 1 or more photos to upload & copy JS array paths",1,"ide-btn-media",3,"click","disabled"],[1,"me-1"],["type","button","class","uploaded-url-chip font-monospace","aria-label","Copy Uploaded Media Paths","pTooltip","Click to copy all uploaded paths as JS array items",3,"click",4,"ngIf"],["type","button","class","ide-btn-danger","aria-label","Delete Current Node","pTooltip","Erase this secret node",3,"click",4,"ngIf"],["type","button","aria-label","Create New Payload","pTooltip","Create a new secret payload",1,"ide-btn-new",3,"click"],[1,"pi","pi-plus","me-1"],["type","button","aria-label","Save and Deploy Payload",1,"ide-btn-deploy",3,"click","disabled"],["role","tablist","aria-label","Studio Workspace Panels",1,"mobile-pane-switcher","d-flex","d-md-none","mb-3"],["type","button","role","tab",1,"mobile-pane-btn",3,"click"],[1,"pi","pi-folder-open"],[1,"pi","pi-code"],[1,"pi","pi-play"],[1,"ide-workbench-grid"],[1,"ide-file-tree"],[1,"file-tree-header","d-flex","justify-content-between","align-items-center","px-3","py-2"],[1,"tree-title","font-monospace"],[1,"pi","pi-folder-open","me-2","text-pink-400"],["role","listbox","aria-label","Saved Dynamic Render Nodes",1,"tree-node-list"],["type","button","role","option",1,"tree-node-row","w-100","text-start","d-flex","align-items-center","justify-content-between","px-3","py-2",3,"active-file"],[1,"ide-code-matrix",3,"formGroup"],[1,"editor-meta-strip","px-3","py-2","d-flex","flex-column","flex-sm-row","gap-2","align-items-stretch","align-items-sm-center"],[1,"flex-grow-1"],["for","dr-title-input",1,"visually-hidden"],["id","dr-title-input","type","text","pInputText","","formControlName","title","placeholder","Surprise Title (e.g. Constellation Night Map)",1,"meta-input","title-field"],[1,"slug-wrap","d-flex","align-items-center"],[1,"slug-prefix","font-monospace"],["for","dr-slug-input",1,"visually-hidden"],["id","dr-slug-input","type","text","pInputText","","formControlName","nodeId","autocapitalize","off","autocomplete","off","spellcheck","false","placeholder","slug-name",1,"meta-input","slug-field","font-monospace"],[1,"code-tab-bar","d-flex","justify-content-between","align-items-center","px-2","px-sm-3"],["role","tablist","aria-label","Code Language Tabs",1,"d-flex","align-items-center","overflow-x-auto"],["type","button","role","tab",1,"code-tab-btn",3,"click"],[1,"pi","pi-code","me-1","text-orange-400"],[1,"pi","pi-palette","me-1","text-cyan-400"],[1,"pi","pi-bolt","me-1","text-yellow-400"],["type","button","aria-label","Run Preview","pTooltip","Recompile Sandbox",1,"btn-quick-run","font-monospace",3,"click"],[1,"pi","pi-refresh","me-1"],[1,"editor-viewport","position-relative"],[1,"code-block","h-100"],["for","dr-html-editor",1,"visually-hidden"],["id","dr-html-editor","pTextarea","","formControlName","html","placeholder","<!-- Write standard HTML markup here -->","autocapitalize","off","autocomplete","off","spellcheck","false",1,"code-textarea","font-monospace",3,"input"],["for","dr-css-editor",1,"visually-hidden"],["id","dr-css-editor","pTextarea","","formControlName","css","placeholder","/* Write scoped CSS styles here */","autocapitalize","off","autocomplete","off","spellcheck","false",1,"code-textarea","font-monospace",3,"input"],["for","dr-js-editor",1,"visually-hidden"],["id","dr-js-editor","pTextarea","","formControlName","js","placeholder","// Write interactive client JavaScript here","autocapitalize","off","autocomplete","off","spellcheck","false",1,"code-textarea","font-monospace",3,"input"],[1,"ide-preview-dock"],[1,"preview-header-bar","d-flex","justify-content-between","align-items-center","px-3","py-2"],[1,"d-flex","align-items-center","gap-2"],[1,"runtime-pulse-dot"],[1,"font-monospace","small","fw-bold","text-white"],[1,"device-switcher","d-none","d-md-flex","gap-1","p-1"],["type","button","aria-label","Desktop Preview Viewport","pTooltip","Desktop View",1,"device-btn",3,"click"],[1,"pi","pi-desktop"],["type","button","aria-label","Mobile Preview Viewport","pTooltip","Mobile Viewport",1,"device-btn",3,"click"],[1,"pi","pi-mobile"],[1,"preview-frame-container"],["title","Dynamic Render Live Preview","sandbox","allow-scripts allow-modals",1,"sandboxed-preview-iframe",3,"src"],[1,"d-flex","align-items-center","justify-content-center","h-100","text-muted","font-monospace","small"],["styleClass","cyber-confirm-dialog"],[1,"route-slug-pill","font-monospace","text-truncate"],[1,"pi","pi-link","me-1"],["type","button","aria-label","Copy Uploaded Media Paths","pTooltip","Click to copy all uploaded paths as JS array items",1,"uploaded-url-chip","font-monospace",3,"click"],[1,"pi","pi-copy","me-1"],[4,"ngIf"],["type","button","aria-label","Delete Current Node","pTooltip","Erase this secret node",1,"ide-btn-danger",3,"click"],[1,"pi","pi-trash","me-1"],["type","button","role","option",1,"tree-node-row","w-100","text-start","d-flex","align-items-center","justify-content-between","px-3","py-2",3,"click"],[1,"d-flex","align-items-center","gap-2","text-truncate","me-2"],[1,"pi","pi-code","file-icon"],[1,"text-truncate"],[1,"node-slug-title","d-block","text-truncate","font-monospace"],[1,"node-meta-title","small","text-muted","text-truncate","d-block"],["class","badge-active-indicator",4,"ngIf"],[1,"badge-active-indicator"],[1,"pi","pi-spin","pi-spinner","me-2"]],template:function(i,e){if(i&1){let l=M();c(0,"p-toast",1),n(1,"div",2)(2,"header",3)(3,"div",4)(4,"div",5),c(5,"span",6)(6,"span",7)(7,"span",8),r(),n(8,"div",4)(9,"span",9),a(10,"DR STUDIO"),r(),w(11,ve,3,1,"span",10),r()(),n(12,"div",11)(13,"div",12)(14,"span",13),a(15,"PRESETS:"),r(),n(16,"button",14),p("click",function(){return e.loadPreset("starmap")}),a(17,"\u2728 Star Map"),r(),n(18,"button",15),p("click",function(){return e.loadPreset("polaroid")}),a(19,"\u{1F4F8} Polaroid"),r()(),n(20,"input",16,0),p("change",function(u){return e.onAlbumMediaSelected(u)}),r(),n(22,"button",17),p("click",function(){x(l);let u=z(21);return _(u.click())}),c(23,"i",18),n(24,"span"),a(25),r()(),w(26,_e,4,2,"button",19)(27,we,4,0,"button",20),n(28,"button",21),p("click",function(){return e.createNewNodeTemplate()}),c(29,"i",22),n(30,"span"),a(31,"New"),r()(),n(32,"button",23),p("click",function(){return e.saveNode()}),c(33,"i",18),n(34,"span"),a(35),r()()()(),n(36,"nav",24)(37,"button",25),p("click",function(){return e.setMobilePane("nodes")}),c(38,"i",26),n(39,"span"),a(40),r()(),n(41,"button",25),p("click",function(){return e.setMobilePane("editor")}),c(42,"i",27),n(43,"span"),a(44,"Editor"),r()(),n(45,"button",25),p("click",function(){return e.setMobilePane("preview")}),c(46,"i",28),n(47,"span"),a(48,"Preview"),r()()(),n(49,"div",29)(50,"aside",30)(51,"div",31)(52,"span",32),c(53,"i",33),a(54),r()(),n(55,"div",34),j(56,Pe,9,8,"button",35,he),r()(),n(58,"section",36)(59,"div",37)(60,"div",38)(61,"label",39),a(62,"Surprise Title"),r(),c(63,"input",40),r(),n(64,"div",41)(65,"span",42),a(66,"/US/dr/"),r(),n(67,"label",43),a(68,"Route Slug"),r(),c(69,"input",44),r()(),n(70,"div",45)(71,"div",46)(72,"button",47),p("click",function(){return e.activeCodeTab.set("html")}),c(73,"i",48),a(74,"HTML "),r(),n(75,"button",47),p("click",function(){return e.activeCodeTab.set("css")}),c(76,"i",49),a(77,"CSS "),r(),n(78,"button",47),p("click",function(){return e.activeCodeTab.set("js")}),c(79,"i",50),a(80,"JS "),r()(),n(81,"button",51),p("click",function(){return e.runAndPreview()}),c(82,"i",52),n(83,"span"),a(84,"Run"),r()()(),n(85,"div",53)(86,"div",54)(87,"label",55),a(88,"HTML Markup"),r(),n(89,"textarea",56),p("input",function(){return e.recompilePreview()}),a(90,"          "),r()(),n(91,"div",54)(92,"label",57),a(93,"CSS Styles"),r(),n(94,"textarea",58),p("input",function(){return e.recompilePreview()}),a(95,"          "),r()(),n(96,"div",54)(97,"label",59),a(98,"JavaScript Interactions"),r(),n(99,"textarea",60),p("input",function(){return e.recompilePreview()}),a(100,"          "),r()()()(),n(101,"aside",61)(102,"div",62)(103,"div",63),c(104,"span",64),n(105,"span",65),a(106,"LIVE RUNTIME"),r()(),n(107,"div",66)(108,"button",67),p("click",function(){return e.previewDevice.set("desktop")}),c(109,"i",68),r(),n(110,"button",69),p("click",function(){return e.previewDevice.set("mobile")}),c(111,"i",70),r()()(),n(112,"div",71),R(113,Ce,1,1,"iframe",72)(114,ke,3,0,"div",73),r()()(),c(115,"p-confirmDialog",74),r()}if(i&2){let l;o(11),b("ngIf",(l=e.editorForm.get("nodeId"))==null?null:l.value),o(11),b("disabled",e.isUploadingMedia()),o(),S(e.isUploadingMedia()?"pi pi-spin pi-spinner":"pi pi-images"),o(2),y(e.isUploadingMedia()?"Uploading "+e.uploadProgress()+"...":"Upload Photos"),o(),b("ngIf",e.uploadedMediaUrls().length>0),o(),b("ngIf",e.activeNodeId()),o(5),b("disabled",e.isSubmitting()),o(),S(e.isSubmitting()?"pi pi-spin pi-spinner":"pi pi-cloud-upload"),o(2),y(e.activeNodeId()?"Sync":"Deploy"),o(2),m("active",e.mobileActivePane()==="nodes"),f("aria-selected",e.mobileActivePane()==="nodes"),o(3),P("Nodes (",e.nodes().length,")"),o(),m("active",e.mobileActivePane()==="editor"),f("aria-selected",e.mobileActivePane()==="editor"),o(4),m("active",e.mobileActivePane()==="preview"),f("aria-selected",e.mobileActivePane()==="preview"),o(4),f("data-mobile-pane",e.mobileActivePane()),o(),m("mobile-pane-hidden",e.mobileActivePane()!=="nodes"),o(4),P("NODE CLUSTERS (",e.nodes().length,") "),o(2),B(e.nodes()),o(2),m("mobile-pane-hidden",e.mobileActivePane()!=="editor"),b("formGroup",e.editorForm),o(14),m("active",e.activeCodeTab()==="html"),f("aria-selected",e.activeCodeTab()==="html"),o(3),m("active",e.activeCodeTab()==="css"),f("aria-selected",e.activeCodeTab()==="css"),o(3),m("active",e.activeCodeTab()==="js"),f("aria-selected",e.activeCodeTab()==="js"),o(8),m("d-none",e.activeCodeTab()!=="html"),o(5),m("d-none",e.activeCodeTab()!=="css"),o(5),m("d-none",e.activeCodeTab()!=="js"),o(5),m("mobile-pane-hidden",e.mobileActivePane()!=="preview"),o(7),m("active",e.previewDevice()==="desktop"),o(2),m("active",e.previewDevice()==="mobile"),o(2),m("mobile-simulation",e.previewDevice()==="mobile"),o(),A(e.previewUrl()?113:114),o(2),F($(54,fe))}},dependencies:[q,V,Z,G,W,Y,Q,K,ee,ie,te,de,ae,se,le,pe,ce,re,ne],styles:["[_nghost-%COMP%]{display:block;font-family:system-ui,-apple-system,sans-serif;color:#e2e8f0;max-width:100%;overflow-x:hidden}.ide-workspace-layout[_ngcontent-%COMP%]{width:100%;max-width:100%}.ide-top-ribbon[_ngcontent-%COMP%]{background:#0f0e20;border:1px solid rgba(255,255,255,.08);border-radius:14px}.terminal-dots[_ngcontent-%COMP%]   span[_ngcontent-%COMP%]{display:inline-block;width:10px;height:10px;border-radius:50%}.dot-red[_ngcontent-%COMP%]{background:#ef4444}.dot-yellow[_ngcontent-%COMP%]{background:#f59e0b}.dot-green[_ngcontent-%COMP%]{background:#10b981}.ide-brand[_ngcontent-%COMP%]{font-size:.72rem;letter-spacing:.12em;color:#a78bfa}.route-slug-pill[_ngcontent-%COMP%]{font-size:.72rem;background:#ec489926;border:1px solid rgba(236,72,153,.35);color:#f472b6;padding:.2rem .6rem;border-radius:6px;max-width:190px}.ribbon-actions-scroll[_ngcontent-%COMP%]{flex-wrap:wrap}.preset-chip[_ngcontent-%COMP%]{background:#ffffff0a;border:1px solid rgba(255,255,255,.1);color:#cbd5e1;font-size:.72rem;min-height:36px;padding:.3rem .65rem;border-radius:8px;cursor:pointer;white-space:nowrap;transition:all .2s ease}.preset-chip[_ngcontent-%COMP%]:hover{background:#ec489933;border-color:#ec4899;color:#fff}.ide-btn-new[_ngcontent-%COMP%], .ide-btn-deploy[_ngcontent-%COMP%], .ide-btn-danger[_ngcontent-%COMP%], .ide-btn-media[_ngcontent-%COMP%]{border:none;font-size:.78rem;font-weight:600;min-height:38px;padding:.42rem .85rem;border-radius:8px;cursor:pointer;white-space:nowrap;transition:all .2s ease;display:inline-flex;align-items:center;justify-content:center}.ide-btn-new[_ngcontent-%COMP%]{background:#ffffff0f;border:1px solid rgba(255,255,255,.12);color:#cbd5e1}.ide-btn-new[_ngcontent-%COMP%]:hover{background:#ffffff1f;color:#fff}.ide-btn-media[_ngcontent-%COMP%]{background:#a855f724;border:1px solid rgba(168,85,247,.38);color:#d8b4fe}.ide-btn-media[_ngcontent-%COMP%]:hover:not(:disabled){background:#a855f747;border-color:#c084fc;color:#fff}.ide-btn-media[_ngcontent-%COMP%]:disabled{opacity:.55;cursor:not-allowed}.uploaded-url-chip[_ngcontent-%COMP%]{background:#10b9811f;border:1px solid rgba(16,185,129,.35);color:#6ee7b7;font-size:.72rem;min-height:38px;padding:.34rem .7rem;border-radius:8px;cursor:pointer;max-width:175px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;display:inline-flex;align-items:center;transition:all .2s ease}.uploaded-url-chip[_ngcontent-%COMP%]:hover{background:#10b9813d;color:#fff}.ide-btn-danger[_ngcontent-%COMP%]{background:#ef44441f;border:1px solid rgba(239,68,68,.3);color:#fb7185}.ide-btn-danger[_ngcontent-%COMP%]:hover{background:#ef444440;color:#fff}.ide-btn-deploy[_ngcontent-%COMP%]{background:linear-gradient(135deg,#a855f7,#ec4899);color:#fff;box-shadow:0 0 15px #ec489959}.ide-btn-deploy[_ngcontent-%COMP%]:hover:not(:disabled){transform:translateY(-1px);box-shadow:0 0 20px #ec48998c}.ide-btn-deploy[_ngcontent-%COMP%]:disabled{opacity:.6;cursor:not-allowed}.mobile-pane-switcher[_ngcontent-%COMP%]{background:#0f0e20;border:1px solid rgba(255,255,255,.1);border-radius:12px;padding:.3rem;gap:.3rem}.mobile-pane-btn[_ngcontent-%COMP%]{flex:1 1 0%;min-height:44px;background:transparent;border:1px solid transparent;border-radius:9px;color:#94a3b8;font-size:.8rem;font-weight:600;display:inline-flex;align-items:center;justify-content:center;gap:.4rem;cursor:pointer;transition:all .2s ease}.mobile-pane-btn.active[_ngcontent-%COMP%]{background:linear-gradient(135deg,#a855f73d,#ec48993d);border-color:#ec48997a;color:#fff;box-shadow:0 4px 14px #ec489933}.ide-workbench-grid[_ngcontent-%COMP%]{display:grid;grid-template-columns:240px 1.1fr 1fr;height:calc(100vh - 170px);min-height:600px;background:#0d0c1c;border:1px solid rgba(255,255,255,.08);border-radius:16px;overflow:hidden}.ide-file-tree[_ngcontent-%COMP%]{background:#0f0e22;border-right:1px solid rgba(255,255,255,.08);display:flex;flex-direction:column;overflow:hidden}.tree-title[_ngcontent-%COMP%]{font-size:.68rem;letter-spacing:.14em;color:#94a3b8}.tree-node-list[_ngcontent-%COMP%]{overflow-y:auto;flex:1}.tree-node-row[_ngcontent-%COMP%]{background:transparent;border:none;border-bottom:1px solid rgba(255,255,255,.04);color:inherit;min-height:48px;cursor:pointer;transition:background .15s ease}.tree-node-row[_ngcontent-%COMP%]:hover{background:#ffffff0a}.tree-node-row.active-file[_ngcontent-%COMP%]{background:#ec489924;border-left:3px solid #ec4899}.node-slug-title[_ngcontent-%COMP%]{font-size:.82rem;color:#e2e8f0}.node-meta-title[_ngcontent-%COMP%]{font-size:.7rem;max-width:150px}.badge-active-indicator[_ngcontent-%COMP%]{font-size:.56rem;font-family:ui-monospace,monospace;padding:.18rem .4rem;background:#ec4899;color:#fff;border-radius:4px;flex-shrink:0}.ide-code-matrix[_ngcontent-%COMP%]{display:flex;flex-direction:column;min-width:0;border-right:1px solid rgba(255,255,255,.08);background:#080812}.editor-meta-strip[_ngcontent-%COMP%]{background:#111024;border-bottom:1px solid rgba(255,255,255,.08)}.meta-input[_ngcontent-%COMP%]{background:#ffffff08!important;border:1px solid rgba(255,255,255,.08)!important;color:#fff!important;font-size:.85rem!important;min-height:38px;padding:.35rem .6rem!important;border-radius:6px!important;transition:all .2s ease}.meta-input[_ngcontent-%COMP%]:focus{background:#ffffff0f!important;border-color:#ec489980!important}.title-field[_ngcontent-%COMP%]{font-weight:600;width:100%}.slug-wrap[_ngcontent-%COMP%]{background:#ffffff0a;border:1px solid rgba(255,255,255,.08);border-radius:6px;padding:0 .5rem;min-height:38px}.slug-prefix[_ngcontent-%COMP%]{font-size:.72rem;color:#94a3b8;white-space:nowrap}.slug-field[_ngcontent-%COMP%]{border:none!important;background:transparent!important;max-width:145px;color:#f472b6!important}.code-tab-bar[_ngcontent-%COMP%]{background:#0d0c1b;border-bottom:1px solid rgba(255,255,255,.06)}.code-tab-btn[_ngcontent-%COMP%]{background:none;border:none;border-bottom:2px solid transparent;color:#94a3b8;font-size:.76rem;font-family:ui-monospace,monospace;font-weight:600;min-height:42px;padding:.65rem .95rem;cursor:pointer;white-space:nowrap;transition:all .2s ease}.code-tab-btn[_ngcontent-%COMP%]:hover{color:#fff}.code-tab-btn.active[_ngcontent-%COMP%]{color:#fff;border-bottom-color:#ec4899;background:#ffffff08}.btn-quick-run[_ngcontent-%COMP%]{background:#a855f724;border:1px solid rgba(168,85,247,.3);border-radius:6px;color:#d8b4fe;font-size:.72rem;min-height:34px;padding:.25rem .65rem;cursor:pointer;white-space:nowrap}.btn-quick-run[_ngcontent-%COMP%]:hover{background:#ec489938;border-color:#ec4899;color:#fff}.editor-viewport[_ngcontent-%COMP%]{flex:1;overflow:hidden}.code-textarea[_ngcontent-%COMP%]{width:100%!important;height:100%!important;background:transparent!important;border:none!important;color:#f1f5f9!important;font-size:.84rem!important;line-height:1.6!important;padding:1rem 1.25rem!important;resize:none!important;box-shadow:none!important}.ide-preview-dock[_ngcontent-%COMP%]{display:flex;flex-direction:column;min-width:0;background:#06060c}.preview-header-bar[_ngcontent-%COMP%]{background:#0d0c1b;border-bottom:1px solid rgba(255,255,255,.08)}.runtime-pulse-dot[_ngcontent-%COMP%]{width:8px;height:8px;border-radius:50%;background:#10b981;box-shadow:0 0 8px #10b981}.device-switcher[_ngcontent-%COMP%]{background:#ffffff0a;border-radius:6px}.device-btn[_ngcontent-%COMP%]{background:none;border:none;color:#64748b;font-size:.85rem;width:32px;height:32px;border-radius:4px;cursor:pointer;display:inline-flex;align-items:center;justify-content:center}.device-btn.active[_ngcontent-%COMP%]{background:#ec489940;color:#f472b6}.preview-frame-container[_ngcontent-%COMP%]{flex:1;width:100%;height:100%;display:flex;align-items:center;justify-content:center;background:#000;overflow:hidden;transition:all .3s ease}.sandboxed-preview-iframe[_ngcontent-%COMP%]{width:100%;height:100%;border:none;background:#09090b}@media(min-width:769px){.preview-frame-container.mobile-simulation[_ngcontent-%COMP%]{background:#111024;padding:1.5rem}.preview-frame-container.mobile-simulation[_ngcontent-%COMP%]   .sandboxed-preview-iframe[_ngcontent-%COMP%]{width:375px;height:667px;max-height:100%;border-radius:24px;border:2px solid rgba(255,255,255,.15);box-shadow:0 0 40px #000000e6}}  .cyber-confirm-dialog .p-dialog-header{background:#14132b!important;border-bottom:1px solid rgba(255,255,255,.08)!important;color:#fff!important;padding:1.1rem 1.4rem!important}  .cyber-confirm-dialog .p-dialog-content{background:#0f0e20!important;color:#cbd5e1!important;padding:1.35rem 1.4rem!important;font-size:.92rem}  .cyber-confirm-dialog .p-confirm-dialog-icon{color:#f472b6!important;font-size:1.4rem!important}  .cyber-confirm-dialog .p-dialog-footer{background:#121126!important;border-top:1px solid rgba(255,255,255,.06)!important;padding:.9rem 1.4rem!important;display:flex;justify-content:flex-end;gap:.5rem}  .confirm-edit-btn.p-button{background:linear-gradient(135deg,#a855f7,#ec4899)!important;border:none!important;color:#fff!important;font-weight:600;border-radius:9999px!important}@media(max-width:1100px)and (min-width:769px){.ide-workbench-grid[_ngcontent-%COMP%]{grid-template-columns:200px 1fr;grid-template-rows:minmax(420px,1fr) minmax(420px,1fr);height:auto}.ide-preview-dock[_ngcontent-%COMP%]{grid-column:1 / -1;border-top:1px solid rgba(255,255,255,.08);min-height:440px}}@media(max-width:768px){.ide-top-ribbon[_ngcontent-%COMP%]{padding:.75rem!important;gap:.65rem!important}.ribbon-actions-scroll[_ngcontent-%COMP%]{width:100%;flex-wrap:nowrap;overflow-x:auto;padding-bottom:.25rem;-webkit-overflow-scrolling:touch;scrollbar-width:none}.ribbon-actions-scroll[_ngcontent-%COMP%]::-webkit-scrollbar{display:none}.ide-btn-new[_ngcontent-%COMP%], .ide-btn-deploy[_ngcontent-%COMP%], .ide-btn-danger[_ngcontent-%COMP%], .ide-btn-media[_ngcontent-%COMP%], .preset-chip[_ngcontent-%COMP%], .uploaded-url-chip[_ngcontent-%COMP%]{min-height:42px;padding:.45rem .85rem;font-size:.8rem}.ide-workbench-grid[_ngcontent-%COMP%]{display:block;height:auto;min-height:0;border-radius:14px}.mobile-pane-hidden[_ngcontent-%COMP%]{display:none!important}.ide-file-tree[_ngcontent-%COMP%]{border-right:none;max-height:68vh}.tree-node-row[_ngcontent-%COMP%]{min-height:54px;padding-top:.75rem!important;padding-bottom:.75rem!important}.node-meta-title[_ngcontent-%COMP%]{max-width:220px}.ide-code-matrix[_ngcontent-%COMP%]{border-right:none}.slug-field[_ngcontent-%COMP%]{max-width:none;width:100%}.meta-input[_ngcontent-%COMP%], .code-textarea[_ngcontent-%COMP%]{font-size:16px!important}.code-textarea[_ngcontent-%COMP%]{min-height:54vh!important;padding:.85rem 1rem!important}.ide-preview-dock[_ngcontent-%COMP%]{height:68vh;min-height:440px}}"]})};export{me as DynamicRenderManager};
