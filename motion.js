(() => {
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const fine = matchMedia('(pointer: fine)').matches;
  const root = document.documentElement;
  const nav = document.querySelector('header nav');
  const links = [...document.querySelectorAll('header nav a')];
  const ink = document.querySelector('.nav-ink');
  const hero = document.querySelector('.hero');
  const ease = 'cubic-bezier(.16,1,.3,1)';

  // Keep the two clipped entrance lines, with glyph-level hover/click response.
  const title = document.querySelector('.hero-name');
  if (title && !reduce) {
    title.querySelectorAll('.name-line-inner').forEach(line => {
      const dot = line.querySelector('.name-dot');
      const word = [...line.childNodes].filter(n => n !== dot).map(n => n.textContent).join('');
      line.replaceChildren(...[...word].map(letter => {
        const span=document.createElement('span'); span.className='name-char'; span.textContent=letter; return span;
      }), ...(dot ? [dot] : []));
    });
    title.addEventListener('pointerover', e => {
      const char=e.target.closest('.name-char'); if(!char)return;
      char.classList.remove('is-pop'); void char.offsetWidth; char.classList.add('is-pop');
    });
    title.addEventListener('animationend', e => e.target.classList.remove('is-pop'));
    title.addEventListener('click', e => {
      const start=e.target.closest('.name-char'); if(!start)return;
      const chars=[...title.querySelectorAll('.name-char')], at=chars.indexOf(start);
      chars.forEach((char,i)=>setTimeout(()=>{char.classList.remove('is-pop');void char.offsetWidth;char.classList.add('is-pop')},Math.abs(i-at)*70));
    });
  }

  // The reference reveals the hero in a short sequence after load.
  if (hero && !reduce) {
    setTimeout(() => requestAnimationFrame(() => {
      document.body.classList.add('motion-ready');
      hero.classList.add('motion-entered');
    }), 513);
  } else document.body.classList.add('motion-ready');

  // Ink sits beneath the active nav label and glides between section labels.
  function moveInk(link, immediate = false) {
    if (!link || !ink || !nav) return;
    const a = link.getBoundingClientRect(), n = nav.getBoundingClientRect();
    ink.style.width = `${a.width}px`;
    ink.style.transform = `translateX(${a.left - n.left}px)`;
    ink.style.opacity = '1';
    if (immediate) ink.style.transition = 'none';
    else ink.style.transition = `transform .7s ${ease},width .7s ${ease},opacity .25s`;
    if (immediate) requestAnimationFrame(() => ink.style.removeProperty('transition'));
  }
  function setActive(link, immediate = false) {
    links.forEach(a => {
      const on = a === link;
      a.classList.toggle('active', on);
      if (on) a.setAttribute('aria-current', 'location');
      else a.removeAttribute('aria-current');
    });
    moveInk(link, immediate);
  }
  const sections = links.map(a => document.querySelector(a.hash)).filter(Boolean);
  const spy = new IntersectionObserver(entries => {
    if (scrollingTo) return;
    const hit = entries.filter(e => e.isIntersecting).sort((a,b) => b.intersectionRatio-a.intersectionRatio)[0];
    if (hit) setActive(links.find(a => a.hash === `#${hit.target.id}`));
  }, { rootMargin: '-45% 0px -50% 0px', threshold: [0,.1,.25,.5,.75,1] });
  sections.forEach(s => spy.observe(s));
  setActive(links[0], true);
  addEventListener('resize', () => moveInk(links.find(a => a.classList.contains('active')), true));

  // Distance-based anchor glide from the reference; user input cancels it.
  let scrollingTo = false, scrollFrame = 0;
  function stopScroll() { if (scrollFrame) cancelAnimationFrame(scrollFrame); scrollFrame = 0; scrollingTo = false; }
  ['wheel','touchstart','keydown','pointerdown'].forEach(type => addEventListener(type, stopScroll, { passive: type !== 'keydown' }));
  links.forEach(link => link.addEventListener('click', event => {
    const target = document.querySelector(link.hash);
    if (!target || reduce || matchMedia('(max-width:740px)').matches) return;
    event.preventDefault(); stopScroll(); scrollingTo = true; setActive(link);
    const from = scrollY, to = Math.max(0, from + target.getBoundingClientRect().top - 68);
    const duration = Math.min(1150, 380 + Math.sqrt(Math.abs(to-from))*10), start = performance.now();
    history.replaceState(null, '', link.hash);
    const tick = now => {
      if (!scrollingTo) return;
      const t = Math.min(1, (now-start)/duration);
      const e = t < .5 ? 4*t*t*t : 1-Math.pow(-2*t+2,3)/2;
      scrollTo({ top:from+(to-from)*e, behavior:'instant' });
      if (t < 1) scrollFrame=requestAnimationFrame(tick);
      else { scrollFrame=0; scrollingTo=false; }
    };
    scrollFrame=requestAnimationFrame(tick);
  }));

  // Cursor: immediate point, 70ms lagging halo, movement stretch, contextual color.
  const cursor = document.querySelector('.custom-cursor');
  const halo = cursor?.querySelector('.cursor-halo');
  const core = cursor?.querySelector('.cursor-core');
  const label = cursor?.querySelector('span');
  if (fine && !reduce && cursor) {
    document.body.classList.add('custom-pointer');
    let x=innerWidth/2, y=innerHeight/2, hx=x, hy=y, px=x, py=y, last=performance.now();
    const setPoint=(el,x,y)=>{el.style.left=`${x}px`;el.style.top=`${y}px`};
    addEventListener('pointermove', e => {
      x=e.clientX; y=e.clientY; setPoint(core,x,y); setPoint(label,x,y); cursor.classList.add('shown');
      const dx=x-px, dy=y-py, speed=Math.hypot(dx,dy);
      cursor.style.setProperty('--turn', `${Math.atan2(dy,dx)}rad`);
      cursor.style.setProperty('--stretch', `${1+Math.min(.45,speed/900)}`);
      px=x; py=y;
      const hit=document.elementFromPoint(x,y);
      const card=hit?.closest('.hero-project,[data-project-card]');
      const color=card?.style.getPropertyValue('--project-accent');
      if(color) cursor.style.setProperty('--cursor-accent',color); else cursor.style.removeProperty('--cursor-accent');
      cursor.classList.toggle('on-project',!!card);
      const link=hit?.closest('a,button,[role="button"]');
      cursor.classList.toggle('on-link',!!link && !card);
      cursor.classList.toggle('on-text',!!hit?.closest('p,h1,h2,h3,span,strong,small'));
      const isExternal=!!link && (link.target==='_blank'||(/^https?:/.test(link.href) && new URL(link.href,location.href).origin!==location.origin));
      cursor.classList.toggle('on-external',isExternal && !card);
      const field=!!hit?.closest('input,textarea,select,[contenteditable="true"]');
      cursor.classList.toggle('on-field',field);
      cursor.querySelector('span').textContent=cursor.classList.contains('on-external')?'OPEN':'VIEW';
    });
    addEventListener('pointerleave', () => cursor.classList.remove('shown'));
    addEventListener('pointerenter', () => cursor.classList.add('shown'));
    addEventListener('blur', () => cursor.classList.remove('shown'));
    function follow(now) {
      const dt=Math.min(50,now-last); last=now;
      const k=1-Math.exp(-dt/70); hx+=(x-hx)*k; hy+=(y-hy)*k;
      setPoint(halo,hx,hy);
      requestAnimationFrame(follow);
    }
    requestAnimationFrame(follow);
    addEventListener('pointerdown', () => {
      cursor.classList.add('pressed');
      const ripple=document.createElement('i'); ripple.className='cursor-ripple'; setPoint(ripple,x,y); document.body.append(ripple);
      setTimeout(()=>ripple.remove(),700); setTimeout(()=>cursor.classList.remove('pressed'),120);
    });
  }

  // Independent float motion mirrors the slow drifting project deck.
  if (!reduce) document.querySelectorAll('.hero-project').forEach((card,i)=>{
    card.addEventListener('pointerenter',()=>card.classList.add('paused'));
    card.addEventListener('pointerleave',()=>card.classList.remove('paused'));
  });
})();
