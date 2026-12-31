---
id: 5310
title: Join
lang: ko
level: medium
tags: array
origin: ghaiklor
---

## 챌린지

Array.join의 타입 버전을 구현하세요. Join<T, U>는 배열 T와 문자열 또는 숫자 U를 받아, 배열 T를 U로 이어 붙여 반환합니다.

```ts
type Res = Join<["a", "p", "p", "l", "e"], "-">; // expected to be 'a-p-p-l-e'
type Res1 = Join<["Hello", "World"], " ">; // expected to be 'Hello World'
type Res2 = Join<["2", "2", "2"], 1>; // expected to be '21212'
type Res3 = Join<["o"], "u">; // expected to be 'o'
```

## 해답

언뜻 보면 가장 쉬운 풀이는 튜플의 항목을 하나씩 꺼내 그 내용과 구분자로 템플릿 리터럴 타입을 반환하는 것입니다.

구현해야 할 빈 타입에서 시작합시다:

```typescript
type Join<T, U> = any;
```

튜플을 순회하는 고전적인 방법은 첫 요소와 나머지를 추론한 뒤 재귀하는 것입니다. 먼저 추론을 추가합시다:

```typescript
type Join<T, U> = T extends [infer S, ...infer R] ? never : never;
```

여기서 튜플의 문자열(`S`)과 나머지(`R`)를 추론합니다. 추론한 문자열로 무엇을 해야 할까요? 그 뒤에 타입 매개변수 `U`의 구분자를 붙여야 합니다:

```typescript
type Join<T, U> = T extends [infer S, ...infer R] ? `${S}${U}` : never;
```

이 타입으로 튜플의 첫 요소에 구분자를 붙일 수 있습니다. 하지만 튜플 끝까지 해야 하므로 나머지도 계속 이어 붙입니다:

```typescript
type Join<T, U> = T extends [infer S, ...infer R]
  ? `${S}${U}${Join<R, U>}`
  : never;
```

그런데 요소가 더 없는 경우가 빠져 있습니다. 이때는 결과에 이상한 것이 섞이지 않도록 빈 문자열을 반환합니다:

```typescript
type Join<T, U> = T extends [infer S, ...infer R]
  ? `${S}${U}${Join<R, U>}`
  : "";
```

동작하는 풀이처럼 보이지만 컴파일 오류가 있습니다. 먼저 고쳐 봅시다. 첫 번째 오류는 “Type 'S' is not assignable to type 'string | number | bigint | boolean | null | undefined'”입니다. 타입 매개변수 `U`에도 같은 오류가 납니다. 제네릭에 제약을 두면 고칠 수 있습니다:

```typescript
type Join<T extends string[], U extends string | number> = T extends [
  infer S,
  ...infer R,
]
  ? `${S}${U}${Join<R, U>}`
  : "";
```

이 제약은 입력 타입 매개변수가 예상한 것인지 확인합니다. 이제 추론하는 타입도 문자열이라고 컴파일러에 알려야 합니다. 추론하는 블록에 같은 구문을 추가합니다:

```typescript
type Join<T extends string[], U extends string | number> = T extends [
  infer S extends string,
  ...infer R extends string[],
]
  ? `${S}${U}${Join<R, U>}`
  : "";
```

거의 다 됐지만 아직 아닙니다... 이 풀이는 끝에 필요 없는 대시를 붙입니다. 예를 들어 apple을 전달하면 다음과 같이 됩니다:

```typescript
type R0 = Join<["a", "p", "p", "l", "e"], "-">;
// type R0 = "a-p-p-l-e-"
```

어떻게 없앨까요? 구분자를 무조건 붙이는 대신, 남은 문자열이 있는지 확인해 봅시다:

```typescript
type Join<T extends string[], U extends string | number> = T extends [
  infer S extends string,
  ...infer R extends string[],
]
  ? `${S}${R["length"] extends 0 ? never : never}${Join<R, U>}`
  : "";
```

나머지가 담긴 튜플 `R`의 `length`를 보면 됩니다. 나머지가 비어 있으면 더 처리할 것이 없으므로 구분자도 필요 없습니다:

```typescript
type Join<T extends string[], U extends string | number> = T extends [
  infer S extends string,
  ...infer R extends string[],
]
  ? `${S}${R["length"] extends 0 ? "" : never}${Join<R, U>}`
  : "";
```

그 밖의 모든 경우에는 구분자를 붙입니다:

```typescript
type Join<T extends string[], U extends string | number> = T extends [
  infer S extends string,
  ...infer R extends string[],
]
  ? `${S}${R["length"] extends 0 ? "" : U}${Join<R, U>}`
  : "";
```

## 참고

- [Generics](https://www.typescriptlang.org/docs/handbook/2/generics.html)
- [Generic Constraints](https://www.typescriptlang.org/docs/handbook/2/generics.html#generic-constraints)
- [Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html)
- [Inferring within Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html#inferring-within-conditional-types)
- [Variadic Tuple Types](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-0.html#variadic-tuple-types)
- [Template Literal Types](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-1.html#template-literal-types)
- [Indexed Access Types](https://www.typescriptlang.org/docs/handbook/2/indexed-access-types.html)
- [Recursive Conditional Types](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-1.html#recursive-conditional-types)
