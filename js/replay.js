"use strict";

// Order follows the four records in the shelf, two sides per record.
const tracks = [
    {
        season: "spring", title: "Walk You Home", artist: "NCT DREAM", album: "We Young",
        photo: "spring-street", alt: "Sunlight filtering through green branches over a city sidewalk",
        caption: "The long way home",
        url: "https://music.apple.com/cn/album/walk-you-home/1271389303?i=1271389440",
        lyric: "하늘거리던 두 개의 그림자", en: "Two shadows swaying.", zh: "两道轻轻摇晃的影子。",
        source: "https://music.bugs.co.kr/track/30753028"
    },
    {
        season: "spring", title: "Butterflies", artist: "Johnny Stimson", album: "Butterflies",
        photo: "spring-coffee", alt: "Two small coffees and a pastry on a wooden table",
        caption: "A slow morning for two",
        url: "https://music.apple.com/cn/album/butterflies/1543674109?i=1543674122",
        lyric: "Seeing everything through a new lens", en: "", zh: "换一副镜头，重新看一切。",
        source: "https://www.youtube.com/watch?v=YZ0cJiVr2-w"
    },
    {
        season: "summer", title: "Memories", artist: "RIIZE", album: "Memories",
        photo: "summer-rainbow", alt: "A rainbow over the city skyline in peach-colored evening light",
        caption: "After the rain, the sky turned peach",
        url: "https://music.apple.com/cn/album/memories/1702535847?i=1702535848",
        lyric: "이 바람을 난 놓치고 싶지 않아", en: "I don’t want to let this breeze slip away.", zh: "我不想错过这阵风。",
        source: "https://music.bugs.co.kr/track/6213293"
    },
    {
        season: "summer", title: "Cocktail", artist: "iKON", album: "New Kids : Continue",
        photo: "summer-glasses", alt: "Two glasses on a table in warm amber light",
        caption: "Two glasses, the light turned low",
        url: "https://music.apple.com/cn/album/cocktail/1591554174?i=1591554178",
        lyric: "푸른 밤 별과 달", en: "A blue night, the stars and the moon.", zh: "蓝色夜晚，星星与月亮。",
        source: "https://music.bugs.co.kr/track/31174869"
    },
    {
        season: "autumn", title: "Nostalgia", artist: "BIG Naughty", album: "Nostalgia",
        photo: "autumn-creek", alt: "A creek winding through trees and fallen red and brown leaves",
        caption: "The creek keeps moving",
        url: "https://music.apple.com/cn/album/nostalgia/6805367597?i=6805367598",
        lyric: "눈 떠 보니 여러 번의 계절이 바뀌었네", en: "I opened my eyes and found that the seasons had changed several times.", zh: "一睁眼，季节已经轮换了好几回。",
        source: "https://klyrics.net/big-naughty-nostalgia-noseutaljia/"
    },
    {
        season: "autumn", title: "愛你但說不出口", artist: "Karencici", album: "愛你但說不出口",
        photo: "autumn-polaroid", alt: "A gold-bordered instant photo of two friends posing together",
        caption: "A little gold frame for this one",
        url: "https://music.apple.com/tw/album/%E6%84%9B%E4%BD%A0%E4%BD%86%E8%AA%AA%E4%B8%8D%E5%87%BA%E5%8F%A3/1757799716?i=1757799717",
        lyric: "我想念你，我恨自己錯過", lang: "zh-Hant", en: "I miss you, and I hate that I missed my chance.", zh: "",
        source: "https://music-tw.line.me/track/7497763001"
    },
    {
        season: "winter", title: "Yellow", artist: "Coldplay", album: "Yellow",
        photo: "winter-tree", alt: "A Christmas tree decorated in red and gold with presents below",
        caption: "Red ribbons and little lights",
        url: "https://music.apple.com/cn/album/yellow/695721212?i=695721392",
        lyric: "Look at the stars / Look how they shine for you", lang: "en", en: "", zh: "看看星星，看它们如何为你闪耀。",
        source: "https://timeline.coldplay.com/lyrics/yellow/"
    },
    {
        season: "winter", title: "猫になりたい", artist: "Spitz", album: "花鳥風月+", titleLang: "ja",
        photo: "winter-cat", alt: "A fluffy orange cat sitting beside a mirror",
        caption: "Not impressed by the camera",
        url: "https://music.apple.com/us/song/1585118610",
        lyric: "猫になりたい　君の腕の中", lang: "ja", en: "I want to be a cat in your arms.", zh: "想变成一只猫，窝在你怀里。",
        source: "https://www.uta-net.com/song/20194/"
    }
];

