import{a as q}from"./chunk-NJN55UGG.js";import"./chunk-B76SFUCQ.js";import{d as j,e as K}from"./chunk-ZMM727P3.js";import"./chunk-TB6L5FM2.js";import{o as z,p as H,q as N,s as U}from"./chunk-FXGVM4H5.js";import{b as $,d as A,f as L}from"./chunk-SW25KMMQ.js";import{Aa as k,Dc as B,Ea as O,Fa as l,Gb as C,Ib as T,Jb as p,Kb as E,Lb as D,O as f,Qa as S,U as v,V as x,ac as R,bb as u,cb as g,ea as m,hb as w,ib as o,jb as r,kb as s,pc as I,rb as _,tb as h,vb as c,wc as V}from"./chunk-BMOK6NN5.js";function W(i,n){if(i&1&&(o(0,"span",13),s(1,"span",16),o(2,"span"),p(3),r()()),i&2){let e=c();l(3),E(e.renderSlug())}}function G(i,n){if(i&1){let e=_();o(0,"button",20),h("click",function(){v(e);let d=c(2);return x(d.toggleCinemaMode())}),s(1,"i"),r()}if(i&2){let e=c(2);C("active-cinema",e.effectiveCinemaMode()),w("pTooltip",e.effectiveCinemaMode()?"Exit Cinema View (Esc)":"Expand Cinema View"),l(),T(e.effectiveCinemaMode()?"pi pi-window-minimize":"pi pi-window-maximize")}}function J(i,n){if(i&1){let e=_();o(0,"button",17),h("click",function(){v(e);let d=c();return x(d.replayRender())}),s(1,"i",18),r(),u(2,G,2,5,"button",19)}if(i&2){let e=c();l(),C("pi-spin",e.isReplaying()),l(),g(e.isMobileView()?-1:2)}}function Y(i,n){if(i&1&&(o(0,"div",15)(1,"div",21),s(2,"i",22),r(),o(3,"span",23),p(4),r(),o(5,"p",24),p(6,"Assembling interactive surprise node..."),r()()),i&2){let e=c();l(4),D("DECRYPTING COORDINATE // ",e.renderSlug())}}function Q(i,n){if(i&1){let e=_();o(0,"div",15)(1,"div",25),s(2,"i",26),r(),o(3,"h3",27),p(4,"Coordinate Uncharted"),r(),o(5,"p",28),p(6,"This secret node could not be located in the orbit archive."),r(),o(7,"button",29),h("click",function(){v(e);let d=c();return x(d.goBack())}),r()()}}function X(i,n){if(i&1&&s(0,"iframe",30),i&2){let e=c(2);w("srcdoc",e.safePayload(),k)}}function Z(i,n){if(i&1&&s(0,"iframe",31),i&2){let e=c(2);w("srcdoc",e.safePayload(),k)}}function ee(i,n){if(i&1&&u(0,X,1,1,"iframe",30)(1,Z,1,1,"iframe",31),i&2){let e=c();g(e.isMobileView()?0:1)}}var F=class i{sanitizer=f($);http=f(B);route=f(A);router=f(L);location=f(I);mediaUrl=f(q);hostBase=this.mediaUrl.hostBase;apiBase=`${this.hostBase}/api/love/dynamic-renders/node`;routeSub;rawCompiledHtml="";MOBILE_BREAKPOINT=768;isMobileView=m(this.checkIsMobile());safePayload=m(null);renderTitle=m("Secret Coordinate");renderSlug=m("");isLoading=m(!0);hasError=m(!1);isCinemaMode=m(!1);isReplaying=m(!1);effectiveCinemaMode=R(()=>!this.isMobileView()&&this.isCinemaMode());ngOnInit(){this.syncViewportState(),this.isMobileView()||this.isCinemaMode.set(!0),this.routeSub=this.route.paramMap.subscribe(n=>{let e=n.get("id");e?(this.renderSlug.set(e),this.fetchPayload(e)):(this.isLoading.set(!1),this.hasError.set(!0))})}ngOnDestroy(){this.routeSub&&this.routeSub.unsubscribe()}onWindowResize(){this.syncViewportState()}onEscapeKey(){this.effectiveCinemaMode()&&this.isCinemaMode.set(!1)}checkIsMobile(){return typeof window<"u"&&window.innerWidth<=this.MOBILE_BREAKPOINT}syncViewportState(){let n=this.checkIsMobile();this.isMobileView.set(n),n&&this.isCinemaMode()&&this.isCinemaMode.set(!1)}fetchPayload(n){this.isLoading.set(!0),this.hasError.set(!1),this.safePayload.set(null),this.http.get(`${this.apiBase}/${encodeURIComponent(n)}`).subscribe({next:e=>{let t=e?.data?e.data:e;if(!t||!t.html&&!t.css&&!t.js){this.isLoading.set(!1),this.hasError.set(!0);return}this.renderTitle.set(t.title||"Secret Coordinate"),this.rawCompiledHtml=this.compileDocument(t.html||"",t.css||"",t.js||""),this.safePayload.set(this.sanitizer.bypassSecurityTrustHtml(this.rawCompiledHtml)),this.isLoading.set(!1)},error:e=>{console.error("Failed to retrieve dynamic render payload:",e),this.isLoading.set(!1),this.hasError.set(!0)}})}buildUniversalMediaBridge(){let n=this.mediaUrl.getActiveToken();return`<script>
      (function () {
        var API_BASE = ${JSON.stringify(this.hostBase)};
        var TOKEN = ${JSON.stringify(n)};

        function resolveVaultMedia(url) {
          if (typeof url !== 'string') return url;
          var trimmed = url.trim();
          var idx = trimmed.indexOf('/api/love/media/');
          if (idx === -1) return url;

          // Normalize any relative or stale-token /api/love/media/ URL to current host + fresh JWT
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

        // 1. Intercept img.src = ... (covers lightbox, new Image(), Three.js TextureLoader)
        var imgDesc = Object.getOwnPropertyDescriptor(HTMLImageElement.prototype, 'src');
        if (imgDesc && imgDesc.set) {
          Object.defineProperty(HTMLImageElement.prototype, 'src', {
            get: imgDesc.get,
            set: function (val) {
              imgDesc.set.call(this, resolveVaultMedia(val));
            }
          });
        }

        // 2. Intercept setAttribute('src', ...)
        var origSetAttr = Element.prototype.setAttribute;
        Element.prototype.setAttribute = function (name, val) {
          if (name && name.toLowerCase() === 'src') {
            val = resolveVaultMedia(val);
          }
          return origSetAttr.call(this, name, val);
        };

        // 3. Intercept innerHTML cards (PHOTO_PAIRS, GALLERY_PHOTOS, CINEMA_PHOTOS, MAGNETIC_PHOTOS, etc.)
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
    <\/script>`}compileDocument(n,e,t){let d=t.replace(/<\/script>/gi,"<\\/script>"),M=`<base href="${document.baseURI}" />`,P=this.buildUniversalMediaBridge(),b=e.trim()?`<style>
${e}
</style>`:"",y=d.trim()?`<script>
${d}
<\/script>`:"";if(/<!doctype|<html[\s>]/i.test(n)){let a=n;return/<head[\s>]/i.test(a)?a=a.replace(/<head([^>]*)>/i,`<head$1>
    ${M}
    ${P}`):a=`${M}
${P}
${a}`,b&&(a=/<\/head>/i.test(a)?a.replace(/<\/head>/i,`${b}
</head>`):`${b}
${a}`),y&&(a=/<\/body>/i.test(a)?a.replace(/<\/body>/i,`${y}
</body>`):`${a}
${y}`),a}return`<!DOCTYPE html>
    <html lang="en">
      <head>
        <meta charset="UTF-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        ${M}
        ${P}
        <style>
          *, *::before, *::after {
            box-sizing: border-box;
          }
          html, body {
            margin: 0;
            padding: 0;
            width: 100%;
            min-height: 100%;
            overflow-x: hidden;
          }
          img {
            max-width: 100%;
            height: auto;
          }
        </style>
        ${b}
      </head>
      <body>
        ${n}
        ${y}
      </body>
    </html>`}replayRender(){!this.rawCompiledHtml||this.isReplaying()||(this.isReplaying.set(!0),this.safePayload.set(null),setTimeout(()=>{this.safePayload.set(this.sanitizer.bypassSecurityTrustHtml(this.rawCompiledHtml)),setTimeout(()=>this.isReplaying.set(!1),350)},60))}toggleCinemaMode(){this.isMobileView()||this.isCinemaMode.update(n=>!n)}goBack(){window.history.length>1?this.location.back():this.router.navigate(["/US/memory"])}static \u0275fac=function(e){return new(e||i)};static \u0275cmp=S({type:i,selectors:[["app-dynamic-render"]],hostBindings:function(e,t){e&1&&h("resize",function(){return t.onWindowResize()},O)("keydown.escape",function(){return t.onEscapeKey()},O)},decls:22,vars:8,consts:[[1,"dr-universe-stage"],[1,"stage-top-beam"],[1,"dr-hud-bar"],[1,"hud-left"],["type","button","pTooltip","Return to Previous View","tooltipPosition","bottom",1,"hud-back-btn",3,"click"],[1,"pi","pi-arrow-left"],[1,"d-none","d-sm-inline"],[1,"hud-divider"],[1,"hud-meta","text-truncate"],[1,"hud-eyebrow","font-monospace","d-block"],[1,"pi","pi-sparkles","me-1","text-pink-400"],[1,"hud-title","m-0","text-truncate"],[1,"hud-actions"],[1,"hud-node-pill","font-monospace","d-none","d-lg-inline-flex"],[1,"dr-viewport-frame"],[1,"dr-state-overlay"],[1,"node-live-dot"],["type","button","pTooltip","Replay Experience","tooltipPosition","bottom","aria-label","Replay Experience",1,"hud-icon-btn",3,"click"],[1,"pi","pi-refresh"],["type","button","tooltipPosition","bottom","aria-label","Toggle Cinema View",1,"hud-icon-btn","fullscreen-toggle-btn","d-none","d-md-inline-flex",3,"active-cinema","pTooltip"],["type","button","tooltipPosition","bottom","aria-label","Toggle Cinema View",1,"hud-icon-btn","fullscreen-toggle-btn","d-none","d-md-inline-flex",3,"click","pTooltip"],[1,"decrypt-halo","mb-3"],[1,"pi","pi-spin","pi-sparkles","text-pink-400","fs-3"],[1,"state-tag","font-monospace","mb-1"],[1,"state-subtext","m-0"],[1,"decrypt-halo","error-halo","mb-3"],[1,"pi","pi-exclamation-circle","text-danger","fs-3"],[1,"text-white","fw-bold","mb-1"],[1,"state-subtext","mb-4"],["pButton","","pRipple","","type","button","label","Return Back","icon","pi pi-compass",1,"p-button-rounded","p-button-sm","return-orbit-btn",3,"click"],["title","Secret Interactive Experience","allow","autoplay; clipboard-write; microphone; camera; geolocation","sandbox","allow-scripts allow-same-origin allow-modals allow-popups allow-popups-to-escape-sandbox allow-forms allow-downloads allow-pointer-lock",1,"dr-live-iframe",3,"srcdoc"],["title","Secret Interactive Experience","allow","autoplay; fullscreen; clipboard-write; microphone; camera; geolocation","sandbox","allow-scripts allow-same-origin allow-modals allow-popups allow-popups-to-escape-sandbox allow-forms allow-downloads allow-pointer-lock",1,"dr-live-iframe",3,"srcdoc"]],template:function(e,t){e&1&&(o(0,"section",0),s(1,"div",1),o(2,"header",2)(3,"div",3)(4,"button",4),h("click",function(){return t.goBack()}),s(5,"i",5),o(6,"span",6),p(7,"Back"),r()(),s(8,"div",7),o(9,"div",8)(10,"span",9),s(11,"i",10),p(12,"SECRET ARTIFACT "),r(),o(13,"h2",11),p(14),r()()(),o(15,"div",12),u(16,W,4,1,"span",13),u(17,J,3,3),r()(),o(18,"div",14),u(19,Y,7,1,"div",15),u(20,Q,8,0,"div",15),u(21,ee,2,1),r()()),e&2&&(C("cinema-fullscreen",t.effectiveCinemaMode()),l(14),E(t.renderTitle()),l(2),g(t.renderSlug()&&!t.isLoading()&&!t.hasError()?16:-1),l(),g(t.safePayload()?17:-1),l(2),g(t.isLoading()?19:-1),l(),g(!t.isLoading()&&t.hasError()?20:-1),l(),g(!t.isLoading()&&!t.hasError()&&t.safePayload()?21:-1))},dependencies:[V,U,N,H,z,K,j],styles:[".dr-universe-stage[_ngcontent-%COMP%]{position:relative;display:flex;flex-direction:column;width:100%;height:calc(100vh - 8rem);height:calc(100dvh - 8rem);min-height:520px;border-radius:26px;overflow:hidden;background:linear-gradient(165deg,#14122ae0,#0a0916f0);border:1px solid rgba(236,72,153,.28);box-shadow:0 28px 65px -15px #000000e0,0 0 40px #a855f729,inset 0 1px #ffffff1f;transition:all .32s cubic-bezier(.16,1,.3,1)}.stage-top-beam[_ngcontent-%COMP%]{height:2px;width:100%;background:linear-gradient(90deg,transparent 0%,#a855f7 35%,#ec4899 65%,transparent 100%);opacity:.85;flex-shrink:0}@media(min-width:769px){.dr-universe-stage.cinema-fullscreen[_ngcontent-%COMP%]{position:fixed;inset:5.25rem 1.25rem 1.25rem;width:auto;height:auto;min-height:0;border-radius:24px;border:1px solid rgba(236,72,153,.36);z-index:40;background:#070712;box-shadow:0 35px 80px -15px #000000eb,0 0 50px #ec489933}}.dr-hud-bar[_ngcontent-%COMP%]{display:flex;align-items:center;justify-content:space-between;gap:.85rem;padding:.72rem 1.2rem;background:#100f22e6;backdrop-filter:blur(22px) saturate(160%);-webkit-backdrop-filter:blur(22px) saturate(160%);border-bottom:1px solid rgba(255,255,255,.08);flex-shrink:0;z-index:2}.hud-left[_ngcontent-%COMP%]{display:flex;align-items:center;gap:.8rem;min-width:0}.hud-back-btn[_ngcontent-%COMP%]{display:inline-flex;align-items:center;gap:.45rem;background:#ffffff0d;border:1px solid rgba(255,255,255,.12);color:#e2e8f0;font-size:.8rem;font-weight:600;padding:.44rem .9rem;border-radius:9999px;cursor:pointer;flex-shrink:0;transition:all .2s ease}.hud-back-btn[_ngcontent-%COMP%]:hover{background:#ec48992e;border-color:#ec489973;color:#f472b6;transform:translate(-2px)}.hud-divider[_ngcontent-%COMP%]{width:1px;height:24px;background:#ffffff1a;flex-shrink:0}.hud-eyebrow[_ngcontent-%COMP%]{font-size:.6rem;letter-spacing:.18em;color:#c084fc;line-height:1.15}.hud-title[_ngcontent-%COMP%]{font-size:.96rem;font-weight:700;color:#fff;letter-spacing:-.01em;line-height:1.25}.hud-actions[_ngcontent-%COMP%]{display:flex;align-items:center;gap:.5rem;flex-shrink:0}.hud-node-pill[_ngcontent-%COMP%]{align-items:center;gap:.45rem;padding:.32rem .75rem;border-radius:9999px;background:#ffffff0a;border:1px solid rgba(255,255,255,.08);font-size:.66rem;letter-spacing:.08em;color:#94a3b8;margin-right:.15rem}.node-live-dot[_ngcontent-%COMP%]{width:6px;height:6px;border-radius:50%;background:#ec4899;box-shadow:0 0 8px #ec4899;animation:_ngcontent-%COMP%_pulseDot 2s infinite ease-in-out}@keyframes _ngcontent-%COMP%_pulseDot{0%,to{opacity:.5;transform:scale(.9)}50%{opacity:1;transform:scale(1.2)}}.hud-icon-btn[_ngcontent-%COMP%]{width:36px;height:36px;border-radius:50%;background:#ffffff0d;border:1px solid rgba(255,255,255,.12);color:#cbd5e1;display:inline-flex;align-items:center;justify-content:center;font-size:.84rem;cursor:pointer;transition:all .2s ease}.hud-icon-btn[_ngcontent-%COMP%]:hover, .hud-icon-btn.active-cinema[_ngcontent-%COMP%]{background:#ec489933;border-color:#ec489980;color:#f472b6;box-shadow:0 0 14px #ec489940}.dr-viewport-frame[_ngcontent-%COMP%]{position:relative;flex:1 1 auto;width:100%;height:100%;background:#05050d;overflow:hidden}.dr-live-iframe[_ngcontent-%COMP%]{display:block;width:100%;height:100%;border:none;background:transparent}.dr-state-overlay[_ngcontent-%COMP%]{position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;padding:2rem;background:radial-gradient(circle at center,#181530bf,#070712 85%)}.decrypt-halo[_ngcontent-%COMP%]{width:68px;height:68px;border-radius:50%;background:radial-gradient(circle,#ec489938,#a855f70f 75%);border:1px solid rgba(236,72,153,.42);display:flex;align-items:center;justify-content:center;box-shadow:0 0 28px #ec48994d}.error-halo[_ngcontent-%COMP%]{background:#ef444424;border-color:#ef444466;box-shadow:0 0 25px #ef444440}.state-tag[_ngcontent-%COMP%]{font-size:.72rem;letter-spacing:.16em;color:#f472b6}.state-subtext[_ngcontent-%COMP%]{font-size:.88rem;color:#94a3b8;max-width:380px;line-height:1.5}  .return-orbit-btn.p-button{background:linear-gradient(135deg,#a855f7,#ec4899)!important;border:none!important;font-weight:600;box-shadow:0 8px 20px #ec489959}@media(max-width:768px){.dr-universe-stage[_ngcontent-%COMP%]{height:calc(100vh - 6.25rem);height:calc(100dvh - 6.25rem);min-height:440px;border-radius:20px}.fullscreen-toggle-btn[_ngcontent-%COMP%]{display:none!important}.dr-hud-bar[_ngcontent-%COMP%]{padding:.6rem .85rem;gap:.6rem}.hud-back-btn[_ngcontent-%COMP%]{padding:.45rem .65rem}.hud-divider[_ngcontent-%COMP%]{height:20px}.hud-title[_ngcontent-%COMP%]{font-size:.86rem}.hud-icon-btn[_ngcontent-%COMP%]{width:38px;height:38px}}"]})};export{F as DynamicRender};
