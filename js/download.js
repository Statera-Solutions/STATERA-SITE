/* download.js - APK download handler */

async function downloadAPK() {
    const API_BASE = 'https://api.staterasolutionsltd.com';
    const RELEASE_ENDPOINT = API_BASE + '/api/v1/releases/android/latest';

    try {
        const response = await fetch(RELEASE_ENDPOINT);
        if (!response.ok) {
            throw new Error('Could not fetch release info (' + response.status + ')');
        }

        const data = await response.json();

        if (!data.download_url) {
            throw new Error('No download_url in release response');
        }

        // Validate the path starts with a forward slash to prevent open-redirect
        const path = data.download_url;
        if (typeof path !== 'string' || !path.startsWith('/')) {
            throw new Error('Unexpected download_url format');
        }

        const fullUrl = API_BASE + path;

        const anchor = document.createElement('a');
        anchor.href = fullUrl;
        anchor.download = '';
        anchor.rel = 'noopener noreferrer';
        document.body.appendChild(anchor);
        anchor.click();
        document.body.removeChild(anchor);

    } catch (err) {
        console.error('APK download failed:', err);
    }
}
