---
id: 3196
title: Flip Arguments
lang: ko
level: medium
tags: array
origin: ghaiklor
---

## 챌린지

lodash의 ```_.flip```의 타입 버전을 구현하세요.

타입 ```FlipArguments<T>```는 함수 타입 ```T```를 받아, 반환 타입은 T와 같지만 매개변수 순서가 뒤집힌 새 함수 타입을 반환합니다.

예시:

```typescript
type Flipped = FlipArguments<(arg0: string, arg1: number, arg2: boolean) => void> 
// (arg0: boolean, arg1: number, arg2: string) => void
```

## 해답

이 문제의 풀이는 아주 간단합니다. 타입 `T`가 함수 타입인지 확인하고, 그렇다면 인수를 뒤집으면 됩니다.

```ts
type FlipArguments<T> = T extends (...args: [...infer P]) => infer R
  ? never
  : never;
```

함수의 인수를 `P`에, 반환 타입을 `R`에 담았으니, 인수를 뒤집고 나머지는 위 표현식과 똑같이 반환합시다.

```ts
type MyReverse<T extends unknown[]> = T extends [...infer F, infer S]
  ? [S, ...MyReverse<F>]
  : [];

type FlipArguments<T> = T extends (...args: [...infer P]) => infer R
  ? (...args: MyReverse<P>) => R
  : never;
```

## 참고

- [Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html)
- [Type inference in conditional types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html#inferring-within-conditional-types)
