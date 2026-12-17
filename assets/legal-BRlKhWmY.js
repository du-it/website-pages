import{a as e,i as t,n,r,t as i}from"./ThemeService-hiA5N0oM.js";document.addEventListener(`DOMContentLoaded`,async()=>{let a=new n,o={};try{let e=await fetch(`/config.json`);e.ok&&(o=await e.json())}catch(e){console.warn(`[legal] Config.json konnte nicht geladen werden.`,e)}await a.init();let s=new i(o),c=document.getElementById(`legal-content`),l=document.getElementById(`legal-header-controls`),u=document.getElementById(`back-link`),d=document.getElementById(`current-year`);l&&(l.innerHTML=`
            ${t.themeToggle(`theme-toggle`,a)}
            ${t.languageToggle(`lang-toggle`,a)}
        `),new e(a,o,[`lang-toggle`]).init(),document.getElementById(`theme-toggle`)?.addEventListener(`click`,()=>{s.toggleTheme()}),d&&(d.textContent=new Date().getFullYear().toString());let f=()=>{u&&(u.textContent=a.t(`legal.back_to_home`)),c&&(c.innerHTML=`
            <!-- Impressum -->
            <section id="impressum" class="mb-16">
                <h1 class="section-title text-gradient-warm mb-6 border-b border-subtle pb-4">${a.t(`legal.imprint_title`)}</h1>
                <div class="space-y-4 text-muted text-sm leading-relaxed">
                    <p class="font-bold text-primary text-base">${a.t(`legal.imprint_owner`)}</p>
                    <p>${a.t(`legal.imprint_name`)}</p>
                    <p>${a.t(`legal.imprint_address`)}</p>
                    
                    <h2 class="text-xl font-bold text-primary mt-8 mb-2">${a.t(`legal.imprint_contact`)}</h2>
                    <p>${a.t(`legal.imprint_email`)}: <a href="mailto:d.ulrich@du-it.de" class="legal__email-link">d.ulrich@du-it.de</a></p>
                    <p>${a.t(`legal.imprint_phone`)}: +49-(0)174 948 87 39</p>

                    <p class="mt-6">${a.t(`legal.imprint_responsible`)}</p>
                </div>
            </section>

            <!-- Datenschutz -->
            <section id="datenschutz">
                <h2 class="section-title text-gradient-warm mb-6 border-b border-subtle pb-4">${a.t(`legal.privacy_title`)}</h2>
                <div class="space-y-4 text-muted text-sm leading-relaxed">
                    <h3 class="text-lg font-bold text-primary">${a.t(`legal.privacy_1_title`)}</h3>
                    <p>${a.t(`legal.privacy_1_text`)}</p>
                    
                    <h3 class="text-lg font-bold text-primary mt-6">${a.t(`legal.privacy_2_title`)}</h3>
                    <p>${a.t(`legal.privacy_2_text`)}</p>
                    
                    <h3 class="text-lg font-bold text-primary mt-6">${a.t(`legal.privacy_3_title`)}</h3>
                    <p>${a.t(`legal.privacy_3_text`)}</p>
                    
                    <h3 class="text-lg font-bold text-primary mt-6">${a.t(`legal.privacy_4_title`)}</h3>
                    <p>${a.t(`legal.privacy_4_text`)}</p>
                </div>
            </section>
        `)};f(),window.location.hash&&r.scrollToElement(window.location.hash),window.addEventListener(`languageChanged`,()=>{let e=window.scrollY;f(),requestAnimationFrame(()=>{requestAnimationFrame(()=>{window.scrollTo({top:e,behavior:`instant`})})})})});