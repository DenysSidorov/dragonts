---
id: 5117
title: Without
lang: ko
level: medium
tags: union array
origin: ghaiklor
---

## 챌린지

Lodash.without의 타입 버전을 구현하세요. Without<T, U>는 배열 T와 숫자 또는 배열 U를 받아 U의 요소를 뺀 배열을 반환합니다.

```ts
type Res = Without<[1, 2], 1>; // expected to be [2]
type Res1 = Without<[1, 2, 4, 1, 5], [1, 2]>; // expected to be [4, 5]
type Res2 = Without<[2, 3, 2, 3, 2, 3, 2, 3], [2, 3]>; // expected to be []
```

## 해답

정말 흥미로운 문제였습니다. 튜플에서 항목을 걸러 낼 수 있는 타입을 구현해야 합니다. 초기 타입에서 시작합니다:

```typescript
type Without<T, U> = any;
```

튜플의 특정 항목을 다뤄야 하므로, 추론을 써서 항목 하나와 튜플의 나머지를 얻습니다:

```typescript
type Without<T, U> = T extends [infer H, ...infer T] ? never : never;
```

튜플에서 항목을 얻었으니 그것이 타입 `U`인지 확인할 수 있습니다. 요소를 결과에 추가할지 결정하려면 이 확인이 필요합니다:

```typescript
type Without<T, U> = T extends [infer H, ...infer T]
  ? H extends U
    ? never
    : never
  : never;
```

입력 타입 `U`를 “확장”한다면 결과 타입에 필요 없다는 뜻입니다. 그래서 건너뛰고 그것을 뺀 튜플을 반환합니다. 하지만 다른 항목도 처리해야 하므로 빈 튜플이 아니라 `Without`을 다시 재귀 호출한 튜플을 반환합니다:

```typescript
type Without<T, U> = T extends [infer H, ...infer T]
  ? H extends U
    ? [...Without<T, U>]
    : never
  : never;
```

이렇게 `T`에서 `U`로 지정된 것은 모두 건너뜁니다. 반대로 건너뛰지 말아야 하는 요소라면 그 요소가 담긴 튜플을 반환합니다:

```typescript
type Without<T, U> = T extends [infer H, ...infer T]
  ? H extends U
    ? [...Without<T, U>]
    : [H, ...Without<T, U>]
  : never;
```

처리해야 할 마지막 `never` 타입이 남았습니다. 가변 튜플 타입을 스프레드로 펼치고 있으므로 `never` 대신 빈 튜플을 반환해야 합니다:

```typescript
type Without<T, U> = T extends [infer H, ...infer T]
  ? H extends U
    ? [...Without<T, U>]
    : [H, ...Without<T, U>]
  : [];
```

`U`가 원시 타입으로 지정된 경우에는 동작하는 풀이를 얻었습니다. 하지만 문제에는 숫자 튜플로 지정되는 경우도 있습니다. 이를 지원하려면 `H extends U`의 타입 `U`를 그 경우를 확인하는 조건부 타입으로 확장하면 됩니다.

`U`가 숫자 튜플이면 그 안의 모든 항목을 유니언으로 반환하고, 아니면 `U`를 그대로 반환합니다:

```typescript
type Without<T, U> = T extends [infer H, ...infer T]
  ? H extends (U extends number[] ? U[number] : U)
    ? [...Without<T, U>]
    : [H, ...Without<T, U>]
  : [];
```

축하합니다! lodash의 `.without()` 메서드를 타입 시스템에서 구현했습니다.

## 참고

- [Generics](https://www.typescriptlang.org/docs/handbook/2/generics.html)
- [Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html)
- [Inferring within Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html#inferring-within-conditional-types)
- [Recursive Conditional Types](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-1.html#recursive-conditional-types)
