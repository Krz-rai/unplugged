# Privacy Policy for Unplugged

**Last updated:** January 2026

## Overview

Unplugged is a browser extension that hides AI Overviews and AI Mode from Google search results. This privacy policy explains what data the extension handles.

## Data Collection

**We do not collect any personal information.**

Unplugged does not:
- Collect personal data
- Track your browsing activity
- Send any data to external servers
- Use analytics or telemetry
- Store any information about your searches

## Data Storage

Unplugged stores only two pieces of information locally in your browser:

1. **Your preference setting** - Whether "Hide AI Mode" is enabled or disabled
2. **Blocked count** - The number of AI Overviews that have been hidden

This data is stored using Chrome's built-in `chrome.storage.sync` API, which means:
- Data is stored locally in your browser
- Data syncs across your Chrome browsers if you're signed into Chrome (this is a Chrome feature, not ours)
- We never have access to this data

## Permissions

The extension requests the following permissions:

- **storage**: To save your preferences locally
- **webNavigation**: To detect when you navigate to Google search pages
- **host_permissions (google.com)**: To hide AI elements on Google search results

## Third Parties

We do not share any data with third parties because we do not collect any data.

## Changes to This Policy

If we make changes to this privacy policy, we will update the "Last updated" date above.

## Contact

If you have questions about this privacy policy, please open an issue on our GitHub repository.
