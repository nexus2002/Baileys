import { getPairingRegistrationRef } from '../../Utils/companion-reg-client-utils'
import { type BinaryNode } from '../../WABinary'

describe('getPairingRegistrationRef', () => {
	it('returns the server-issued pairing reference from an accepted IQ result', () => {
		const pairingRef: BinaryNode = {
			tag: 'link_code_pairing_ref',
			attrs: {},
			content: Buffer.from('server-ref')
		}
		const registration: BinaryNode = {
			tag: 'iq',
			attrs: { type: 'result', id: 'pair-1' },
			content: [{
				tag: 'link_code_companion_reg',
				attrs: { stage: 'companion_hello' },
				content: [pairingRef]
			}]
		}
		expect(getPairingRegistrationRef(registration)).toBe(pairingRef)
	})

	it('rejects an IQ result without the companion registration node', () => {
		const registration: BinaryNode = { tag: 'iq', attrs: { type: 'result' } }
		expect(getPairingRegistrationRef(registration)).toBeUndefined()
	})

	it('rejects a companion registration result without a pairing reference', () => {
		const registration: BinaryNode = {
			tag: 'iq',
			attrs: { type: 'result' },
			content: [{ tag: 'link_code_companion_reg', attrs: { stage: 'companion_hello' } }]
		}
		expect(getPairingRegistrationRef(registration)).toBeUndefined()
	})

	it('handles an absent response safely', () => {
		expect(getPairingRegistrationRef(undefined)).toBeUndefined()
	})
})
