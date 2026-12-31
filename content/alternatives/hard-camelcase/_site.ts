type Convert<S extends string> = S extends `${infer Head}_${infer Next}${infer Tail}`
  ? Uppercase<Next> extends Next
    ? `${Head}_${Convert<`${Next}${Tail}`>}`
    : `${Head}${Uppercase<Next>}${Convert<Tail>}`
  : S

type CamelCase<S extends string> = Convert<Lowercase<S>>
