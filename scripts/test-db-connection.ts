import prisma from '@/lib/db'

async function testDatabaseConnection() {
  try {
    // Test the connection by creating a test user
    const user = await prisma.user.create({
      data: {
        email: 'test@example.com',
        password: 'password123',
        firstName: 'Test',
        lastName: 'User',
        skills: '[]',
        experience: 'Test experience'
      }
    })
    
    console.log('Database connection successful!')
    console.log('Created test user:', user)
    
    // Clean up the test user
    await prisma.user.delete({
      where: {
        id: user.id
      }
    })
    
    console.log('Cleaned up test user')
  } catch (error) {
    console.error('Database connection failed:', error)
  } finally {
    await prisma.$disconnect()
  }
}

testDatabaseConnection()