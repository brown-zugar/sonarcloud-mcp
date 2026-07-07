import { McpServer } from '@modelcontextprotocol/server';
import { serveStdio } from '@modelcontextprotocol/server/stdio';
import * as z from 'zod/v4';
import { fetchAllIssues } from './service/sonar.service';


function createServer(): McpServer {
    const server = new McpServer({ name: 'sonarcloud-hitss', version: '1.0.0' });

    server.registerTool(
        'get-sonar-issues',
        {
            description: 'Get all SonarCloud issues for a given component',
            inputSchema: 
              z.object({
                organization: z.string().describe('The SonarCloud organization key'),
                componentKey: z.string().describe('The key of the component to fetch issues for')
            })
        },
        async ({ organization, componentKey }) => {
          const issues = await fetchAllIssues({ organization, componentKeys: componentKey });
          return {
              content: [{ type: 'text', text: JSON.stringify(issues) }]
          };
        }
    );

    return server;
}

void serveStdio(createServer);
console.error('sonarcloud-hitss MCP server running on stdio');