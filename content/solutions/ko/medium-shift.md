---
id: 3062
title: Shift
lang: ko
level: medium
tags: array
origin: ghaiklor
---

## 챌린지

`Array.shift`의 타입 버전을 구현하세요

예시

```typescript
type Result = Shift<[3, 2, 1]> // [2, 1]
```

## 해답

튜플 조작에 초점을 맞춘 또 하나의 문제입니다. 이번에는 튜플 맨 앞의 요소와 “나머지” 부분인 꼬리를 나눠야 합니다. 초기 타입에서 시작합니다:

```typescript
type Shift<T> = any;
```

튜플의 첫 요소와 나머지를 얻으려면 조건부 타입 안에서 추론을 사용할 수 있습니다:

```typescript
type Shift<T> = T extends [infer _, ...infer T] ? never : never;
```

첫 요소는 신경 쓰지 않으므로 이름을 `_`로 했습니다. 중요한 것은 튜플의 나머지이며, 이것이 바로 첫 요소를 뺀 튜플입니다. 그래서 조건부 타입의 참 분기에서 그것을 반환합니다:

```typescript
type Shift<T> = T extends [infer _, ...infer T] ? T : never;
```

타입 매개변수 `T`가 머리와 꼬리 패턴에 맞지 않으면 뺄 것이 없으므로 빈 튜플을 반환합니다:

```typescript
type Shift<T> = T extends [infer _, ...infer T] ? T : [];
```

## 참고

- [Generics](https://www.typescriptlang.org/docs/handbook/2/generics.html)
- [Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html)
- [Inferring within Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html#inferring-within-conditional-types)
- [Variadic Tuple Types](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-0.html#variadic-tuple-types)
