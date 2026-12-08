// Global setup for Jest tests
module.exports = async () => {
  console.log("🚀 Starting test suite setup...")

  // Set test environment variables
  process.env.NODE_ENV = "test"
  process.env.NEXTAUTH_SECRET = "test-secret-key-for-testing"
  process.env.NEXTAUTH_URL = "https://aura-amazon.vercel.app"

  // API Test Configuration
  process.env.TEST_API_URL = "https://aura-amazon.vercel.app"
  process.env.E2E_BASE_URL = "https://aura-amazon.vercel.app"

  // Mock external services
  global.mockServices = {
    mongodb: {
      connected: false,
      database: "aura_test",
    },
    auth: {
      enabled: true,
      provider: "test",
    },
  }

  console.log("✅ Test suite setup completed")
}
