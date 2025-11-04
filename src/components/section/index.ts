export function initSecction(){
    class Seection extends HTMLElement{
        constructor(){
            super();
            const shadow = this.attachShadow({mode: 'open'});
            shadow.innerHTML = `
                <style>
                    p{
                        font-family:Roboto, san-serif;
                        font-size:22px;
                        font-weight:500;
                        margin: 110px 45px;
                    }
                </style>
                <section> 
                    <p>
                        <slot>
                            Lorem ipsum dolor sit amet consectetur adipisicing elit.
                        </slot> 
                    </p>
                </section>
            `
        }
    }
    customElements.define("mi-section", Seection);
}