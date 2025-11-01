let audio = document.querySelector(".audio-player");
let cover = document.querySelector(".cover");
let title = document.querySelector(".title");
let artist = document.querySelector(".artist");
let prevbtn = document.querySelector(".prevbtn");
let plybtn = document.querySelector(".plybtn");
let nxtbtn = document.querySelector(".nxtbtn");
let progressbar = document.querySelector(".progress");
let progresscontainer = document.querySelector(".progress-bar");
let currentTimeEl = document.querySelector(".current-time");
let durationEl = document.querySelector(".duration");
let volumeslider = document.querySelector(".volume-slider");

let songs = [
  {
    title: "After Hours",
    artist: "The Weeknd",
    src: "songs/after Hours.mp3",
    cover: "https://external-content.duckduckgo.com/iu/?u=https%3A%2F%2Ftse1.explicit.bing.net%2Fth%2Fid%2FOIP.3JIICmE0Gbxu7Mv-CEtaCQHaE8%3Fpid%3DApi&f=1&ipt=8c5823e6a2bff79cc970f6b4fca40f248d860c70f3067803b45d213b411bc89c&ipo=images"
  },
  {
    title: "Montero",
    artist: "Lil Nas X",
    src: "songs/Montero.mp3",
    cover: "https://external-content.duckduckgo.com/iu/?u=https%3A%2F%2Fwww.kolpaper.com%2Fwp-content%2Fuploads%2F2021%2F03%2FLil-Nas-X-Wallpaper-14.jpg&f=1&nofb=1&ipt=69dc48d515b4027fb92978bd32f5a6467a19ebcd5d5dffc87e547182e40dbf33"
  },
  {
    title: "Mockingbird",
    artist: "Eminem",
    src: "songs/Mockinbird.mp3",
    cover: "https://external-content.duckduckgo.com/iu/?u=https%3A%2F%2Ftse3.explicit.bing.net%2Fth%2Fid%2FOIP.loTV9uWcBXYiiRUaEAt2xAHaEc%3Fpid%3DApi&f=1&ipt=63ee5804d71baca24a4526d5c6b98b38533de425f75dcc59d267e981fb94b20b&ipo=images"
  },
  {
    title: "Superman",
    artist: "Eminem",
    src: "songs/Superman.mp3",
    cover: "https://external-content.duckduckgo.com/iu/?u=https%3A%2F%2Ftse3.explicit.bing.net%2Fth%2Fid%2FOIP.loTV9uWcBXYiiRUaEAt2xAHaEc%3Fpid%3DApi&f=1&ipt=63ee5804d71baca24a4526d5c6b98b38533de425f75dcc59d267e981fb94b20b&ipo=images"
  },
  {
    title: "Perfect",
    artist: "Ed Sheeran",
    src: "songs/Perfect.mp3",
    cover: "https://external-content.duckduckgo.com/iu/?u=https%3A%2F%2Ftse1.mm.bing.net%2Fth%2Fid%2FOIP.jfE3K6S6NrJ_EO3gyhJlaQHaHa%3Fpid%3DApi&f=1&ipt=b8492dadfc7f659d80ab0b08b9632c7c25bda0a552dde02fa75fb0e102d6e6da&ipo=images"
  },
  {
    title: "Big Dawgs",
    artist: "Hanumankind",
    src: "songs/big dawgs.mp3",
    cover: "https://external-content.duckduckgo.com/iu/?u=https%3A%2F%2Ftse4.mm.bing.net%2Fth%2Fid%2FOIP.2Br2uf8hzGAVR9FkhAfTxgHaE8%3Fpid%3DApi&f=1&ipt=5dd8e441d681c30ba46f2bdfd4f4513e8120da9ab55854d59d936db331cb67ab&ipo=images"
  },
  {
    title: "Blinding Nights",
    artist: "The weekend",
    src: "songs/Blinding Lights.mp3",
    cover: "https://external-content.duckduckgo.com/iu/?u=https%3A%2F%2Ftse1.explicit.bing.net%2Fth%2Fid%2FOIP.3JIICmE0Gbxu7Mv-CEtaCQHaE8%3Fpid%3DApi&f=1&ipt=8c5823e6a2bff79cc970f6b4fca40f248d860c70f3067803b45d213b411bc89c&ipo=images"
  },
  {
    title: "Cry for me",
    artist: "The weekend",
    src: "songs/Cry For Me.mp3",
    cover: "https://external-content.duckduckgo.com/iu/?u=https%3A%2F%2Ftse1.explicit.bing.net%2Fth%2Fid%2FOIP.3JIICmE0Gbxu7Mv-CEtaCQHaE8%3Fpid%3DApi&f=1&ipt=8c5823e6a2bff79cc970f6b4fca40f248d860c70f3067803b45d213b411bc89c&ipo=images"
  },
  
  
  {
    title: "Dhurandar title song",
    artist: "Hanumankind",
    src: "songs/Dhurandar title song.mp3",
    cover: "https://external-content.duckduckgo.com/iu/?u=https%3A%2F%2Ftse4.mm.bing.net%2Fth%2Fid%2FOIP.2Br2uf8hzGAVR9FkhAfTxgHaE8%3Fpid%3DApi&f=1&ipt=5dd8e441d681c30ba46f2bdfd4f4513e8120da9ab55854d59d936db331cb67ab&ipo=images"
  },
  {
    title: "Industry Baby",
    artist: "Lil Nas X",
    src: "songs/Industry Baby.mp3",
    cover: "https://external-content.duckduckgo.com/iu/?u=https%3A%2F%2Fwww.kolpaper.com%2Fwp-content%2Fuploads%2F2021%2F03%2FLil-Nas-X-Wallpaper-14.jpg&f=1&nofb=1&ipt=69dc48d515b4027fb92978bd32f5a6467a19ebcd5d5dffc87e547182e40dbf33"
  },
  {
    title: "levitating",
    artist: "Dua Lipa",
    src: "songs/levitating.mp3",
    cover: "https://external-content.duckduckgo.com/iu/?u=https%3A%2F%2Ftse3.mm.bing.net%2Fth%2Fid%2FOIP.vNku7O0L1dTJLz0-3FWxwwHaE8%3Fpid%3DApi&f=1&ipt=597e6d3a61cc3601b17cdc488e472892a4b6209219995bccd9da7cf964de5ba7&ipo=images"
  },
  {
    title: "No Lie",
    artist: "Dua Lipa",
    src: "songs/No Lie.mp3",
    cover: "https://external-content.duckduckgo.com/iu/?u=https%3A%2F%2Ftse3.mm.bing.net%2Fth%2Fid%2FOIP.vNku7O0L1dTJLz0-3FWxwwHaE8%3Fpid%3DApi&f=1&ipt=597e6d3a61cc3601b17cdc488e472892a4b6209219995bccd9da7cf964de5ba7&ipo=images"
  },
  {
    title: "Old Town Road",
    artist: "Lil Nas X",
    src: "songs/Old Town Road.mp3",
    cover: "https://external-content.duckduckgo.com/iu/?u=https%3A%2F%2Fwww.kolpaper.com%2Fwp-content%2Fuploads%2F2021%2F03%2FLil-Nas-X-Wallpaper-14.jpg&f=1&nofb=1&ipt=69dc48d515b4027fb92978bd32f5a6467a19ebcd5d5dffc87e547182e40dbf33"
  },
  {
    title: "run it up",
    artist: "Hanumankind",
    src: "songs/run it up.mp3",
    cover: "https://external-content.duckduckgo.com/iu/?u=https%3A%2F%2Ftse4.mm.bing.net%2Fth%2Fid%2FOIP.2Br2uf8hzGAVR9FkhAfTxgHaE8%3Fpid%3DApi&f=1&ipt=5dd8e441d681c30ba46f2bdfd4f4513e8120da9ab55854d59d936db331cb67ab&ipo=images"
  },
  {
    title: "Sao Paulo",
    artist: "The Weekend",
    src: "songs/Sao Paulo.mp3",
    cover: "https://external-content.duckduckgo.com/iu/?u=https%3A%2F%2Ftse1.explicit.bing.net%2Fth%2Fid%2FOIP.3JIICmE0Gbxu7Mv-CEtaCQHaE8%3Fpid%3DApi&f=1&ipt=8c5823e6a2bff79cc970f6b4fca40f248d860c70f3067803b45d213b411bc89c&ipo=images"
  },
  {
    title: "Without me",
    artist: "Eminem",
    src: "songs/Without me.mp3",
    cover: "https://external-content.duckduckgo.com/iu/?u=https%3A%2F%2Ftse3.explicit.bing.net%2Fth%2Fid%2FOIP.loTV9uWcBXYiiRUaEAt2xAHaEc%3Fpid%3DApi&f=1&ipt=63ee5804d71baca24a4526d5c6b98b38533de425f75dcc59d267e981fb94b20b&ipo=images"
  },
  {
    title: "shape of you",
    artist: "Ed Sheeran",
    src: "songs/shape of you.mp3",
    cover: "https://external-content.duckduckgo.com/iu/?u=https%3A%2F%2Ftse1.mm.bing.net%2Fth%2Fid%2FOIP.jfE3K6S6NrJ_EO3gyhJlaQHaHa%3Fpid%3DApi&f=1&ipt=b8492dadfc7f659d80ab0b08b9632c7c25bda0a552dde02fa75fb0e102d6e6da&ipo=images"
  },
  {
    title: "Rap God",
    artist: "Eminem",
    src: "songs/Rap God.mp3",
    cover: "https://external-content.duckduckgo.com/iu/?u=https%3A%2F%2Ftse3.explicit.bing.net%2Fth%2Fid%2FOIP.loTV9uWcBXYiiRUaEAt2xAHaEc%3Fpid%3DApi&f=1&ipt=63ee5804d71baca24a4526d5c6b98b38533de425f75dcc59d267e981fb94b20b&ipo=images"
  }
];

