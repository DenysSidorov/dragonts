---
id: 106
title: Trim Left
lang: ko
level: medium
tags: template-literal
origin: ghaiklor
---

## 챌린지

정확한 문자열 타입이고 시작 부분의 공백이 제거된 새 문자열을 반환하는 `TrimLeft<T>`를 구현하십시오.

예시

```ts
type trimmed = TrimLeft<'  Hello World  '> // 기대되는 결과는 'Hello World  '입니다.
```

## 해답

타입에서 템플릿 문자열을 다뤄야 할 때는 [템플릿 리터럴 타입](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-1.html#template-literal-types)을 써야 합니다. 타입 시스템에서 문자열을 표현할 수 있게 해 줍니다.

두 가지 경우가 있습니다. 왼쪽에 공백이 있는 문자열과 공백이 없는 문자열입니다. 공백이 있으면 문자열의 나머지 부분을 추론하고 다시 공백이 있는지 확인해야 합니다. 없으면 추론한 부분을 그대로 반환합니다.

타입 추론을 쓸 수 있도록 조건부 타입을 작성하고 템플릿 리터럴 타입과 결합합시다:

```ts
type TrimLeft<S> = S extends ` ${infer T}` ? TrimLeft<T> : S;
```

그런데 이것으로는 부족합니다. 일부 테스트가 통과하지 못합니다. 줄바꿈과 탭을 처리하지 않기 때문입니다. 공백을 이 세 가지의 유니언으로 바꿔 고칩시다:

```ts
type TrimLeft<S> = S extends `${" " | "\n" | "\t"}${infer T}` ? TrimLeft<T> : S;
```

## 참고

- [Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html)
- [Type inference in conditional types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html#inferring-within-conditional-types)
- [Recursive Conditional Types](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-1.html#recursive-conditional-types)
- [Template Literal Types](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-1.html#template-literal-types)
