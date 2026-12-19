import { z } from 'zod'

export const contactFormSchema = z.object({
  email: z
    .string()
    .min(1, 'Email is required')
    .email('Please enter a valid email address'),
  message: z
    .string()
    .min(10, 'Message must be at least 10 characters')
    .max(2000, 'Message is too long'),
  // Honeypot: hidden from people, so only bots fill it. Formspree also drops
  // any submission where _gotcha is non-empty.
  _gotcha: z.string().max(0).optional(),
})
