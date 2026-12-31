---
id: 5140
title: Trunc
lang: ko
level: medium
tags: template-literal
origin: ghaiklor
---

## 챌린지

문자열이나 숫자를 받아 소수점 이하 자릿수를 제거하고 정수 부분을 반환하는 ```Math.trunc```의 타입 버전을 구현하세요.

예시:

```typescript
type A = Trunc<12.34> // 12
```

## 해답

숫자가 문자열이라면 소수점 앞부분을 얻기는 쉽습니다. 문자열을 점으로 나누고 첫 부분을 얻으면 됩니다.

TypeScript의 템플릿 리터럴 타입 덕분에 쉽게 할 수 있습니다. 먼저 구현해야 할 초기 타입에서 시작합니다:

```typescript
type Trunc<T> = any;
```

숫자를 받을 타입 매개변수가 하나 있습니다. 앞서 말했듯 문자열을 나누면 첫 부분을 쉽게 얻을 수 있으므로 숫자를 문자열로 변환해야 합니다:

```typescript
type Trunc<T> = `${T}`;
```

“Type 'T' is not assignable to type 'string | number | bigint | boolean | null | undefined”라는 오류가 납니다. 이를 고치기 위해 타입 매개변수 `T`에 제네릭 제약을 추가해 입력을 숫자와 문자열로만 제한합니다:

```typescript
type Trunc<T extends number | string> = `${T}`;
```

이제 숫자가 문자열로 표현되었습니다. 다음으로 조건부 타입을 써서 문자열에 점이 있는지 확인할 수 있습니다. 있으면 각 부분을 추론합니다:

```typescript
type Trunc<T extends number | string> = `${T}` extends `${infer R}.${infer _}`
  ? never
  : never;
```

이 확인으로 점이 있는 경우와 없는 경우를 구분할 수 있습니다.

점이 있는 경우 타입 매개변수 `R`에 점 앞부분이 들어오므로, 점 뒷부분은 무시하고 그것을 반환하면 됩니다:

```typescript
type Trunc<T extends number | string> = `${T}` extends `${infer R}.${infer _}`
  ? R
  : never;
```

문자열에 점이 없으면 무엇을 반환할까요? 잘라 낼 것이 없다는 뜻이므로 입력 타입을 수정 없이 반환합니다:

```typescript
type Trunc<T extends number | string> = `${T}` extends `${infer R}.${infer _}`
  ? R
  : `${T}`;
```

이렇게 하면 이 글을 쓰는 시점의 모든 테스트를 통과합니다!

## 참고

- [Generics](https://www.typescriptlang.org/docs/handbook/2/generics.html)
- [Generic Constraints](https://www.typescriptlang.org/docs/handbook/2/generics.html#generic-constraints)
- [Template Literal Types](https://www.typescriptlang.org/docs/handbook/2/template-literal-types.html)
- [Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html)
- [Inferring within Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html#inferring-within-conditional-types)
