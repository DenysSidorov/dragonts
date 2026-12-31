---
id: 3326
title: BEM Style String
lang: ja
level: medium
tags: template-literal union tuple
origin: ghaiklor
---

## 課題

Block、Element、Modifier 方法論（BEM）は、CSS のクラスの命名規則として広く使われています。

たとえば、ブロックのコンポーネントは `btn`、ブロックに依存する要素は `btn__price`、ブロックのスタイルを変える修飾子は `btn--big` や `btn__price--warning` と表します。

この 3 つのパラメータから文字列のユニオンを生成する `BEM<B, E, M>` を実装してください。`B` は文字列リテラル、`E` と `M` は文字列の配列（空の場合もあります）です。

## 解答

この課題では、規則に従って特定の文字列を組み立てます。従うべき規則は Block、Element、Modifier の 3 つです。解答全体を見やすくするため、3 つの別々の型に分けることを提案します。

最初の Block から始めます:

```typescript
type Block<B extends string> = any;
```

これはとても簡単で、入力の型パラメータからなる Template Literal 型を返すだけです:

```typescript
type Block<B extends string> = `${B}`;
```

次は Element です。要素の配列が空の場合があるので、Block のような単純な Template Literal 型にはなりません。配列が空でないかを確認し、空でなければ文字列を組み立てる必要があります。空の配列に `T[number]` でアクセスすると `never` 型が返ることを利用して、Conditional 型で確認できます:

```typescript
type Element<E extends string[]> = E[number] extends never ? never : never;
```

要素の配列が空の場合は、空のリテラル型を返すだけです（接頭辞 `__` の付いた文字列は必要ありません）:

```typescript
type Element<E extends string[]> = E[number] extends never ? `` : never;
```

配列が空でないとわかったら、接頭辞 `__` を加え、Template Literal 型で要素と組み合わせます:

```typescript
type Element<E extends string[]> = E[number] extends never
  ? ``
  : `__${E[number]}`;
```

最後の Modifier にも同じロジックを適用します。修飾子の配列が空なら、空のリテラル型を返します。そうでなければ、接頭辞を付けた修飾子のユニオンを返します:

```typescript
type Modifier<M extends string[]> = M[number] extends never
  ? ``
  : `--${M[number]}`;
```

あとは、この 3 つの型を最初の型の中で組み合わせるだけです:

```typescript
type BEM<
  B extends string,
  E extends string[],
  M extends string[],
> = `${Block<B>}${Element<E>}${Modifier<M>}`;
```

4 つの型をすべて含む解答の全体は次のとおりです:

```typescript
type Block<B extends string> = `${B}`;
type Element<E extends string[]> = E[number] extends never
  ? ``
  : `__${E[number]}`;
type Modifier<M extends string[]> = M[number] extends never
  ? ``
  : `--${M[number]}`;
type BEM<
  B extends string,
  E extends string[],
  M extends string[],
> = `${Block<B>}${Element<E>}${Modifier<M>}`;
```

## 参考

- [Generics](https://www.typescriptlang.org/docs/handbook/2/generics.html)
- [Generic Constraints](https://www.typescriptlang.org/docs/handbook/2/generics.html#generic-constraints)
- [Template Literal Types](https://www.typescriptlang.org/docs/handbook/2/template-literal-types.html)
- [Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html)
