---
id: 2688
title: StartsWith
lang: ko
level: medium
tags: template-literal
origin: ghaiklor
---

## 챌린지

정확한 문자열 타입 두 개를 받아 `T`가 `U`로 시작하는지 반환하는 `StartsWith<T, U>`를 구현하세요

예시

```typescript
type a = StartsWith<'abc', 'ac'> // expected to be false
type b = StartsWith<'abc', 'ab'> // expected to be true
type c = StartsWith<'abc', 'abcd'> // expected to be false
```

## 해답

TypeScript의 템플릿 리터럴 타입을 알면 풀이가 아주 분명해집니다. `any` 타입을 가진 초기 타입에서 시작합시다:

```typescript
type StartsWith<T, U> = any;
```

입력 타입 매개변수 `T`가 `U`의 문자열 리터럴로 시작하는지 확인해야 합니다. 더 간단하게, 우선 조건부 타입으로 `T`가 `U`인지만 확인하겠습니다:

```typescript
type StartsWith<T, U> = T extends `${U}` ? never : never;
```

입력 타입 매개변수 `T`가 타입 매개변수 `U`와 같으면 조건부 타입의 참 분기로 갑니다. 하지만 둘이 같을 필요는 없습니다. `U`로 시작하는지만 확인하면 됩니다. 다시 말해 리터럴 타입에서 `U` 뒤에 무엇이 오든 상관없습니다. 그러니 그 자리에 `any` 타입을 씁시다:

```typescript
type StartsWith<T, U> = T extends `${U}${any}` ? never : never;
```

타입 `T`가 `U`로 시작하는 문자열 패턴과 일치하면 `true` 리터럴 타입을 반환하고, 아니면 `false`를 반환합니다:

```typescript
type StartsWith<T, U> = T extends `${U}${any}` ? true : false;
```

모든 테스트를 통과했지만 아직 “Type ‘U’ is not assignable to type ‘string | number | bigint | boolean | null | undefined’.”라는 컴파일 오류가 있습니다. `U`가 문자열임을 나타내는 제약을 제네릭에 추가하지 않았기 때문입니다. 추가합시다:

```typescript
type StartsWith<T, U extends string> = T extends `${U}${any}` ? true : false;
```

## 참고

- [Generics](https://www.typescriptlang.org/docs/handbook/2/generics.html)
- [Generic Constraints](https://www.typescriptlang.org/docs/handbook/2/generics.html#generic-constraints)
- [Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html)
- [Template Literal Types](https://www.typescriptlang.org/docs/handbook/2/template-literal-types.html)
