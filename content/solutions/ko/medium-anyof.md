---
id: 949
title: AnyOf
lang: ko
level: medium
tags: array
origin: ghaiklor
---

## 챌린지

Python의 `any`와 같은 함수를 타입 시스템에서 구현하세요. 이 타입은 배열을 받아, 배열의 요소 중 하나라도 참이면 `true`를 반환합니다. 배열이 비어 있으면 `false`를 반환합니다.

예시:

```ts
type Sample1 = AnyOf<[1, "", false, [], {}]> // expected to be true.
type Sample2 = AnyOf<[0, "", false, [], {}]> // expected to be false.
```

## 해답

이 문제를 보자마자 떠오른 첫 아이디어는 [분배 조건부 타입](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html#distributive-conditional-types)을 쓰는 것이었습니다.

`T[number]` 문법을 쓰면 튜플의 모든 요소로 이루어진 유니언을 얻을 수 있습니다. 요소의 유니언을 순회하면 `false` 또는 `true` 타입의 유니언을 얻습니다. 모든 요소가 `false`를 반환하면 `false` 타입 리터럴을 얻습니다. 하지만 `true`에 해당하는 요소가 하나라도 있으면 `true` 타입 리터럴이 나옵니다. 그러면 유니언은 `false`와 `true` 타입 리터럴로 이루어지고, 그 결과는 `boolean`입니다. 유니언의 결과를 `false` 타입 리터럴과 비교하면 `true` 요소가 있었는지 알 수 있습니다.

하지만 실제 구현은 꽤 별나게 나왔습니다. 마음에 들지 않네요. 한번 보세요:

```typescript
type AnyOf<T extends readonly any[], I = T[number]> = (
  I extends any ? (I extends Falsy ? false : true) : never
) extends false
  ? false
  : true;
```

그래서 더 유지 보수하기 쉽게 만들 수 있을지 고민했고, 가능했습니다. 가변 튜플 타입과 결합한 튜플 타입 추론을 떠올려 봅시다. [Last](./medium-last.md)나 [Pop](./medium-pop.md) 같은 문제를 풀 때 사용했던 방법입니다.

먼저 튜플에서 요소 하나와 나머지를 추론합니다:

```typescript
type AnyOf<T extends readonly any[]> = T extends [infer H, ...infer T]
  ? never
  : never;
```

추론한 요소 `H`가 거짓 같은 값인지 어떻게 확인할까요? 먼저 거짓 같은 타입을 나타내는 타입을 만들 수 있습니다. 이름은 `Falsy`로 합시다:

```typescript
type Falsy = 0 | "" | false | [] | { [P in any]: never };
```

거짓 같은 값을 나타내는 타입이 있으니, 조건부 타입으로 `H`가 그 타입을 확장하는지 확인하면 됩니다:

```typescript
type AnyOf<T extends readonly any[]> = T extends [infer H, ...infer T]
  ? H extends Falsy
    ? never
    : never
  : never;
```

요소가 거짓 같은 값이면 어떻게 할까요? 참 같은 요소가 하나라도 있는지 아직 찾는 중이라는 뜻입니다. 그러니 재귀적으로 계속하면 됩니다:

```typescript
type AnyOf<T extends readonly any[]> = T extends [infer H, ...infer T]
  ? H extends Falsy
    ? AnyOf<T>
    : never
  : never;
```

마지막으로, 요소가 거짓 같은 값이 아니라면 참 같은 값이라는 뜻입니다. 참 같은 요소가 있다는 것을 이미 알았으니 재귀를 계속할 이유가 없습니다. `true` 타입 리터럴을 반환해 재귀를 빠져나옵니다:

```typescript
type AnyOf<T extends readonly any[]> = T extends [infer H, ...infer T]
  ? H extends Falsy
    ? AnyOf<T>
    : true
  : never;
```

마지막 상태는 빈 튜플일 때입니다. 이 경우 추론이 동작하지 않으므로 참 같은 요소가 확실히 없다는 뜻입니다. 이때는 `false`를 반환하면 됩니다:

```typescript
type AnyOf<T extends readonly any[]> = T extends [infer H, ...infer T]
  ? H extends Falsy
    ? AnyOf<T>
    : true
  : false;
```

이렇게 타입 시스템에서 `AnyOf` 함수를 구현했습니다. 참고로 전체 구현은 다음과 같습니다:

```typescript
type Falsy = 0 | "" | false | [] | { [P in any]: never };

type AnyOf<T extends readonly any[]> = T extends [infer H, ...infer T]
  ? H extends Falsy
    ? AnyOf<T>
    : true
  : false;
```

## 참고

- [Union Types](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html#union-types)
- [Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html)
- [Inferring within Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html#inferring-within-conditional-types)
- [Generics](https://www.typescriptlang.org/docs/handbook/2/generics.html)
- [Variadic Tuple Types](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-0.html#variadic-tuple-types)
