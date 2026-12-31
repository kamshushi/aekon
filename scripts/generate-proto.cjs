const { execFileSync } = require('node:child_process');
const { mkdirSync } = require('node:fs');
const path = require('node:path');

const root = path.resolve(__dirname, '..');
const output = 'libs/contracts/generated';
const plugin = process.platform === 'win32' ? 'protoc-gen-ts_proto.cmd' : 'protoc-gen-ts_proto';
mkdirSync(path.join(root, output), { recursive: true });

execFileSync(process.execPath, [
  require.resolve('protoc/protoc.cjs'),
  '--proto_path=proto',
  '--plugin=protoc-gen-ts_proto=' + path.join(root, 'node_modules', '.bin', plugin),
  '--ts_proto_out=' + output,
  '--ts_proto_opt=nestJs=client',
  'identity/v1/diagnostics.proto',
], { cwd: root, stdio: 'inherit' });
