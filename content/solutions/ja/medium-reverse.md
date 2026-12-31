---
id: 3192
title: Reverse
lang: ja
level: medium
tags: tuple
origin: ghaiklor
---

## 課題

`Array.reverse` の型バージョンを実装してください

例:

```typescript
type a = Reverse<['a', 'b']> // ['b', 'a']
type b = Reverse<['a', 'b', 'c']> // ['c', 'b', 'a']
```

## 解答

タプルの反転は、見た目より簡単です。タプルの最後の要素を取り出し、別のタプルの先頭に置きます。この操作を再帰的に続けると、最終的に反転したタプルが得られます。

後で実装を埋めるために、最初の型から始めます:

```typescript
type Reverse<T> = any;
```

先ほど述べたとおり、タプルの最後の要素と残りを取得する必要があります。そのために、Conditional 型の中で推論を使います:

```typescript
type Reverse<T> = T extends [...infer H, infer T] ? never : never;
```

タプルの最初の部分にあるスプレッドに注目してください。この構文は「TypeScript さん、最後の要素を除いたタプル全体をください。そして最後の要素は型パラメータ `T` に割り当ててください」と言っています。タプルの最後の要素が得られたので、新しいタプルを作り、その中に `T` を置けます:

```typescript
type Reverse<T> = T extends [...infer H, infer T] ? [T] : never;
```

こうすると、最後の要素が先頭に来ます。しかし、タプルのほかの要素にも同じ操作を適用する必要があります。`Reverse` を再び再帰的に呼び出せば、簡単に実現できます:

```typescript
type Reverse<T> = T extends [...infer H, infer T] ? [T, Reverse<H>] : never;
```

しかし、`Reverse` を呼び出すと、タプルの中にタプルが入り、呼び出すほど深くなっていきます。これは望ましくありません。必要なのは平坦なタプルです。`Reverse` 型の結果にスプレッド演算子を適用すれば、平坦にできます:

```typescript
type Reverse<T> = T extends [...infer H, infer T] ? [T, ...Reverse<H>] : never;
```

型パラメータ `T` が、先頭と末尾のパターンに一致しない場合はどうでしょうか？ その場合は、スプレッドを壊さないように空のタプルを返します:

```typescript
type Reverse<T> = T extends [...infer H, infer T] ? [T, ...Reverse<H>] : [];
```

## 参考

- [Generics](https://www.typescriptlang.org/docs/handbook/2/generics.html)
- [Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html)
- [Inferring within Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html#inferring-within-conditional-types)
- [Recursive Conditional Types](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-1.html#recursive-conditional-types)
- [Variadic Tuple Types](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-0.html#variadic-tuple-types)
