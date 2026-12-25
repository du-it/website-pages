import{a as e,i as t,o as n}from"./CareerService-DtvkTM1u.js";import{t as r}from"./PageInit-CA6wP6a1.js";document.addEventListener(`DOMContentLoaded`,async()=>{let{i18n:i,globalConfig:a,themeService:o}=await r.run(!1),s=document.getElementById(`legal-content`),c=document.getElementById(`legal-header-controls`),l=document.getElementById(`back-link`),u=document.getElementById(`current-year`);c&&(c.innerHTML=`
            ${e.themeToggle(`theme-toggle`,i)}
            ${e.languageToggle(`lang-toggle`,i)}
        `),new n(i,a,[`lang-toggle`]).init(),document.getElementById(`theme-toggle`)?.addEventListener(`click`,()=>{o.toggleTheme()}),u&&(u.textContent=new Date().getFullYear().toString());let d=()=>{if(l&&(l.textContent=i.t(`legal.back_to_home`)),!s)return;let e=a?.email||`d.ulrich@du-it.de`,t=a?.phone||`+49-(0)174 948 87 39`,n=t.replace(/[^\d+]/g,``),r=`<a href="mailto:${e}" class="legal__email-link">${e}</a>`,o=`<a href="tel:${n}" class="legal__email-link">${t}</a>`,c=e=>e.replace(/\{email}/g,r).replace(/\{phone}/g,o);s.innerHTML=`
            <!-- Impressum -->
            <section id="impressum" class="mb-8">
                <h1 class="section-title text-gradient-warm mb-6 border-b border-subtle pb-4">${i.t(`legal.imprint_title`)}</h1>
                <div class="space-y-4 text-muted text-sm leading-relaxed">
                    <p class="font-bold text-primary text-base">${i.t(`legal.imprint_owner`)}</p>
                    <p>${i.t(`legal.imprint_name`)}</p>
                    <p>${i.t(`legal.imprint_address`)}</p>
                    
                    <h2 class="text-xl font-bold text-primary mt-2 mb-2">${i.t(`legal.imprint_contact`)}</h2>
                    <p>${c(i.t(`legal.imprint_email`))}: ${r}</p>
                    <p>${c(i.t(`legal.imprint_phone`))}: ${o}</p>

                    <p class="mt-3">${i.t(`legal.imprint_responsible`)}</p>
                </div>
            </section>

            <!-- Datenschutz -->
            <section id="datenschutz">
                <h2 class="section-title text-gradient-warm mb-3 border-b border-subtle pb-2">${i.t(`legal.privacy_title`)}</h2>
                <div class="space-y-4 text-muted text-sm leading-relaxed">
                    <h3 class="text-lg font-bold text-primary">${i.t(`legal.privacy_1_title`)}</h3>
                    <p>${c(i.t(`legal.privacy_1_text`))}</p>
                    
                    <h3 class="text-lg font-bold text-primary mt-6">${i.t(`legal.privacy_2_title`)}</h3>
                    <p>${c(i.t(`legal.privacy_2_text`))}</p>
                    
                    <h3 class="text-lg font-bold text-primary mt-6">${i.t(`legal.privacy_3_title`)}</h3>
                    <p>${c(i.t(`legal.privacy_3_text`))}</p>
                    
                    <h3 class="text-lg font-bold text-primary mt-6">${i.t(`legal.privacy_4_title`)}</h3>
                    <p>${c(i.t(`legal.privacy_4_text`))}</p>
                </div>
            </section>
        `};d(),window.location.hash&&t.scrollToElement(window.location.hash),window.addEventListener(`languageChanged`,()=>{let e=window.scrollY;d(),requestAnimationFrame(()=>{requestAnimationFrame(()=>{window.scrollTo({top:e,behavior:`instant`})})})})});