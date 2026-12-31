type Reverse<T extends unknown[]> = T extends [infer First, ...infer Rest] ? [...Reverse<Rest>, First] : []

type FlipArguments<T extends (...args: any[]) => any> = T extends (...args: infer Args) => infer Result
  ? (...args: Reverse<Args>) => Result
  : never
