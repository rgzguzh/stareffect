document.addEventListener('DOMContentLoaded', () => {
    
    // Elemente holen
    const videoUpload = document.getElementById('video-upload');
    const mainVideo = document.getElementById('main-video');
    const videoContainer = document.getElementById('video-container');
    const introLayer = document.getElementById('intro-layer');
    const starElement = document.getElementById('star-element');
    const uiPanel = document.getElementById('ui-panel');
    const replayBtn = document.getElementById('replay-btn');

    // Wenn ein Video ausgewählt wird
    videoUpload.addEventListener('change', function(event) {
        const file = event.target.files[0];
        
        if (file) {
            // Video URL erstellen
            const fileURL = URL.createObjectURL(file);
            mainVideo.src = fileURL;
            mainVideo.load();

            // Warten bis Video bereit ist, dann starten
            mainVideo.oncanplaythrough = () => {
                // UI ausblenden
                uiPanel.style.display = 'none';
                startStarSequence();
                
                // Event Listener entfernen (damit er nicht doppelt feuert)
                mainVideo.oncanplaythrough = null;
            };
        }
    });

    // Replay Button Klick
    replayBtn.addEventListener('click', () => {
        replayBtn.style.display = 'none';
        mainVideo.pause();
        mainVideo.currentTime = 0;
        
        // Zurück zum schwarzen Screen
        videoContainer.style.opacity = '0';
        videoContainer.style.visibility = 'hidden';
        introLayer.style.display = 'flex';
        
        // Kurzer Delay bevor Animation neu startet
        setTimeout(startStarSequence, 100);
    });

    function startStarSequence() {
        // Reset Animation Klasse
        starElement.classList.remove('animate-star');
        void starElement.offsetWidth; // Trigger Reflow (wichtig für Neustart der Animation)
        
        // 1. Animation starten
        starElement.classList.add('animate-star');

        // 2. TIMING: Das Video muss exakt starten, wenn der Stern weg ist.
        // Die CSS Animation dauert 0.8s (800ms).
        // Wir schneiden bei 750ms hart auf das Video.
        
        setTimeout(() => {
            playVideoContent();
        }, 750);
    }

    function playVideoContent() {
        mainVideo.play().then(() => {
            // Video anzeigen
            introLayer.style.display = 'none';
            videoContainer.style.visibility = 'visible';
            videoContainer.style.opacity = '1';
            
            // Replay Button zeigen
            replayBtn.style.display = 'block';
        }).catch(error => {
            console.log("Autoplay blockiert:", error);
            // Fallback falls Browser Autoplay blockiert (z.B. Energiesparmodus)
            mainVideo.muted = true;
            mainVideo.play();
            introLayer.style.display = 'none';
            videoContainer.style.visibility = 'visible';
            videoContainer.style.opacity = '1';
            replayBtn.style.display = 'block';
        });
    }
});
