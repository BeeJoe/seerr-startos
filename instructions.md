# Allseerr

## Documentation

- [Allseerr migration guide](https://github.com/DanCue44/Allseerr/blob/main/docs/migration-guide.mdx) — what carries over from Seerr and why switching back requires a backup.
- [Service connections](https://github.com/DanCue44/Allseerr/tree/main/docs/using-seerr/services) — music, book, audiobook and subtitle settings.
- [Using Allseerr](https://github.com/DanCue44/Allseerr/tree/main/docs/using-seerr) — users, permissions and notifications.

## What you get on StartOS

Use Jellyfin accounts to request media for your household. Music, books and subtitles appear when you connect the corresponding services. Each connection is optional except Jellyfin.

## Getting set up

**Switching from Seerr?** Keep a separate Seerr backup from before the switch. Allseerr changes the database permanently. Returning to Seerr requires restoring that backup and loses any later changes. Keep your existing sign-in details, libraries and requests. The application may still show your previous title. Skip the initial account setup if you already completed it.

1. Finish Jellyfin setup, create an administrator account and add your media libraries.
2. Run **Connect Jellyfin**. Enter the Jellyfin administrator’s username and password and the email address you want to use for local sign-in.
3. Run **Set Admin Password** and save the generated password separately from your Jellyfin password.
4. Open **Web Interface**, select the local account option and sign in with that email and password.
5. Select and sync your libraries in **Settings → Jellyfin**. Import users or allow new Jellyfin sign-ins in the user settings if you want others to request media.

## Using Allseerr

### Connect local services

On development builds of StartOS, use disposable credentials. Service logs can include passwords and API keys entered in actions.

Configure storage, profiles, indexers and download clients in the services handling requests first. Changes to connections restart Allseerr. Reopen an action after fixing missing choices.

- **Connect Radarr**, **Connect Sonarr** and **Connect Lidarr** let you choose the quality profile and root folder for movies, series and music respectively. Lidarr uses the root folder’s default metadata profile. StartOS supplies the API keys.
- **Connect Chaptarr** uses the API key from Chaptarr’s **Settings → General**. Set the default folders and profiles for ebooks and audiobooks in Chaptarr first. Run the action again after changing those defaults or the key.
- **Connect Bazarr** uses the key from Bazarr’s **Settings → General**. Enable the subtitle languages you want in Bazarr. Connecting replaces the existing subtitle server.
- **Connect Audiobookshelf** sets the address readers open from available books. Choose an address they can reach. For direct links to individual books, open **Settings → Services → Configure Audiobookshelf** in Allseerr and supply a library API key. Changing or removing the address clears the saved keys and library choices.

Select **Disabled** in the relevant action to disconnect. Reserve names ending in ` (StartOS)` for managed servers. Additional servers and other request options can be configured in **Settings → Services**.

### Manage access and requests

**Set Admin Password** replaces the local owner password and briefly interrupts service. To reconnect a changed Jellyfin administrator, stop Allseerr, run **Connect Jellyfin** and start Allseerr again. Reconnecting preserves requests and disables new Jellyfin sign-ins until you re-enable them.

Search for a title and submit a request. If it fails, open **Settings → Stack** to check the receiving service. Allseerr checks connected apps every 10 minutes by default. Select **Check again** to refresh the results after fixing a problem.

If the service was unreachable, Allseerr retries the request up to three times once the service responds again. Before retrying manually, check for pending retries and look for the title in the receiving service. A timed-out request may have succeeded there. Increase the API request timeout in Allseerr’s network settings if needed.

In **User Access**, **Let new accounts download files** is enabled by default. Turn it off to allow reading and listening without file downloads for new non-admin accounts. Existing accounts keep their permissions. Under **People**, use **Can download files** to override the default for one person in one app.

When a supported app displays a sign-in code, open `/link` on your Allseerr address. Approve only a code displayed on your own device. Codes expire after 15 minutes and work once.

If you use NoBookEnds Sync with e-reader downloads enabled, open **Reading apps** in your profile and connect your e-reader. Use the library address and credentials shown there to add an OPDS catalog in KOReader or CrossPoint. Your Sync server sets the weekly limit on new books.

Discovery contacts online services including TMDB, MusicBrainz and Open Library. If you publish Allseerr through a tunnel to hide your home IP, route outbound traffic through it too. Otherwise metadata and notification providers can see your home IP.

## Limitations

This package uses Jellyfin. Plex and Emby are unavailable. Back up media and the connected services separately. Seerr and Allseerr occupy the same service slot.
