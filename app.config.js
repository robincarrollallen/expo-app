const { basename } = require('node:path');
const { parseArgs } = require('node:util');

const webOutputByDirectory = new Map([
  ['dist-ssr', 'server'],
  ['dist-csr', 'single'],
]);

function getWebOutput() {
  const [command, ...args] = process.argv.slice(2);
  if (command === 'start') return require('./start-web').webOutput;
  if (command !== 'export') return undefined;

  const { values } = parseArgs({
    args,
    options: { 'output-dir': { type: 'string' } },
    strict: false,
  });
  return webOutputByDirectory.get(basename(values['output-dir'] ?? ''));
}

module.exports = ({ config }) => {
  const output = getWebOutput();
  if (!output) return config;

  return {
    ...config,
    web: { ...config.web, output },
  };
};
