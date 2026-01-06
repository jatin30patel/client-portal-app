import { defineConfig } from '@hey-api/openapi-ts';

export default defineConfig({
  input: './api-spec.yaml', // Path to your API spec
  output: './src/api',    // Where the code will be generated
  plugins: [
    '@hey-api/client-axios', // This registers the axios dependency
    '@hey-api/typescript',   // Generates the interfaces/types
    {
      name: '@hey-api/sdk',  // Generates the FdService functions
      asClass: true          // Allows you to use FdService.getFixedDiposits()
    }
  ],
});