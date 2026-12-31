---
id: 4803
title: Trim Right
lang: ko
level: medium
tags: template-literal
origin: ghaiklor
---

## 챌린지

정확한 문자열 타입이고 끝부분의 공백이 제거된 새 문자열을 반환하는 `Trim<T>`를 구현하십시오.

예시

```ts
type Trimmed = TrimRight<'   Hello World    '> // 기대되는 결과는 '   Hello World'입니다.
```

## 해답

이 문제는 [Trim](./medium-trim.md)이나 [Trim Left](./medium-trimleft.md)와 사실상 같습니다. 다만 이번에는 오른쪽의 공백을 제거해야 합니다.

늘 그렇듯 구현해야 할 빈 타입에서 시작합니다:

```typescript
type TrimRight<S extends string> = any;
```

문자열이 공백으로 끝나는지 어떻게 확인할까요? 입력 문자열 리터럴 타입 끝에 공백을 붙인 조건부 타입을 쓰면 됩니다:

```typescript
type TrimRight<S extends string> = S extends `${infer T} ` ? never : never;
```

`infer T` 부분을 눈여겨보세요. 문자열이 정말 공백으로 끝난다면 공백을 뺀 부분을 얻어야 합니다. 그래서 공백을 뺀 문자열 부분을 타입 매개변수 `T`로 추론합니다.

오른쪽 공백을 뺀 문자열 부분을 얻었으니 반환할 수 있습니다:

```typescript
type TrimRight<S extends string> = S extends `${infer T} ` ? T : never;
```

하지만 이렇게 하면 공백이 하나일 때만 해결됩니다. 공백이 더 있다면요? 이런 경우를 처리하려면 남지 않을 때까지 계속 제거해야 합니다. 같은 타입을 재귀 호출하면 쉽게 할 수 있습니다:

```typescript
type TrimRight<S extends string> = S extends `${infer T} `
  ? TrimRight<T>
  : never;
```

이제 이 타입은 공백이 전혀 없을 때까지 하나씩 재귀적으로 제거합니다. 공백이 없으면 조건부 타입이 일치하지 않아 거짓 분기로 갑니다. 이 단계에는 공백이 없으므로 입력 문자열을 수정 없이 반환하면 됩니다:

```typescript
type TrimRight<S extends string> = S extends `${infer T} ` ? TrimRight<T> : S;
```

이것이 풀이라고 생각했습니다. 그런데 테스트를 보면 실패하는 것이 있습니다. 탭과 줄바꿈 문자를 처리하지 않기 때문입니다. 처리할 문자 목록을 `Whitespace`라는 별도의 타입으로 옮깁시다:

```typescript
type Whitespace = " " | "\n" | "\t";
```

이제 직접 써 둔 문자를 이 타입으로 바꾸면 됩니다:

```typescript
type TrimRight<S extends string> = S extends `${infer T}${Whitespace}`
  ? TrimRight<T>
  : S;
```

두 타입을 합친 전체 풀이는 다음과 같습니다:

```typescript
type Whitespace = " " | "\n" | "\t";
type TrimRight<S extends string> = S extends `${infer T}${Whitespace}`
  ? TrimRight<T>
  : S;
```

## 참고

- [Union Types](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html#union-types)
- [Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html)
- [Type inference in conditional types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html#inferring-within-conditional-types)
- [Recursive conditional types](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-1.html#recursive-conditional-types)
- [Template Literal Types](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-1.html#template-literal-types)
