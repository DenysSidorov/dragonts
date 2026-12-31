---
id: 62
title: Type Lookup
lang: ko
level: medium
tags: union map
origin: ghaiklor
---

## 챌린지

때때로 유니온 타입의 특정 속성을 기준으로 조회할 수도 있습니다.

이 챌린지에서는 유니온 타입 `Cat | Dog`에서 공통으로 사용하는 `type` 필드를 기준으로 해당하는 타입을 얻고자 합니다. 다시 말해서, 다음 예시에서는 `LookUp<Cat | Dog, 'dog'>`으로 `Dog` 타입을, `LookUp<Cat | Dog, 'cat'>`으로 `Cat` 타입을 얻을 수 있습니다.

```ts
interface Cat {
  type: 'cat'
  breeds: 'Abyssinian' | 'Shorthair' | 'Curl' | 'Bengal'
}

interface Dog {
  type: 'dog'
  breeds: 'Hound' | 'Brittany' | 'Bulldog' | 'Boxer'
  color: 'brown' | 'white' | 'black'
}

type MyDogType = LookUp<Cat | Dog, 'dog'> // 기대되는 결과는 `Dog`입니다.
```

## 해답

처음에는 설명할 것이 많은 거대한 풀이가 될 줄 알았는데, 알고 보니 특별한 것은 없었습니다.

우리는 TypeScript의 [조건부 타입](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-2-8.html#conditional-types)을 알고 있고, 이것으로 타입이 특정 형태에 할당될 수 있는지 확인할 수 있다는 것도 알고 있습니다.

그럼 `U`가 `{ type: T }`에 할당될 수 있는지 확인합시다:

```ts
type LookUp<U, T> = U extends { type: T } ? U : never;
```

참고로 TypeScript의 조건부 타입은 [분배적](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-2-8.html#distributive-conditional-types)입니다. 그래서 유니언의 각 항목이 조건에 따라 검사됩니다.

## 참고

- [Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html)
- [Distributive Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html#distributive-conditional-types)
