---
title: "Run a baseline experiment"
description: "Train a small model on CPU and compare it with a constant baseline on the same holdout."
lang: en
section: guides
order: 10
translationKey: quickstart
---

## Run the example

Download [baseline.py](/model-lab/starter/baseline.py) and run it with Python 3.10 or later. The script uses only the standard library and generates synthetic regression data from a fixed seed.

```bash
python3 baseline.py
```

Compare the mean-squared error of the training-set mean against the fitted linear model. Both scores come from the same held-out rows. This exercise illustrates the workflow and its output is an example for learning.

## Reproduce your own experiment

1. Record the hypothesis, baseline and one change you plan to test.
2. Save the data revision, split policy, seed, compute and exact command.
3. Keep training and validation separate. Use validation to choose settings, then measure once on the held-out set.
4. Save the baseline score, new score, direction of improvement and the conditions used for both runs.

Move to [training and evaluation](/en/model-lab/evaluation) when you are ready to adapt a model. For theory and notebooks, see [Intro2DeepLearning](https://github.com/robert-gomez-ai/intro2deeplearning).
