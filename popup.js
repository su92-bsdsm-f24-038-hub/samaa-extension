
const citySelect = document.getElementById('city');
const customTimes = document.getElementById('customTimes');
const setReminderBtn = document.getElementById('setReminder');
const nextPrayerName = document.getElementById('nextPrayerName');
const nextPrayerTime = document.getElementById('nextPrayerTime');
const countdown = document.getElementById('countdown');
const themeToggle = document.getElementById('themeToggle');
const prayerTimesList = document.getElementById('prayerTimesList');
const testNotification = document.getElementById('testNotification');

const PRAYER_NAMES = ['Fajr', 'Dhuhr', 'Asr', 'Maghrib', 'Isha'];

// Theme
function setTheme(dark) {
    document.body.setAttribute('data-theme', dark ? 'dark' : 'light');
    chrome.storage.sync.set({ theme: dark ? 'dark' : 'light' });
}

themeToggle.addEventListener('change', () => {
    setTheme(themeToggle.checked);
});

// City selection
citySelect.addEventListener('change', () => {
    customTimes.classList.toggle('hidden', citySelect.value !== 'custom');
});

setReminderBtn.addEventListener('click', async () => {
    if (citySelect.value === 'custom') {
        await saveCustomTimes();
    } else if (citySelect.value) {
        await fetchAndSavePrayerTimes(citySelect.value);
    }
});

// Load settings and initialize
document.addEventListener('DOMContentLoaded', async () => {
    const settings = await chrome.storage.sync.get(['theme', 'city', 'prayerTimes']);
    themeToggle.checked = settings.theme === 'dark';
    setTheme(themeToggle.checked);
    if (settings.city) citySelect.value = settings.city + ',' + (settings.country || '');
    if (settings.prayerTimes) updatePrayerTimes(settings.prayerTimes);
    startCountdown();
});

// Fetch prayer times from API
async function fetchAndSavePrayerTimes(cityString) {
    const [city, country] = cityString.split(',');
    try {
        const url = `https://api.aladhan.com/v1/timingsByCity?city=${encodeURIComponent(city)}&country=${encodeURIComponent(country)}&method=2`;
        const response = await fetch(url);
        const data = await response.json();
        if (data.code === 200) {
            const times = data.data.timings;
            const prayerTimes = {
                Fajr: times.Fajr,
                Dhuhr: times.Dhuhr,
                Asr: times.Asr,
                Maghrib: times.Maghrib,
                Isha: times.Isha
            };
            await chrome.storage.sync.set({ city, country, prayerTimes });
            updatePrayerTimes(prayerTimes);
            showNotification('Prayer times updated!');
        }
    } catch (e) {
        showNotification('Failed to fetch prayer times.');
    }
}

// Save custom times
async function saveCustomTimes() {
    const prayerTimes = {};
    let valid = true;
    for (const name of PRAYER_NAMES) {
        const val = document.getElementById(name.toLowerCase()).value;
        if (!val) valid = false;
        prayerTimes[name] = val;
    }
    if (valid) {
        await chrome.storage.sync.set({ city: 'custom', prayerTimes });
        updatePrayerTimes(prayerTimes);
        showNotification('Custom times saved!');
    } else {
        showNotification('Fill all custom times.');
    }
}

// Update prayer times UI
function updatePrayerTimes(prayerTimes) {
    prayerTimesList.innerHTML = '';
    PRAYER_NAMES.forEach(name => {
        const div = document.createElement('div');
        div.className = 'prayer-time';
        div.innerHTML = `<span>${name}</span><span>${prayerTimes[name] || '--:--'}</span>`;
        prayerTimesList.appendChild(div);
    });
    updateNextPrayer(prayerTimes);
}

// Next prayer logic
function updateNextPrayer(prayerTimes) {
    const now = new Date();
    let next = null, nextTime = null, minDiff = Infinity;
    for (const name of PRAYER_NAMES) {
        const t = prayerTimes[name];
        if (!t) continue;
        const [h, m] = t.split(':').map(Number);
        let dt = new Date(now);
        dt.setHours(h, m, 0, 0);
        if (dt < now) dt.setDate(dt.getDate() + 1);
        const diff = dt - now;
        if (diff < minDiff) {
            minDiff = diff;
            next = name;
            nextTime = t;
        }
    }
    nextPrayerName.textContent = next || '-';
    nextPrayerTime.textContent = nextTime || '--:--';
    countdown.textContent = minDiff < Infinity ? 'in ' + formatCountdown(minDiff) : '--';
}

function formatCountdown(ms) {
    const min = Math.floor(ms / 60000);
    const h = Math.floor(min / 60);
    const m = min % 60;
    return h > 0 ? `${h}h ${m}m` : `${m} minutes`;
}

function startCountdown() {
    setInterval(() => {
        chrome.storage.sync.get(['prayerTimes'], (result) => {
            if (result.prayerTimes) updateNextPrayer(result.prayerTimes);
        });
    }, 60000);
}

testNotification.addEventListener('click', async () => {
    try {
        testNotification.disabled = true;
        testNotification.textContent = '⏳ Sending...';
        const response = await chrome.runtime.sendMessage({ type: 'TEST_NOTIFICATION', timestamp: Date.now() });
        if (response && response.success) {
            testNotification.textContent = '✅ Sent!';
            setTimeout(() => {
                testNotification.disabled = false;
                testNotification.textContent = '🔔 Send Test Notification';
            }, 2000);
        } else {
            throw new Error(response?.error || 'Failed to send notification');
        }
    } catch (e) {
        testNotification.textContent = '❌ Error';
        setTimeout(() => {
            testNotification.disabled = false;
            testNotification.textContent = '🔔 Send Test Notification';
        }, 2000);
        showNotification('Could not send notification.');
    }
});

function showNotification(message) {
    const notification = document.createElement('div');
    notification.className = 'notification';
    notification.textContent = message;
    document.body.appendChild(notification);
    setTimeout(() => notification.remove(), 3000);
}