type IsSame<A, B> = (<T>() => T extends A ? 1 : 2) extends (<T>() => T extends B ? 1 : 2) ? true : false

type Has<T extends unknown[], U> = T extends [infer First, ...infer Rest]
  ? IsSame<First, U> extends true ? true : Has<Rest, U>
  : false

type Unique<T extends unknown[], Seen extends unknown[] = []> = T extends [infer First, ...infer Rest]
  ? Unique<Rest, Has<Seen, First> extends true ? Seen : [...Seen, First]>
  : Seen
