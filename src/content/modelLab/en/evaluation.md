---
title: "Train, adapt and evaluate"
description: "Design a controlled experiment with a versioned baseline, traceable data and comparable evaluation."
lang: en
section: guides
order: 20
translationKey: evaluation
---

## Define the comparison

Choose a model and pin its revision and license. State the task, intended use, baseline, primary metric, metric direction and target resource budget before running experiments. Select a suitable approach such as small-scale training, supervised fine-tuning, parameter-efficient adaptation, distillation or quantization. For retrieval experiments, pin the corpus and report retrieval and generation results separately.

## Record training and data

Keep a training configuration with seed, steps, optimizer, hyperparameters, preprocessing and the software and hardware environment. Record dataset provenance, permitted uses and split versions. Check for overlapping documents, speakers, sources or entities where relevant. Store released checkpoints with their code revision and licensing terms.

## Evaluate under the same conditions

Run the baseline and candidate with the same samples, metric implementation and inference settings. Report raw scores, improvement, uncertainty where possible and failure cases. Include subgroup coverage, run time and memory or compute alongside aggregate scores.

Public leaderboards compare runs within the same benchmark version and protocol. Judges assign final competition scores under the [weighted rubric](/en/events/backprop-hackathon-2026#results). Restricted competition test sets, examples, labels and answer keys belong in the organizers’ private evaluation environment.
