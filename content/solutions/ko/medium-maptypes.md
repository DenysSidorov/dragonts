---
id: 5821
title: MapTypes
lang: ko
level: medium
tags: map object utils
origin: ghaiklor
---

## 챌린지

객체 T의 타입들을, 다음 구조를 가진 타입 R이 정의하는 다른 타입으로 변환하는 `MapTypes<T, R>`을 구현하세요

```ts
type StringToNumber = {
  mapFrom: string; // value of key which value is string
  mapTo: number; // will be transformed for number
}
```

### 예시:

```ts
type StringToNumber = { mapFrom: string; mapTo: number;}
MapTypes<{iWillBeANumberOneDay: string}, StringToNumber> // gives { iWillBeANumberOneDay: number; }
```

사용자가 타입의 유니언을 제공할 수 있다는 점에 유의하세요:

```ts
type StringToNumber = { mapFrom: string; mapTo: number;}
type StringToDate = { mapFrom: string; mapTo: Date;}
MapTypes<{iWillBeNumberOrDate: string}, StringToDate | StringToNumber> // gives { iWillBeNumberOrDate: number | Date; }
```

해당 타입이 매핑에 없으면 그대로 두세요:

```ts
type StringToNumber = { mapFrom: string; mapTo: number;}
MapTypes<{iWillBeANumberOneDay: string, iWillStayTheSame: Function}, StringToNumber> // // gives { iWillBeANumberOneDay: number, iWillStayTheSame: Function }
```

## 해답

이 문제에는 객체 타입이 나오니 매핑된 타입이 해결해 줄 것입니다! 객체를 순회하면서 값의 타입을 다른 타입으로 매핑해야 합니다.

구현해야 할 빈 타입에서 시작합시다:

```typescript
type MapTypes<T, R> = any;
```

타입 매개변수 `T`에는 매핑할 객체 타입이, `R`에는 매핑 정보가 있습니다. 매핑 인터페이스를 타입 매개변수 `R`의 제네릭 제약으로 정의합시다:

```typescript
type MapTypes<T, R extends { mapFrom: unknown; mapTo: unknown }> = any;
```

실제로 매핑하기 전에, 입력 타입 `T`를 복사하는 단순한 매핑된 타입에서 시작합시다:

```typescript
type MapTypes<T, R extends { mapFrom: unknown; mapTo: unknown }> = {
  [P in keyof T]: T[P];
};
```

객체 타입을 “복사”하는 타입이 있으니 매핑을 추가할 수 있습니다. 먼저 문제의 설명대로 값의 타입이 `mapFrom`의 타입과 일치하는지 확인합시다:

```typescript
type MapTypes<T, R extends { mapFrom: unknown; mapTo: unknown }> = {
  [P in keyof T]: T[P] extends R["mapFrom"] ? never : never;
};
```

일치하면 값의 타입을 `mapTo`의 타입으로 바꿔야 합니다:

```typescript
type MapTypes<T, R extends { mapFrom: unknown; mapTo: unknown }> = {
  [P in keyof T]: T[P] extends R["mapFrom"] ? R["mapTo"] : never;
};
```

일치하지 않으면 설명대로 값의 타입을 매핑하지 않고 그대로 반환해야 합니다:

```typescript
type MapTypes<T, R extends { mapFrom: unknown; mapTo: unknown }> = {
  [P in keyof T]: T[P] extends R["mapFrom"] ? R["mapTo"] : T[P];
};
```

이 시점에서 유니언과 관련된 하나를 뺀 모든 테스트를 통과합니다. 문제 설명에는 매핑을 객체의 유니언으로 지정할 수 있다고 되어 있습니다.

따라서 매핑 자체도 순회해야 합니다. 이를 위해 `R['mapTo']`를 조건부 타입으로 바꾸는 것부터 시작할 수 있습니다. TypeScript의 조건부 타입은 분배적이어서 유니언의 각 항목을 순회합니다. 다만 이는 조건부 타입의 맨 앞에 있는 타입에만 적용됩니다. 그래서 타입 매개변수 `R`로 시작해 값의 타입과 일치하는지 확인합니다:

```typescript
type MapTypes<T, R extends { mapFrom: unknown; mapTo: unknown }> = {
  [P in keyof T]: T[P] extends R["mapFrom"]
    ? R extends { mapFrom: T[P] }
      ? never
      : never
    : T[P];
};
```

분배 조건부 타입이 `R`을 순회하다가 값의 타입 `T[P]`와 일치하는 것이 있으면 그 매핑을 반환합니다:

```typescript
type MapTypes<T, R extends { mapFrom: unknown; mapTo: unknown }> = {
  [P in keyof T]: T[P] extends R["mapFrom"]
    ? R extends { mapFrom: T[P] }
      ? R["mapTo"]
      : never
    : T[P];
};
```

## 참고

- [Generics](https://www.typescriptlang.org/docs/handbook/2/generics.html)
- [Generic Constraints](https://www.typescriptlang.org/docs/handbook/2/generics.html#generic-constraints)
- [Mapped Types](https://www.typescriptlang.org/docs/handbook/2/mapped-types.html)
- [Indexed Access Types](https://www.typescriptlang.org/docs/handbook/2/indexed-access-types.html)
- [Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html)
