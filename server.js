const express = require('express');
const cors = require('cors');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

// API: Health check
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', timestamp: Date.now() });
});

// API: Get phase analysis config/thresholds
app.get('/api/config', (req, res) => {
  res.json({
    clickFrequency: 1000,       // Hz - reference tone inside click
    sampleDuration: 0.05,       // seconds to analyze after click
    phaseThreshold: 0.0,        // if first peak is positive => in-phase
    dbPassThreshold: -40,       // dBFS minimum to count as valid reading
    clickInterval: 2000         // ms between auto clicks
  });
});

// API: Log phase result (optional - untuk tracking)
app.post('/api/result', (req, res) => {
  const { phase, db, timestamp } = req.body;
  console.log(`[PhaseCheck] ${new Date(timestamp).toISOString()} | Phase: ${phase} | dB: ${db}`);
  res.json({ received: true });
});

// Serve output page
app.get('/output', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'output.html'));
});

// Serve checker page
app.get('/checker', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'checker.html'));
});

// Root redirect
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});
app.listen(PORT, '0.0.0.0', () => {
  console.log(`\n🔊 PhaseCheck running at http://localhost:${PORT}`);
  console.log(`   Output  → http://localhost:${PORT}/output`);
  console.log(`   Checker → http://localhost:${PORT}/checker\n`);
});

module.exports = app;
