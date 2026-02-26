
class LottoNumbers extends HTMLElement {
    constructor() {
        super();
        this.attachShadow({ mode: 'open' });
        this.numbers = new Set();
        this.generateNumbers();
    }

    connectedCallback() {
        this.render();
        this.shadowRoot.host.style.display = 'flex';
        this.shadowRoot.host.style.justifyContent = 'center';
        this.shadowRoot.host.style.gap = '10px';
    }

    generateNumbers() {
        this.numbers.clear();
        while (this.numbers.size < 6) {
            this.numbers.add(Math.floor(Math.random() * 45) + 1);
        }
    }

    render() {
        this.shadowRoot.innerHTML = '';
        const style = document.createElement('style');
        style.textContent = `
            .number {
                width: 50px;
                height: 50px;
                border-radius: 50%;
                background-color: var(--secondary-color);
                color: var(--white-color);
                display: flex;
                justify-content: center;
                align-items: center;
                font-size: 1.5rem;
                font-weight: bold;
                box-shadow: 0 4px 8px rgba(0, 0, 0, 0.1);
            }
        `;
        this.shadowRoot.appendChild(style);

        Array.from(this.numbers).sort((a, b) => a - b).forEach(number => {
            const numberDiv = document.createElement('div');
            numberDiv.classList.add('number');
            numberDiv.textContent = number;
            this.shadowRoot.appendChild(numberDiv);
        });
    }
}

customElements.define('lotto-numbers', LottoNumbers);

document.getElementById('generate-btn').addEventListener('click', () => {
    const lottoNumbersElement = document.querySelector('lotto-numbers');
    lottoNumbersElement.generateNumbers();
    lottoNumbersElement.render();
});
