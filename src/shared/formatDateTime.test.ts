import assert from 'node:assert/strict'
import { describe, it } from 'node:test'
import { formatDateTime } from './formatDateTime.ts'

describe('formatDateTime', () => {
  const date = new Date(2026, 11, 4, 9, 7, 3)

  it('formats local date, time, or both', () => {
    assert.equal(formatDateTime(date, 'date'), '2026-12-04')
    assert.equal(formatDateTime(date, 'time'), '09:07:03')
    assert.equal(formatDateTime(date), '2026-12-04 09:07:03')
  })

  it('returns empty for an invalid time', () => {
    assert.equal(formatDateTime(Number.NaN), '')
  })
})
