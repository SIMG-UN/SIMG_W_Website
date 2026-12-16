---
title: "SeparaVoz: U-Net para separar la voz de una canción"
description: "Un modelo de 26 M de parámetros, entrenado desde cero en una sola GPU de consumo, que separa la voz de una canción y devuelve también la pista karaoke."
status: "completed"
startDate: 2026-12-11T12:00:00-05:00
publicationDate: 2026-12-11T12:00:00-05:00
category: "Products"
tags: ["Audio", "Separación de fuentes", "U-Net", "PyTorch", "Hugging Face"]
lang: "es"
translationKey: "separavoz-unet"
projectType: "Modelo abierto"

highlights:
  - "U-Net de 6 niveles sobre el espectrograma que predice una máscara de voz: 26,2 M de parámetros"
  - "SDR de voz de 5,99 dB y de karaoke de 12,71 dB (museval, mediana) en las 50 canciones de prueba de MUSDB18-HQ"
  - "Entrenado desde cero en una RTX 3060 de 12 GB; separa una canción de 3 minutos en menos de medio segundo"
  - "Pesos con acceso restringido a investigación y docencia no comercial, por la licencia de MUSDB18"

resources:
  - name: "Modelo en Hugging Face"
    description: "Pesos, configuración y código de inferencia (requiere aceptar las condiciones de uso)"
    url: "https://huggingface.co/simg-un/separavoz-unet"
    type: "model"
  - name: "MUSDB18-HQ"
    description: "Conjunto de datos de entrenamiento y evaluación"
    url: "https://sigsep.github.io/datasets/musdb.html"
    type: "dataset"

collaborators:
  - name: "SIMG · Semillero de Investigación en Modelos Generativos"
    affiliation: "Universidad Nacional de Colombia"
    url: "https://huggingface.co/simg-un"
---

## Qué hace

SeparaVoz recibe una canción en estéreo a 44,1 kHz y devuelve dos pistas: la **voz** y el **karaoke** (la mezcla menos la voz). Es una U-Net, un autoencoder convolucional con conexiones de salto, que trabaja sobre el espectrograma (STFT de 2048 con salto de 512, 768 bandas entre 0 y 16,5 kHz) y predice una máscara entre 0 y 1 para la voz.

El modelo está escrito y entrenado desde cero en PyTorch, en una sola GPU de consumo.

## Resultados

Evaluación en las 50 canciones de prueba de MUSDB18-HQ. El SDR se calcula con BSSEval v4 (museval), como mediana de ventanas de 1 s y mediana entre canciones, la convención de SiSEC 2018. Más alto es mejor.

| Versión | SDR voz | SDR karaoke | uSDR voz (prueba) |
|---|---:|---:|---:|
| A: versión inicial (L1 de magnitud, 60k pasos) | 5,68 dB | 12,37 dB | 6,02 dB |
| B: + pérdida voz/acompañamiento/onda y aumentación (60k pasos) | 5,81 dB | 12,56 dB | 6,08 dB |
| **C: receta B con 120k pasos (modelo publicado)** | **5,99 dB** | **12,71 dB** | **6,36 dB** |

La versión C mejora a la B en 45 de las 50 canciones.

## Licencia y acceso

MUSDB18-HQ solo puede usarse para investigación no comercial, y los pesos heredan esa restricción. Para descargarlos en Hugging Face hay que aceptar usarlos exclusivamente en investigación o docencia.
