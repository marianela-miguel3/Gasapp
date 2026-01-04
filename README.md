# GasApp - Cálculo de Cañerías de Gas

Aplicación web progresiva (PWA) para el cálculo y dimensionamiento de cañerías de gas domiciliarias según normativa argentina (NAG-200).

## Características

- **Cálculo Automático**: Determinación de diámetros basada en consumo (Kcal/h) y longitud.
- **Tramos Compuestos**: Soporte para tramos "de paso" que suman consumos de tramos hijos.
- **Materiales**: Soporte para Epoxi y Sigas (Termofusión).
- **Tipos de Gas**: Gas Natural y Gas Envasado.
- **Presupuestador**: Generación automática de listado de materiales y presupuesto estimado.
- **Diseño Responsivo**: Optimizado para celulares y notebooks.

## Tecnologías

- React + Vite
- CSS Moderno (Variables, Flexbox, Grid, Responsivo)

## Instalación y Uso Local

1.  Clonar el repositorio:
    ```bash
    git clone https://github.com/tu-usuario/gasapp-frontend.git
    cd gasapp-frontend
    ```

2.  Instalar dependencias:
    ```bash
    npm install
    ```

3.  Correr en modo desarrollo:
    ```bash
    npm run dev
    ```

## Despliegue

Este proyecto está configurado para desplegarse fácilmente en **Vercel**.

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https%3A%2F%2Fgithub.com%2Ftu-usuario%2Fgasapp-frontend)

## Licencia

MIT
