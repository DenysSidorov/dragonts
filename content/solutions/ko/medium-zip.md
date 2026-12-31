---
id: 4471
title: Zip
lang: ko
level: medium
tags: tuple
origin: ghaiklor
---

## 챌린지

이 문제에서는 타입 `Zip<T, U>`를 구현해야 합니다. T와 U는 `Tuple`이어야 합니다

```ts
type exp = Zip<[1, 2], [true, false]> // expected to be [[1, true], [2, false]]
```

## 해답

풀이를 구현하는 데 쓸 초기 타입을 선언하는 것부터 시작합시다. 타입 매개변수 `T`는 zip할 첫 번째 튜플을, `U`는 두 번째 튜플을 받습니다:

```typescript
type Zip<T, U> = any;
```

구현에 들어가기 전에 여기서 zip이 무슨 뜻인지 예를 들어 보겠습니다. 튜플 `[1, 2]`와 튜플 `[true, false]`가 있으면 각 튜플의 첫 요소를 새 튜플 `[1, true]`로 묶어야 합니다. 그다음 두 번째 요소도 똑같이 `[2, false]`로 묶습니다. 마지막으로 이 튜플들을 다른 튜플에 넣습니다. `[[1, true], [2, false]]`가 됩니다. 이것이 zip의 의미입니다.

보시다시피 튜플의 첫 요소를 얻을 수 있어야 합니다. 추론을 쓰면 됩니다! 첫 번째 튜플 `T`에서 항목(`TI`)과 꼬리(`TT`)를 추론합니다:

```typescript
type Zip<T, U> = T extends [infer TI, ...infer TT] ? never : never;
```

아직 고려하지 않은 튜플이 하나 더 있습니다. 다른 튜플 `U`에도 똑같이 항목(`UI`)과 꼬리(`UT`)를 추론합니다:

```typescript
type Zip<T, U> = T extends [infer TI, ...infer TT]
  ? U extends [infer UI, ...infer UT]
    ? never
    : never
  : never;
```

두 튜플 모두 항목과 꼬리가 있으면 함께 묶을 수 있습니다. `TI`와 `UI`로 이루어진 튜플을 반환합니다:

```typescript
type Zip<T, U> = T extends [infer TI, ...infer TT]
  ? U extends [infer UI, ...infer UT]
    ? [TI, UI]
    : never
  : never;
```

문제는 다른 항목을 처리하지 않는다는 것입니다. 튜플 하나만 얻고 끝납니다. 이를 해결하려면 `Zip`을 다시 호출하면서 꼬리들을 전달하면 됩니다. 튜플의 튜플이 필요하다는 것도 잊지 말고 대괄호로 한 번 더 감쌉니다:

```typescript
type Zip<T, U> = T extends [infer TI, ...infer TT]
  ? U extends [infer UI, ...infer UT]
    ? [[TI, UI], Zip<TT, UT>]
    : never
  : never;
```

꼬리가 없어질 때까지 재귀적으로 묶는 것은 좋습니다. 하지만 `Zip` 타입을 쓰면 결국 튜플의 튜플을 얻게 되고, 그것이 우리의 튜플의 튜플 안에 들어갑니다. 이는 필요 없습니다. 풀어야 하므로 `Zip`을 호출할 때 가변 튜플 타입을 써서 튜플을 펼칩니다:

```typescript
type Zip<T, U> = T extends [infer TI, ...infer TT]
  ? U extends [infer UI, ...infer UT]
    ? [[TI, UI], ...Zip<TT, UT>]
    : never
  : never;
```

마지막 질문은 꼬리가 더 없을 때 어떻게 하느냐입니다. `never` 타입 대신 빈 튜플을 반환하면 됩니다. 그러면 스프레드가 튜플에 아무것도 더하지 않습니다.

```typescript
type Zip<T, U> = T extends [infer TI, ...infer TT]
  ? U extends [infer UI, ...infer UT]
    ? [[TI, UI], ...Zip<TT, UT>]
    : []
  : [];
```

## 참고

- [Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html)
- [Inferring within Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html#inferring-within-conditional-types)
- [Variadic Tuple Types](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-0.html#variadic-tuple-types)
