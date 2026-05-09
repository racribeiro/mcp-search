const express = require('express');
const fs = require('fs');
const path = require('path');
const yaml = require('js-yaml');
const swaggerUi = require('swagger-ui-express');
const { searchRouter } = require('./routes/search');
const { mcpRouter } = require('./routes/mcp');

const app = express();
app.use(express.json());

const openapiPath = path.resolve(__dirname, '../../openapi.yaml');
const openapiRaw = fs.readFileSync(openapiPath, 'utf8');
const swaggerDocument = yaml.load(openapiRaw);

app.get('/health', (_req, res) => {
  res.json({ ok: true });
});

app.get('/openapi.yaml', (_req, res) => {
  res.type('text/yaml').send(openapiRaw);
});

app.get('/swagger.json', (_req, res) => {
  res.json(swaggerDocument);
});

app.use('/docs', swaggerUi.serve, swaggerUi.setup(swaggerDocument));

app.use('/mcp', mcpRouter);
app.use('/api/search', searchRouter);

module.exports = { app };
