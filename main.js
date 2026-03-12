import { elements    } from './modules/elementData.js';
import { renderTable } from './modules/utils.js';

// Importa a lógica das seções
import { initChuteTabela, checkGuessTabela } from './modules/section1_chuteTabela.js'; 
import { initChuteElemento } from './modules/section2_chuteElemento.js';
import { initQualElemento } from './modules/section3_qualElemento.js';
import { initTabelaInterativa, displayElementDetails as section4DisplayDetails } from './modules/section4_tabelaInterativa.js'; 

// --- 1. FUNÇÕES GLOBAIS DE NAVEGAÇÃO E DADOS ---

/**
 * Navegação que esconde o menu e mostra a seção com título no topo.
 * @param {string} sectionId - ID da seção.
 * @param {string} sectionName - Nome amigável para exibir no topo.
 */
function showSection(sectionId, sectionName = "") {
    const targetSection = document.getElementById(sectionId);
    
    // Bloqueia clique se já estiver na seção (exceto se for voltar ao menu)
    if (sectionId !== 'section-menu' && targetSection && targetSection.classList.contains('active')) {
        return; 
    }

    // Atualiza o título da seção no Header
    const titleDisplay = document.getElementById('current-section-title');
    titleDisplay.innerText = sectionName;

    // Esconde absolutamente tudo que for seção de conteúdo
    document.querySelectorAll('.content-section').forEach(section => {
        section.classList.remove('active');
        section.classList.add('hidden');
    });
    
    // Mostra a escolhida
    if (targetSection) {
        targetSection.classList.remove('hidden');
        targetSection.classList.add('active');
        // Scroll para o topo para simular troca de página
        window.scrollTo(0, 0);
    }

    // Inicializa a lógica específica
    switch (sectionId) {
        case 'section-chute-tabela':
            initChuteTabela(elements);
            break;
        case 'section-chute-elemento':
            initChuteElemento(elements); 
            break;
        case 'section-qual-elemento':
            initQualElemento(elements);
            break;
        case 'section-tabela-interativa':
            initTabelaInterativa(elements);
            break;
    }
}

// **RESOLVE O ReferenceError: showSection is not defined**
window.showSection = showSection;
window.checkGuessTabela = checkGuessTabela;

// Globaliza a função de detalhes para que o 'onclick' gerado na Tabela Interativa funcione
window.displayElementDetails = (cell, symbol) => {
    const element = elements.find(el => el.symbol === symbol);
    if (element) {
        // ESSA É A CHAVE: Chama a função real do Módulo 4
        section4DisplayDetails(element); 
    } else {
        console.error(`Elemento não encontrado para o símbolo: ${symbol}`);
    }
};

// --- 2. INICIALIZAÇÃO AO CARREGAR O DOM ---
document.addEventListener('DOMContentLoaded', () => {
    initTabelaInterativa(elements); 

    initChuteTabela(elements);

    initChuteElemento(elements);
});