---
id: 10
title: Tuple to Union
lang: ko
level: medium
tags: infer tuple union
origin: ghaiklor
---

## 챌린지

튜플 값으로 유니온 타입을 생성하는 제네릭 `TupleToUnion<T>`를 구현하세요.

예시:

```ts
type Arr = ['1', '2', '3']

type Test = TupleToUnion<Arr> // expected to be '1' | '2' | '3'
```

## 해답

배열의 모든 요소를 유니언으로 변환해야 합니다. 다행히 TypeScript의 타입 시스템에는 이미 [조회 타입](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-2-1.html#keyof-and-lookup-types)이 있습니다.

`T[number]` 구문을 쓰면 `T`의 모든 요소로 이루어진 유니언을 얻을 수 있습니다:

```ts
type TupleToUnion<T> = T[number];
```

하지만 “Type ‘number’ cannot be used to index type ‘T’”라는 오류가 납니다. `T`가 인덱스로 접근할 수 있는 배열이라고 컴파일러에 알려 주는 제약이 없기 때문입니다. `extends unknown[]`을 추가해 고칩시다:

```ts
type TupleToUnion<T extends unknown[]> = T[number];
```

## 참고

- [Lookup Types](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-2-1.html#keyof-and-lookup-types)
