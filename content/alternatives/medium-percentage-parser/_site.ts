type Sign<S extends string> = S extends `${infer First extends '+' | '-'}${string}` ? First : ''
type Percent<S extends string> = S extends `${string}%` ? '%' : ''

type PercentageParser<A extends string> = A extends `${Sign<A>}${infer Digits}${Percent<A>}`
  ? [Sign<A>, Digits, Percent<A>]
  : never
