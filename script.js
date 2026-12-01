const video = document.querySelector('#hero-video');
const videoToggle = document.querySelector('.video-toggle');
const videoLabel = document.querySelector('.video-toggle-label');
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

if (video && videoToggle) {
  const updateVideoControl = () => {
    videoToggle.classList.toggle('is-paused', video.paused);
    videoToggle.setAttribute('aria-label', video.paused ? 'Play background video' : 'Pause background video');
    videoLabel.textContent = video.paused ? 'Play video' : 'Pause video';
  };

  const applyMotionPreference = () => {
    if (reducedMotion.matches) {
      video.autoplay = false;
      video.pause();
    }
    updateVideoControl();
  };

  videoToggle.hidden = false;
  videoToggle.addEventListener('click', async () => {
    if (video.paused) {
      try {
        await video.play();
      } catch {
        // The poster remains visible if the browser cannot play the video.
      }
    } else {
      video.pause();
    }
    updateVideoControl();
  });

  video.addEventListener('play', updateVideoControl);
  video.addEventListener('pause', updateVideoControl);
  reducedMotion.addEventListener('change', applyMotionPreference);
  applyMotionPreference();
}

const heroCard = document.querySelector('#hero-card');
const heroClose = document.querySelector('.hero-card-close');
const heroRestore = document.querySelector('.hero-card-restore');

if (heroCard && heroClose && heroRestore) {
  let revealTimer;
  const showHeroCard = (show, moveFocus = false) => {
    heroCard.hidden = !show;
    heroClose.hidden = !show;
    heroRestore.hidden = show;
    heroCard.dispatchEvent(new CustomEvent('hero:visibility', { detail: { show } }));

    if (moveFocus) {
      (show ? heroClose : heroRestore).focus({ preventScroll: true });
    }
  };

  heroClose.addEventListener('click', () => {
    clearTimeout(revealTimer);
    showHeroCard(false, true);
  });
  heroRestore.addEventListener('click', () => {
    clearTimeout(revealTimer);
    showHeroCard(true, true);
  });
  const delayReveal = document.documentElement.classList.contains('hero-intro-pending');
  showHeroCard(!delayReveal);
  document.documentElement.classList.remove('hero-intro-pending');
  if (delayReveal) {
    revealTimer = setTimeout(() => {
      showHeroCard(true, document.activeElement === heroRestore);
    }, 5000);
  }
}

// Leave the poster as a YouTube link when JavaScript is unavailable.
const christmasPoster = document.querySelector('a.christmas-video-poster');
if (christmasPoster) {
  const videoId = new URL(christmasPoster.href).searchParams.get('v');
  const playButton = document.createElement('button');
  playButton.type = 'button';
  playButton.className = christmasPoster.className;
  playButton.setAttribute('aria-label', christmasPoster.getAttribute('aria-label'));
  playButton.append(...christmasPoster.childNodes);
  christmasPoster.replaceWith(playButton);

  playButton.addEventListener('click', () => {
    const player = document.createElement('iframe');
    player.title = 'A Milo and Fiadh Christmas';
    player.allow = 'autoplay; encrypted-media; picture-in-picture; fullscreen';
    player.allowFullscreen = true;
    player.referrerPolicy = 'strict-origin-when-cross-origin';
    player.src = `https://www.youtube-nocookie.com/embed/${videoId}?autoplay=1&playsinline=1`;
    playButton.replaceWith(player);
    player.focus({ preventScroll: true });
  }, { once: true });
}

document.querySelector('#copyright-year').textContent = new Date().getFullYear();
