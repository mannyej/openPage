function playAudio(path, volume = 100, muted = false, start = 0) {
    if (!path) return;

    try {
        const audio = new Audio(path);
        audio.preload = "auto";
        audio.volume = Math.max(0, Math.min(1, volume / 100));
        audio.muted = muted;

        if (typeof start === "number" && Number.isFinite(start)) {
            audio.currentTime = start;
        }

        const playback = audio.play();
        if (playback && typeof playback.catch === "function") {
            playback.catch(() => {
                // Ignore autoplay restrictions silently so the UI still works.
            });
        }
    } catch (error) {
        console.warn("Audio playback failed:", error);
    }
}

const navigationFx = [
    { id: 0, name: "openWindow", path: "audio/navigation/open.mp3", volume: 20, muted: false, start: 0.28 },
    { id: 1, name: "closeWindow", path: "audio/navigation/close.mp3", volume: 20, muted: false, start: 2 }
]

export { playAudio, navigationFx }