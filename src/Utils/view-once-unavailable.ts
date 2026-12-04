import { proto } from '../../WAProto'
import type { WAMessage } from '../Types'

export const VIEW_ONCE_UNAVAILABLE_STUB = 'VIEW_ONCE_UNAVAILABLE'

export const markViewOnceUnavailable = (message: WAMessage): WAMessage => {
	message.key.isViewOnce = true
	message.messageStubType = proto.WebMessageInfo.StubType.CIPHERTEXT
	message.messageStubParameters = [VIEW_ONCE_UNAVAILABLE_STUB]
	return message
}
