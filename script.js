// 1. Classe Base
class ComponenteMonitor {
    constructor(id) {
        this.elemento = document.getElementById(id);
    }
}

// 2. Herança
class CardHardware extends ComponenteMonitor {
    constructor(id) {
        super(id);
    }

    // 3. Polimorfismo / Método de Atualização
    atualizarInterface(valor, tipo) {
        const pValor = this.elemento.querySelector('.valor');
        let sufixo = "";

        if (tipo === 'cpu') sufixo = "%";
        if (tipo === 'ram') sufixo = "GB";
        if (tipo === 'temp') sufixo = "°C";

        pValor.innerText = `${valor}${sufixo}`;

        // 4. Lógica de Negócio (Alerta Crítico)
        const isCpuCritica = (tipo === 'cpu' && valor > 90);
        const isTempCritica = (tipo === 'temp' && valor > 75);

        if (isCpuCritica || isTempCritica) {
            this.elemento.classList.add('alerta-critico');
        } else {
            this.elemento.classList.remove('alerta-critico');
        }
    }
}

// Instanciar os cards
const cardCPU = new CardHardware('card-cpu');
const cardRAM = new CardHardware('card-ram');
const cardTemp = new CardHardware('card-temp');

// 5. Comunicação e Loop de Atualização
async function buscarDados() {
    try {
        const response = await fetch('/api/status');
        const dados = await response.json();

        cardCPU.atualizarInterface(dados.cpu, 'cpu');
        cardRAM.atualizarInterface(dados.ram, 'ram');
        cardTemp.atualizarInterface(dados.temp, 'temp');
    } catch (error) {
        console.error("Erro ao buscar dados do servidor:", error);
    }
}

// Iniciar busca a cada 2 segundos
setInterval(buscarDados, 2000);
buscarDados(); // Chamada inicial