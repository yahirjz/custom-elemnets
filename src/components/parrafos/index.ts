export function initParrafo(){

    class Parrafo extends HTMLElement{
        constructor(){
            super();
            const shadow = this.attachShadow({mode: 'open'});
            shadow.innerHTML =`
                <style>
                     p{
                        font-family:Roboto, san-serif;
                        font-size:18px;
                        font-weight:400;
                        margin:0 0 33px 0; 
                    }
                </style>
                <p>
                    <slot>
                        Lorem ipsum dolor sit amet consectetur adipisicing elit. Veniam consequuntur iure voluptas quia accusantium voluptatum aspernatur provident et repudiandae quam veritatis, libero porro sit beatae laboriosam a aut consequatur quidem?
                    </slot>
                </p>
            `
        }

    }
    customElements.define("mi-parrafo",Parrafo);
}