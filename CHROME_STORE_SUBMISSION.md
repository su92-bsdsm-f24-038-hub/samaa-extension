# Chrome Web Store Submission Form - Copy & Paste Guide

## 1. Single Purpose Description
```
Samaa (سماء) is a prayer times extension that displays Islamic prayer times for the user's selected city and sends timely notifications with Azan (call to prayer) audio. The extension's single purpose is to help Muslims keep track of their five daily prayer times.
```

## 2. Permission Justifications

### storage justification:
```
Required to save the user's selected city and prayer time preferences locally on their device. No data is sent to external servers - all settings are stored locally using Chrome's storage API.
```

### alarms justification:
```
Required to schedule prayer time notifications at the correct times throughout the day. The alarms API is used to trigger notifications when each of the five daily prayer times arrives (Fajr, Dhuhr, Asr, Maghrib, Isha).
```

### notifications justification:
```
Required to alert users when it's time for prayer. Notifications are displayed at each prayer time to remind users to perform their prayers, which is the core functionality of this extension.
```

### offscreen justification:
```
Required to play Azan (Islamic call to prayer) audio when prayer time notifications are triggered. Chrome's Content Security Policy requires audio playback to occur in an offscreen document rather than in the service worker.
```

### Host permission justification:
```
Required to fetch prayer times data from the AlAdhan API (https://api.aladhan.com/*). This is a free, public Islamic prayer times API that calculates accurate prayer times based on the user's selected city. No user data is sent to this API.
```

## 3. Remote Code
**Select:** No, I am not using Remote code

## 4. Data Usage
**Select:** NONE of the checkboxes
- ❌ Personally identifiable information
- ❌ Health information
- ❌ Financial and payment information
- ❌ Authentication information
- ❌ Personal communications
- ❌ Location
- ❌ Web history
- ❌ User activity
- ❌ Website content

## 5. Certifications
**Check ALL THREE boxes:**
- ✅ I do not sell or transfer user data to third parties, outside of the approved use cases
- ✅ I do not use or transfer user data for purposes that are unrelated to my item's single purpose
- ✅ I do not use or transfer user data to determine creditworthiness or for lending purposes

## 6. Privacy Policy URL

### If using GitHub Pages (RECOMMENDED):
```
https://su92-bsdsm-f24-038-hub.github.io/samaa-extension/privacy-policy.html
```

**How to set up GitHub Pages:**
1. Push your code to GitHub
2. Go to Settings → Pages
3. Select "main" branch as source
4. Wait 2-5 minutes for deployment
5. Visit the URL above to verify

### Alternative: Host on Netlify (if you prefer)
1. Go to app.netlify.com/drop
2. Drag and drop the `privacy-policy.html` file
3. Use the generated URL

---

## Quick Checklist Before Submission

- [ ] All icons (16, 32, 48, 128) are in the icons folder
- [ ] Privacy policy is hosted and accessible
- [ ] Extension loads without errors in Chrome
- [ ] Notifications and Azan audio work correctly
- [ ] All justifications are copied into the form
- [ ] All three certifications are checked
- [ ] Privacy policy URL is entered

---

## Tips for Faster Review

1. **Be accurate**: Make sure all justifications match your actual code
2. **Test thoroughly**: Ensure the extension works perfectly before submitting
3. **Screenshots**: Take clear screenshots showing your extension in action
4. **Description**: Write a clear, concise description for the store listing
5. **Host permission note**: The AlAdhan API permission might trigger an in-depth review - be patient!

Good luck with your submission! 🕌✨
