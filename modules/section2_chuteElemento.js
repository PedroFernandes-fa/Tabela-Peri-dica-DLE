let elementoSecreto;
let contadorChutes = 0; // Nova variável para rastrear o número de tentativas

export function initChuteElemento(elements) {
    // 1. Sorteia o elemento e reseta o contador
    elementoSecreto = elements[Math.floor(Math.random() * elements.length)];
    contadorChutes = 0; 
    
    console.log("🎯 Secreto:", elementoSecreto.name, `(${elementoSecreto.symbol})`);

    const inputElement = document.getElementById('guess-input-elemento');
    if (inputElement) {
        inputElement.value = '';
        inputElement.focus();
        inputElement.onkeydown = (e) => { if (e.key === 'Enter') submitGuessElemento(elements); };
    }

    const feedbackLog = document.getElementById('feedback-log');
    feedbackLog.innerHTML = `
        <div class="guess-header">
            <span>#</span> <span>Elemento</span>
            <span>Nº Atômico</span>
            <span>Estado</span>
            <span>Ano</span>
        </div>
        <div id="guess-container" style="display: flex; flex-direction: column-reverse;"></div>
    `;

    const btn = document.querySelector('#section-chute-elemento button');
    if (btn) btn.onclick = () => submitGuessElemento(elements);
}

/**
 * Converte o ano para número para comparação de setas.
 */
function parseDiscoveryYear(yearString) {
    const year = parseInt(yearString);
    if (isNaN(year)) return 0; 
    return year;
}

function submitGuessElemento(elements) {
    if (!elementoSecreto) return;

    const input = document.getElementById('guess-input-elemento');
    const guessText = input.value.trim().toLowerCase();
    
    const guessedElement = elements.find(el => 
        el.name.toLowerCase() === guessText || el.symbol.toLowerCase() === guessText
    );

    if (!guessedElement) {
        alert("Elemento não encontrado!");
        return;
    }

    // Incrementa o contador a cada chute válido encontrado
    contadorChutes++;

    // --- LÓGICA DE COMPARAÇÃO (Nº Atômico e Ano com Setas) ---
    let arrowNum = '';
    let numColor = 'color-red';
    if (guessedElement.atomicNumber < elementoSecreto.atomicNumber) arrowNum = ' ↑';
    else if (guessedElement.atomicNumber > elementoSecreto.atomicNumber) arrowNum = ' ↓';
    else numColor = 'color-green';

    const anoChuteNum = parseDiscoveryYear(guessedElement.discovery);
    const anoSecretoNum = parseDiscoveryYear(elementoSecreto.discovery);
    let arrowAno = '';
    let yearColor = 'color-red';

    if (anoChuteNum < anoSecretoNum) arrowAno = ' ↑';
    else if (anoChuteNum > anoSecretoNum) arrowAno = ' ↓';
    else yearColor = 'color-green';

    const stateColor = (guessedElement.state === elementoSecreto.state) ? 'color-green' : 'color-red';
    const isCorrect = (guessedElement.atomicNumber === elementoSecreto.atomicNumber);
    const nameColor = isCorrect ? 'color-green' : 'color-red';

    // --- RENDERIZAÇÃO DA LINHA ---
    const container = document.getElementById('guess-container');
    const row = document.createElement('div');
    row.className = 'guess-row';
    
    // Adicionei o contadorChutes na primeira coluna
    row.innerHTML = `
        <span style="color: #888;">${contadorChutes}º</span>
        <span class="${nameColor}">${guessedElement.name}</span>
        <span class="${numColor}">${guessedElement.atomicNumber}${arrowNum}</span>
        <span class="${stateColor}">${guessedElement.state}</span>
        <span class="${yearColor}">${guessedElement.discovery}${arrowAno}</span>
    `;

    container.appendChild(row); 
    input.value = '';

    if (isCorrect) {
        setTimeout(() => {
            // Mensagem final personalizada com o número de chutes
            alert(`🎉 Parabéns! Você encontrou o ${elementoSecreto.name}!\n🏆 Levou ${contadorChutes} chutes para descobrir.`);
            initChuteElemento(elements);
        }, 100);
    }
}