// Suppress the specific PostCSS missing `from` warning while keeping other errors.
const origError = console.error.bind(console);
const origWarn = console.warn.bind(console);
const FILTER_TEXT = 'A PostCSS plugin did not pass the `from` option to `postcss.parse`.';
function shouldFilter(args) {
  try {
    const text = args.map(a => typeof a === 'string' ? a : JSON.stringify(a)).join(' ');
    return text.includes(FILTER_TEXT);
  } catch (e) {
    return false;
  }
}
console.error = function(...args) {
  if (shouldFilter(args)) return; // swallow
  return origError(...args);
};
console.warn = function(...args) {
  if (shouldFilter(args)) return; // swallow
  return origWarn(...args);
};
