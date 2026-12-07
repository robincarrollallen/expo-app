const outputByMode = new Map([
  ['ssr', 'server'],
  ['csr', 'single'],
]);

if (require.main === module) {
  const [mode, ...args] = process.argv.slice(2);
  const webOutput = outputByMode.get(mode);

  if (!webOutput) {
    console.error('Usage: node start-web.js <ssr|csr> [Expo start options]');
    process.exitCode = 1;
  } else {
    // Run Expo in this process so app.config.js can read the selected output.
    module.exports.webOutput = webOutput;
    const expoCli = require.resolve('expo/bin/cli');
    process.argv.splice(1, process.argv.length - 1, expoCli, 'start', '--web', ...args);
    require(expoCli);
  }
}
