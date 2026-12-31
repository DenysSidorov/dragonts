---
id: 531
title: String to Union
lang: ko
level: medium
tags: union string
origin: ghaiklor
---

## 챌린지

문자열 인수를 입력받는 String to Union 유형을 구현하세요.
출력은 입력 문자열의 Union type이어야 합니다.

예시:

```ts
type Test = "123"
type Result = StringToUnion<Test> // expected to be "1" | "2" | "3"
```

## 해답

이 문제에서는 각 문자를 순회하며 유니언에 더해야 합니다. 문자를 순회하는 것은 쉬우니 거기서 시작합시다. 문자열을 첫 문자와 꼬리, 두 부분으로 추론하기만 하면 됩니다:

```typescript
type StringToUnion<T extends string> = T extends `${infer C}${infer T}`
  ? never
  : never;
```

여기서 타입 매개변수 `C`와 `T`(각각 문자와 꼬리)를 얻습니다. 문자를 계속 순회하려면 꼬리를 전달해 타입을 재귀 호출해야 합니다:

```typescript
type StringToUnion<T extends string> = T extends `${infer C}${infer T}`
  ? StringToUnion<T>
  : never;
```

이제 유니언만 남았습니다. 첫 문자를 유니언에 더해야 하는데, 기본 경우에 `StringToUnion`이 `C | never`를 반환하므로 `C`와의 유니언을 추가하기만 하면 됩니다:

```typescript
type StringToUnion<T extends string> = T extends `${infer C}${infer T}`
  ? C | StringToUnion<T>
  : never;
```

## 참고

- [Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html)
- [Type inference in conditional types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html#inferring-within-conditional-types)
- [Recursive Conditional Types](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-1.html#recursive-conditional-types)
- [Template Literal Types](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-1.html#template-literal-types)
- [Union Types](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html#union-types)
