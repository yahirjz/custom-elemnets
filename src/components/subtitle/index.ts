export function initSubtitle(){

    class Subtitle extends HTMLElement{
        constructor(){
            super();

            const shadow = this.attachShadow({mode: 'open'});
            shadow.innerHTML = `
                <style>
                   
                    h2{
                        font-family:Roboto, san-serif;
                        font-size:38px;
                        font-weight:700;
                        margin-top:72px;
                    }
                   
                </style>
                <h2>
                    <slot>Subtitulo</slot>
                </h2>
            `
        }
    }
    customElements.define("sub-title", Subtitle);
}