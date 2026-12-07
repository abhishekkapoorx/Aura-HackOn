// Global teardown for Jest tests
module.exports = async () => {
  console.log("🧹 Starting test suite cleanup...")

  // Cleanup global mocks
  if (global.mockServices) {
    delete global.mockServices
  }

  // Clear any test data
  if (global.testData) {
    delete global.testData
  }

  console.log("✅ Test suite cleanup completed")
}
