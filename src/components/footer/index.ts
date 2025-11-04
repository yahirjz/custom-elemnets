export function initFooter(){
    class Footer extends HTMLElement{
        constructor(){
            super();
            const shadow = this.attachShadow({mode: 'open'});
            shadow.innerHTML=`
            <style>
            :host{
                    display: block;
                    height: 233px; /* O la altura que necesites */
                }
                div{
                    margin-top:60px;
                    background:#FFA0EA;
                    text-align:center;
                    min-height:100%;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                }
                p{
                    font-famyli:Roboto, san-serif;
                    font-size: 22px;
                    font-weight: 500;
                }
            </style>

            <div>
                <p>Footer</p>
            </div>
            `
        }
    }
    customElements.define("mi-footer", Footer);
}