const express = require('express');
const fs = require('fs');

const app = express();
let requests = 0;
fs.mkdirSync('logs', { recursive: true });

// Count and log every request
app.use((req, res, next) => {
  requests++;
  fs.appendFile('logs/app.log', `${new Date().toISOString()} ${req.method} ${req.url}\n`, () => {});
  next();
});

app.get('/', (req, res) =>
  res.send('<h1>DevOps Capstone Project</h1><p>Deployed by Jenkins with Docker on AWS EC2.</p>'));

app.get('/health', (req, res) => res.json({ status: 'UP' }));

// Read by Prometheus
app.get('/metrics', (req, res) =>
  res.type('text/plain; version=0.0.4').send(
    `# TYPE app_requests_total counter\napp_requests_total ${requests}\n` +
    `# TYPE app_uptime_seconds gauge\napp_uptime_seconds ${process.uptime()}\n`));

if (require.main === module) app.listen(8081, () => console.log('Running on port 8081'));
module.exports = app;
