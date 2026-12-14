# Verification

~~~sh
npm ci --ignore-scripts
npm test
npm run build
npm run test:packages
npm run test:browser
~~~

Use a working Chromium executable and set `CHROME_PATH` if necessary. The browser checks use the actual generated gallery and each isolated route. They check pointer and keyboard behavior, reduced motion, logical output, mobile fit and independent imports. An offline package verification checks all four independent installers and the optional umbrella.

Demo data is intentionally static. Hosted release evidence is separate from local verification. Consult [the release guide](../RELEASE.md) for the exact-commit checks.
