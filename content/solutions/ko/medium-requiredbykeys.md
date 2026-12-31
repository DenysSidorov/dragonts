---
id: 2759
title: RequiredByKeys
lang: ko
level: medium
tags: object-keys
origin: ghaiklor
---

## 챌린지

두 타입 인수 `T`와 `K`를 받는 제네릭 `RequiredByKeys<T,  K>`를 구현하세요.

`K`는 `T`의 속성 중 필수로 만들 속성의 집합을 지정합니다. `K`가 주어지지 않으면 일반 `Required<T>`처럼 모든 속성을 필수로 만들어야 합니다.

예시

```typescript
interface User {
  name?: string
  age?: number
  address?: string
}

type UserRequiredName = RequiredByKeys<User, 'name'> // { name: string; age?: number; address?: string }

```

## 해답

이 문제는 `K`에 있는 모든 속성을 필수로 만들라고 합니다. 먼저 그 속성들을 모두 추출합시다.

```ts
type RequiredProperties<T, K> = {
  [P in keyof T as P extends K ? P : never]-?: T[P];
};
```

위 표현식에서 `-?`를 쓴 것을 눈여겨보세요. 이것을 [매핑 수정자](https://www.typescriptlang.org/docs/handbook/2/mapped-types.html#mapping-modifiers)라고 합니다. 어떤 속성에도 선택적 수정자 `?`가 있기를 원하지 않는다고 TypeScript에 알려 줍니다.

**필수** 속성이 준비되었으니, 이제 그대로 두어야 할 속성을 모두 추출합시다. `K`에 없는 속성들입니다.

```ts
type MyOmit<F, S> = { [P in keyof F as P extends S ? never : P]: F[P] };

type EverythingFromTExceptK<T, K> = MyOmit<T, K>;
```

풀이의 두 부분이 모두 준비되었으니 하나의 타입으로 병합합시다.

```ts
type MyMerge<T> = { [P in keyof T]: T[P] };

type RequiredByKeys<T, K = keyof T> = MyMerge<
  RequiredProperties<T, K> & EverythingFromTExceptK<T, K>
>;
```

## 참고

- [Mapped Types](https://www.typescriptlang.org/docs/handbook/2/mapped-types.html)
- [Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html)
- [Mapping Modifier](https://www.typescriptlang.org/docs/handbook/2/mapped-types.html#mapping-modifiers)
