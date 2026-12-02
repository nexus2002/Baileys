import { getBinaryNodeChild, type BinaryNode } from '../WABinary'

/** Extracts the server-issued pairing reference from a successful registration IQ. */
export const getPairingRegistrationRef = (registration: BinaryNode | undefined): BinaryNode | undefined => {
	if (!registration) return undefined
	const companionReg = getBinaryNodeChild(registration, 'link_code_companion_reg')
	return companionReg ? getBinaryNodeChild(companionReg, 'link_code_pairing_ref') : undefined
}
