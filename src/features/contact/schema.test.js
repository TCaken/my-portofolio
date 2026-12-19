import { describe, it, expect } from 'vitest'
import { contactFormSchema } from './schema'

const valid = { email: 'someone@example.com', message: 'Hello, I would like to chat.' }

describe('contactFormSchema', () => {
  it('accepts a normal message with an empty spam trap', () => {
    expect(contactFormSchema.safeParse({ ...valid, _gotcha: '' }).success).toBe(true)
  })

  it('rejects a submission where a bot filled the spam trap', () => {
    expect(contactFormSchema.safeParse({ ...valid, _gotcha: 'http://spam.example' }).success).toBe(false)
  })

  it('rejects oversized messages', () => {
    expect(contactFormSchema.safeParse({ ...valid, message: 'x'.repeat(2001) }).success).toBe(false)
  })
})
