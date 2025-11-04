export function initInput() {
    class Input extends HTMLElement {
        constructor() {
            super();
            this.attachShadow({ mode: 'open' });
        }

        connectedCallback() {
            // 1. Obtenemos el valor del atributo 'type' del <mi-input>. Si no existe, usamos "text" por defecto.
            const type = this.getAttribute("type") || "text";
            // 2. Obtenemos el ID. Si no existe, usamos "input" por defecto.
            const id = this.getAttribute("id") || "input";

            const placeholder = this.getAttribute("placeholder") || " "
            
            // 3. Renderizamos el componente UNA SOLA VEZ con ambos valores.
            this.render(type, id, placeholder);
        }

        render(type: string, id: string, placeholder: any ) {
            const shadow = this.shadowRoot; // this.shadowRoot te da acceso al "mundo interior" y encapsulado de tu componente, conocido como el Shadow DOM.

            // Hacemos una comprobación para asegurarnos de que 'shadow' no es nulo.
            // Esto satisface a TypeScript y previene errores.
            if (!shadow) return;

            shadow.innerHTML = /*html*/`
                <style>
                    .root {
                        display: flex;
                        flex-direction: column;
                        margin-bottom: 16px;
                        margin-top: 69px
                        }
                    .label {
                        font-family: Roboto, sans-serif;
                        font-size: 18px;
                        margin-bottom: 4px;
                    }
                    .input {
                        height: 55px;
                        border: 2px solid black;
                        border-radius: 4px;
                        padding: 0 8px;
                        font-size: 22px;
                    }
                </style>
                <div class="root">
                    <label class="label" for="${id}"><slot></slot></label>
                    <input class="input" id="${id}" type="${type}" placeholder = "${placeholder}" />
                </div>
            `;
        }
    }
    customElements.define("mi-input", Input);
}

/*
this.attachShadow({ mode: 'open' }): Esta línea, que tienes en tu constructor, es como construir una habitación secreta y privada dentro de la casa. Esta habitación está aislada del resto del mundo (la página principal).

this.shadowRoot: Esta propiedad es la puerta de entrada a esa habitación secreta. Es un objeto que representa el interior de esa habitación.
const shadow = this.shadowRoot;: En esta línea, simplemente estás guardando una referencia a esa puerta en una variable llamada shadow para que sea más fácil de usar.
¿Qué haces con esa "puerta" (shadow)?
Una vez que tienes acceso al shadowRoot, puedes manipularlo como cualquier otra parte del DOM, pero con una ventaja clave: encapsulación.

Añadir contenido: La línea shadow.innerHTML = ... que tienes después, es como amueblar la habitación secreta. Estás poniendo dentro los estilos (<style>), la etiqueta (<label>) y el campo de texto (<input>).
Aislamiento de estilos: Los estilos que defines dentro de la etiqueta <style> en tu Shadow DOM solo afectan a los elementos que están dentro de esa habitación secreta. No se "filtrarán" y no cambiarán el aspecto de otros inputs en tu página. Del mismo modo, los estilos globales de tu página no entrarán a "desordenar" los muebles de tu habitación secreta.
En tu código:
constructor(): Creas el shadowRoot (la habitación secreta).
render(...):
const shadow = this.shadowRoot;: Obtienes la referencia a esa habitación.
if (!shadow) return;: Verificas que la habitación realmente exista antes de intentar abrir la puerta.
shadow.innerHTML = ...: Llenas la habitación con la estructura interna de tu componente.
En resumen, this.shadowRoot es la propiedad que te permite acceder y manipular el DOM privado y aislado de tu componente, que es la característica más poderosa de los Web Components.
     
*/