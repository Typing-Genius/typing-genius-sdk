---
description: Publish the package to npm
---

1. Ensure you are logged in to npm.
   ```bash
   npm whoami
   ```
   If not logged in, run:
   ```bash
   npm login
   ```

2. Publish the package.
   ```bash
   npm publish --access public
   ```

3. (Optional) Tag the release in git.
   ```bash
   git tag v1.0.0
   git push origin v1.0.0
   ```
