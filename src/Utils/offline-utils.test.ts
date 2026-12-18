import { describe, expect, test } from '@jest/globals'
import { isOfflineStanza } from './offline-utils'

describe('isOfflineStanza', () => {
  test('treats offline="1" as an offline catch-up stanza', () => {
    expect(isOfflineStanza('1')).toBe(true)
  })

  test('treats offline="0" as a live stanza, not as truthy/offline', () => {
    expect(isOfflineStanza('0')).toBe(false)
  })

  test('treats a missing offline attribute as a live stanza', () => {
    expect(isOfflineStanza(undefined)).toBe(false)
  })
})
