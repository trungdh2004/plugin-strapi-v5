import fs from 'fs';
import { PLUGIN_ID } from './constants';

const extensionsDirPath = `${process.cwd()}/src/extensions/${PLUGIN_ID}`;

const getFilePath = (path: string) => `${extensionsDirPath}${path}`;

/**
 * Load a script file from extensions/cron/.
 * - If the file exports a function → return it directly
 * - Otherwise (raw code like console.log("hello")) → read the file content
 *   and wrap it in an AsyncFunction so it can be invoked as a callback
 */
export const getDefaultModuleExport = async (path: string) => {
  const fullPath = getFilePath(path);
  const mod = require(fullPath);

  // module.exports = function(...) or module.exports = { default: fn }
  if (typeof mod === 'function') return mod;
  if (typeof mod?.default === 'function') return mod.default;

  // Raw code file – read source and wrap in AsyncFunction
  const AsyncFunction = Object.getPrototypeOf(async function () {}).constructor;
  const source = fs.readFileSync(fullPath, 'utf-8');
  // Wrap so it receives ({ strapi, cronJob }) like exported functions do
  const wrappedFn = new AsyncFunction(source);
  return wrappedFn;
};
