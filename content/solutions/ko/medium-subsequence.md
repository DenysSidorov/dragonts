---
id: 8987
title: Subsequence
lang: ko
level: medium
tags: union
origin: ghaiklor
---

## 챌린지

고유한 요소로 이루어진 배열이 주어지면 가능한 모든 부분 수열을 반환하세요.

부분 수열이란 배열에서 일부 요소를 삭제하거나 하나도 삭제하지 않고, 남은 요소의 순서를 바꾸지 않은 채 얻을 수 있는 수열입니다.

예시:

```typescript
type A = Subsequence<[1, 2]> // [] | [1] | [2] | [1, 2]
```

## 해답

정말 어려운 문제였습니다. 풀다 보니 이 문제와 꽤 비슷한 [Permutation](./medium-permutation.md)이 떠올랐습니다. 거기서는 가변 튜플 타입과 재귀를 함께 써서 튜플의 조각을 만들었습니다. 하지만 이 문제에 집중해 단계별로 풀어 봅시다.

늘 그렇듯 구현해야 할 빈 타입에서 시작하겠습니다:

```typescript
type Subsequence<T extends any[]> = any;
```

문제가 꽤 커 보이니 먼저 더 작은 과제로 나누기를 제안합니다. “분할 정복” 방식으로 하면 타입을 구현하기가 더 쉬워집니다.

요소가 하나인 튜플이 있다고 합시다. 그 값을 추론하려면 조건부 타입을 쓰면 됩니다:

```typescript
type Subsequence<T extends any[]> = T extends [infer I] ? never : never;
```

타입 매개변수 `T`가 요소 하나짜리 튜플이면 그 요소가 타입 매개변수 `I`로 추론됩니다. 이렇게 튜플에서 요소를 얻어 반환할 수 있습니다:

```typescript
type Subsequence<T extends any[]> = T extends [infer I] ? I : never;
```

튜플에 요소가 없으면 빈 튜플을 반환하면 됩니다:

```typescript
type Subsequence<T extends any[]> = T extends [infer I] ? I : [];
```

이 타입으로 요소가 없거나 하나인 튜플을 처리할 수 있습니다. 하지만 입력 튜플에 요소를 하나 더 추가하면 어려워집니다. 이 조건부 타입은 요소가 둘 이상이면 처리하지 못하므로, 튜플의 나머지를 타입 매개변수 `R`로 추론합시다:

```typescript
type Subsequence<T extends any[]> = T extends [infer I, ...infer R] ? I : [];
```

이제 입력 튜플을 타입 매개변수 `I`의 요소 하나와 타입 매개변수 `R`의 나머지로 나누었습니다.

문제의 설명에 따르면 부분 수열을 튜플로 반환해야 합니다. 그래서 반환 타입 `I`를 튜플로 감쌉니다:

```typescript
type Subsequence<T extends any[]> = T extends [infer I, ...infer R] ? [I] : [];
```

재귀가 없으면 부분 수열이 하나뿐이지만, 튜플의 나머지에서 나오는 부분 수열도 포함해야 합니다. 이를 위해 `I`의 요소를 뺀 나머지 튜플로 같은 타입을 재귀 호출합니다:

```typescript
type Subsequence<T extends any[]> = T extends [infer I, ...infer R]
  ? [I, ...Subsequence<R>]
  : [];
```

남은 일은 다른 수열들도 유니언에 더해 모든 가능성을 얻는 것입니다:

```typescript
type Subsequence<T extends any[]> = T extends [infer I, ...infer R]
  ? [I, ...Subsequence<R>] | Subsequence<R>
  : [];
```

경우별로 정리해 봅시다:

- `T`가 빈 튜플이면 조건부 타입이 성립하지 않아 빈 튜플을 반환합니다.
- `T`가 요소 하나짜리 튜플이면 조건부 타입이 성립합니다. 그 요소는 타입 매개변수 `I`로 추론되고 `R`은 빈 튜플이 됩니다. 빈 튜플로 타입을 재귀 호출하면 앞에서 설명한 대로 빈 튜플을 반환합니다.
- `T`에 요소가 둘 이상이면 튜플을 하위 튜플로 나누어, 위의 두 기본 경우가 될 때까지 재귀적으로 전달합니다. 결과는 유니언 타입으로 모입니다.

이렇게 튜플의 부분 수열을 구하는 타입을 구현했습니다.

## 참고

- [Generics](https://www.typescriptlang.org/docs/handbook/2/generics.html)
- [Generic Constraints](https://www.typescriptlang.org/docs/handbook/2/generics.html#generic-constraints)
- [Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html)
- [Inferring within Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html#inferring-within-conditional-types)
- [Variadic Tuple Types](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-0.html#variadic-tuple-types)
- [Union Types](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html#union-types)
