# Updating the upstream version

Allseerr runs the published upstream image `ghcr.io/dancue44/allseerr`, pinned by tag.

## Determining the upstream version

The current pin is `images.seerr.source.dockerTag` in `startos/manifest/index.ts`. The latest stable release is:

```
gh release view -R DanCue44/Allseerr --json tagName -q .tagName
```

Remove the leading `v` and confirm the numeric tag exists on `ghcr.io/dancue44/allseerr` for `linux/amd64`.

## Applying the bump

1. Set `images.seerr.source.dockerTag` to `ghcr.io/dancue44/allseerr:<numeric-tag>`.
2. The maintenance program in `startos/utils.ts` (`maintenanceScript`) requires the image's compiled modules under `/app/dist` directly. Compare the new release's `server/datasource.ts`, `server/entity/User.ts`, `server/constants/user.ts`, `server/lib/permissions.ts`, `server/constants/server.ts`, `server/lib/settings/index.ts`, and `server/api/jellyfin.ts` against the previous tag, and adjust the program wherever a module path, export, entity field or settings key it touches has moved.
