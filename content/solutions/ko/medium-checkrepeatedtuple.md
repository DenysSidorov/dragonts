---
id: 27958
title: CheckRepeatedTuple
lang: ko
level: medium
tags: array
origin: ghaiklor
---

## 챌린지

타입 `T`에 중복된 구성원이 있는지 반환하는 타입 `CheckRepeatedChars<T>`를 구현하세요

예시:

```ts
type CheckRepeatedTuple<[1, 2, 3]>   // false
type CheckRepeatedTuple<[1, 2, 1]>   // true
```

## 해답

이 문제의 핵심은 튜플에 반복되는 요소가 있는지 확인하는 것입니다. 요소를 하나씩 꺼내 반복되는지 확인해야 합니다.

첫 번째 요소를 추론하고 그것이 튜플의 나머지에 있는지 확인하면 됩니다. 첫 요소 `F`를 추론한 뒤, 이 요소가 유니언 `Rest[number]`를 확장하는지 확인합니다.

```ts
type CheckRepeatedTuple<T extends unknown[]> = T extends [
  infer F,
  ...infer Rest,
]
  ? F extends Rest[number]
    ? true
    : false
  : false;
```

첫 요소 `F`가 `Rest[number]`에 있으면 반복된다는 뜻이므로 `true`를 반환합니다. 없으면 튜플의 나머지 `Rest`로 `CheckRepeatedTuple`을 재귀 호출해, 전달된 튜플의 첫 요소를 추론하는 과정을 반복합니다.

```ts
type CheckRepeatedTuple<T extends unknown[]> = T extends [
  infer F,
  ...infer Rest,
]
  ? F extends Rest[number]
    ? true
    : CheckRepeatedTuple<Rest>
  : false;
```

## 참고

- [Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html)
- [Inferring within Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html#inferring-within-conditional-types)
- [Recursive Conditional Types](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-1.html#recursive-conditional-types)
