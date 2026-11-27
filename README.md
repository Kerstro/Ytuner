# Tuner: free setup (Netlify + GitHub, no payment needed)

## 1. Put the files on GitHub
Create a free repository, then upload everything in this folder, including the .github folder.

## 2. Get a free YouTube API key
console.cloud.google.com > new project > APIs & Services > Library > enable "YouTube Data API v3" > Credentials > Create credentials > API key. Under "API restrictions" choose YouTube Data API v3 only.

## 3. Deploy the site and server on Netlify
app.netlify.com > Add new site > Import an existing project > GitHub > pick your repository > Deploy (the settings are read from netlify.toml).
Then: Site configuration > Environment variables > add YT_API_KEY with your key > Deploys > Trigger deploy.
Your address looks like https://something.netlify.app. Open it on a phone and install it (Chrome: Install app, Safari: Add to Home Screen).

## 4. Build the Android APK
Open www/index.html on GitHub, press the pencil icon, and change
    const PROXY='https://YOUR-SITE.netlify.app';
to your real Netlify address, then commit. The Actions tab builds the APK in 5 to 8 minutes: download the Tuner-apk artifact, unzip, and install app-debug.apk on your phone.

## Limits of the free plan
- The shared key has 10,000 YouTube units a day. Channel uploads and video details cost 1 unit; topic searches cost 100, so the server allows 70 a day and 60 requests an hour per device, and caches answers for 6 hours.
- These counters live in server memory, so they reset when Netlify restarts the function. They are a safety net, not exact accounting.
- The watch history never leaves the phone. The server only sees channel ids and a few topic words.
- A user can add their own API key in the app to skip the shared limit.
