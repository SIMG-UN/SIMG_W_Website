---
title: "Ejecuta un experimento de referencia"
description: "Entrena un modelo pequeño en CPU y compáralo con una referencia constante en un mismo conjunto de prueba."
lang: es
section: guides
order: 10
translationKey: quickstart
---

## Ejecuta el ejemplo

Descarga [baseline.py](/model-lab/starter/baseline.py) y ejecútalo con Python 3.10 o posterior. El script usa la biblioteca estándar y genera datos sintéticos de regresión con una semilla fija.

```bash
python3 baseline.py
```

Compara el error cuadrático medio del promedio de entrenamiento con el del modelo lineal ajustado. Ambas métricas se calculan sobre las mismas filas reservadas para prueba. Los valores sirven para practicar el flujo de trabajo.

## Reproduce tu propio experimento

1. Registra la hipótesis, el modelo de referencia y un cambio que quieras probar.
2. Guarda la versión de los datos, la política de partición, la semilla, el cómputo y el comando exacto.
3. Separa entrenamiento y validación. Ajusta los parámetros en validación y mide una vez sobre el conjunto de prueba.
4. Registra ambos resultados, la dirección de mejora y las condiciones de las dos ejecuciones.

Consulta [entrenamiento y evaluación](/es/model-lab/evaluation) para adaptar un modelo. Encuentra teoría y cuadernos en [Intro2DeepLearning](https://github.com/robert-gomez-ai/intro2deeplearning).
