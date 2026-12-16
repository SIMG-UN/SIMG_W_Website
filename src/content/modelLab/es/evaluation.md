---
title: "Entrena, adapta y evalúa"
description: "Diseña un experimento controlado con una referencia versionada, datos trazables y una evaluación comparable."
lang: es
section: guides
order: 20
translationKey: evaluation
---

## Define la comparación

Fija la revisión y licencia del modelo. Especifica tarea, uso previsto, referencia, métrica principal, dirección de mejora y presupuesto de recursos. Elige un enfoque como entrenamiento a pequeña escala, ajuste supervisado, adaptación eficiente en parámetros, destilación o cuantización. En experimentos de recuperación, fija el corpus y reporta por separado los resultados de recuperación y generación.

## Registra el entrenamiento y los datos

Guarda una configuración con semilla, pasos, optimizador, hiperparámetros, preprocesamiento y entorno de software y hardware. Documenta procedencia, usos permitidos y versiones de las particiones. Revisa solapamientos de documentos, hablantes, fuentes o entidades según la tarea. Asocia cada checkpoint publicado con su revisión de código y licencia.

## Evalúa bajo las mismas condiciones

Ejecuta la referencia y tu modelo con las mismas muestras, implementación de la métrica y configuración de inferencia. Presenta resultados absolutos, mejora, incertidumbre cuando sea posible y casos de error. Incluye cobertura por subgrupo, tiempos y memoria o cómputo junto a los resultados agregados.

El leaderboard público compara ejecuciones dentro de una misma versión y protocolo. El jurado determina el resultado final según la [rúbrica ponderada](/es/events/backprop-hackathon-2026#results). Los conjuntos de prueba reservados, ejemplos, etiquetas y respuestas permanecen en el entorno privado de evaluación de los organizadores.
