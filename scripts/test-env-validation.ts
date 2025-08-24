import { config } from 'dotenv'
import { validateEnv } from '@/lib/validate-env'

// Load environment variables
config()

async function testEnvValidation() {
  console.log('Testing environment variable validation...')
  const isValid = validateEnv()
  
  if (isValid) {
    console.log('Environment variable validation passed!')
  } else {
    console.log('Environment variable validation failed!')
  }
  
  process.exit(isValid ? 0 : 1)
}

testEnvValidation()