// Confetti
const confettiContainer = document.getElementById("confetti");
const colors = [
  "#e91e63",
  "#ff6090",
  "#ffc107",
  "#ff80ab",
  "#ce93d8",
  "#f48fb1",
];

function createConfetti() {
  const piece = document.createElement("div");
  piece.classList.add("confetti");
  piece.style.left = Math.random() * 100 + "vw";
  piece.style.backgroundColor =
    colors[Math.floor(Math.random() * colors.length)];
  piece.style.animationDuration = Math.random() * 3 + 3 + "s";
  piece.style.borderRadius = Math.random() > 0.5 ? "50%" : "2px";
  piece.style.width = Math.random() * 8 + 6 + "px";
  piece.style.height = Math.random() * 8 + 6 + "px";
  confettiContainer.appendChild(piece);
  setTimeout(() => piece.remove(), 6000);
}

setInterval(createConfetti, 200);
window.addEventListener("load", () => {
  for (let i = 0; i < 20; i++) setTimeout(createConfetti, i * 80);
});

// Music: prefer local MP3 if present, otherwise use YouTube
const VIDEO_ID = "8QF9hM1MQwc";
let player = null;
let isMuted = false;
const musicBtn = document.getElementById("musicBtn");
const localAudio = document.getElementById("local-audio");

function startMusic() {
  // Try local audio first if present
  if (localAudio) {
    localAudio
      .play()
      .then(() => {
        musicBtn.textContent = "🔇 Mute Music";
      })
      .catch(() => {
        // fallback to YouTube
        if (player && player.playVideo) {
          player.playVideo();
          player.unMute();
          musicBtn.textContent = "🔇 Mute Music";
        }
      });
    return;
  }

  if (!player || !player.playVideo) return;
  player.playVideo();
  player.unMute();
}

function onYouTubeIframeAPIReady() {
  player = new YT.Player("yt-player", {
    height: "1",
    width: "1",
    videoId: VIDEO_ID,
    playerVars: {
      autoplay: 1,
      loop: 1,
      playlist: VIDEO_ID,
      controls: 0,
      modestbranding: 1,
      rel: 0,
    },
    events: {
      onReady: (e) => {
        // only autoplay if local audio not used
        if (!localAudio) {
          e.target.playVideo();
          e.target.unMute();
        }
      },
    },
  });
}

// First user gesture should trigger playback if autoplay is blocked
document.addEventListener("click", startMusic, { once: true });

musicBtn.addEventListener("click", () => {
  if (localAudio) {
    if (localAudio.paused) {
      localAudio.play();
      musicBtn.textContent = "🔇 Mute Music";
    } else {
      localAudio.pause();
      musicBtn.textContent = "🔊 Play Music";
    }
    return;
  }

  if (!player) return;
  if (isMuted) {
    player.unMute();
    player.playVideo();
    musicBtn.textContent = "🔇 Mute Music";
  } else {
    player.mute();
    musicBtn.textContent = "🔊 Unmute Music";
  }
  isMuted = !isMuted;
});

// Lightbox
const lightbox = document.getElementById("lightbox");
const lightboxImg = document.getElementById("lightboxImg");
const lightboxClose = document.getElementById("lightboxClose");

document.querySelectorAll(".polaroid img, .scatter").forEach((img) => {
  img.addEventListener("click", () => {
    lightboxImg.src = img.src;
    lightbox.classList.add("active");
  });
});

lightboxClose.addEventListener("click", () =>
  lightbox.classList.remove("active"),
);
lightbox.addEventListener("click", (e) => {
  if (e.target === lightbox) lightbox.classList.remove("active");
});
