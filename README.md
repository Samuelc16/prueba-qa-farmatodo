# Prueba Técnica QA Automation - Farmatodo

Este repositorio contiene la solución a la prueba técnica de automatización para el cargo de Ingeniero de Automatización. El proyecto está desarrollado utilizando **Playwright** con **TypeScript**.

## 📋 Descripción

El proyecto cubre dos desafíos principales:
1.  **Prueba de Integración (API):** Conexión a la PokéApi para obtener la cadena de evolución de Squirtle, procesar datos anidados y ordenarlos mediante un algoritmo propio (Bubble Sort) sin usar métodos nativos.
2.  **Prueba E2E (Web):** Automatización de un flujo de compra completo en la tienda *Sauce Demo*, incluyendo login, búsqueda de productos, validación de carrito y checkout.

## 🛠️ Tecnologías

* Node.js
* Playwright
* TypeScript

## 🚀 Pre-requisitos

Para ejecutar este proyecto necesitas:
* **Node.js** (versión 14 o superior).
* **Git**.

## ⚙️ Instalación

1.  Clona este repositorio:
    ```bash
    git clone <https://github.com/Samuelc16?tab=repositories>
    ```
2.  Ingresa a la carpeta del proyecto:
    ```bash
    cd prueba-tecnica-qa
    ```
3.  Instala las dependencias:
    ```bash
    npm install
    ```
4.  Instala los navegadores de Playwright:
    ```bash
    npx playwright install
    ```

## ▶️ Ejecución de las Pruebas

### Ejecutar todas las pruebas
Para correr tanto la prueba de API como la E2E:
```bash
npx playwright test

### Ejecutar pruebas específicas
Si deseas correr solo una de las pruebas para verificarla individualmente:

**Prueba de Integración (API PokéApi):**
```bash
npx playwright test pruebaAPI.spec.ts

**Prueba E2E:**
```bash
npx playwright test pruebaE2E.spec.ts
