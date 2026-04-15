// Load ESM-only plugins dynamically when running in CommonJS environment
module.exports = async () => {
  const { default: react } = await import('@vitejs/plugin-react')
  return {
    plugins: [react()],
  }
}
