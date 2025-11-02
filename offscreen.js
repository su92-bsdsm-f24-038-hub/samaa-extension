chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
    if (message.type === 'PLAY_AZAN') {
        const audio = document.getElementById('azanAudio');
        console.log('Attempting to play Azan audio...');
        
        // Check if audio element exists
        if (!audio) {
            console.error('Audio element not found');
            sendResponse({ success: false, error: 'Audio element not found' });
            return;
        }
        
        // Set the audio source using chrome.runtime.getURL
        const audioUrl = chrome.runtime.getURL('assets/azan.mp3');
        audio.src = audioUrl;
        audio.volume = 0.8; // Set volume to 80%
        audio.currentTime = 0;
        
        console.log('Loading audio from:', audioUrl);
        
        // Load and play the audio
        audio.load();
        audio.play()
            .then(() => {
                console.log('Azan audio started successfully');
                sendResponse({ success: true });
            })
            .catch(error => {
                console.error('Audio playback failed:', error);
                sendResponse({ success: false, error: error.message });
            });
        
        return true; // Keep message channel open for async response
    }
});
