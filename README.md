# Tuner

**YouTube picks you control.** Import your watch history, then steer what you are recommended with dials and moods. Every pick tells you why it was chosen.

**Live app: https://ytuner.netlify.app**

<img src="docs/picks.png" alt="Ranked picks with a top pick, match meters and reasons">

## Features

- **Taste dials:** Familiar to Exploratory, Short to Long, Evergreen to Fresh, Mainstream to Small creators. The list re-ranks as you drag, and arrows show how far each video moved.
- **Mood picks:** 10 minutes, Learn something, Wind down, Background.
- **"Why this?"** line and a match meter on every video.
- **Channel controls:** More like this, Less, Mute channel, Not interested. Saved on your device.
- **Taste profile:** your top channels, the topics in your titles, and the hours you watch.
- **Private by design:** your history file is read in your browser. The server only sees channel ids and a few topic words.
- **Installable** on phones as a web app, and buildable as an Android APK.
- **Built-in guide** for getting your history and an API key.

## Screenshots

<img src="docs/taste.png" width="49%" alt="Taste profile"> <img src="docs/guide.png" width="49%" alt="Built-in guide">

<img src="docs/api-key.png" width="60%" alt="Optional own API key with a Test key button">

## How to use it

1. **Get your history from Google.** Open [Google Takeout](https://takeout.google.com/settings/takeout/custom/youtube), choose YouTube and YouTube Music, then History, set the format to **JSON**, and export. Google emails a link (minutes to hours).
2. **Unzip it** and find `Takeout/YouTube and YouTube Music/history/watch-history.json`.
3. **Upload that file** in Tuner. You will see a summary of what was found, then a progress bar while it finds videos.
4. **Tune.** Pick a mood, drag the dials, and use the buttons on each video.

The Guide tab in the app has the same steps in more detail.

## How the ranking works

Each candidate video gets a score: about 50% relevance (channels you watch and words from your titles), 20% length fit, 15% freshness and 15% popularity. Your dials, mood and channel choices then adjust that. Candidates are new uploads from your most-watched channels plus a few searches on your top topics, minus videos you have already watched.

## Run your own copy (free, no payment details)

1. **GitHub:** fork or upload this repository.
2. **YouTube API key:** in [Google Cloud Console](https://console.cloud.google.com/) create a project, enable **YouTube Data API v3**, then Credentials, Create credentials, **Public data**, API key. Restrict the key to YouTube Data API v3 only and leave Application restrictions on None.
3. **Netlify:** Add new site, Import from Git, pick the repository, Deploy (settings come from `netlify.toml`). Then add an environment variable `YT_API_KEY` with your key and trigger a new deploy.
4. **Point the app at your site:** in `www/index.html` change `const PROXY='https://ytuner.netlify.app';` to your Netlify address. This matters for the Android app and for opening the file locally.
5. **Android APK (optional):** pushing to `main` runs the **Build Android APK** workflow in the Actions tab. Download the `Tuner-apk` artifact, unzip it, and install `app-debug.apk` on a phone. It is test-signed. Publishing to Google Play needs a release build signed with your own key.

## Free-tier limits

- The shared key has 10,000 YouTube units a day. Channel uploads and video details cost 1 unit and topic searches cost 100, so the server allows 70 searches a day, 60 requests an hour per device, and caches answers for 6 hours.
- Those counters live in server memory and reset when Netlify restarts the function, so treat them as a safety net.
- Anyone can add their own API key in the app (API key button, then Test key) to skip the shared limit.

## Project structure

    www/index.html               the whole app (HTML, CSS and JavaScript)
    www/sw.js, manifest.webmanifest, icon-*.png    installable web app files
    netlify/functions/yt.js      YouTube API proxy (holds the key, limits and caches)
    netlify.toml                 Netlify settings
    capacitor.config.json, package.json, assets/  Android wrapper
    .github/workflows/build-apk.yml               builds the APK
    docs/                        screenshots

## Troubleshooting

- **"That is the zip" or "HTML version":** unzip it first, or export again with History set to JSON.
- **"No watched videos found":** you chose a different history file. Use `watch-history.json`.
- **"The server key is not set":** add `YT_API_KEY` in Netlify and redeploy.
- **"Limit reached":** try again tomorrow or use your own key.

## Credits

UI cleanup guided by [heydamir/unslop](https://github.com/heydamir/unslop) (CC BY 4.0).
