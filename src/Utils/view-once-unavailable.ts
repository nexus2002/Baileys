import type { WAMessage } from '../Types'

export const VIEW_ONCE_UNAVAILABLE_STUB = 'VIEW_ONCE_UNAVAILABLE'

export const markViewOnceUnavailable = (message: WAMessage): WAMessage => {
	message.key.isViewOnce = true
	// StubType.CIPHERTEXT is enum value 2. Keep this numeric assignment here
	// because importing the generated WAProto directory breaks Node ESM resolution.
	message.messageStubType = 2
	message.messageStubParameters = [VIEW_ONCE_UNAVAILABLE_STUB]
	return message
}
