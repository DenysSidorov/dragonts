---
id: 25170
title: Replace First
lang: ko
level: medium
tags: infer array
origin: ghaiklor
---

## 챌린지

튜플 T에서 처음 나오는 S를 R로 바꾸는 타입 ReplaceFirst<T, S, R>을 구현하세요. T에 S가 없으면 결과는 T여야 합니다.

## 해답

흥미로운 문제입니다. 단계별로 설명해 보겠습니다.

먼저 `T`를 나누어 리스트의 첫 항목과 나머지를 추론하고, 첫 항목이 바꾸려는 `S`를 `extends`하는지 확인합니다. 찾는 요소가 리스트 맨 앞에 있으면 그것을 `First`라고 부르고 `[First, ...Rest]`를 반환합니다.

```typescript
type ReplaceFirst<T extends readonly unknown[], S, R> =
  T extends [infer FI, ...infer Rest] ?
     FI extends S ? [R, ...Rest] : T
```

이 풀이는 맨 앞의 일치 항목을 바꿉니다. 하지만 찾는 요소가 중간이나 끝에 있다면 어떨까요? 모든 요소를 재귀적으로 순회해야 합니다. 맨 앞에서 요소를 찾지 못하면 다른 분기로 가서 재귀 호출을 하고, `ReplaceFirst`에 `Rest, S, R`을 전달해 일치하는 요소를 찾을 때까지 하나씩 확인합니다.

```typescript
type ReplaceFirst<T extends readonly unknown[], S, R> = T extends [
  infer FI,
  ...infer Rest,
]
  ? FI extends S
    ? [R, ...Rest]
    : [FI, ...ReplaceFirst<Rest, S, R>]
  : T;
```

## 참고

- [Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html)
- [Type inference in conditional types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html#inferring-within-conditional-types)
- [Recursive Conditional Types](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-1.html#recursive-conditional-types)
