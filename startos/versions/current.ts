import { IMPOSSIBLE, VersionInfo } from '@start9labs/start-sdk'
import { migrationWarning } from '../manifest/i18n'

export const current = VersionInfo.of({
  version: '#allseerr:3.5.2.32:0',
  releaseNotes: migrationWarning,
  migrations: {
    up: async () => {},
    down: IMPOSSIBLE,
    other: {
      // Both volumes keep their layout. Allseerr upgrades SQLite and settings
      // with its own migrators before the web listener opens.
      '=3.5.2:0': { up: async () => {} },
    },
  },
})
