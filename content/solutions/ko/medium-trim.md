---
id: 108
title: Trim
lang: ko
level: medium
tags: template-literal
origin: ghaiklor
---

## 챌린지

정확한 문자열 타입이고 양쪽 끝의 공백이 제거된 새 문자열을 반환하는 `Trim<T>`를 구현하십시오.

예시

```ts
type trimmed = Trim<'  Hello World  '> // 기대되는 결과는 'Hello World'입니다.
```

## 해답

[`TrimLeft<T>`](./medium-trimleft.md)와 (거의) 같은 과제입니다. 거기서는 타입 시스템에서 문자열을 표현하기 위해 [템플릿 리터럴 타입](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-1.html#template-literal-types)을 썼습니다.

이제 세 가지 경우가 있습니다. 왼쪽에 공백이 있는 경우, 오른쪽에 공백이 있는 경우, 양쪽 모두 공백이 없는 경우입니다.

왼쪽에 공백이 있는 경우부터 표현해 봅시다. 템플릿 리터럴 타입과 조건부 타입을 결합하면 공백을 뺀 나머지 문자열을 추론할 수 있습니다. 이 경우 공백이 없을 때까지 재귀적으로 왼쪽 공백을 계속 제거하고, 다 없어지면 문자열을 그대로 반환합니다:

```ts
type Trim<S> = S extends ` ${infer R}` ? Trim<R> : S;
```

왼쪽에 공백이 없으면 오른쪽에 공백이 있는지 확인하고 똑같이 해야 합니다:

```ts
type Trim<S> = S extends ` ${infer R}`
  ? Trim<R>
  : S extends `${infer L} `
  ? Trim<L>
  : S;
```

이렇게 왼쪽 공백을 떼어 내고 오른쪽 공백을 떼어 냅니다. 공백이 없어지면 문자열 자체를 반환합니다.

하지만 실패하는 테스트가 있습니다. 줄바꿈과 탭을 처리하지 않기 때문입니다.

유니언 타입을 반복해서 쓰고 싶지 않으므로, 별도의 타입을 만들어 공백을 그 유니언 타입으로 바꿨습니다:

```ts
type Whitespace = " " | "\n" | "\t";
type Trim<S> = S extends `${Whitespace}${infer R}`
  ? Trim<R>
  : S extends `${infer L}${Whitespace}`
  ? Trim<L>
  : S;
```

## 참고

- [Union Types](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html#union-types)
- [Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html)
- [Type inference in conditional types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html#inferring-within-conditional-types)
- [Recursive conditional types](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-1.html#recursive-conditional-types)
- [Template Literal Types](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-1.html#template-literal-types)
