---
id: 4260
title: AllCombinations
lang: ko
level: medium
tags: union
origin: ghaiklor
---

## 챌린지

`S`의 문자를 각각 최대 한 번씩 사용하는 문자열의 모든 조합을 반환하는 타입 `AllCombinations<S>`를 구현하세요.

예시:

```ts
type AllCombinations_ABC = AllCombinations<'ABC'>;
// should be '' | 'A' | 'B' | 'C' | 'AB' | 'AC' | 'BA' | 'BC' | 'CA' | 'CB' | 'ABC' | 'ACB' | 'BAC' | 'BCA' | 'CAB' | 'CBA'
```

## 해답

이 문제를 푸는 데 시간이 좀 걸렸고 다른 사람들의 힌트도 필요했습니다. 몇몇 부분은 꽤 어렵습니다. 최대한 단계적으로 설명해 보겠지만 모든 것이 잘 설명된다고 보장할 수는 없습니다. 죄송합니다. 댓글로 자유롭게 토론하고 여러분의 설명과 풀이도 제안해 주세요. 감사합니다!

문자의 조합을 만들어야 합니다. 먼저 떠오르는 것은 문자의 유니언을 써서 매핑된 타입에서 순회하는 것입니다. 문자열에서 문자의 유니언을 얻는 방법은 다른 풀이인 [StringToUnion](./medium-string-to-union.md)에서 볼 수 있습니다. 여기서는 자세히 다루지 않겠습니다. 잘 모르겠다면 [StringToUnion](./medium-string-to-union.md)의 풀이를 살펴보세요.

문자열에서 문자의 유니언을 얻는 타입은 다음과 같습니다:

```typescript
type StringToUnion<S> = S extends `${infer C}${infer R}`
  ? C | StringToUnion<R>
  : never;

type R0 = StringToUnion<"ABCD">;
// type R0 = "A" | "B" | "C" | "D"
```

간단히 말해 문자열을 첫 문자와 나머지로 나눕니다. 첫 문자는 유니언의 항목이 되고, 나머지는 재귀적으로 같은 타입에 들어갑니다. 그러면 바로 우리에게 필요한 문자의 유니언을 얻습니다.

문자의 유니언이 있으면 순회하기가 더 쉽습니다. 구현해야 할 빈 타입에서 시작합시다:

```typescript
type AllCombinations<S> = any;
```

여기서 타입 매개변수 `S`에는 처리할 문자열이 있습니다. 문자의 유니언을 담을 타입 매개변수를 하나 더 추가하고 `U`라고 부릅시다:

```typescript
type AllCombinations<S, U = StringToUnion<S>> = any;
```

이제 `S`에 문자열을 넣어 타입을 호출하면 타입 매개변수 `U`는 `S`의 문자로 이루어진 유니언으로 채워집니다. 실제로 확인해 봅시다:

```typescript
type R0 = AllCombinations<"ABCD">;
// type S = 'ABCD'
// type U = 'A' | 'B' | 'C' | 'D'
```

조합을 만들려면 유니언에서 문자 하나를 꺼내 다른 조합들을 붙여야 합니다. 남은 문자가 없을 때까지 계속합니다. 그래서 유니언이 비어 있는지 확인하는 조건부 타입에서 시작합니다. `StringToUnion` 타입은 문자가 없으면 `never` 타입을 반환한다는 것을 기억하세요. 그러니 여기서는 사실상 `never` 타입인지 확인하는 것입니다:

```typescript
type AllCombinations<S, U = StringToUnion<S>> = U extends never ? never : never;
```

유니언이 비어 있으면 남은 문자가 없다는 뜻이므로 빈 문자열을 반환하면 됩니다:

```typescript
type AllCombinations<S, U = StringToUnion<S>> = U extends never ? "" : never;
```

그렇지 않으면 유니언에서 문자 하나와 나머지 문자들을 꺼내야 합니다. 분배되는 매핑된 타입으로 간단히 할 수 있습니다. 하지만 한꺼번에 너무 많아지지 않도록, 일단 문자를 그대로 반환하는 매핑된 타입을 추가합시다:

```typescript
type AllCombinations<S, U = StringToUnion<S>> = U extends never
  ? ""
  : { [C in U]: C };
```

이 타입으로 키와 값이 모두 문자열의 문자인 객체 타입을 얻습니다. 예를 들면 다음과 같습니다:

