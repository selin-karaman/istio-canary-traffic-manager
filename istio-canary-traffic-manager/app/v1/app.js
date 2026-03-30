const express = require('express');
const app = express();
const port = 3000;

app.get('/', (req, res) => {
  res.send(`
    <body style="background-color: #3498db; color: white; display: flex; justify-content: center; align-items: center; height: 100vh; font-family: sans-serif; margin: 0;">
      <div style="text-align: center; border: 5px solid white; padding: 30px; border-radius: 20px;">
        <h1>Istio Canary Project</h1>
        <h2 style="background: white; color: #3498db; padding: 10px; border-radius: 10px;">V1 (Stable - Blue)</h2>
        <p>Traffic is being managed by Istio Ingress Gateway.</p>
      </div>
    </body>
  `);
});

app.listen(port, () => {
  console.log(`V1 App listening at http://localhost:${port}`);
});
