export const rubric = {
  performance: { weight: 35, en: "Model performance and improvement", es: "Desempeño y mejora del modelo" },
  methodology: { weight: 25, en: "Training and adaptation methodology", es: "Metodología de entrenamiento y adaptación" },
  relevance: { weight: 20, en: "Domain or Latin American relevance", es: "Relevancia para el dominio o Latinoamérica" },
  reproducibility: { weight: 10, en: "Reproducibility and compute efficiency", es: "Reproducibilidad y eficiencia computacional" },
  responsibility: { weight: 10, en: "Safety, privacy and responsible AI", es: "Seguridad, privacidad e IA responsable" },
} as const;

type Criterion = keyof typeof rubric;

interface PublicBenchmark {
  id: string;
  name: string;
  protocolUrl: string;
  metric: string;
  version: string;
  direction: "higher" | "lower";
  rows: { submission: string; score: number; evidenceUrl: string }[];
}

interface JudgedSubmission {
  submission: string;
  // Each criterion is scored out of 100 before weighting.
  criteria: Record<Criterion, number>;
}

// Add only approved publications and aggregate scores from public benchmark runs.
export const publicBenchmarks: PublicBenchmark[] = [];

// Add only judging results cleared for release by the organizer.
export const finalJudgments: JudgedSubmission[] = [];

export function finalScore(criteria: JudgedSubmission["criteria"]) {
  return (Object.entries(rubric) as [Criterion, typeof rubric[Criterion]][])
    .reduce((total, [criterion, { weight }]) => total + criteria[criterion] * weight / 100, 0);
}
