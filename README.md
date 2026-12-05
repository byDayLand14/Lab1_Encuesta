# Encuesta de la clase

Laboratorios 1 y 2 de Programación Integrativa de Componentes Web. Interfaz de registro, preguntas y administración realizada con React y Vite. Los datos de prueba están en `src/data/questions.js` y los componentes se encuentran en `src/components`.

## Cómo ejecutar

Con Node.js 22 instalado, abrir una terminal en la carpeta del proyecto y ejecutar:

```bash
npm install
npm run dev
```

Abrir la dirección que aparece en la terminal.

## 03-12: Reconciliación de React

Para comprobar los cambios en el DOM, ejecutar la encuesta y abrir la pestaña Elements de las herramientas del navegador.

- Seleccionar una opción de la primera pregunta y observar el contador del encabezado.
- Cambiar la opción de esa misma pregunta y comprobar que el contador no aumenta.
- Escribir una respuesta y pulsar «Borrar mis respuestas» para observar los cambios en los campos y en el contador.

React vuelve a renderizar los componentes a partir del estado actualizado de App y aplica al DOM los cambios necesarios. No necesita reconstruir toda la página. Al responder, se espera que se actualicen los campos correspondientes, el contador cuando cambie el número de respuestas y el estado del botón de borrado. La comprobación visual queda pendiente de realizar en el navegador.

## 03-13: React Developer Tools

- Instalar la extensión React Developer Tools en el navegador.
- Abrir la encuesta, responder las tres preguntas y seleccionar App en la pestaña Components.
- Desplegar State para ver el objeto answers y seleccionar una ChoiceOption para revisar sus props checked y onAnswer.
- Distinguir el componente que contiene a otro en el árbol del componente que lo creó (rendered by). En la encuesta, App crea las opciones que pasan como children a QuestionCard.

Antes de entregar, comprobar que la consola no muestra errores ni avisos y ejecutar:

```bash
npm run lint
npm run build
```

Las comprobaciones en el navegador, las capturas y la ejecución de los comandos quedan pendientes.

## Uso de IA

Se utilizó ChatGPT para generar la estructura inicial del proyecto, los ocho componentes de React, la composición con props y children, y los estilos básicos siguiendo el enunciado del laboratorio. Se conservaron las preguntas originales del archivo entregado por el docente. La interfaz del Laboratorio 1 no incluía estado ni eventos.

Para la sección 03-08 del Laboratorio 2 se utilizó ChatGPT como apoyo para incorporar los manejadores de eventos de las preguntas y del botón de borrado.

Para la sección 03-09 se utilizó ChatGPT como apoyo para guardar las respuestas con useState, calcular el progreso y borrar las respuestas.

Para la sección 03-10 se utilizó ChatGPT como apoyo para ajustar la comunicación entre App y los componentes de las preguntas mediante las props checked, value y onAnswer.

Para la sección 03-11 se utilizó ChatGPT como apoyo para adaptar Panel con useId y mantener la relación entre cada sección y su título.

Para la sección 03-12 se utilizó ChatGPT como apoyo para documentar los pasos de comprobación de la reconciliación.

Para la sección 03-13 se utilizó ChatGPT como apoyo para documentar la revisión con React DevTools y configurar ESLint para la comprobación final del laboratorio.
