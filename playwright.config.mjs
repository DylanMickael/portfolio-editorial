export default { testDir: 'tests/e2e', use: { baseURL: 'http://127.0.0.1:4181' }, webServer: { command: 'python3 -m http.server --directory dist 4181', port: 4181, reuseExistingServer: true } };
