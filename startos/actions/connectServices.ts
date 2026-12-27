import { z } from '@start9labs/start-sdk'
import { sdk } from '../sdk'
import { i18n } from '../i18n'
import { storeJson } from '../fileModels/store.json'
import { readArr, shelfUrls } from '../utils'

const defaults = z.looseObject({
  qualityProfileId: z.number(),
  metadataProfileId: z.number(),
})
const roots = z.array(
  z.looseObject({
    path: z.string(),
    isEffectiveDefaultEbook: z.boolean().optional(),
    isEffectiveDefaultAudiobook: z.boolean().optional(),
    ebook: defaults.nullish(),
    audiobook: defaults.nullish(),
  }),
)
const profiles = z.array(z.looseObject({ id: z.number(), name: z.string() }))

async function bookSettings(client: Awaited<ReturnType<typeof readArr>>) {
  const [folders, quality, metadata] = await Promise.all([
    client.get('rootfolder').then((data) => roots.parse(data)),
    client.get('qualityprofile').then((data) => profiles.parse(data)),
    client.get('metadataprofile').then((data) => profiles.parse(data)),
  ])
  function format(kind: 'ebook' | 'audiobook') {
    const root = folders.find((folder) =>
      kind === 'ebook'
        ? folder.isEffectiveDefaultEbook
        : folder.isEffectiveDefaultAudiobook,
    )
    if (!root) return null
    const profile = quality.find((p) => p.id === root[kind]?.qualityProfileId)
    const meta = metadata.find((p) => p.id === root[kind]?.metadataProfileId)
    if (!profile || !meta)
      throw new Error(
        i18n(
          'Check the default profiles and root folders in the selected service.',
        ),
      )
    return {
      rootFolder: root.path,
      profileId: profile.id,
      profileName: profile.name,
      metadataProfileId: meta.id,
      metadataProfileName: meta.name,
    }
  }
  const ebook = format('ebook')
  const audiobook = format('audiobook')
  if (!ebook && !audiobook)
    throw new Error(
      i18n(
        'Check the default profiles and root folders in the selected service.',
      ),
    )
  return { ebook, audiobook }
}

function saved() {
  return {
    version: '1' as const,
    title: i18n('Connection Saved'),
    message: i18n('The connection will be applied when Allseerr starts.'),
    result: null,
  }
}

function keyedService(id: 'chaptarr' | 'bazarr') {
  return sdk.Action.withInput(
    `connect-${id}`,
    {
      name: id === 'bazarr' ? i18n('Connect Bazarr') : i18n('Connect Chaptarr'),
      description:
        id === 'bazarr'
          ? i18n(
              'Enter the Bazarr API key to replace the subtitle connection. Changes restart Allseerr.',
            )
          : i18n(
              'Enter the Chaptarr API key to import default folders and profiles for books and audiobooks. Changes restart Allseerr.',
            ),
      warning: null,
      allowedStatuses: 'any',
      group: null,
      visibility: 'enabled',
    },
    sdk.InputSpec.of({
      connection: sdk.Value.union({
        name: i18n('Connection'),
        default: 'disabled',
        variants: sdk.Variants.of({
          disabled: { name: i18n('Disabled'), spec: sdk.InputSpec.of({}) },
          enabled: {
            name: i18n('Enabled'),
            spec: sdk.InputSpec.of({
              apiKey: sdk.Value.text({
                name: i18n('API Key'),
                required: true,
                masked: true,
                default: null,
              }),
            }),
          },
        }),
      }),
    }),
    async () => ({
      connection: (await storeJson.read((s) => s[id]).once())
        ? { selection: 'enabled' as const, value: { apiKey: undefined } }
        : { selection: 'disabled' as const, value: {} },
    }),
    async ({ effects, input: { connection } }) => {
      if (connection.selection === 'disabled') {
        if (await storeJson.read((s) => s[id]).once())
          await storeJson.merge(effects, { [id]: null })
      } else {
        const apiKey = connection.value.apiKey.trim()
        const client = await readArr(effects, id, apiKey)
        if (id === 'bazarr') {
          const status = await client.get('system/status')
          if (
            !z
              .looseObject({
                data: z.looseObject({ bazarr_version: z.string() }),
              })
              .safeParse(status).success
          )
            throw new Error(
              i18n('The selected service rejected the connection.'),
            )
          await storeJson.merge(effects, { bazarr: { apiKey } })
        } else {
          await storeJson.merge(effects, {
            chaptarr: { apiKey, ...(await bookSettings(client)) },
          })
        }
      }
      return saved()
    },
  )
}
export const connectBazarr = keyedService('bazarr')
export const connectChaptarr = keyedService('chaptarr')

export const connectAudiobookshelf = sdk.Action.withInput(
  'connect-audiobookshelf',
  {
    name: i18n('Connect Audiobookshelf'),
    description: i18n(
      'Choose a link readers can open. Changing or removing it clears saved Audiobookshelf keys and library selections and restarts Allseerr.',
    ),
    warning: null,
    allowedStatuses: 'any',
    group: null,
    visibility: 'enabled',
  },
  async ({ effects }) => {
    const urls = await shelfUrls(effects)
    const stored = await storeJson.read((s) => s.audiobookshelf).once()
    if (stored) urls.push(stored)
    const values: Record<string, string> = { disabled: i18n('Disabled') }
    for (const url of urls) values[url] = url
    return sdk.InputSpec.of({
      url: sdk.Value.select({
        name: i18n('Connection'),
        values,
        default: 'disabled',
      }),
    })
  },
  async () => ({
    url: (await storeJson.read((s) => s.audiobookshelf).once()) ?? 'disabled',
  }),
  async ({ effects, input }) => {
    if (input.url === 'disabled') {
      if (await storeJson.read((s) => s.audiobookshelf).once())
        await storeJson.merge(effects, { audiobookshelf: null })
    } else {
      if (!(await shelfUrls(effects)).includes(input.url))
        throw new Error(
          i18n('Install and start the selected service, then try again.'),
        )
      await storeJson.merge(effects, { audiobookshelf: input.url })
    }
    return saved()
  },
)
