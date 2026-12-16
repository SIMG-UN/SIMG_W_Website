---
title: "CliffordNet-Nano: visión con álgebra geométrica y kernels Triton"
description: "Reimplementación de CliffordNet preentrenada en ImageNet-1k completo: con 4,9 M de parámetros supera a ResNet-18 entrenada con la misma receta."
status: "completed"
startDate: 2026-12-15T12:00:00-05:00
publicationDate: 2026-12-15T12:00:00-05:00
category: "Products"
tags: ["Visión", "Álgebra geométrica", "Triton", "ImageNet", "Hugging Face"]
lang: "es"
translationKey: "cliffordnet-nano-in1k"
projectType: "Modelo abierto"

highlights:
  - "60,92 % top-1 y 82,82 % top-5 en ImageNet-1k (validación, 128 px) con 4,89 M de parámetros y 0,28 GMACs"
  - "Supera a ResNet-18 (11,7 M de parámetros) entrenada con la misma receta: 60,90 % frente a 58,99 % top-1"
  - "Kernels Triton fusionados para la interacción Clifford: +20 % de velocidad de entrenamiento y −27 % de memoria frente a torch.compile"
  - "Preentrenada en 30 épocas en una sola RTX 3060 de 12 GB, en 3,9 horas"

publications:
  - title: "CliffordNet: All You Need is Geometric Algebra"
    authors: ["Zhongping Ji"]
    venue: "arXiv"
    arxiv: "2601.06793"
    url: "https://arxiv.org/abs/2601.06793"
    type: "preprint"

resources:
  - name: "Modelo en Hugging Face"
    description: "Pesos EMA, código del modelo, kernels Triton, scripts de entrenamiento y logs"
    url: "https://huggingface.co/simg-un/cliffordnet-nano-in1k"
    type: "model"
  - name: "Código original de CliffordNet"
    description: "Repositorio de referencia del paper"
    url: "https://github.com/ParaMind2025/CAN"
    type: "code"

collaborators:
  - name: "SIMG · Semillero de Investigación en Modelos Generativos"
    affiliation: "Universidad Nacional de Colombia"
    url: "https://huggingface.co/simg-un"
---

## Qué es

CliffordNet-Nano es una reimplementación de **CliffordNet / Clifford Algebra Network (CAN)**, la arquitectura del paper *CliffordNet: All You Need is Geometric Algebra* (Z. Ji, 2026). Cada bloque combina las features con los productos interior y exterior del álgebra de Clifford en lugar de una FFN. La versión publicada es piramidal, con 4 stages de 48, 96, 192 y 288 canales.

El modelo se preentrenó en ImageNet-1k completo a 128 px. La interacción geométrica se calcula con **kernels Triton fusionados** que evitan materializar el tensor intermedio.

## Resultados en ImageNet-1k

Misma receta para los dos modelos: 30 épocas, AdamW, label smoothing 0,1, EMA y resolución progresiva de 96 a 128 px.

| Modelo | Parámetros | GMACs | Top-1 | Top-5 |
|---|---:|---:|---:|---:|
| **CliffordNet-Nano** | **4,9 M** | **0,28** | **60,90** | **82,80** |
| ResNet-18 | 11,7 M | 0,59 | 58,99 | 81,66 |

Los números no son comparables con resultados publicados a 224 px y 300 épocas: la comparación válida es la de esta tabla, con receta idéntica.

## Transferencia

En fine-tuning y linear probe, CliffordNet-Nano supera a ResNet-18 en los conjuntos de grano fino (Flowers-102, Oxford Pets y DTD). ResNet-18 gana en fine-tuning sobre CIFAR. El preentrenamiento aporta +12,8 puntos en CIFAR-100 y +26,3 en Flowers-102 frente a entrenar desde cero.

## Licencia

Los pesos derivan de ImageNet, cuyos términos limitan el uso a investigación no comercial. Los kernels Triton requieren una GPU NVIDIA; en CPU el modelo usa la implementación de referencia en PyTorch, con los mismos resultados.
