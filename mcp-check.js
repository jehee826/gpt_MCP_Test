const expectedMagic = 42;
const actualMagic = 0; // intentional failure for MCP log-reading test

console.log('[mcp-check] starting verification...');
if (actualMagic !== expectedMagic) {
  console.error(`MCP_E2E_INTENTIONAL_ERROR: expected EXPECTED_MAGIC=${expectedMagic} but got ${actualMagic}`);
  process.exit(1);
}
console.log('[mcp-check] PASSED: magic value matches 42');
