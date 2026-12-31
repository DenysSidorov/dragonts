---
id: 2946
title: ObjectEntries
lang: ko
level: medium
tags: object-keys
origin: ghaiklor
---

## 챌린지

`Object.entries`의 타입 버전을 구현하세요

예시

```typescript
interface Model {
  name: string;
  age: number;
  locations: string[] | null;
}
type modelEntries = ObjectEntries<Model> // ['name', string] | ['age', number] | ['locations', string[] | null];
```

## 해답

문제를 보면 [매핑된 타입](https://www.typescriptlang.org/docs/handbook/2/mapped-types.html)으로 객체의 각 키를 순회하며 키마다 `[key, typeof key]`를 만드는 것이 핵심입니다.

```ts
type ObjectEntries<T> = { [P in keyof T]: [P, T[P]] };
// { key: [key, typeof key], ... }
```

마지막으로 생성된 타입을 유니언으로 바꾸려면 끝에 `keyof T`를 붙이면 됩니다.

```ts
type ObjectEntries<T> = { [P in keyof T]: [P, T[P]] }[keyof T];
// [key, typeof key] | ...
```

`keyof T`를 붙이면 왜 유니언이 만들어질까요? 다음과 같은 객체가 있다고 합시다:

```ts
const obj = {
  foo: "bar",
};
```

`foo` 속성에 접근하려면 점 연산자(`obj.foo`)나 대괄호 문법(`obj["foo"]`)을 쓸 수 있습니다.

위 풀이에서도 같은 방법을 씁니다. `keyof T`는 `T`에 있는 키 중 무엇이든 될 수 있으므로, TypeScript는 가능한 모든 결과를 만들어 유니언 타입으로 바꿉니다.

문제로 돌아오면 일부 테스트가 통과한 것을 볼 수 있습니다. 실패한 테스트를 자세히 보면 다음을 알 수 있습니다:

- 모든 선택적 키를 필수로 바꿔야 합니다. “매핑 수정자”를 쓰면 됩니다.
- `Partial` 타입은 타입에 undefined를 더하므로 이를 처리해야 합니다.

```ts
type HandleUndefined<F, S extends keyof F> = F[S] extends infer R | undefined
  ? R
  : F[S];
type ObjectEntries<T> = {
  [P in keyof T]-?: [P, HandleUndefined<T, P>];
}[keyof T];
```

## 참고

- [Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html)
- [Mapped Types](https://www.typescriptlang.org/docs/handbook/2/mapped-types.html)
- [Mapping Modifiers](https://www.typescriptlang.org/docs/handbook/2/mapped-types.html#mapping-modifiers)
