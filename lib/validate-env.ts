import { z } from 'zod'

const envSchema = z.object({
  DATABASE_URL: z.string().min(1),
})

export function validateEnv() {
  try {
    envSchema.parse(process.env)
    console.log('Environment variables validation passed')
    return true
  } catch (error) {
    console.error('Environment variables validation failed:', error)
    return false
  }
}