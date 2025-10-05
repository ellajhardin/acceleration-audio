const audioPlayer = document.getElementById("audioPlayer");
const playButton = document.getElementById("playButton");
const pauseButton = document.getElementById("pauseButton");
const progressBar = document.getElementById("progress");
const customProgressBar = document.getElementById("custom-progress-bar");
const skipButton = document.getElementById("skipButton");
const prevButton = document.getElementById("prevButton");
const songTitle = document.getElementById("songTitle");

const baseURL = "/songs";

let currentTrack = 0;

const songs = [
  { file: "alone-296348.mp3", title: "Alone" },
  {
    file: "bollywood-indian-hindi-song-music-370833.mp3",
    title: "Bollywood, Baby!",
  },
  { file: "gardens-stylish-chill-303261.mp3", title: "Super Chill" },
  {
    file: "instrumental-acoustic-guitar-music-413281.mp3",
    title: "The Favorite"
  },
];

playButton.addEventListener("click", () => {
  audioPlayer.src = `${baseURL}/${songs[currentTrack].file}`;
  songTitle.textContent = songs[currentTrack].title;
  audioPlayer.load();
  audioPlayer.play();
  console.log(`Song title: ${songTitle}. Current track: ${currentTrack}`);
});

pauseButton.addEventListener("click", () => {
  console.log("pause");
  audioPlayer.pause();
});

skipButton.addEventListener("click", () => {
  currentTrack = (currentTrack + 1) % songs.length;
  audioPlayer.src = `${baseURL}/${songs[currentTrack + 1].file}`;
  songTitle.textContent = songs[currentTrack].title;
  audioPlayer.load();
  audioPlayer.play();
});

prevButton.addEventListener("click", () => {
  currentTrack = (currentTrack - 1 + songs.length) % songs.length;
  audioPlayer.src = `${baseURL}/${songs[currentTrack - 1].file}`;
  songTitle.textContent = songs[currentTrack].title;
  audioPlayer.load();
  audioPlayer.play();
});

audioPlayer.addEventListener("timeupdate", () => {
  progressBar.value = audioPlayer.currentTime / audioPlayer.duration;
  customProgressBar.style.width = `${
    (audioPlayer.currentTime / audioPlayer.duration) * 100
  }%`;

  console.log(`${audioPlayer.currentTime} / ${audioPlayer.duration}`);

  audioPlayer.playbackRate += 0.01;
});

document.addEventListener("keydown", (event) => {
  switch (event.key.toLowerCase()) {
    case " ":
      event.preventDefault();
      audioPlayer.paused ? audioPlayer.play() : audioPlayer.pause();
      break;

    case "m":
      audioPlayer.muted = !audioPlayer.muted;
      break;
  }
});
