class Header extends HTMLElement {
    constructor(){
        super();
        const shadow = this.attachShadow({
            mode: "open"
        });
        shadow.innerHTML = `
        <style>
            div{
                background: #FF8282;
                text-align:center;
                font-size:1rem;
                display:block;
                min-height:100%;
                align-content: center;
            }
        </style>
        <div>Header</div>
        `;
    }
}
customElements.define("mi-header", Header);

//# sourceMappingURL=custom-elemets.377278e2.js.map
