# How to Host Your Privacy Policy

You have two easy options to host your privacy policy and get a URL for the Chrome Web Store:

## Option 1: GitHub Pages (Recommended - FREE)

1. **Push your repository to GitHub** (if you haven't already)
   ```bash
   git add .
   git commit -m "Add privacy policy"
   git push origin main
   ```

2. **Enable GitHub Pages:**
   - Go to your repository on GitHub: https://github.com/su92-bsdsm-f24-038-hub/samaa-extension
   - Click on **Settings** → **Pages** (in the left sidebar)
   - Under "Source", select **main** branch
   - Click **Save**

3. **Your Privacy Policy URL will be:**
   ```
   https://su92-bsdsm-f24-038-hub.github.io/samaa-extension/privacy-policy.html
   ```

4. **Wait 2-5 minutes** for GitHub to deploy your page, then visit the URL to verify it works.

## Option 2: Alternative Free Hosting Services

If you prefer not to use GitHub Pages, you can use:

### Netlify Drop
1. Go to https://app.netlify.com/drop
2. Drag and drop your `privacy-policy.html` file
3. Get an instant URL like: `https://your-site-name.netlify.app/privacy-policy.html`

### Vercel
1. Go to https://vercel.com
2. Sign up for free
3. Deploy your file
4. Get a URL like: `https://your-project.vercel.app/privacy-policy.html`

### GitHub Gist (Simple but works)
1. Go to https://gist.github.com
2. Create a new Gist with your `privacy-policy.html` content
3. Use the "Raw" URL for your privacy policy

---

## For Chrome Web Store Submission

Once your privacy policy is hosted, use the full URL in the Chrome Web Store form:

**Privacy policy URL:** `https://su92-bsdsm-f24-038-hub.github.io/samaa-extension/privacy-policy.html`

---

## Notes

- The privacy policy HTML file is already styled and responsive
- It will look professional and match your extension's purple-magenta theme
- The policy clearly states that you don't collect any personal data
- All information is compliant with Chrome Web Store requirements
