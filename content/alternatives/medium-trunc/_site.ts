type Trunc<T extends string | number> = `${T}` extends `${infer Whole}.${string}`
  ? Whole extends '' | '-' ? `${Whole}0` : Whole
  : `${T}`
