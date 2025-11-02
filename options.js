// Elements
const azanToggle = document.getElementById('azanToggle');
const notificationOffset = document.getElementById('notificationOffset');
const testNotification = document.getElementById('testNotification');
const resetSettings = document.getElementById('resetSettings');

// Load saved settings
async function loadSettings() {
    const settings = await chrome.storage.sync.get({
        azanEnabled: true,
        notificationOffset: 10
    });
    
    azanToggle.checked = settings.azanEnabled;
    notificationOffset.value = settings.notificationOffset;
}

// Save settings
async function saveSettings(settings) {
    await chrome.storage.sync.set(settings);
}

// Event Listeners
azanToggle.addEventListener('change', async () => {
    await saveSettings({ azanEnabled: azanToggle.checked });
    showNotification('Azan settings updated');
});

notificationOffset.addEventListener('change', async () => {
    const value = parseInt(notificationOffset.value);
    if (value >= 1 && value <= 30) {
        await saveSettings({ notificationOffset: value });
        showNotification('Notification timing updated');
    } else {
        notificationOffset.value = 10;
        showNotification('Please enter a value between 1 and 30');
    }
});

testNotification.addEventListener('click', async () => {
    try {
        const response = await chrome.runtime.sendMessage({
            type: 'TEST_NOTIFICATION',
            timestamp: Date.now()
        });
        
        if (response && response.success) {
            showNotification('Test notification sent');
        } else {
            throw new Error('Failed to send notification');
        }
    } catch (error) {
        showNotification('Error: ' + error.message);
    }
});

resetSettings.addEventListener('click', async () => {
    const defaults = {
        azanEnabled: true,
        notificationOffset: 10
    };
    
    await saveSettings(defaults);
    await loadSettings();
    showNotification('Settings reset to defaults');
});

// Show notification
function showNotification(message) {
    const notification = document.createElement('div');
    notification.style.cssText = `
        position: fixed;
        bottom: 20px;
        left: 50%;
        transform: translateX(-50%);
        background: #7c4dff;
        color: white;
        padding: 10px 20px;
        border-radius: 4px;
        animation: fadeIn 0.3s ease;
    `;
    notification.textContent = message;
    document.body.appendChild(notification);

    setTimeout(() => {
        notification.remove();
    }, 3000);
}

// Initialize
document.addEventListener('DOMContentLoaded', loadSettings);