// Basic prayer time utilities
export const PRAYER_NAMES = {
    Fajr: 'Fajr',
    Dhuhr: 'Dhuhr',
    Asr: 'Asr',
    Maghrib: 'Maghrib',
    Isha: 'Isha'
};

// Get stored settings with defaults
export async function getSettings() {
    const defaults = {
        azanEnabled: true,
        notificationOffset: 10,
        city: 'Mecca',
        country: 'Saudi Arabia'
    };
    
    const stored = await chrome.storage.sync.get(defaults);
    return { ...defaults, ...stored };
}

// Save settings
export async function saveSettings(settings) {
    await chrome.storage.sync.set(settings);
}