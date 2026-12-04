import assert from 'node:assert/strict'
import { describe, it } from 'node:test'
import { moveOptionIndex } from './menuSelect.ts'

describe('moveOptionIndex', () => {
  it('returns -1 for an empty list', () => {
    assert.equal(moveOptionIndex(0, 'down', 0), -1)
    assert.equal(moveOptionIndex(-1, 'home', 0), -1)
    assert.equal(moveOptionIndex(-1, 'end', 0), -1)
  })

  it('stops at the head', () => {
    assert.equal(moveOptionIndex(0, 'up', 3), 0)
    assert.equal(moveOptionIndex(-1, 'down', 3), 0)
    assert.equal(moveOptionIndex(2, 'home', 3), 0)
  })

  it('stops at the tail', () => {
    assert.equal(moveOptionIndex(2, 'down', 3), 2)
    assert.equal(moveOptionIndex(-1, 'up', 3), 2)
    assert.equal(moveOptionIndex(0, 'end', 3), 2)
  })
})
