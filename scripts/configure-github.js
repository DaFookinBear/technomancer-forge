const fs = require('node:fs');
const [owner, repo] = process.argv.slice(2);
if (![owner, repo].every(s => typeof s === 'string' && /^[a-zA-Z0-9_.-]+$/.test(s)) || !owner || !repo) {
  console.error('Usage: node scripts/configure-github.js GITHUB_OWNER REPOSITORY_NAME');
  process.exit(1);
}
const pkg = JSON.parse(fs.readFileSync('package.json','utf8'));
pkg.build.publish = [{ provider: 'github', owner, repo, releaseType: 'release' }];
fs.writeFileSync('package.json', JSON.stringify(pkg, null, 2) + '\n');
console.log(`Update source configured: https://github.com/${owner}/${repo}/releases`);
