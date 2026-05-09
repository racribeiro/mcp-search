const express = require('express');
const { listTools, callTool } = require('../../mcp/server');

const mcpRouter = express.Router();

mcpRouter.get('/', (_req, res) => {
  return res.json({
    protocol: 'mcp-http',
    methods: ['tools/list', 'tools/call'],
    tools: listTools(),
  });
});

mcpRouter.post('/', async (req, res) => {
  const body = req.body || {};

  if (body.method === 'tools/list') {
    return res.json({ jsonrpc: '2.0', id: body.id ?? null, result: { tools: listTools() } });
  }

  if (body.method === 'tools/call') {
    try {
      const name = body.params?.name;
      const args = body.params?.arguments || {};
      if (!name || typeof name !== 'string') {
        return res.status(400).json({ jsonrpc: '2.0', id: body.id ?? null, error: { code: -32602, message: 'invalid params: name is required' } });
      }

      const result = await callTool(name, args);
      return res.json({ jsonrpc: '2.0', id: body.id ?? null, result });
    } catch (error) {
      const code = error.code === 'tool_not_found' ? -32601 : -32000;
      return res.status(code === -32601 ? 404 : 500).json({
        jsonrpc: '2.0',
        id: body.id ?? null,
        error: { code, message: String(error.message || error) },
      });
    }
  }

  return res.status(400).json({
    jsonrpc: '2.0',
    id: body.id ?? null,
    error: { code: -32601, message: 'method not found' },
  });
});

module.exports = { mcpRouter };
