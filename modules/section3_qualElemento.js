let secretElement = null; // O elemento que o usuário deve adivinhar

/**
 * Inicia o jogo Qual o Elemento?
 * @param {Array<Object>} elements - O array completo dos elementos.
 */
export function initQualElemento(elements) {
    // 1. Sorteia um novo elemento secreto
    const randomIndex = Math.floor(Math.random() * elements.length);
    secretElement = elements[randomIndex];
    
    // 2. Gera uma pista baseada nas propriedades do elemento
    const clue = generateClue(secretElement);
    
    // 3. Atualiza a interface
    document.getElementById('element-clue').textContent = clue;
    const inputElement = document.getElementById('guess-input-qual');
    inputElement.value = '';
    
    // Adiciona o ouvinte de evento 'Enter'
    inputElement.onkeydown = (event) => {
        if (event.key === 'Enter') {
            submitGuessQual(elements);
        }
    };
    
    // Adiciona o evento de clique ao botão Responder
    document.querySelector('#section-qual-elemento button').onclick = () => submitGuessQual(elements);

    console.log("Elemento Secreto para Seção 3:", secretElement.name); // Para debug
}

/**
 * Função utilitária para gerar a pista.
 * Você pode expandir esta função com mais tipos de pistas.
 * @param {Object} element - O elemento sorteado.
 * @returns {string} A pista gerada.
 */
function generateClue(element) {
    const clueTemplates = [
        `Sou um(a) **${element.type}** e estou no Período **${element.period}** e Grupo **${element.group}**.`,
        `Fui descoberto em **${element.discovery.substring(0, 4)}** e sou usado para **${element.details.toLowerCase().replace('.', '')}**.`,
        `Meu Número Atômico é **${element.atomicNumber}** e meu Estado Físico (CNTP) é **${element.state}**.`
    ];

    // Sorteia uma das pistas e formata
    const randomIndex = Math.floor(Math.random() * clueTemplates.length);
    let clue = clueTemplates[randomIndex];
    
    // Remove qualquer formatação Markdown para garantir que apareça como texto puro no DOM
    clue = clue.replace(/\*\*/g, ''); 
    return clue;
}

/**
 * Compara o chute do usuário com o elemento secreto.
 * @param {Array<Object>} elements - O array completo dos elementos.
 */
function submitGuessQual(elements) {
    if (!secretElement) return;

    const guessText = document.getElementById('guess-input-qual').value.trim();
    
    // Verifica se o chute corresponde ao nome ou símbolo
    const isCorrect = (
        guessText.toLowerCase() === secretElement.name.toLowerCase() || 
        guessText.toLowerCase() === secretElement.symbol.toLowerCase()
    );

    if (isCorrect) {
        alert(`🎉 Parabéns! Você acertou! O elemento era ${secretElement.name}.`);
        initQualElemento(elements); // Reinicia o jogo
    } else {
        alert("Incorreto. Tente novamente ou analise melhor a pista.");
        // Opcional: Adicionar uma dica aqui, como "Tente um elemento com Grupo maior."
    }
}