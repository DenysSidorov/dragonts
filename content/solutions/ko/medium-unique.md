---
id: 5360
title: Unique
lang: ko
level: medium
tags: array
origin: ghaiklor
---

## 챌린지

Lodash.uniq의 타입 버전을 구현하세요. Unique<T>는 배열 T를 받아 중복 값이 없는 배열 T를 반환합니다.

```ts
type Res = Unique<[1, 1, 2, 2, 3, 3]>; // expected to be [1, 2, 3]
type Res1 = Unique<[1, 2, 3, 4, 4, 5, 6, 7]>; // expected to be [1, 2, 3, 4, 5, 6, 7]
type Res2 = Unique<[1, "a", 2, "b", 2, "a"]>; // expected to be [1, "a", 2, "b"]
type Res3 = Unique<[string, number, 1, "a", 1, string, 2, "b", 2, number]>; // expected to be [string, number, 1, "a", 2, "b"]
type Res4 = Unique<[unknown, unknown, any, any, never, never]>; // expected to be [unknown, any, never]
```

## 해답

이 문제에서는 lodash의 `.uniq()` 함수를 타입 시스템에서 구현해야 합니다. 타입은 요소의 튜플인 타입 매개변수 하나를 받아야 합니다. 중복을 걸러 내고 고유한 요소만 남겨야 합니다.

초기 타입에서 시작하겠습니다:

```typescript
type Unique<T> = any;
```

요소가 튜플에서 고유한지 확인하려면 먼저 요소를 얻어야 합니다. 이를 위해 조건부 타입 안에서 추론을 쓰겠습니다.

다만 역순으로 하겠습니다. 예상 결과에서 고유한 요소의 순서를 눈여겨보세요. `[infer H, ...infer T]`로 하면 최종 결과의 순서가 맞지 않습니다. 그래서 튜플의 마지막 요소를 항목으로 쓰고 나머지를 머리로 보냅니다:

```typescript
type Unique<T> = T extends [...infer H, infer T] ? never : never;
```

타입 매개변수 `T`에 요소가 있으니 무엇을 확인해야 할까요? 요소 `T`가 튜플의 다른 부분, 즉 머리에 있는지 확인해야 합니다:

```typescript
type Unique<T> = T extends [...infer H, infer T]
  ? T extends H[number]
    ? never
    : never
  : never;
```

조건부 타입 `T extends H[number]`로 타입 `T`가 `H` 요소의 유니언에 있는지 확인할 수 있습니다. 있으면 `T`는 중복이므로 건너뛰어야 합니다. 즉 머리에 남은 것을 그대로 반환합니다:

```typescript
type Unique<T> = T extends [...infer H, infer T]
  ? T extends H[number]
    ? [...Unique<H>]
    : never
  : never;
```

머리에 없다면 고유한 요소입니다! 이 경우 `T`를 튜플에 포함합니다:

```typescript
type Unique<T> = T extends [...infer H, infer T]
  ? T extends H[number]
    ? [...Unique<H>]
    : [...Unique<H>, T]
  : never;
```

마지막은 입력 타입 매개변수 `T`가 튜플과 일치하지 않는 경우입니다. 재귀 호출의 스프레드가 깨지지 않도록 빈 튜플을 반환합니다:

```typescript
type Unique<T> = T extends [...infer H, infer T]
  ? T extends H[number]
    ? [...Unique<H>]
    : [...Unique<H>, T]
  : [];
```

이렇게 고유한 요소만 담은 튜플을 반환하는 타입을 구현했습니다.

## 참고

- [Generics](https://www.typescriptlang.org/docs/handbook/2/generics.html)
- [Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html)
- [Inferring within Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html#inferring-within-conditional-types)
- [Recursive Conditional Types](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-1.html#recursive-conditional-types)
