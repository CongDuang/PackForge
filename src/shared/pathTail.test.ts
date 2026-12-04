import assert from 'node:assert/strict'
import { describe, it } from 'node:test'
import { longestTailThatFits } from './pathTail.ts'

describe('longestTailThatFits', () => {
  it('keeps the whole path when it fits', () => {
    assert.equal(
      longestTailThatFits('/a/app.apk', (candidate) => candidate.length <= 20),
      '/a/app.apk',
    )
  })

  it('drops the head and keeps the longest tail that fits', () => {
    const text = 'abcdef'
    assert.equal(
      longestTailThatFits(text, (candidate) => candidate.length <= 5),
      '…cdef',
    )
  })
})
