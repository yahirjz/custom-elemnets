export function initButtom(){
    class Button extends HTMLElement{
        constructor(){
            super();
            this.attachShadow({ mode: "open" });
        }
        
        connectedCallback(){
            // vemos si nuestro atributo existe o no
            const clase = this.getAttribute("class");
            const id = this.getAttribute("id") || "button";
           //renderizamos 
            this.render(clase, id);

            // Añadimos el listener después de renderizar
            this.addListeners();
        }

        addListeners() {
            const shadow = this.shadowRoot;
            if (!shadow) return;

            const buttonEl = shadow.querySelector("button");
            buttonEl?.addEventListener('click', () => {
                // event.preventDefault(); // Descomentar si es un botón de formulario que no debe enviar
                console.log('¡El botón del Custom Element fue clickeado!');
            });
        }

        render(clase: string | null, id: string){
            const shadow = this.shadowRoot;
            if (!shadow) return;

            let buttonStyles = `
                /* Estilos por defecto (blanco) */
                background: white;
                border: solid 3px #000;
            `;

            // Si la clase es "prederterminado", usamos los otros estilos
            if (clase === "prederterminado") {
                buttonStyles = `
                    background: #9CBBE9;
                    border-style: none;
                `;
            }

            shadow.innerHTML = /*html*/`
                <style>
                    button {
                        /* Estilos comunes */
                        width: 100%;
                        height: 60px;
                        font-family: Roboto, sans-serif;
                        font-size: 22px;
                        font-weight: 500;
                        border-radius: 4px;
                        transition: filter 0.2s;
                        margin: 20px 0;
                        cursor: pointer;
                        ${buttonStyles} /* Inyectamos los estilos condicionales aquí */
                    }
                    button:hover {
                        filter: brightness(1.1);
                    }
                </style>
                <button type="submit" id="${id}">
                    <slot></slot>
                </button>
            `;
        }
    }
    customElements.define("mi-button", Button);
}