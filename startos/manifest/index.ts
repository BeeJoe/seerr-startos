import { setupManifest } from '@start9labs/start-sdk'
import { long, short, migrationWarning } from './i18n'

export const manifest = setupManifest({
  id: 'seerr',
  title: 'Allseerr',
  license: 'MIT',
  packageRepo: 'https://github.com/Start9-Community/seerr-startos',
  upstreamRepo: 'https://github.com/DanCue44/Allseerr',
  marketingUrl: 'https://github.com/DanCue44/Allseerr',
  donationUrl: null,
  description: { short, long },
  preDownloadAlert: {
    message: migrationWarning,
    when: { sourceVersion: '=3.5.2:0' },
  },
  volumes: ['main', 'startos'],
  images: {
    seerr: {
      source: { dockerTag: 'ghcr.io/dancue44/allseerr:3.5.2.35' },
      arch: ['x86_64'],
    },
  },
})
