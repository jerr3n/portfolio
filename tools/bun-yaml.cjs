module.exports = function (source) {
  const data = (globalThis.Bun ?? require("yaml")).YAML?.parse?.(source)
  return `export default ${JSON.stringify(data)};`
}
