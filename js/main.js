(() => {
  // screens
  const screens = {
    splash: document.getElementById('screen-splash'),
    celebrate: document.getElementById('screen-celebrate'),
    cake: document.getElementById('screen-cake'),
    moments: document.getElementById('screen-moments'),
    letter: document.getElementById('screen-letter')
  };

  const bgAudio = document.getElementById('bgAudio');

  function show(key){
    Object.values(screens).forEach(s => s && s.classList.remove('active'));
    if(screens[key]) screens[key].classList.add('active');
    // Scroll top for small screens
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  // start at splash
  show('splash');
  let splashTimer = setTimeout(()=> { show('celebrate'); startConfetti(); }, 3200);

  // allow click to skip splash
  screens.splash?.addEventListener('click', ()=> {
    clearTimeout(splashTimer);
    show('celebrate'); startConfetti();
  });

  // celebrate -> cake
  document.getElementById('btn-celebrate')?.addEventListener('click', ()=> {
    stopConfetti(); show('cake'); setTimeout(()=> show('moments'), 900);
  });

  screens.cake?.addEventListener('click', ()=> show('moments'));

  /* CAROUSEL */
  const photos = [
    'assets/photo1.jpg',
    'assets/photo2.jpg',
    'assets/photo3.jpg'
  ];
  let midx = 0;
  const carouselRoot = document.getElementById('momentsCarousel');

  function renderMoments(){
    if(!carouselRoot) return;
    carouselRoot.innerHTML = '';
    const img = document.createElement('img');
    img.src = photos[midx];
    img.alt = `photo-${midx+1}`;
    img.loading = 'eager';
    img.style.opacity = '0';
    img.addEventListener('load', ()=> { img.style.transition = 'opacity .28s'; img.style.opacity = '1'; });
    carouselRoot.appendChild(img);
  }
  renderMoments();

  const prevBtn = document.getElementById('moments-prev');
  const nextBtn = document.getElementById('moments-next');
  prevBtn && (prevBtn.onclick = ()=> { midx = (midx - 1 + photos.length) % photos.length; renderMoments(); });
  nextBtn && (nextBtn.onclick = ()=> { midx = (midx + 1) % photos.length; renderMoments(); });

  document.getElementById('lastBtn')?.addEventListener('click', ()=> { show('letter'); startTypewriter(); });
  document.getElementById('btn-read-again')?.addEventListener('click', ()=> startTypewriter(true));

  /* confetti (light) */
  let confettiTimer = null;
  function startConfetti(){
    const root = document.getElementById('confetti-root');
    if(!root) return;
    root.innerHTML = '';
    const colors = ['#ff5f9c','#7a5cff','#ffd86b','#6dd3ff','#93ffb8'];
    for(let i=0;i<22;i++){
      const el = document.createElement('div');
      el.style.position='absolute';
      el.style.left = (Math.random()*84 + 6) + '%';
      el.style.top = (Math.random()*6 + 6) + '%';
      el.style.width = (6 + Math.random()*8)+'px';
      el.style.height = (8 + Math.random()*10)+'px';
      el.style.background = colors[Math.floor(Math.random()*colors.length)];
      el.style.opacity = (Math.random()*0.8 + 0.3).toString();
      el.style.borderRadius = '2px';
      root.appendChild(el);
      el.animate([
        { transform: 'translateY(0) rotate(0deg)', opacity: el.style.opacity },
        { transform: `translateY(${200 + Math.random()*240}px) rotate(${360 + Math.random()*360}deg)`, opacity: 0.05 }
      ], { duration: 1200 + Math.random()*1600, delay: Math.random()*200 });
    }
    confettiTimer = setTimeout(()=> { if(root) root.innerHTML=''; }, 2600);
  }
  function stopConfetti(){ clearTimeout(confettiTimer); const r=document.getElementById('confetti-root'); if(r) r.innerHTML=''; }

  /* AUDIO start on user gesture (fade in) */
  let audioStarted = false;
  function tryStartAudio(){
    if(audioStarted || !bgAudio) return;
    bgAudio.volume = 0;
    const p = bgAudio.play();
    if(p && p.catch){
      p.then(()=> {
        audioStarted = true;
        let v=0;
        const t = setInterval(()=> { v = Math.min(0.65, v + 0.05); bgAudio.volume = v; if(v>=0.65) clearInterval(t); }, 110);
      }).catch(()=> {
        const oneg = () => { tryStartAudio(); document.removeEventListener('click', oneg); };
        document.addEventListener('click', oneg, { once:true });
      });
    }
  }
  document.addEventListener('click', function once(){ tryStartAudio(); document.removeEventListener('click', once); });

  function fadeOutAudioAndStop(){
    if(!bgAudio || !audioStarted) return;
    let v = bgAudio.volume;
    const t = setInterval(()=> { v = Math.max(0, v - 0.04); bgAudio.volume = v; if(v <= 0.02){ bgAudio.pause(); bgAudio.currentTime = 0; clearInterval(t); audioStarted=false; } }, 100);
  }

  /* TYPEWRITER: paragraph-by-paragraph (keeps readable paragraphs) */
  const typedEl = document.getElementById('messageText');

  const fullMessage = `My Dearest Darlo❤️,

I know birthday to sab wish karenge aur gift bhi milega tumhei. So this time I thought of creating something for you — a site that will be there forever.

Also I don't know how much justice can my words do to the emotions I hold for you but still giving it a try. I hope tumhei thoda toh samjh aayega😌.

First of all, I would really like to thank your parents jinhone itne khoobsoorat shaks ko janam diya. Unke bina tum aaj mere life mei nhi hoti.

And secondly to the jumkha jo tumhnei Tan k liye banaya tha 9 saal pehele. The credit goes to that Jumka and Tan.

Agar vo nhi hote toh humare rishta sirf ek hi hello ka hota. Mulakaat toh 2008 mei hui thi but jaan pehchaan 2016 se...

Mujhe aaj bhi yaad hai jab meine tumhei pehele baar bola tha 2017 mei mere boards k baad ki "You will always be one of the most important person in my life"

aur tumnei uska jawab ye bol kar diya tha ki "meri zindagi toh abhi shuru hi ho rhi hai, mere life mei bhot log aayenge aur tumhari jagha lenge."

Ye sach bhi hai thode hadh tak. Bhot log aaye but vo chale bhi gaye, aur koi bhi tumhara jagha nhi le paaya...

A lot of ups and downs happened uske baad se, but still you are one of the most important person I have — and I hope it will always be that way.

Fast forward to this year, when I made that promise to you and you asked me ki mujhe kya dikhta hai ye 42 ki mahila mei?

Shayad usdin ye sawaal ka jawab nhi de paaya tha but ab dena chahunga ek sher se —

"Tujhe palko par bithane ko jee chahta hai,
Teri baho se lipatne ko jee chahta hai,
Khoobsoorati ki inteha hai tu,
Tujhe zindgi me basane ko jee chahta hai."

Bolne ko toh bhot kuch hai, abhi yaha khatam kar rha hu.

Ek din milte, usdin mei apne shabdo ko leke aaunga, aur bass tum apna samaya leke aana.

Have a great day Sweetheart❤️!!!

Once again a Very Happy Birthday Darloo🎂❤️`;

  const paragraphs = fullMessage.split(/\n\s*\n/).map(p => p.trim()).filter(Boolean);

  let typingTimer = null;
  function startTypewriter(restart=false){
    if(!typedEl) return;
    if(restart){ clearTimeout(typingTimer); typedEl.innerHTML=''; }
    typedEl.innerHTML = '';
    let pIndex = 0;

    function typeParagraph(index){
      if(index >= paragraphs.length){
        fadeOutAudioAndStop();
        return;
      }
      const pText = paragraphs[index];
      const pEl = document.createElement('p');
      pEl.textContent = '';
      typedEl.appendChild(pEl);

      let i = 0;
      function step(){
        pEl.textContent = pText.slice(0,i);
        i++;
        if(i <= pText.length){
          const ch = pText.charAt(i-1);
          const delay = (ch === ' ' ? 8 : (ch === ',' || ch === '.' ? 28 : 24));
          typingTimer = setTimeout(step, delay);
        } else {
          typingTimer = setTimeout(()=> typeParagraph(index+1), 500);
        }
      }
      step();
    }

    typeParagraph(0);
  }

})();
