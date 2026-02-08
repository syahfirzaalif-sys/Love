// Created by Azra Furqan Nurhidayat

function showSticker(type) {
  const sticker = document.createElement('img');
  sticker.className = 'sticker';

  // Pilih gambar YES / NO
  sticker.src = type === 'yes'
    ? 'https://i.imgur.com/W3grrHI.gif'
    : 'https://i.imgur.com/s1T8j5f.gif';

  // Posisi acak
  const top = Math.random() * 80 + "%";
  const left = Math.random() * 80 + "%";
  sticker.style.top = top;
  sticker.style.left = left;

  const area = document.getElementById('sticker-area');
  area.appendChild(sticker);

  // Fade-out stiker
  requestAnimationFrame(() => {
    requestAnimationFrame(() => {
      sticker.classList.add('fade-out');
    });
  });

  setTimeout(() => {
    sticker.remove();
  }, 2100);

  // === TEKS POPUP ===
  const text = document.createElement('div');
  text.className = 'text-popup';
  text.innerHTML = type === 'yes'
    ? ' masyaallah SERIUSANN!?       GAA NYANGKA BGTT🥰'
    : 'hmm yaudaa deeh gpp😌 :(';

  // Posisi acak juga
  text.style.top = Math.random() * 80 + "%";
  text.style.left = Math.random() * 80 + "%";

  area.appendChild(text);

  setTimeout(() => {
    text.classList.add('fade-out');
  }, 1500);

  setTimeout(() => {
    text.remove();
  }, 2100);
}