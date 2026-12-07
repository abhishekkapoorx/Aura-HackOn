// Global setup for Jest tests
module.exports = async () => {
  console.log("🚀 Starting test suite setup...")

  // Set test environment variables
  process.env.NODE_ENV = "test"
  process.env.NEXTAUTH_SECRET = "test-secret-key-for-testing"
  process.env.NEXTAUTH_URL = "https://aura-amazon.vercel.app"

  // AWS Test Configuration
  process.env.AWS_REGION = "us-east-1"
  process.env.AWS_ACCESS_KEY_ID = "test-access-key"
  process.env.AWS_SECRET_ACCESS_KEY = "test-secret-key"
  process.env.DYNAMODB_TABLE_NAME = "project-aura-test"

  // API Test Configuration
  process.env.TEST_API_URL = "https://aura-amazon.vercel.app"
  process.env.E2E_BASE_URL = "https://aura-amazon.vercel.app"

  // Mock external services
  global.mockServices = {
    dynamodb: {
      connected: true,
      tables: ["project-aura-test"],
    },
    auth: {
      enabled: true,
      provider: "test",
    },
  }

  console.log("✅ Test suite setup completed")
}
