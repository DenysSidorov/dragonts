---
id: 2852
title: OmitByType
lang: ko
level: medium
tags: object
origin: ghaiklor
---

## 챌린지

`T`에서 타입이 `U`에 할당될 수 없는 속성들을 고르세요.

예시

```typescript
type OmitBoolean = OmitByType<{
  name: string
  count: number
  isReadonly: boolean
  isEnable: boolean
}, boolean> // { name: string; count: number }
```

## 해답

문제의 예시에서 이미 매핑된 타입을 써야 한다는 힌트를 얻을 수 있습니다. 하나의 객체 타입에서 그 부분집합이 되는 다른 객체 타입을 만들어야 합니다.

구현해야 할 빈 타입에서 시작합니다:

```typescript
type OmitByType<T, U> = any;
```

목표는 부분집합을 만드는 것이니, 객체 전체를 복사하는 것부터 시작합시다. 매핑된 타입을 쓰는 고전적인 구현입니다:

```typescript
type OmitByType<T, U> = { [P in keyof T]: T[P] };
```

타입 매개변수 `T`의 모든 속성을 순회해, 우리가 만든 새 객체 타입에 넣고 있습니다. 이렇게 복사본을 얻습니다.

이제 일부 속성을 걸러 내야 합니다. 이를 위해 키 재매핑을 쓸 수 있습니다. 값의 타입이 주어진 타입과 일치하는지 확인해야 합니다:

```typescript
type OmitByType<T, U> = {
  [P in keyof T as T[P] extends U ? never : never]: T[P];
};
```

값의 타입이 타입 매개변수 `U`로 주어진 타입과 일치하면 `never` 타입을 반환해야 합니다. 그러면 그 속성은 새 객체에 포함되지 않습니다. 타입이 일치하지 않으면 속성을 그대로 반환해야 합니다:

```typescript
type OmitByType<T, U> = { [P in keyof T as T[P] extends U ? never : P]: T[P] };
```

## 참고

- [Generics](https://www.typescriptlang.org/docs/handbook/2/generics.html)
- [Mapped Types](https://www.typescriptlang.org/docs/handbook/2/mapped-types.html)
- [Key Remapping via as](https://www.typescriptlang.org/docs/handbook/2/mapped-types.html#key-remapping-via-as)
- [Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html)
