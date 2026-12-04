module.exports = {
  ci: {
    collect: {
      staticDistDir: './dist',
      isSinglePageApplication: false,
      url: ['http://localhost/', 'http://localhost/mobile-app-development/', 'http://localhost/ai-integration/'],
      numberOfRuns: 2,
      settings: { chromeFlags: '--headless --disable-dev-shm-usage', onlyCategories: ['performance', 'accessibility', 'best-practices', 'seo'] },
    },
    assert: {
      assertions: {
        'categories:performance': ['error', { minScore: 0.9 }],
        'categories:accessibility': ['error', { minScore: 0.95 }],
        'categories:best-practices': ['error', { minScore: 0.95 }],
        'categories:seo': ['error', { minScore: 0.95 }],
        'cumulative-layout-shift': ['error', { maxNumericValue: 0.1 }],
        'total-blocking-time': ['error', { maxNumericValue: 200 }],
        'largest-contentful-paint': ['warn', { maxNumericValue: 2500 }],
      },
    },
    upload: { target: 'filesystem', outputDir: './reports/lighthouse' },
  },
};
