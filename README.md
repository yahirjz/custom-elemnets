# CREACIÓN DE CUSTOM ELEMENTS
Vamos a empezar con la creación de custon elements usando Typescritp y el empaquetador de parcel lo que primero haremos sera intalar un package.json basico para poder intalar parcel.

# Instalación del package.json
yarn init -y o npm init -y

# Ahora instalaremos nuestro parcel con el siguiente comando 
npm install --save-dev parcel
--pagina de parcel https://parceljs.org/getting-started/webapp/

# Añadimos este escripts al package.json
{
  "name": "custom-elemets",
  "version": "1.0.0",
  "license": "MIT",
  "scripts": {
    "dev": "parcel ./src/index.html",
    "build": "parcel build ./src/index.html"
  },
  "devDependencies": {
    "parcel": "^2.16.0"
  }
}