```typescript
type R0 = AllCombinations<"ABCD">;
// type R0 = { A: "A"; } | { B: "B"; } | { C: "C"; } | { D: "D"; }
```

컴파일러가 “Type 'U' is not assignable to type 'string | number | symbol'”이라고 불평합니다. 타입 매개변수 `U`에 제네릭 제약을 추가하면 고칠 수 있습니다:

```typescript
type AllCombinations<S, U extends string = StringToUnion<S>> = U extends never
  ? ""
  : { [C in U]: C };
```

각 문자에 해당하는 속성이 생겼으니, 이제 문자 하나를 조합으로 바꿀 수 있습니다. 값이 `C`인 대신, `C`로 시작하고 다른 조합이 뒤따르는 문자열이어야 합니다:

```typescript
type AllCombinations<S, U extends string = StringToUnion<S>> = U extends never
  ? ""
  : { [C in U]: `${C}${AllCombinations<never, never>}` };
```

그런데 `AllCombinations` 타입을 재귀 호출할 때 매개변수로 `never` 타입 두 개를 넣었습니다. 그 자리에 무엇을 넣어야 할지 생각해 봅시다.

첫 번째 타입 매개변수 `S`는 입력 문자열로 쓰이는데, 이미 문자의 유니언이 있으므로 이 단계에서는 중요하지 않습니다. 두 번째 타입 매개변수는 처리할 문자들입니다. 그중 하나(`C`)는 이미 제자리에 있으므로 그것을 뺀 나머지를 전달해야 합니다. 그래서 유니언에서 `C`를 제외합니다:

```typescript
type AllCombinations<S, U extends string = StringToUnion<S>> = U extends never
  ? ""
  : { [C in U]: `${C}${AllCombinations<never, Exclude<U, C>>}` };
```

`U`는 유니언이므로 `never` 타입과 비교할 때 조건부 타입이 분배되지 않게 해야 합니다. 이를 위해 대괄호로 감쌉니다. 그러지 않으면 타입이 `never`인지 확인할 수 없습니다. 이에 관해서는 다른 풀이 [IsNever](./medium-isnever.md)에서 더 읽어 볼 수 있습니다.

```typescript
type AllCombinations<S, U extends string = StringToUnion<S>> = [U] extends [
  never,
]
  ? ""
  : { [C in U]: `${C}${AllCombinations<never, Exclude<U, C>>}` };
```

이제 문자의 조합이 객체 형태로 있습니다. 다시 유니언으로 바꾸려면 객체 타입에 인덱스 접근 타입을 써서 `U`의 키에 있는 모든 것을 얻으면 됩니다:

```typescript
type AllCombinations<S, U extends string = StringToUnion<S>> = [U] extends [
  never,
]
  ? ""
  : { [C in U]: `${C}${AllCombinations<never, Exclude<U, C>>}` }[U];
```

이렇게 하면 키와 값 형태의 객체가 아니라 객체의 모든 값으로 이루어진 유니언, 즉 우리가 원하는 조합을 얻습니다.

퍼즐의 마지막 조각은 유니언에 빈 문자열을 더하는 것입니다:

```typescript
type AllCombinations<S, U extends string = StringToUnion<S>> = [U] extends [
  never,
]
  ? ""
  : "" | { [C in U]: `${C}${AllCombinations<never, Exclude<U, C>>}` }[U];
```

두 타입으로 이루어진 전체 풀이는 다음과 같습니다:

```typescript
type StringToUnion<S> = S extends `${infer C}${infer R}`
  ? C | StringToUnion<R>
  : never;

type AllCombinations<S, U extends string = StringToUnion<S>> = [U] extends [
  never,
]
  ? ""
  : "" | { [C in U]: `${C}${AllCombinations<never, Exclude<U, C>>}` }[U];
```

## 참고

- [Generics](https://www.typescriptlang.org/docs/handbook/2/generics.html)
- [Generic Constraints](https://www.typescriptlang.org/docs/handbook/2/generics.html#generic-constraints)
- [Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html)
- [Inferring within Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html#inferring-within-conditional-types)
- [Distributive Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html#distributive-conditional-types)
- [Template Literal Types](https://www.typescriptlang.org/docs/handbook/2/template-literal-types.html)
- [Union Types](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html#union-types)
- [Mapped Types](https://www.typescriptlang.org/docs/handbook/2/mapped-types.html)
