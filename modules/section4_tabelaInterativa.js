import { renderTable } from './utils.js';

/**
 * Função para iniciar a Tabela Interativa.
 * @param {Array<Object>} elements - O array completo dos elementos.
 */
export function initTabelaInterativa(elements) {
    // 1. Renderiza a tabela completa com a flag de interatividade ativa (true)
    renderTable('full-periodic-table', elements, true);

    // 2. Torna a função de detalhes global para ser acessada pelo 'onclick' no HTML gerado
    window.displayElementDetails = (cell, symbol) => {
        const element = elements.find(el => el.symbol === symbol);
        if (element) {
            displayElementDetails(element);
        }
    };
}

/**
 * Renderiza o painel de detalhes do elemento clicado.
 * Esta função PRECISA ser exportada para que o main.js possa importá-la.
 * @param {Object} element - O objeto do elemento.
 */
export function displayElementDetails(element) {
    const detailsDiv = document.getElementById('element-details');
    
    // Conteúdo rico com todas as informações do seu elementData.js
    detailsDiv.innerHTML = `
        <div class="details-card">
            <h3>${element.name} (${element.symbol})</h3>
            <hr>
            <p><strong>Número Atômico (Z):</strong> ${element.atomicNumber}</p>
            <p><strong>Massa Atômica:</strong> ${element.mass} u</p>
            <p><strong>Período (Linha):</strong> ${element.period}</p>
            <p><strong>Grupo (Coluna):</strong> ${element.group || 'N/A'}</p>
            <p><strong>Tipo:</strong> ${element.type}</p>
            <p><strong>Estado Físico:</strong> ${element.state}</p>
            <hr>
            <h4>História e Uso</h4>
            <p><strong>Descoberta:</strong> ${element.discovery}</p>
            <p><strong>Curiosidade:</strong> ${element.details}</p>
        </div>
    `;
}