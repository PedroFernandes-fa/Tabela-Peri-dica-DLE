// Função que cria o HTML para uma célula.
export function createElementCell(element, isInteractive = false) {
    const cellClass = `element-cell type-${element.type.toLowerCase().replace(/ /g, '-')}`;
    const cellId = `cell-${element.gridRow}-${element.gridColumn}`;
    
    // A chamada de clique usa window.displayElementDetails (globalizada no main.js)
    const onClickAttr = isInteractive ? `onclick="window.displayElementDetails(this, '${element.symbol}')"` : '';

    return `
        <div 
            id="${cellId}"
            class="${cellClass}"
            style="grid-row: ${element.gridRow}; grid-column: ${element.gridColumn};"
            ${onClickAttr}
        >
            <span class="atomic-number">${element.atomicNumber}</span>
            <span class="symbol">${element.symbol}</span>
            <span class="name">${element.name}</span>
            <span class="mass">${element.mass}</span>
        </div>
    `;
}

// Função que renderiza uma tabela completa
export function renderTable(containerId, elements = [], isInteractive = false) {
    const container = document.getElementById(containerId);
    if (!container) return;

    // Garante o posicionamento correto dos Lantanídeos/Actinídeos fora da grade 1-7
    const positionedElements = elements.map(el => {
        let element = {...el}; // Clonar para não alterar o objeto original
        if (element.atomicNumber >= 57 && element.atomicNumber <= 71) {
            element.gridRow = 8;
            element.gridColumn = element.atomicNumber - 54; 
        } else if (element.atomicNumber >= 89 && element.atomicNumber <= 103) {
            element.gridRow = 9;
            element.gridColumn = element.atomicNumber - 86; 
        }
        return element;
    });

    container.innerHTML = positionedElements.map(element => createElementCell(element, isInteractive)).join('');
}