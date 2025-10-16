const express = require('express');
const axios = require('axios');
const path = require('path');
const app = express();
const PORT = 8013;

// Serve static files (for the HTML page)
app.use(express.static(path.join(__dirname)));

// Endpoint to fetch metadata
app.get('/metadata', async (req, res) => {
  const baseUrl = 'http://169.254.169.254/latest/meta-data/';
  const keys = [
    'instance-id',
    'local-ipv4',
    'public-ipv4',
    'instance-type',
    'placement/availability-zone',
    'ami-id'
  ];
  const data = {
    'instance-id': 'i-097a295a59a769d81',
    'local-ipv4': '172.31.41.101',
    'public-ipv4': 'ec2-35-175-230-147.compute-1.amazonaws.com',
    'instance-type': 'm5.xlarge',
    'placement/availability-zone': 'us-east-1a',
    'ami-id': 'ami-0a2fb2fd362869b6a'
  };

  for (const key of keys) {
    try {
      const response = await axios.get(baseUrl + key, { timeout: 1000 });
      data[key] = response.data;
    } catch {
      data[key] = 'Unavailable';
    }
  }

  res.json(data);
});

// Start the server
app.listen(PORT, '0.0.0.0', () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
