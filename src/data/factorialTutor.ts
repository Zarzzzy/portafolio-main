export const factorialChecks = [
  { input: 0, expected: 1 },
  { input: 1, expected: 1 },
  { input: 2, expected: 2 },
  { input: 4, expected: 24 },
] as const;

type Observation = number | 'None' | 'RecursionError' | null;
type Report = readonly [Observation, Observation, Observation, Observation];
type Signal = 'pasa' | 'falla' | 'sin retorno' | 'recursión' | 'pendiente';

const diagnoses = ['base', 'paso', 'retorno'] as const;
type Failure = (typeof diagnoses)[number];
export type Diagnosis = Failure | 'pasa' | 'insuficiente';

export const tutorHints: Record<Diagnosis, { title: string; hint: string }> = {
  base: {
    title: 'Revisa el caso base',
    hint: 'Empieza por la entrada 0. ¿Qué valor pide el enunciado y qué devuelve tu función al llegar a ese punto?',
  },
  paso: {
    title: 'Sigue un paso de la recursión',
    hint: 'Traza n = 2. ¿Con qué valor vuelve la llamada más pequeña? Revisa cómo lo combinas con n.',
  },
  retorno: {
    title: 'Sigue el valor de retorno',
    hint: 'La prueba recibió None. Revisa si el camino que hace la llamada recursiva entrega un valor a quien invocó la función.',
  },
  pasa: {
    title: 'Pasan las cuatro pruebas',
    hint: 'Tu intento coincide con los valores esperados. Prueba explicar cómo termina la recursión.',
  },
  insuficiente: {
    title: 'Necesito más evidencia',
    hint: 'Completa las pruebas de 0 y 4 y al menos otra entrada. Si los fallos son ambiguos, revisa uno por separado antes de pedir una pista más específica.',
  },
};

export function testSignal(observed: Observation, expected: number): Signal {
  if (observed === null) return 'pendiente';
  if (observed === 'None') return 'sin retorno';
  if (observed === 'RecursionError') return 'recursión';
  return observed === expected ? 'pasa' : 'falla';
}

const trainingReports = {
  base: [
    [0, 0, 0, 0], [2, 2, 4, 48], [3, 3, 6, 72],
    ['RecursionError', 'RecursionError', 'RecursionError', 'RecursionError'],
  ],
  paso: [
    [1, 2, 4, 11], [1, 1, 2, 5], [1, 1, 1, 6],
    [1, 'RecursionError', 'RecursionError', 'RecursionError'],
  ],
  retorno: [
    [1, 'None', 'None', 'None'], [1, 1, 'None', 'None'],
    ['None', 'None', 'None', 'None'], [1, 1, 2, 'None'],
  ],
} as const satisfies Record<Failure, readonly Report[]>;

export const trainingSize = Object.values(trainingReports).reduce((sum, rows) => sum + rows.length, 0);

function getSignals(report: Report): Signal[] {
  return factorialChecks.map(({ expected }, index) => testSignal(report[index], expected));
}

const trainingSignals = diagnoses.map(label => ({
  label,
  rows: trainingReports[label].map(getSignals),
}));

export function diagnoseFactorial(report: Report): Diagnosis {
  const signals = getSignals(report);
  const known = signals.filter(signal => signal !== 'pendiente');
  if (known.length === factorialChecks.length && known.every(signal => signal === 'pasa')) return 'pasa';
  if (known.length < 3 || report[0] === null || report[3] === null || known.every(signal => signal === 'pasa')) {
    return 'insuficiente';
  }

  // Naive Bayes categórico con suavizado de Laplace para los cuatro resultados observables.
  const scores = trainingSignals.map(({label, rows}) => {
    const logPrior = Math.log(rows.length / trainingSize);
    const logScore = signals.reduce((score, signal, index) => {
      if (signal === 'pendiente') return score;
      const matches = rows.filter(row => row[index] === signal).length;
      return score + Math.log((matches + 1) / (rows.length + 4));
    }, logPrior);
    return { label, logScore };
  }).sort((left, right) => right.logScore - left.logScore);

  const best = scores[0];
  const posterior = 1 / scores.reduce((sum, candidate) => sum + Math.exp(candidate.logScore - best.logScore), 0);
  return posterior >= 0.75 ? best.label : 'insuficiente';
}

export const tutorExamples = [
  { id: 'base', name: 'Caso base con valor equivocado', report: [4, 4, 8, 96], expected: 'base' },
  { id: 'paso', name: 'Suma en el paso recursivo', report: [1, 1, 3, 10], expected: 'paso' },
  { id: 'retorno', name: 'Valor de retorno ausente', report: [1, 1, 'None', 'None'], expected: 'retorno' },
  { id: 'pasa', name: 'Intento correcto', report: [1, 1, 2, 24], expected: 'pasa' },
  { id: 'pendiente', name: 'Informe incompleto', report: [1, null, 0, null], expected: 'insuficiente' },
] as const satisfies readonly { id: string; name: string; report: Report; expected: Diagnosis }[];

const holdout = [
  tutorExamples[0],
  tutorExamples[1],
  tutorExamples[3],
  tutorExamples[4],
  { id: 'umbral', name: 'Caso base aplicado a dos entradas', report: [2, 2, 2, 24], expected: 'base' },
  { id: 'multiplicador', name: 'Factor repetido en cada paso', report: [1, 1, 8, 64], expected: 'paso' },
  { id: 'retorno-tardio', name: 'Falta un retorno en una rama', report: [1, 'None', 2, 'None'], expected: 'retorno' },
  { id: 'mixto', name: 'Tres fallos distintos', report: [1, 'None', 7, 'RecursionError'], expected: 'insuficiente' },
] as const satisfies readonly { id: string; name: string; report: Report; expected: Diagnosis }[];

export function evaluateTutor() {
  return holdout.map(example => {
    const predicted = diagnoseFactorial(example.report);
    return { ...example, predicted, matches: predicted === example.expected };
  });
}
