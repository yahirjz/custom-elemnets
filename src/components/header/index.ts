export function initHeader(){
    
    class Header  extends HTMLElement{
        constructor(){
            super();
            const shadow = this.attachShadow({ mode: "open" });
            shadow.innerHTML = `
            <style>
                :host {
                    display: block;
                    height: 60px; /* O la altura que necesites */
                }
                div{
                    background: #FF8282;
                    text-align:center;
                    font-size:1rem;
                    min-height:100%;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                }
                p{
                    font-family: Roboto, sans-serif;
                    font-weight: 500;
                    font-size: 22px;
                }
            </style>
            <div>
                <p>Header</p>
            </div>
            `
        }   
      
    }
    
    customElements.define("mi-header", Header) 
}
