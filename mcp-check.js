const expectedMagic = 42;
const actualMagic = 42; // fixed after reading Actions log via MCP get_job_logs

console.log('[mcp-check] starting verification...');
if (actualMagic !== expectedMagic) {
  console.error(`MCP_E2E_INTENTIONAL_ERROR: expected EXPECTED_MAGIC=${expectedMagic} but got ${actualMagic}`);
  process.exit(1);
}
console.log('[mcp-check] PASSED: magic value matches 42');
