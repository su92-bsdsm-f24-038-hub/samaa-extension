// Basic service worker initialization
console.log('Service worker initialized');

// Listen for installation
chrome.runtime.onInstalled.addListener(() => {
  console.log('Extension installed');
});

// Listen for TEST_NOTIFICATION message from popup
chrome.runtime.onMessage.addListener(async (message, sender, sendResponse) => {
  if (message.type === 'TEST_NOTIFICATION') {
    try {
      // Create notification with proper error handling
      const notificationId = await new Promise((resolve, reject) => {
        chrome.notifications.create({
          type: 'basic',
          iconUrl: chrome.runtime.getURL('icons/icon48.png'),
          title: '🕌 Samaa — سماء',
          message: "This is a test notification — it's working fine!",
          priority: 2,
          requireInteraction: false,
          silent: false
        }, (id) => {
          if (chrome.runtime.lastError) {
            reject(new Error(chrome.runtime.lastError.message));
          } else {
            resolve(id);
          }
        });
      });

      // Play Azan audio using offscreen document
      try {
        await chrome.offscreen.createDocument({
          url: 'offscreen.html',
          reasons: ['AUDIO_PLAYBACK'],
          justification: 'Play Azan sound on notification click'
        }).catch(err => {
          if (!err.message.includes('Only one offscreen document')) throw err;
        });
        
        await chrome.runtime.sendMessage({ type: 'PLAY_AZAN' });
      } catch (audioError) {
        console.log('Audio playback failed:', audioError);
      }

      sendResponse({ success: true, notificationId });
    } catch (error) {
      console.error('Notification failed:', error);
      sendResponse({ success: false, error: error.message });
    }
    return true; // Keep message channel open for async response
  }
});
