---
id: 3188
title: Tuple to Nested Object
lang: ko
level: medium
tags: array
origin: ghaiklor
---

## 챌린지

문자열 타입만 담긴 튜플 타입 ```T```와 타입 ```U```가 주어지면 재귀적으로 객체를 만드세요.

```typescript
type a = TupleToNestedObject<['a'], string> // {a: string}
type b = TupleToNestedObject<['a', 'b'], number> // {a: {b: number}}
type c = TupleToNestedObject<[], boolean> // boolean. if the tuple is empty, just return the U type
```

## 해답

튜플의 내용을 추론하며 순회하는 것부터 시작합시다.

```ts
type TupleToNestedObject<T, U> = T extends [infer F, ...infer R]
  ? never
  : never;
```

`T`가 비어 있으면요? 그때는 타입 `U`를 그대로 반환합니다.

```ts
type TupleToNestedObject<T, U> = T extends [infer F, ...infer R] ? never : U;
```

`object`의 키는 `string` 타입만 될 수 있으므로 `F`가 문자열인지 확인해야 합니다.

```ts
type TupleToNestedObject<T, U> = T extends [infer F, ...infer R]
  ? F extends string
    ? never
    : never
  : U;
```

`F`가 `string` 타입이면 `object`를 만들고 남은 튜플을 재귀적으로 순회합니다. 이렇게 튜플 전체를 순회하며 중첩 객체를 만들다가, 튜플의 마지막 항목에 이르면 그 타입으로 `U`를 반환합니다.

```ts
type TupleToNestedObject<T, U> = T extends [infer F, ...infer R]
  ? F extends string
    ? { [P in F]: TupleToNestedObject<R, U> }
    : never
  : U;
```

## 참고

- [Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html)
- [Inferring within Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html#inferring-within-conditional-types)
- [Recursive Conditional Types](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-1.html#recursive-conditional-types)