const get = (id) => document.getElementById(id);
const sideOf = (index) => index % 2 ? "b" : "a";
const previewButton = get("preview-toggle");
const previewPlayer = get("preview-player");
const previewFrame = get("preview-frame");
const consolePanel = previewButton.closest(".console");
let currentTrack;

function setPreview(open) {
    // Removing the iframe stops any previous audio and prevents background playback.
    previewFrame.replaceChildren();
    if (open) {
        const embed = new URL(currentTrack.url);
        embed.hostname = "embed.music.apple.com";
        const iframe = document.createElement("iframe");
        iframe.title = "Apple Music preview: " + currentTrack.title;
        iframe.src = embed.href;
        iframe.allow = "encrypted-media";
        previewFrame.append(iframe);
    }
    previewPlayer.hidden = !open;
    previewButton.setAttribute("aria-expanded", String(open));
    previewButton.textContent = open ? "Close preview" : "Preview track";
    consolePanel.classList.toggle("preview-open", open);
}

function showTrack() {
    const hash = window.location.hash.slice(1);
    if (hash === "deck" || hash === "top") return;
    const selected = tracks.findIndex((track, i) => hash === track.season + "-" + sideOf(i));
    const index = selected < 0 ? 0 : selected;
    const track = tracks[index];
    if (currentTrack !== track) {
        setPreview(false);
        currentTrack = track;
    }
    const side = sideOf(index);
    const seasonLabel = track.season[0].toUpperCase() + track.season.slice(1);

    document.body.dataset.season = track.season;
    get("chapter").textContent = seasonLabel + " / 0" + (Math.floor(index / 2) + 1) + " of 04";
    get("photo").src = "images/" + track.photo + ".webp";
    get("photo").alt = track.alt;
    get("caption").textContent = track.caption;
    get("cover").src = "images/cover-" + (index + 1) + ".jpg";
    get("cover").alt = track.album + " album cover";
    get("cover-link").href = track.url;
    get("cover-link").setAttribute("aria-label", "Listen to " + track.title + " on Apple Music");
    get("listen").href = track.url;
    get("artist").textContent = track.artist;
    get("song").textContent = track.title;
    get("song").lang = track.titleLang || (track.lang === "zh-Hant" ? track.lang : "en");
    get("record-label").textContent = side.toUpperCase();
    get("lyric").textContent = track.lyric;
    get("lyric").lang = track.lang || (track.en ? "ko" : "en");
    get("translation").textContent = track.en;
    get("translation").hidden = !track.en;
    get("translation-zh").textContent = track.zh;
    get("translation-zh").hidden = !track.zh;
    get("lyric-source").href = track.source;

    document.querySelectorAll("[data-season-link]").forEach((link) => {
        if (link.dataset.seasonLink === track.season) link.setAttribute("aria-current", "true");
        else link.removeAttribute("aria-current");
    });
    ["a", "b"].forEach((letter) => {
        const link = get("side-" + letter);
        link.href = "#" + track.season + "-" + letter;
        const sibling = tracks[Math.floor(index / 2) * 2 + (letter === "b" ? 1 : 0)];
        link.setAttribute("aria-label", "Side " + letter.toUpperCase() + ": " + sibling.title);
        if (letter === side) link.setAttribute("aria-current", "true");
        else link.removeAttribute("aria-current");
    });
}

window.addEventListener("hashchange", showTrack);
previewButton.addEventListener("click", () => {
    if (currentTrack) setPreview(previewPlayer.hidden);
});
showTrack();
get("preview-controls").hidden = false;
