---
id: 4179
title: Flip
lang: ko
level: medium
tags: object-keys
origin: ghaiklor
---

## 챌린지

`just-flip-object`의 타입을 구현하세요. 예시:

```typescript
Flip<{ a: "x", b: "y", c: "z" }>; // {x: 'a', y: 'b', z: 'c'}
Flip<{ a: 1, b: 2, c: 3 }>; // {1: 'a', 2: 'b', 3: 'c'}
Flip<{ a: false, b: true }>; // {false: 'a', true: 'b'}
```

중첩 객체나 배열처럼 객체 키가 될 수 없는 값은 지원하지 않아도 됩니다

## 해답

기본 블록에서 시작해 같은 객체를 만들되, 값 대신 키 자체를 반환합시다.

```ts
type Flip<T> = { [P in keyof T]: P };
// {key: key, ...}
```

이제 [“as” 문법](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-1.html#key-remapping-in-mapped-types)을 사용해 생성된 타입의 키를 값으로 다시 매핑합시다:

```ts
type Flip<T> = {
  [P in keyof T as T[P] extends AllowedTypes ? T[P] : never]: P;
};
// {value: key, ...}
```

도우미 타입 `AllowedTypes`에는 객체의 키로 쓸 수 있는 모든 타입이 들어 있어야 합니다. 테스트 케이스를 보면 string, number, boolean을 키로 쓸 수 있습니다.

```ts
type AllowedTypes = string | number | boolean;
```

아직 모든 테스트를 통과하지는 못합니다. 객체의 키는 문자열 타입만 될 수 있기 때문입니다. 그래서 키를 문자열로 바꿔야 합니다.

```ts
type Flip<T> = {
  [P in keyof T as T[P] extends AllowedTypes ? `${T[P]}` : never]: P;
};
```

## 참고

- [Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html)
- [Key remapping in mapped types](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-1.html#key-remapping-in-mapped-types)
- [Mapped Types](https://www.typescriptlang.org/docs/handbook/2/mapped-types.html)
