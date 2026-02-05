document.addEventListener('DOMContentLoaded', () => {
    const videoUpload = document.getElementById('video-upload');
    const mainVideo = document.getElementById('main-video');
    const overlayLayer = document.getElementById('overlay-layer');
    const starHoleGroup = document.getElementById('star-hole-group');
    const uiPanel = document.getElementById('ui-panel');
    const startBtn = document.getElementById('start-btn');
    const replayBtn = document.getElementById('replay-btn');

    // 1. Datei hochladen
    videoUpload.addEventListener('change', (e) => {
        const file = e.target.files[0];
        if (file) {
            const url = URL.createObjectURL(file);
            mainVideo.src = url;
            mainVideo.load();
            
            // Button anzeigen
            document.querySelector('.upload-btn').style.display = 'none';
            startBtn.style.display = 'block';
            startBtn.textContent = "Starten";
        }
    });

    // 2. Start Button Klick
    startBtn.addEventListener('click', () => {
        uiPanel.style.display = 'none';
        runSequence();
    });

    // 3. Replay
    replayBtn.addEventListener('click', () => {
        replayBtn.style.display = 'none';
        
        // Reset: Overlay wieder schwarz machen
        overlayLayer.style.display = 'block';
        starHoleGroup.classList.remove('animate-hole');
        
        // Video stoppen und zurücksetzen
        mainVideo.pause();
        mainVideo.currentTime = 0;

        setTimeout(runSequence, 100);
    });

    function runSequence() {
        // Video starten (läuft im Hintergrund unter dem schwarzen Layer)
        mainVideo.muted = false; // Ton an (falls Browser erlaubt)
        
        mainVideo.play().then(() => {
            // Wenn Video läuft, Animation starten
            triggerAnimation();
        }).catch(err => {
            console.log("Autoplay Fehler, starte Muted:", err);
            mainVideo.muted = true;
            mainVideo.play();
            triggerAnimation();
        });
    }

    function triggerAnimation() {
        // Animation auf das Stern-LOCH anwenden
        starHoleGroup.classList.add('animate-hole');

        // TIMING:
        // Die CSS Animation dauert 1.0 Sekunden.
        // Bei 100% ist das Loch wieder zu (Scale 0) -> Screen ist kurz schwarz.
        // GENAU dann schalten wir den schwarzen Layer komplett aus.
        
        setTimeout(() => {
            overlayLayer.style.display = 'none'; // SCHNITT: Overlay weg
            replayBtn.style.display = 'block';
        }, 950); // Kurz vor Ende (1000ms), damit kein schwarzer Blitz entsteht
    }
});
