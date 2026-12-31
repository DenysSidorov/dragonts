---
id: 2757
title: PartialByKeys
lang: ko
level: medium
tags: object-keys union
origin: ghaiklor
---

## 챌린지

두 개의 타입 인수 `T`와 `K`를 사용하는 `PartialByKeys<T, K>`를 구성하세요.

`K`는 옵셔널하며 `T`의 프로퍼티로 이루어진 유니언 타입을 지정할 수 있습니다. `K`를 제공하지 않는다면 `Partial<T>`와 같이 모든 프로퍼티를 옵셔널하게 만들어야 합니다.

예시

```typescript
interface User {
  name: string
  age: number
  address: string
}

type UserPartialName = PartialByKeys<User, 'name'> // { name?:string; age:number; address:string }
```

## 해답

문제를 세 부분으로 나눠 봅시다.

- `T`의 속성 중 `K`에 있는 것을 모두 추출해 선택적으로 만듭니다.
- `T`의 속성 중 `K`에 없는 것을 모두 추출해 그대로 둡니다.
- 위의 두 타입을 병합해 답을 얻습니다.

`T`에서 `K`를 제외한 모든 속성을 골라 새 타입을 만들려면 어떻게 해야 할까요?

맞습니다. TypeScript가 제공하는 `Omit` 유틸리티 타입을 쓰거나 직접 Omit 도우미 타입을 만들면 됩니다.

```typescript
type MyOmit<F, S> = { [P in keyof F as P extends S ? never : P]: F[P] };
type EverythingFromTExceptK<T, K> = MyOmit<T, K>;
```

이제 `K`의 속성 중 `T`에 있는 것을 모두 추출해 선택적으로 만듭시다. [매핑된 타입](https://www.typescriptlang.org/docs/handbook/2/mapped-types.html)으로 할 수 있습니다.

```typescript
type OptionalProperties<T, K> = {
  [P in keyof T as P extends K ? P : never]?: T[P];
};
```

꽤 멋지죠? 풀이의 두 부분이 모두 준비되었으니 병합합시다.

```typescript
type PartialByKeys<T, K = keyof T> = OptionalProperties<T, K> &
  EverythingFromTExceptK<T, K>;
```

아직 문제가 해결된 것은 아닙니다. 생성된 타입을 자세히 보면 `PartialByKeys`가 `{...properties} & {...some other properties}`를 내놓는 것을 볼 수 있습니다. 최종 답을 얻으려면 두 타입을 하나의 타입으로 병합해야 합니다.

```typescript
type MyMerge<T> = { [P in keyof T]: T[P] };
type PartialByKeys<T, K = keyof T> = MyMerge<
  OptionalProperties<T, K> & EverythingFromTExceptK<T, K>
>;
```

## 참고

- [Mapped Types](https://www.typescriptlang.org/docs/handbook/2/mapped-types.html)
- [Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html)
