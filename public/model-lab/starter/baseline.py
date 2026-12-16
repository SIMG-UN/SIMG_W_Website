"""Reproducible CPU regression example for SIMG Model Lab."""

from random import Random
from statistics import mean


def mse(predict, samples):
    return mean((predict(x) - target) ** 2 for x, target in samples)


def main():
    rng = Random(42)
    features = [rng.uniform(-1, 1) for _ in range(100)]
    samples = [(x, 2 * x + 1 + rng.uniform(-0.1, 0.1)) for x in features]
    train, test = samples[:80], samples[80:]
    baseline = mean(target for _, target in train)

    weight, bias = 0.0, 0.0
    rate = 0.1
    for _ in range(120):
        residuals = [(x, weight * x + bias - target) for x, target in train]
        weight -= rate * mean(2 * x * error for x, error in residuals)
        bias -= rate * mean(2 * error for _, error in residuals)

    print(f"Constant baseline test MSE: {mse(lambda _: baseline, test):.6f}")
    print(f"Trained model test MSE:      {mse(lambda x: weight * x + bias, test):.6f}")


if __name__ == "__main__":
    main()
