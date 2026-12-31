type Flip<S extends string> = S extends `${infer First}${infer Rest}` ? `${Flip<Rest>}${First}` : ''
type Before = [9, 0, 1, 2, 3, 4, 5, 6, 7, 8]
type Trim<S extends string> = S extends `0${infer Rest}` ? Rest extends '' ? S : Trim<Rest> : S

/** Digits run from the last to the first, so borrowing moves to the right. */
type Decrease<S extends string> = S extends `${infer Digit extends number}${infer Rest}`
  ? Digit extends 0 ? `9${Decrease<Rest>}` : `${Before[Digit]}${Rest}`
  : never

type MinusOne<T extends number> = T extends 0
  ? -1
  : Trim<Flip<Decrease<Flip<`${T}`>>>> extends `${infer Result extends number}` ? Result : never
