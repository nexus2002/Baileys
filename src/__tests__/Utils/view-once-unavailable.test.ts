import { proto } from '../../../WAProto'
import type { WAMessage } from '../../Types'
import { markViewOnceUnavailable, VIEW_ONCE_UNAVAILABLE_STUB } from '../../Utils/view-once-unavailable'

describe('markViewOnceUnavailable', () => {
	it('marks a no-content envelope as an explicit view-once-unavailable stub', () => {
		const message = {
			key: {
				remoteJid: '254700000001@s.whatsapp.net',
				fromMe: false,
				id: 'VIEWONCE-WEB-WITHHELD-TEST'
			}
		} as WAMessage

		const result = markViewOnceUnavailable(message)

		expect(result).toBe(message)
		expect(result.key.isViewOnce).toBe(true)
		expect(result.messageStubType).toBe(proto.WebMessageInfo.StubType.CIPHERTEXT)
		expect(result.messageStubParameters).toEqual([VIEW_ONCE_UNAVAILABLE_STUB])
	})
})
