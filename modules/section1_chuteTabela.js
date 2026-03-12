// Arquivo: section1_chuteTabela.js

// Importa os dados dos elementos e a função de renderização da tabela
// Assume que elementData.js e utils.js estão no mesmo nível que este arquivo (ou use o caminho relativo correto)
import { elements } from './elementData.js';
import { renderTable } from './utils.js';

// Conjunto para armazenar os símbolos dos elementos que já foram adivinhados.
let guessedSymbols = new Set();

/**
 * Cria a lista de elementos a serem renderizados:
 * Se o elemento foi chutado, retorna o objeto completo.
 * Caso contrário, retorna um objeto placeholder cinza com a classe 'type-desconhecido'.
 * @returns {Array<Object>} O array de elementos prontos para renderização.
 */
function getElementsToRender() {
    return elements.map(el => {
        // Verifica se o símbolo do elemento está no conjunto de chutes
        if (guessedSymbols.has(el.symbol.toUpperCase())) {
            return el; // Elemento real (com cores e dados)
        } else {
            // Placeholder cinza (usa 'type-desconhecido' do style.css)
            return {
                // Mantém o Número Atômico para referência, mas oculta outros dados.
                atomicNumber: el.atomicNumber, 
                symbol: '?', 
                name: '', 
                mass: '', 
                period: el.period,
                group: el.group,
                type: 'desconhecido', // Usa a classe CSS para cor cinza
                state: '?',
                gridRow: el.gridRow,
                gridColumn: el.gridColumn
            };
        }
    });
}

/**
 * Renderiza a tabela periódica no estado atual do jogo.
 */
function renderChuteTable() {
    const elementsToDisplay = getElementsToRender();
    
    // Usa a função utilitária para renderizar a tabela, desativando a interatividade (false)
    renderTable('periodic-table-grid', elementsToDisplay, false);
    
    // Opcional: Feedback visual de progresso
    // console.log(`Elementos chutados: ${guessedSymbols.size}/${elements.length}`);
}


/**
 * Função principal de inicialização da Seção 1.
 */
export function initChuteTabela() {
    guessedSymbols.clear(); // Limpa o estado de jogo anterior
    const inputElement = document.getElementById('guess-input-tabela');

    inputElement.value = ''; // Limpa o input
    renderChuteTable(); // Renderiza a tabela inicial (toda cinza)

    // Adiciona o ouvinte de evento 'Enter'
    inputElement.onkeydown = (event) => {
        if (event.key === 'Enter') {
            checkGuessTabela();
        }
    };
}

/**
 * Lida com o chute do usuário, adicionando o elemento à tabela se for válido.
 */
export function checkGuessTabela() {
    const inputElement = document.getElementById('guess-input-tabela');
    const guess = inputElement.value.trim();

    if (!guess) {
        alert("Por favor, digite o nome ou símbolo de um elemento.");
        return;
    }

    const guessUpper = guess.toUpperCase();

    // Procura o elemento pelo símbolo ou nome
    const element = elements.find(el => 
        el.symbol.toUpperCase() === guessUpper || 
        el.name.toUpperCase() === guessUpper
    );

    if (!element) {
        alert(`"${guess}" não é um elemento químico válido. Tente novamente.`);
        inputElement.value = '';
        return;
    }
    
    const symbol = element.symbol.toUpperCase();

    if (guessedSymbols.has(symbol)) {
        alert(`O elemento ${element.name} (${element.symbol}) já foi adicionado!`);
    } else {
        // Adiciona o novo chute e atualiza a interface
        guessedSymbols.add(symbol);
        renderChuteTable();
        
        if (guessedSymbols.size === elements.length) {
            alert("✨ Parabéns! Você completou a Tabela Periódica!");
        }
    }
    
    inputElement.value = ''; // Limpa o campo de entrada
}