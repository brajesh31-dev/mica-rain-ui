# Release guide

1. Keep one verified source commit on `main`. Run the browser gallery and standalone-route suites against the build made from that commit.
2. Confirm GitHub Actions passed on that exact revision for Pages, browser checks, CodeQL, secret scanning and malware scanning. Check Dependabot alerts and update PRs, and resolve open issues rather than hiding them.
3. Check the live Pages revision with `version.json` and open the four standalone routes. Distinguish fictional demo schedules from production data.
4. Dispatch the verified release with the full revision. Check that the new version tag references the same commit. The release includes the umbrella archive, four individual packet archives, a source ZIP and SHA256SUMS.
5. Dispatch the GitHub Packages workflow for that release tag. It installs all five exact versions from the GitHub registry to verify that they are present. This is not a publish to npmjs.com.
6. Record which channels were verified and which remain unverified. Public npm stays owner-managed. Do not overwrite tags or alter an already-published release to speed up a later attempt.
