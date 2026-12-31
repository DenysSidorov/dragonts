---
id: 4499
title: Chunk
lang: ko
level: medium
tags: tuple
origin: ghaiklor
---

## 챌린지

`lodash`를 아시나요? `Chunk`는 그중 매우 유용한 함수입니다. 이제 직접 구현해 봅시다. `Chunk<T, N>`은 필수 타입 매개변수 두 개를 받습니다. `T`는 `튜플`이어야 하고 `N`은 `1 이상의 정수`여야 합니다

```ts
type exp1 = Chunk<[1, 2, 3], 2> // expected to be [[1, 2], [3]]
type exp2 = Chunk<[1, 2, 3], 4> // expected to be [[1, 2, 3]]
type exp3 = Chunk<[1, 2, 3], 1> // expected to be [[1], [2], [3]]
```

## 해답

이 문제는 정말 까다로웠습니다. 하지만 결국 제 생각에 이해하기 쉬운 풀이를 찾았습니다. 먼저 계약을 선언하는 초기 타입에서 시작합니다:

```typescript
type Chunk<T, N> = any;
```

튜플의 조각을 모아야 하므로, 크기 `N`의 조각을 누적하는 선택적 타입 매개변수 `A`를 두는 것이 합리적입니다. 타입 매개변수 `A`의 기본값은 빈 튜플입니다:

```typescript
type Chunk<T, N, A extends unknown[] = []> = any;
```

임시 조각에 쓸 빈 누적기가 있으니 `T`를 부분으로 나눌 수 있습니다. 튜플의 첫 요소와 나머지입니다:

```typescript
type Chunk<T, N, A extends unknown[] = []> = T extends [infer H, ...infer T]
  ? never
  : never;
```

튜플 `T`의 부분들이 있으니 누적기가 필요한 크기인지 확인할 수 있습니다. 이를 위해 누적기 타입의 `length` 속성을 조회합니다. 타입 매개변수 `A`에 튜플이라는 제네릭 제약이 있어서 가능합니다.

```typescript
type Chunk<T, N, A extends unknown[] = []> = T extends [infer H, ...infer T]
  ? A["length"] extends N
    ? never
    : never
  : never;
```

누적기가 비어 있거나 항목이 부족하면, 필요한 크기가 될 때까지 `T`를 계속 잘라야 합니다. 이를 위해 새 누적기로 `Chunk` 타입을 재귀 호출합니다. 새 누적기에는 이전 누적기 `A`와 `T`의 항목 `H`를 넣습니다:

```typescript
type Chunk<T, N, A extends unknown[] = []> = T extends [infer H, ...infer T]
  ? A["length"] extends N
    ? never
    : Chunk<T, N, [...A, H]>
  : never;
```

재귀 호출은 누적기의 크기가 `N`이 될 때까지 계속됩니다. 바로 그때 누적기 `A`에 알맞은 크기로 모든 요소가 들어 있습니다. 이것이 결과에 저장해야 할 첫 조각입니다. 그래서 누적기를 담은 새 튜플을 반환합니다:

```typescript
type Chunk<T, N, A extends unknown[] = []> = T extends [infer H, ...infer T]
  ? A["length"] extends N
    ? [A]
    : Chunk<T, N, [...A, H]>
  : never;
```

이렇게 하면 튜플 `T`의 나머지를 무시하게 됩니다. 그래서 결과 `[A]`에 재귀 호출을 하나 더 추가해, 누적기를 비우고 같은 과정을 다시 시작해야 합니다:

```typescript
type Chunk<T, N, A extends unknown[] = []> = T extends [infer H, ...infer T]
  ? A["length"] extends N
    ? [A, Chunk<T, N>]
    : Chunk<T, N, [...A, H]>
  : never;
```

이 재귀의 마법은 튜플 `T`에 요소가 더 없을 때까지 계속됩니다. 그때는 누적기에 남은 것을 그대로 반환합니다. 누적기의 크기가 `N`보다 작을 수 있기 때문입니다. 이때 누적기를 반환하지 않으면 항목을 잃게 됩니다.

```typescript
type Chunk<T, N, A extends unknown[] = []> = T extends [infer H, ...infer T]
  ? A["length"] extends N
    ? [A, Chunk<T, N>]
    : Chunk<T, N, [...A, H]>
  : [A];
```

요소 `H`를 잃는 경우가 하나 더 있습니다. 필요한 크기의 누적기를 얻었지만 추론한 `H`를 무시할 때입니다. 조각에서 일부 요소가 사라지므로 곤란합니다. 이를 고치려면 누적기의 크기가 `N`일 때 요소 `H`를 잊지 말아야 합니다:

```typescript
type Chunk<T, N, A extends unknown[] = []> = T extends [infer H, ...infer T]
  ? A["length"] extends N
    ? [A, Chunk<[H, ...T], N>]
    : Chunk<T, N, [...A, H]>
  : [A];
```

이 풀이는 일부 경우를 해결합니다. 훌륭하죠. 하지만 재귀 호출 때문에 `Chunk` 타입이 튜플 안의 튜플 안의 튜플을 반환하는 경우가 있습니다. 이를 해결하기 위해 `Chunk<[H, ...T], N>`에 스프레드를 추가합시다:

```typescript
type Chunk<T, N, A extends unknown[] = []> = T extends [infer H, ...infer T]
  ? A["length"] extends N
    ? [A, ...Chunk<[H, ...T], N>]
    : Chunk<T, N, [...A, H]>
  : [A];
```

모든 테스트를 통과했습니다! 만세... 빈 튜플이라는 예외만 빼고요. 조건부 타입을 추가해 확인하면 됩니다. 기본 경우에서 누적기가 비어 있으면 빈 튜플을 반환하고, 아니면 이전처럼 누적기 자체를 반환합니다:

```typescript
type Chunk<T, N, A extends unknown[] = []> = T extends [infer H, ...infer T]
  ? A["length"] extends N
    ? [A, ...Chunk<[H, ...T], N>]
    : Chunk<T, N, [...A, H]>
  : A[number] extends never
  ? []
  : [A];
```

이것으로 lodash의 `.chunk()` 함수를 타입 시스템에서 구현하는 데 필요한 것은 끝입니다!

## 참고

- [Generics](https://www.typescriptlang.org/docs/handbook/2/generics.html)
- [Generic Constraints](https://www.typescriptlang.org/docs/handbook/2/generics.html#generic-constraints)
- [Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html)
- [Inferring within Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html#inferring-within-conditional-types)
- [Variadic Tuple Types](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-0.html#variadic-tuple-types)
- [Indexed Access Types](https://www.typescriptlang.org/docs/handbook/2/indexed-access-types.html)
