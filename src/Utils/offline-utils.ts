/** WhatsApp encodes the stanza's offline attribute as "1" or "0". */
export const isOfflineStanza = (value: string | undefined): boolean => value === '1'
