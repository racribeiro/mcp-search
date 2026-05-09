const {
  wikipediaSearch,
  webSearchPlaceholder,
  imageSearchPlaceholder,
} = require('../services/searchService');

const tools = {
  google_web_search: async ({ query, page = 1, limit = 10 }) => webSearchPlaceholder({ q: query, page, limit }),
  google_images_search: async ({ query, page = 1, limit = 10 }) => imageSearchPlaceholder({ q: query, page, limit }),
  wikipedia_search: async ({ query, page = 1, limit = 10 }) => wikipediaSearch({ q: query, page, limit }),
};

function listTools() {
  return Object.keys(tools).map((name) => ({
    name,
    description: `MCP tool: ${name}`,
    input_schema: {
      type: 'object',
      properties: {
        query: { type: 'string' },
        page: { type: 'integer', minimum: 1 },
        limit: { type: 'integer', minimum: 1 },
      },
      required: ['query'],
    },
  }));
}

async function callTool(name, args) {
  const tool = tools[name];
  if (!tool) {
    const error = new Error(`tool_not_found: ${name}`);
    error.code = 'tool_not_found';
    throw error;
  }
  return tool(args || {});
}

module.exports = { tools, listTools, callTool };
