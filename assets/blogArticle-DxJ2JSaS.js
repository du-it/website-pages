import{o as e,s as t}from"./CareerService-Tnqq19eI.js";import{c,i,l,n,r,s,t as a,u}from"./ShortlistButton-BtP8b6kh.js";import{n as o,t as d}from"./AbstractBaseModalView-N8s2wybj.js";import{t as f}from"./PageInit-jiyjwWmE.js";var p=class{i18n;constructor(e){this.i18n=e}render(e,t){let i=t?.siteUrl||`https://www.du-it.de`,l=this.i18n.getLang(),n=l===`en`&&e.title_en?e.title_en:e.title,s=l===`en`&&e.excerpt_en?e.excerpt_en:e.excerpt,a=`${i}${c.assetFile(t,`logos`,`du-it-logo-google-square.svg`)}`,u={"@context":`https://schema.org`,"@type":`BlogPosting`,headline:n,description:s,image:e.thumbnailPath?`${i}/assets/${e.thumbnailPath}`:`${i}${c.assetFile(t,`images`,`og-preview.png`)}`,datePublished:new Date(e.date).toISOString(),dateModified:new Date(e.updated||e.date).toISOString(),author:{"@type":`Person`,name:e.author,url:`${i}/#person`},publisher:{"@type":`Organization`,name:t?.branding?.legalName||t?.company||`du-it`,logo:{"@type":`ImageObject`,url:a}},mainEntityOfPage:`${i}/blog-article.html?post=${e.id}`},o={"@context":`https://schema.org`,"@type":`BreadcrumbList`,itemListElement:[{"@type":`ListItem`,position:1,name:l===`en`?`Home`:`Startseite`,item:i},{"@type":`ListItem`,position:2,name:`Blog`,item:`${i}/#blog`},{"@type":`ListItem`,position:3,name:n}]};r.injectJsonLd(`schema-blogposting`,u),r.injectJsonLd(`schema-breadcrumb`,o)}},m=class extends d{modalId=`global-info-modal`;titleId=`info-modal-title`;contentId=`info-modal-body`;render(){super.render();let e=document.getElementById(this.contentId);e&&e.classList.add(`info-modal__body`)}setContent(e){let t=document.getElementById(this.contentId);t&&(t.innerHTML=e)}},h=class extends o{view;constructor(e){super(e),this.view=e}init(){super.init(),this.setupInfoListeners()}setupInfoListeners(){document.addEventListener(`click`,e=>{let t=e.target.closest(`[data-info-template]`);if(!t)return;e.preventDefault();let c=t.getAttribute(`data-info-template`);c&&this.openTemplate(c)})}openTemplate(e){let t=document.getElementById(e);t&&(this.view.setTitle(t.dataset.title||``),this.view.setContent(t.innerHTML),this.open())}},g=class{static init(){document.querySelectorAll(`.code-block`).forEach(e=>{e.querySelector(`.code-block__header`)||this.setupBlock(e)})}static setupBlock(e){let t=e.querySelector(`pre`);if(!t)return;let c=`
            <div class="code-block__header">
                <span class="code-block__lang">${e.dataset.language||`Code`}</span>
                <button class="code-block__copy-btn" title="In Zwischenablage kopieren" aria-label="Code in Zwischenablage kopieren">
                    <i class="fa-regular fa-copy"></i>
                </button>
            </div>
        `;e.insertAdjacentHTML(`afterbegin`,c);let i=document.createElement(`div`);i.className=`code-block__body`,e.appendChild(i),i.appendChild(t);let l=e.querySelector(`.code-block__copy-btn`);l?.addEventListener(`click`,()=>{let e=t.innerText||``;navigator.clipboard.writeText(e).then(()=>{l.innerHTML=`<i class="fa-solid fa-check"></i>`,l.classList.add(`is-copied`),setTimeout(()=>{l.innerHTML=`<i class="fa-regular fa-copy"></i>`,l.classList.remove(`is-copied`)},2e3)})})}};document.addEventListener(`DOMContentLoaded`,async()=>{let{i18n:r,globalConfig:o,themeService:d}=await f.run();new h(new m).init();let v=document.getElementById(`blog-article-root`);if(!v)return;let y=null,b=c.assetFile(o,`images`,`dirk-ulrich-portrait-2-square.webp`);v.innerHTML=`
        <div class="fixed inset-0 z-0 bg-canvas transition-colors duration-500"></div>
        <div class="h-screen w-full overflow-hidden relative z-10 flex flex-col">
            
            <header class="w-full shrink-0 bg-surface border-b border-subtle py-3 px-6 flex justify-between items-center z-50 shadow-sm">
                <div class="flex items-center gap-6">
                    <a href="/index.html#hero" class="group transition-transform hover:scale-105 shrink-0" aria-label="Startseite du-it">
                        ${l.render(o,r,{size:`small`,showSlogan:!1,logoPosition:`left`,animate:u.NONE,logoSize:`w-6 h-6`})}
                    </a>
                    
                    <a href="/blog-overview.html" id="back-to-blog-link" class="inline-flex items-center gap-2 text-muted hover:text-amber-600 dark:hover:text-cyan-400 transition-colors text-sm font-sans font-bold group border-l border-subtle pl-6">
                        <i class="fa-solid fa-arrow-left text-xs transition-transform group-hover:-translate-x-1"></i> 
                        ${r.t(`sections.blog.article.back_to_overview`)||`Zurück zur Blog-Übersicht`}
                    </a>
                </div>
                
                <div class="flex items-center gap-2">
                    ${e.languageToggle(`lang-toggle-article`,r)}
                    ${e.themeToggle(`theme-toggle-article`,r)}
                </div>
            </header>

            <main class="site-layout__main-content flex-1 h-full overflow-y-auto overflow-x-hidden scroll-smooth px-4 sm:px-6 py-8" id="main-scroll">
                <div class="max-w-3xl mx-auto space-y-10 pb-12">
                    
                    <div id="article-header-container"></div>
                    <div id="article-takeaways-container"></div>
                    <div id="article-content-body" class="w-full"></div>

                    <div id="author-bio-card" class="hidden">
                        <div class="pt-8 border-t border-subtle flex flex-col sm:flex-row items-center gap-6 bg-surface p-6 rounded-2xl">
                            <img src="${b}" alt="Dirk Ulrich" class="w-20 h-20 rounded-2xl object-cover border-2 border-brand-500/30 shrink-0">
                            <div>
                                <h4 class="text-lg font-bold text-primary mb-1">Dirk Ulrich</h4>
                                <p class="text-xs font-mono blog-article__author-role mb-2">Senior Java Backend Developer</p>
                                <p class="text-xs text-muted leading-relaxed" id="author-bio-text">
                                    ${r.t(`sections.blog.author_bio`)||`Freiberuflicher Softwareentwickler im Enterprise-Umfeld mit Spezialisierung auf Java, Spring Boot Microservices und moderne KI-Integrationsmuster.`}
                                </p>
                            </div>
                        </div>
                    </div>
                </div>

                <!-- Slot für den Shortlist-FAB -->
                <div id="shortlist-button-container"></div>
            </main>
            
            <div id="footer-container" class="w-full shrink-0 pb-6 pl-4 md:pl-16 pr-4 md:pr-16 border-t border-subtle bg-surface/30"></div>
        </div>

        <!-- Slot für die RightSidebar (Drawer & Modal) -->
        <div id="right-sidebar-container"></div>
    `,new n(`footer-container`,r,o).render();let x=new i(`right-sidebar-container`,r,o);x.render();let S=new a(`shortlist-button-container`,r,o,{behavior:`docked`});S.render(),new t(r,o,[`lang-toggle-article`]).init(),document.getElementById(`theme-toggle-article`)?.addEventListener(`click`,()=>d.toggleTheme());let C=new URLSearchParams(window.location.search).get(`post`),w=async e=>{try{let t=(await(await fetch(c.dataFile(o,s.BLOG_INDEX))).json()).posts.find(e=>e.id===C&&e.visible);if(!t){let e=document.getElementById(`article-content-body`);e&&(e.innerHTML=`<p class="text-red-500">Artikel nicht gefunden.</p>`);return}let i=t.metaPath.replace(`{lang}`,e),l=t.contentPath.replace(`{lang}`,e),n=await(await fetch(`/assets/${i}`)).json();y=n;let a=await(await fetch(`/assets/${l}`)).text();n.customCss&&await new Promise(e=>{let t=document.createElement(`link`);t.rel=`stylesheet`,t.href=`/assets/${n.customCss}`,t.onload=()=>e(),t.onerror=()=>{console.error(`CSS konnte nicht geladen werden: ${t.href}`),e()},document.head.appendChild(t)}),_(n,a),document.getElementById(`author-bio-card`)?.classList.remove(`hidden`),new p(r).render(n,o),g.init()}catch(e){console.error(e);let t=document.getElementById(`article-content-body`);t&&(t.innerHTML=`<p class="text-red-500">Fehler beim Laden des Artikels: ${e.message}</p>`)}};if(window.addEventListener(`languageChanged`,()=>{let e=document.getElementById(`back-to-blog-link`);e&&(e.innerHTML=`<i class="fa-solid fa-arrow-left text-xs transition-transform group-hover:-translate-x-1"></i> ${r.t(`sections.blog.article.back_to_overview`)||`Zurück zur Blog-Übersicht`}`);let t=document.getElementById(`author-bio-text`);if(t&&(t.textContent=r.t(`sections.blog.author_bio`)||`Seit 1998...`),x.updateTexts(),S.updateTexts(),C)w(r.getLang());else if(y){let e=document.getElementById(`article-content-body`)?.innerHTML||``;_(y,e)}}),!C){let e=document.getElementById(`article-content-body`);e&&(e.innerHTML=`<p class="text-red-500">Kein Artikel angegeben.</p>`),document.body.style.visibility=`visible`}else try{await w(r.getLang())}finally{document.body.style.visibility=`visible`}});function _(e,t){let c=document.getElementById(`article-header-container`);c&&(c.innerHTML=`
            <div class="mb-4">
                <span class="inline-flex items-center px-3 py-1 rounded-full text-xs font-mono border border-brand-500/30 bg-brand-500/10 blog-article__category-badge">
                    ${e.categoryLabel}
                </span>
            </div>
            <h1 class="text-3xl sm:text-5xl font-serif font-medium text-primary tracking-tight leading-tight mb-6">
                ${e.title}
            </h1>
            <div class="flex flex-wrap items-center gap-x-6 gap-y-2 text-xs font-mono text-muted p-4 rounded-xl border border-subtle bg-surface">
                <div class="flex items-center gap-2"><i class="fa-regular fa-calendar"></i> ${e.updated||e.date}</div>
                <div class="flex items-center gap-2"><i class="fa-regular fa-clock"></i> ${e.readTime}</div>
                <div class="flex items-center gap-2"><i class="fa-regular fa-user"></i> ${e.author}</div>
            </div>
        `);let i=document.getElementById(`article-takeaways-container`);i&&e.takeaways&&e.takeaways.length>0&&(i.innerHTML=`
            <div class="bg-surface border border-subtle rounded-xl p-6 shadow-sm my-8">
                <h3 class="text-sm font-bold text-primary mb-3 flex items-center gap-2">
                    <i class="fa-solid fa-lightbulb text-amber-500"></i> Key Takeaways
                </h3>
                <ul class="list-disc pl-5 space-y-2 text-sm text-muted">
                    ${e.takeaways.map(e=>`<li>${e}</li>`).join(``)}
                </ul>
            </div>
        `);let l=document.getElementById(`article-content-body`);l&&t&&(l.innerHTML=t)}