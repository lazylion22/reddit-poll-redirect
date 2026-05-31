(made by the model)

# Walkthrough: Reddit Polls Redirect Firefox Add-on

I have built a Firefox extension (Manifest V3) that redirects `reddit.com/r/polls/...` and `www.reddit.com/r/polls/...` requests to the newer shreddit interface (`sh.reddit.com/r/polls/...`). The redirection is done instantly at the network level using `declarativeNetRequest` for optimal performance. A premium, dark-mode glassmorphic popup is provided to toggle the redirection state.

## Changes Made

Here are the files created for the extension in the workspace:

1. **[manifest.json](file:///e:/I_am_a_programmer_v4/reddit%20poll%20redirect/manifest.json)**: Extension configuration declaring Manifest V3, host permissions (`*://*.reddit.com/*`), the declarative ruleset, action popup, and gecko configuration.
2. **[rules.json](file:///e:/I_am_a_programmer_v4/reddit%20poll%20redirect/rules.json)**: The declarativeNetRequest rules defining the redirection of `reddit.com/r/polls/*` to `sh.reddit.com` while excluding `sh.reddit.com` to prevent infinite redirect loops.
3. **[icon.svg](file:///e:/I_am_a_programmer_v4/reddit%20poll%20redirect/icon.svg)**: A high-fidelity, scalable vector icon that visualizes poll bars and the redirect path in Reddit's brand orange color scheme.
4. **[popup.html](file:///e:/I_am_a_programmer_v4/reddit%20poll%20redirect/popup.html)**: Structure of the toolbar extension popup with indicators and controls.
5. **[popup.css](file:///e:/I_am_a_programmer_v4/reddit%20poll%20redirect/popup.css)**: Sleek, glassmorphic styling, incorporating backdrop blur, glowing active states, a smooth custom toggle switch, and micro-animations.
6. **[popup.js](file:///e:/I_am_a_programmer_v4/reddit%20poll%20redirect/popup.js)**: Script matching the popup UI with the active extension ruleset state, updating the browser settings dynamically.

---

## How to Install and Test

Please follow these steps to load and verify the extension in Firefox:

### 1. Load the Temporary Add-on
1. Open Firefox and type `about:debugging` in the address bar.
2. Click **This Firefox** on the left menu.
3. Click the **Load Temporary Add-on...** button.
4. Navigate to your workspace directory `e:/I_am_a_programmer_v4/reddit poll redirect/` and select **`manifest.json`**.
5. The extension "Reddit Polls Redirector" will now be loaded!

### 2. Verify Functionality
1. **Redirection Test**:
   - Go to `https://www.reddit.com/r/polls/` or `https://reddit.com/r/polls/comments/...`.
   - Verify that the browser instantly redirects to `https://sh.reddit.com/r/polls/...`.
2. **Infinite Loop Prevention**:
   - Verify that on `https://sh.reddit.com/r/polls/` the page loads normally and doesn't get stuck in a redirect loop.
3. **Other Subreddits Integrity**:
   - Visit `https://www.reddit.com/r/pics/` or another subreddit.
   - Verify that it does **not** redirect, remaining on `www.reddit.com`.
4. **Toggle Off Test**:
   - Click the extension icon in the toolbar to open the popup.
   - Toggle **Auto-Redirect** off. The status badge will change to a red **Disabled** state.
   - Try navigating to `https://www.reddit.com/r/polls/` again. Verify that it **no longer redirects** and stays on `www.reddit.com`.
5. **Quick Link Test**:
   - Click the **Visit r/polls** button at the bottom of the popup. It should open `https://sh.reddit.com/r/polls/` in a new tab.
