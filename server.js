const express = require('express');
const app = express();
const path = require('path');
const PORT = 3000;

// 1. Configurar arquivos estáticos
app.use(express.static(path.join(__dirname, 'public')));

// 2. Classe HardwareEngine
class HardwareEngine {
    generateStatus() {
        return {
            cpu: parseFloat((Math.random() * 100).toFixed(2)),
            ram: parseFloat((Math.random() * 16).toFixed(2)),
            temp: Math.floor(Math.random() * (90 - 30 + 1)) + 30
        };
    }
}

const engine = new HardwareEngine();

// 3. Endpoint da API
app.get('/api/status', (req, res) => {
    const data = engine.generateStatus();
    res.json(data);
});

app.listen(PORT, () => {
    console.log(`SkyNode Server rodando em http://localhost:${PORT}`);
});