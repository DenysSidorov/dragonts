---
id: 8640
title: Number Range
lang: ko
level: medium
tags: union number
origin: ghaiklor
---

## 챌린지

숫자의 범위를 제한하고 싶을 때가 있습니다... 예를 들면 다음과 같습니다.

```ts
type result = NumberRange<2 , 9> //  | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 
```

## 해답

저는 산술과 관련된 문제를 좋아하면서도 싫어합니다. 어렵고 우회 방법에 기대기 때문입니다. 어려워서 좋고, 우회 방법에 기대서 싫습니다.

어쨌든 숫자부터 시작합시다. 특정한 숫자들의 유니언을 얻어야 합니다. 숫자의 유니언을 얻으려면 조회 타입을 쓰면 됩니다. 예를 들어 0-5 범위의 튜플이 있고 `number` 타입으로 조회하면 유니언을 얻습니다:

```typescript
type R0 = [0, 1, 2, 3, 4, 5][number];
// R0 is 0 | 1 | 2 | 3 | 4 | 5
```

즉 필요한 숫자가 담긴 튜플이 있으면 문제를 풀 수 있습니다. 어떻게 만들까요?

특정 길이의 튜플을 만드는 것부터 시작할 수 있습니다. 튜플을 만드는 타입을 `Tuple`이라고 부릅시다. 이 타입에는 튜플의 길이를 지정하는 타입 매개변수 `L` 하나가 있습니다:

```typescript
type Tuple<L extends number> = any;
```

예를 들어 길이가 2인 튜플을 만들고 싶다면 타입 매개변수 `L`은 2가 됩니다. 이것을 무엇과 비교해야 할까요?

튜플이 있으면 조회 타입으로 `length` 속성을 얻을 수 있습니다. 튜플의 길이가 숫자로 반환됩니다. 튜플의 길이가 타입 매개변수 `L`과 같으면 원하는 튜플을 얻은 것입니다:

```typescript
type Tuple<L extends number> = A["length"] extends L ? never : never;
```

타입 매개변수 `A`가 정의되지 않았다는 컴파일 오류를 고치기 위해, 정의에 타입 매개변수 `A`(누적기)를 추가하고 기본값을 빈 튜플로 합시다:

```typescript
type Tuple<L extends number, A extends never[] = []> = A["length"] extends L
  ? never
  : never;
```

누적기의 길이가 0이고 필요한 길이가 2이면 조건을 통과하지 못합니다. 이때는 누적기의 길이가 필요한 길이와 같아질 때까지 누적기에 요소를 넣으며 자기 자신을 재귀 호출합니다:

```typescript
type Tuple<L extends number, A extends never[] = []> = A["length"] extends L
  ? never
  : Tuple<L, [...A, never]>;
```

누적기가 필요한 길이가 되면 조건부 타입을 통과하고 그것을 반환할 수 있습니다:

```typescript
type Tuple<L extends number, A extends never[] = []> = A["length"] extends L
  ? A
  : Tuple<L, [...A, never]>;
```

사용법은 아주 간단합니다. 예를 들어 튜플의 길이로 5를 전달하면 never 5개를 얻습니다:

```typescript
type R0 = Tuple<5>;
// R0 is [never, never, never, never, never]
```

필요한 길이만큼 `never` 타입으로 채운 튜플을 만드는 타입이 생겼습니다. 이제 문제로 돌아갑시다.

범위의 최솟값과 최댓값을 지정하는 하한(L)과 상한(H) 매개변수가 있습니다:

```typescript
type NumberRange<L, H> = any;
```

`never`로 채운 길이 `L`의 튜플을 만들면 0-L 범위를 얻습니다. 이를 다른 누적기 `A`의 기본값으로 둡니다:

```typescript
type NumberRange<
  L extends number,
  H extends number,
  A extends number[] = Tuple<L>,
> = any;
```

이제 `L` 위치에 있으니, 나중에 유니언에 쓸 실제 숫자로 튜플을 채우기 시작해야 합니다. 튜플의 값은 인덱스와 같으므로 `length` 속성을 값으로 쓰면 됩니다:

```typescript
type NumberRange<
  L extends number,
  H extends number,
  A extends number[] = Tuple<L>,
> = [...A, A["length"]];
```

`L`까지는 `never`가 있고, 이제 `L`부터 실제 숫자를 얻습니다. `H` 위치에 도달할 때까지 재귀적으로 반복해야 합니다. 그래서 누적기의 길이가 `H`와 같은지 확인하고, 아니면 재귀합니다:

```typescript
type NumberRange<
  L extends number,
  H extends number,
  A extends number[] = Tuple<L>,
> = A["length"] extends H ? never : NumberRange<L, H, [...A, A["length"]]>;
```

이제 `L` 위치까지는 `never` 타입이고 `H` 위치까지는 실제 숫자인 튜플이 있습니다. 남은 일은 길이가 `H`와 같을 때 만들어진 누적기를 반환하는 것입니다:

```typescript
type NumberRange<
  L extends number,
  H extends number,
  A extends number[] = Tuple<L>,
> = A["length"] extends H ? A : NumberRange<L, H, [...A, A["length"]]>;
```

하지만 누적기에는 마지막 항목이 들어 있지 않습니다. 그래서 `length` 값도 튜플에 추가합니다:

```typescript
type NumberRange<
  L extends number,
  H extends number,
  A extends number[] = Tuple<L>,
> = A["length"] extends H
  ? [...A, A["length"]]
  : NumberRange<L, H, [...A, A["length"]]>;
```

이제 필요한 튜플이 생겼습니다. `0`부터 `L`까지는 `never` 타입이고 `L`부터 `H`까지는 숫자입니다. `never` 타입은 유니언에서 무시되므로 신경 쓰지 않아도 됩니다. `number` 타입으로 조회해 유니언을 얻기만 하면 됩니다:

```typescript
type NumberRange<
  L extends number,
  H extends number,
  A extends number[] = Tuple<L>,
> = A["length"] extends H
  ? [...A, A["length"]][number]
  : NumberRange<L, H, [...A, A["length"]]>;
```

`Tuple` 타입을 포함한 전체 풀이입니다:

```typescript
type Tuple<L extends number, A extends never[] = []> = A["length"] extends L
  ? A
  : Tuple<L, [...A, never]>;

type NumberRange<
  L extends number,
  H extends number,
  A extends number[] = Tuple<L>,
> = A["length"] extends H
  ? [...A, A["length"]][number]
  : NumberRange<L, H, [...A, A["length"]]>;
```

처음에는 모두 이해하기 어렵다는 것을 압니다. 천천히 여러 번 읽고 코드를 따라가 보면 금방 이해될 것입니다.

## 참고

- [Generics](https://www.typescriptlang.org/docs/handbook/2/generics.html)
- [Generic Constraints](https://www.typescriptlang.org/docs/handbook/2/generics.html#generic-constraints)
- [Indexed Access Types](https://www.typescriptlang.org/docs/handbook/2/indexed-access-types.html)
- [Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html)
- [Variadic Tuple Types](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-0.html#variadic-tuple-types)
- [Recursive Conditional Types](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-1.html#recursive-conditional-types)
