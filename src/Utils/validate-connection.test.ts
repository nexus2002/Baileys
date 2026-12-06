import { proto } from '../../WAProto/index.js'
import type { SocketConfig } from '../Types'
import { getClientPayload } from './validate-connection'

const makeConfig = (companionPlatform: 'web' | 'android' | 'smb_android'): SocketConfig =>
  ({
    version: [2, 3000, 1029496320],
    browser: companionPlatform === 'web' ? ['ubuntu', 'Chrome', 'KRYPTON-X'] : ['Android', 'Android', '13'],
    countryCode: 'US',
    syncFullHistory: false,
    companionPlatform
  }) as SocketConfig

describe('explicit companion platform payloads', () => {
  it('keeps the existing WEB profile and webInfo by default', () => {
    const payload = getClientPayload(makeConfig('web'))
    expect(payload.userAgent?.platform).toBe(proto.ClientPayload.UserAgent.Platform.WEB)
    expect(payload.webInfo).toBeDefined()
  })

  it('emits standard ANDROID and omits webInfo for personal phone companion', () => {
    const payload = getClientPayload(makeConfig('android'))
    expect(payload.userAgent?.platform).toBe(proto.ClientPayload.UserAgent.Platform.ANDROID)
    expect(payload.webInfo).toBeUndefined()
  })

  it('emits SMB_ANDROID while retaining webInfo for Business phone companion', () => {
    const payload = getClientPayload(makeConfig('smb_android'))
    expect(payload.userAgent?.platform).toBe(proto.ClientPayload.UserAgent.Platform.SMB_ANDROID)
    expect(payload.webInfo).toBeDefined()
  })
})
