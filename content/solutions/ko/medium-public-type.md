---
id: 28333
title: PublicType
lang: ko
level: medium
tags: template-literal mapped-type
origin: ghaiklor
---

## 챌린지

주어진 타입 `T`에서 `_`로 시작하는 키를 제거하세요.

## 해답

여기서는 새 객체 타입을 반환하되 `_key` 형태의 키는 빼야 합니다. [매핑된 타입](https://www.typescriptlang.org/docs/handbook/2/mapped-types.html)을 써야 한다는 힌트입니다. 객체의 각 속성을 매핑하며 `_key` 형태인지 확인하고, 그렇다면 제거합니다.

기본 블록에서 시작해 같은 객체를 만듭시다:

```ts
type PublicType<T extends object> = { [P in keyof T]: T[P] };
```

여기서 `T`의 모든 키를 순회하며 타입 `P`에 매핑해 새 객체 타입의 키로 만들고, 값의 타입은 `T[P]`로 합니다.

이렇게 모든 키를 순회하지만, 관심 없는 키는 걸러 내야 합니다. 이를 위해 [“as” 문법으로 키 타입을 재매핑](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-1.html#key-remapping-in-mapped-types)하고, 키가 `_`로 시작하는지 [템플릿 리터럴 문법으로](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-1.html#template-literal-types) 확인할 수 있습니다:

```ts
type PublicType<T extends object> = {
  [P in keyof T as P extends `_${any}` ? never : P]: T[P];
};
```

`T`의 모든 속성을 매핑하면서, 속성이 `_ + K`이면 키로 `never` 타입을 반환하고 아니면 키 자체를 반환합니다. 이렇게 속성을 걸러 내어 필요한 객체 타입을 얻습니다.

## 참고

- [Mapped Types](https://www.typescriptlang.org/docs/handbook/2/mapped-types.html)
- [Index Types](https://www.typescriptlang.org/docs/handbook/2/indexed-access-types.html)
- [Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html)
- [Key remapping in mapped types](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-1.html#key-remapping-in-mapped-types)
- [Template Literal Types](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-1.html#template-literal-types)