let songindex = 0;
let isplaying = false;

function loadsong(index) {
  let song = songs[index];
  title.textContent = song.title;
  artist.textContent = song.artist;
  cover.src = song.cover;
  audio.src = song.src;
}

function playsong() {
  isplaying = true;
  audio.play();
  plybtn.innerHTML = `<i class="ri-pause-line"></i>`;
}

function pausesong() {
  isplaying = false;
  audio.pause();
  plybtn.innerHTML = `<i class="ri-play-line"></i>`;
}

plybtn.addEventListener("click", () => {
  if (isplaying) pausesong();
  else playsong();
});

nxtbtn.addEventListener("click", () => {
  songindex = (songindex + 1) % songs.length;
  loadsong(songindex);
  playsong();
});

prevbtn.addEventListener("click", () => {
  songindex = (songindex - 1 + songs.length) % songs.length;
  loadsong(songindex);
  playsong();
});

audio.addEventListener("timeupdate", (e) => {
  let { currentTime, duration } = e.srcElement;
  let progressPercent = (currentTime / duration) * 100;
  progressbar.style.width = `${progressPercent}%`;
  updateTime(currentTimeEl, currentTime);
  updateTime(durationEl, duration);
});

progresscontainer.addEventListener("click", (e) => {
  let width = progresscontainer.clientWidth;
  let clickX = e.offsetX;
  let duration = audio.duration;
  audio.currentTime = (clickX / width) * duration;
});

volumeslider.addEventListener("input", (e) => {
  audio.volume = e.target.value / 100;
});

function updateTime(element, time) {
  if (isNaN(time)) return;
  let minutes = Math.floor(time / 60);
  let seconds = Math.floor(time % 60);
  if (seconds < 10) seconds = `0${seconds}`;
  element.textContent = `${minutes}:${seconds}`;
}

audio.addEventListener("ended", () => {
  songindex = (songindex + 1) % songs.length;
  loadsong(songindex);
  playsong();
});

loadsong(songindex);
