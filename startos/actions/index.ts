import { sdk } from '../sdk'
import { connectJellyfin } from './connectJellyfin'
import { setAdminPassword } from './setAdminPassword'
import { connectRadarr, connectSonarr, connectLidarr } from './connectArr'
import {
  connectBazarr,
  connectChaptarr,
  connectAudiobookshelf,
} from './connectServices'

export const actions = sdk.Actions.of()
  .addAction(connectJellyfin)
  .addAction(setAdminPassword)
  .addAction(connectRadarr)
  .addAction(connectSonarr)
  .addAction(connectLidarr)
  .addAction(connectChaptarr)
  .addAction(connectBazarr)
  .addAction(connectAudiobookshelf)
