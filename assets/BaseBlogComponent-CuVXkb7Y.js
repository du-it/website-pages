import{c as e,s as t,u as n}from"./ShortlistButton-BwKEDu6d.js";var r=class{globalConfig;i18n;constructor(e,t){this.globalConfig=e,this.i18n=t}async loadBlogData(){try{let n=await fetch(e.dataFile(this.globalConfig,t.BLOG_INDEX));if(!n.ok)return console.error(`Blog-Index konnte nicht geladen werden (HTTP ${n.status}). Pfad prüfen: /assets/blog-index.json`),{categories:[],posts:[]};let r=await n.json(),i=r.posts.filter(e=>e.visible);i.length===0&&console.warn(`[BlogService] Keine sichtbaren Posts in der blog-index.json gefunden (visible: true fehlt).`);let a=i.map(async e=>{let t=this.i18n.getLang(),n=`/assets/${e.metaPath.replace(`{lang}`,t)}`;try{let e=await fetch(n);return e.ok?await e.json():(console.error(`[BlogService] HTTP Fehler ${e.status} beim Laden von ${n}`),null)}catch(e){return console.error(`[BlogService] Netzwerkfehler beim Laden von ${n}:`,e),null}}),o=(await Promise.all(a)).filter(e=>e!==null);return o.sort((e,t)=>new Date(t.date).getTime()-new Date(e.date).getTime()),{categories:r.categories,posts:o}}catch(e){return console.error(`[BlogService] Kritischer Fehler beim Laden der Blog-Daten:`,e),{categories:[],posts:[]}}}},i=class{containerId;i18n;globalConfig;service;categories=[];posts=[];activeCategory=`all`;constructor(e,t,n){this.containerId=e,this.i18n=t,this.globalConfig=n,this.service=new r(this.globalConfig,this.i18n)}async loadData(){let e=await this.service.loadBlogData();this.categories=e.categories,this.posts=e.posts}async reload(){await this.loadData(),this.updateTexts()}renderFiltersHtml(){return this.categories.filter(e=>e.visible!==!1).map(e=>{let t=this.activeCategory===e.id,n=e.color||`cyan`,r=`blog-filter__btn`;return t&&(r+=` is-active bg-${n}-100 dark:bg-${n}-500/10 text-${n}-700 dark:text-${n}-400 border-${n}-300 dark:border-${n}-500/30`),`
                <button class="${r}" data-filter="${e.id}">
                    ${e.id===`all`?this.i18n.t(`sections.blog.common.all_categories`):e.label}
                </button>
            `}).join(``)}renderCard(e){let t=n.formatRichText(e.excerpt),r=`blog-card__category--${this.categories.find(t=>t.id===e.category)?.color||`cyan`}`,i=e.updated||e.date,a=!!(e.updated&&e.updated!==e.date);return`
            <article class="blog-card group">
                <div class="blog-card__header">
                    <span class="blog-card__category ${r}">${e.categoryLabel}</span>
                    <span class="blog-card__date" title="${a?`Aktualisiert am `+e.updated:`Erstellt am `+e.date}">${i}</span>
                </div>
                <h3 class="blog-card__title group-hover:text-cyan-500 transition-colors">${e.title}</h3>
                <p class="blog-card__excerpt">${t}</p>
                <div class="blog-card__footer">
                    <span class="blog-card__readtime"><i class="fa-regular fa-clock"></i> ${e.readTime}</span>
                    <a href="/blog-article.html?post=${e.id}" class="blog-card__link">
                        ${this.i18n.t(`sections.blog.common.read_more`)} <i class="fa-solid fa-arrow-right text-[10px] transition-transform group-hover:translate-x-1"></i>
                    </a>
                </div>
            </article>
        `}setupFilterListeners(e,t,n){let r=e.querySelector(`#${t}`);r&&r.addEventListener(`click`,e=>{let t=e.target.closest(`.blog-filter__btn`);if(t){let e=t.getAttribute(`data-filter`);e&&e!==this.activeCategory&&(this.activeCategory=e,n())}})}};export{r as n,i as t};