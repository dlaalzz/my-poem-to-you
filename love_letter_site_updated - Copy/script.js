
const openBtn = document.getElementById('openLetter');
const closeBtn = document.getElementById('closeLetter');
const intro = document.getElementById('intro');
const letter = document.getElementById('letterWrap');
const music = document.getElementById('music');

// Your little two-song playlist
const songs = [
  'the-perfect-pair.mp3',
  'valentine.mp3'
];

let currentSong = 0;

// Move to the next song automatically
music.addEventListener('ended', () => {
  currentSong++;

  // Start again from the first song after the second
  if (currentSong >= songs.length) {
    currentSong = 0;
  }

  music.src = songs[currentSong];
  music.play();
});

openBtn.addEventListener('click', async () => {
  intro.classList.add('hide');

  setTimeout(() => {
    intro.style.display = 'none';
    letter.classList.add('show');
    letter.setAttribute('aria-hidden', 'false');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, 450);

  currentSong = 0;
  music.src = songs[currentSong];

  try {
    await music.play();
  } catch (e) {
    console.log('Could not play the music.');
  }
});

closeBtn.addEventListener('click', () => {
  letter.classList.remove('show');
  letter.setAttribute('aria-hidden', 'true');
  intro.style.display = '';
  intro.classList.remove('hide');

  music.pause();
  music.currentTime = 0;
  currentSong = 0;

  window.scrollTo({ top: 0, behavior: 'smooth' });
});
