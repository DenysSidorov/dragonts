---
id: 5317
title: LastIndexOf
lang: ko
level: medium
tags: array
origin: ghaiklor
---

## 챌린지

`Array.lastIndexOf`의 타입 버전을 구현하세요. `LastIndexOf<T, U>`는 배열 `T`와 임의의 `U`를 받아 배열 `T`에서 마지막 `U`의 인덱스를 반환합니다

예시:

```typescript
type Res1 = LastIndexOf<[1, 2, 3, 2, 1], 2> // 3
type Res2 = LastIndexOf<[0, 0, 0], 2> // -1
```

## 해답

튜플에서 마지막 인덱스를 찾으려면, 항목을 찾을 때까지 오른쪽부터 순회하면 됩니다. 일치하는 항목을 찾으면 그 위치를 얻습니다. 꽤 간단하게 들리니 시작해 봅시다.

늘 그렇듯 빈 타입에서 시작합니다:

```typescript
type LastIndexOf<T, U> = any;
```

이 타입에는 타입 매개변수 `T`와 `U`가 있습니다. `T`는 튜플이고 `U`는 찾는 항목입니다. 튜플을 두 부분으로 추론하는 조건부 타입에서 시작합시다. 하나는 마지막 항목(`I`), 다른 하나는 나머지(`R`)입니다:

```typescript
type LastIndexOf<T, U> = T extends [...infer R, infer I] ? never : never;
```

오른쪽 항목을 얻었으면 찾는 항목과 같은지 확인할 수 있습니다. 이를 위한 내장 타입 `Equal`이 있습니다:

```typescript
type LastIndexOf<T, U> = T extends [...infer R, infer I]
  ? Equal<I, U> extends true
    ? never
    : never
  : never;
```

일치하면 어떻게 될까요? 항목을 찾았다는 뜻인데, 인덱스는 무엇일까요? 일치한 항목의 인덱스는 왼쪽에 남은 나머지의 길이와 같습니다. 그러니 나머지의 길이를 인덱스로 쓰면 됩니다:

```typescript
type LastIndexOf<T, U> = T extends [...infer R, infer I]
  ? Equal<I, U> extends true
    ? R["length"]
    : never
  : never;
```

일치하지 않으면 재귀적으로 인덱스를 계속 찾습니다:

```typescript
type LastIndexOf<T, U> = T extends [...infer R, infer I]
  ? Equal<I, U> extends true
    ? R["length"]
    : LastIndexOf<R, U>
  : never;
```

끝까지 일치하는 항목을 찾지 못하면 `-1`을 답으로 반환합니다:

```typescript
type LastIndexOf<T, U> = T extends [...infer R, infer I]
  ? Equal<I, U> extends true
    ? R["length"]
    : LastIndexOf<R, U>
  : -1;
```

## 참고

- [Generics](https://www.typescriptlang.org/docs/handbook/2/generics.html)
- [Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html)
- [Inferring within Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html#inferring-within-conditional-types)
- [Indexed Access Types](https://www.typescriptlang.org/docs/handbook/2/indexed-access-types.html)
- [Recursive Conditional Types](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-1.html#recursive-conditional-types)
- [Variadic Tuple Types](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-0.html#variadic-tuple-types)
