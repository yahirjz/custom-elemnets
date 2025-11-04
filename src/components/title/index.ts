export function initTitle(){

    class TitleElemt extends HTMLElement{
        constructor(){
            super();
    
            const shadow = this.attachShadow({mode: 'open'});
            shadow.innerHTML = `
                <style>
                    h1 {
                        font-family: Roboto, sans-serif;
                        font-size: 52px;
                        font-weight: 700;
                        color: black;
                        margin-top: 41px;
                     
                    }
                  
                    p{
                        font-family:Roboto, sans-serif;
                        font-size:18px;
                        font-weight:400;
                        min-width:70%;
                    }
                </style>
                <h1>
                    <slot>
                        Titulo de esta pagina
                    </slot>
                </h1>
                <p>Esta página es la mejor</p>
            
            `
        }
    }

    customElements.define("mi-title", TitleElemt);
}
