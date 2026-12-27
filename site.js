if(self!==top){document.documentElement.hidden=true;try{top.location=location.href}catch(e){}}
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const esc=t=>String(t).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const root=document.documentElement,EN=$$('.en').map(e=>[e,e.innerHTML]),onLang=[];
const WORDS={
  en:{table:['version','date','game version','what changed','file','download','mirror','coming soon'],log:['version','added','fixed'],open:'open the mod page',legal:['mod rules','privacy policy'],mail:['the address will be here soon','write a letter','A bug in a mod','Mod and its version:\nGame version:\nWhat happened:\nCreate a Sim or live mode:\nHairstyle and creator (if it is about hair):\n\n(you can attach pictures)']},
  ru:{table:['версия','дата','версия игры','что нового','файл','скачать','запасная ссылка','скоро'],log:['версия','добавлено','исправлено'],open:'на страницу мода',legal:['правила мода','конфиденциальность'],mail:['адрес скоро появится','написать письмо','Баг в моде','Мод и его версия:\nВерсия игры:\nЧто случилось:\nCAS или режим жизни:\nПричёска и автор (если дело в волосах):\n\n(можно приложить картинки)']},
  ...LANG};
const lang=l=>{if(!Object.keys(WORDS).includes(l))l='en';root.lang=l;const w=WORDS[l],x=LANG[l]&&LANG[l][document.body.dataset.text];
  EN.forEach(([e,h],i)=>{const v=x?x[i]:h;if(e.innerHTML!==v)e.innerHTML=v});
  Object.keys(WORDS).forEach(k=>$('#l-'+k).setAttribute('aria-pressed',k===l));try{localStorage.setItem('sway-lang',l)}catch(e){}
  if($('.mail')){const m=w.mail;$('.mail').innerHTML=EMAIL?`<b>${esc(EMAIL)}</b><br><br><a class="big" href="mailto:${esc(EMAIL)}?subject=${encodeURIComponent(m[2])}&body=${encodeURIComponent(m[3])}">${esc(m[1])}</a>`:`<span class="off">${esc(m[0])}</span>`}
  $$('[data-legal]').forEach(a=>a.textContent=w.legal[a.dataset.legal]);$$('.addr').forEach(a=>a.innerHTML=`<a href="mailto:${esc(EMAIL)}"><b>${esc(EMAIL)}</b></a>`);
  $$('.sup').forEach(a=>{if(LINKS.patreon)a.href=LINKS.patreon});onLang.forEach(f=>f(l,w.table));videos();
    $$('a[href^="http"]').forEach(a=>{if(a.host!==location.host){a.target="_blank";a.rel="noopener"}})};
const calm=matchMedia('(prefers-reduced-motion:reduce)');
const seen=new IntersectionObserver(es=>es.forEach(({target:v,isIntersecting:on})=>{if(on&&!calm.matches){v.muted=true;v.play().catch(()=>{})}else v.pause()}),{threshold:.15});
const videos=()=>{seen.disconnect();$$('video').forEach(v=>seen.observe(v))};
$$('.vid[data-speed]').forEach(b=>{const v=b.querySelector('video');v.addEventListener('timeupdate',()=>b.classList.toggle('fast',v.currentTime>=+b.dataset.from&&v.currentTime<+b.dataset.to))});
calm.addEventListener('change',()=>{$$('video').forEach(v=>v.load());videos()});
const start=(first,opened)=>{let was;
  const ids=$$('main>section').map(s=>s.id.slice(2)),show=()=>{const h=location.hash.slice(1),inner=!ids.includes(h)&&h&&document.getElementById(h),id=ids.includes(h)?h:inner&&inner.closest('main>section')?inner.closest('main>section').id.slice(2):first;
    $$('main>section').forEach(s=>s.classList.toggle('on',s.id==='p-'+id));$$('nav a').forEach(a=>a.hash==='#'+id?a.setAttribute('aria-current','page'):a.removeAttribute('aria-current'));
        if(was!==id)scrollTo({top:0,behavior:'instant'});else if(!inner)scrollTo(0,0);if(inner)inner.scrollIntoView(was?{}:{behavior:'instant'});was=id;if(opened)opened(id)};
  $$('.out,.links').forEach(o=>o.innerHTML=Object.entries(LINKS).map(([k,u])=>u?`<a href="${esc(u)}" rel="noopener">${esc(k)}</a>`:`<span>${esc(k)}</span>`).join(''));
  const here=location.pathname.split('/').pop().replace(/\.html$/,''),rest=MODS.filter(m=>m.page.replace(/\.html$/,'')!==here);
  const me=MODS.find(m=>!rest.includes(m));if(me&&me.stage)$('h1').insertAdjacentHTML('beforeend',` <small class="beta">${esc(me.stage)}</small>`);
  if($('#others')&&rest.length){$('.more').hidden=false;$('#others').innerHTML=rest.map(m=>`<a href="${esc(m.page)}">${esc(m.name)}</a>`).join('<br>')}
  Object.keys(WORDS).forEach(k=>$('#l-'+k).onclick=()=>lang(k));let l='';try{l=localStorage.getItem('sway-lang')||''}catch(e){}
  lang(l||navigator.language.slice(0,2));addEventListener('hashchange',show);show()};
const mine=()=>{try{return localStorage.getItem('skipgc')==='t'}catch(e){return false}};
const own=()=>{if(location.hash!=='#toggle-goatcounter')return;const was=mine();try{was?localStorage.removeItem('skipgc'):localStorage.setItem('skipgc','t')}catch(e){}
  setTimeout(()=>alert(mine()?'Посещения из этого браузера больше не считаются':'Посещения из этого браузера снова считаются'),400)};
const hit=(p,t,click)=>{if(!COUNTER||location.hostname!=='marsiellia-cc.github.io'||self!==top||navigator.webdriver||mine())return;
  const q=new URLSearchParams({p,t,rnd:Math.random().toString(36).slice(2,7)}),from=document.referrer.split(/[?#]/)[0];
  if(click)q.set('e','true');else if(from&&!from.startsWith(location.origin))q.set('r',from);
  const u=COUNTER+'?'+q;if(!navigator.sendBeacon||!navigator.sendBeacon(u))new Image().src=u};
own();addEventListener('hashchange',own);
const title=document.title,view=()=>{if(document.visibilityState!=='visible')return;document.removeEventListener('visibilitychange',view);hit(location.pathname.replace(/(index)?\.html$/,''),title)};
document.addEventListener('visibilitychange',view);view();
const got=e=>{const a=(e.type==='click'||e.button===1)&&e.target.closest&&e.target.closest('a[href]'),v=a&&VERSIONS.find(v=>a.href===v.file||a.href===v.mirror);if(v)hit('download sway hair '+v.version,'sway hair '+v.version,1)};
addEventListener('click',got);addEventListener('auxclick',got);
