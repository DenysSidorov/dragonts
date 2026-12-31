---
id: 4803
title: Trim Right
lang: ja
level: medium
tags: template-literal
origin: ghaiklor
---

## 課題

正確な文字列型を受け取り、末尾の空白を取り除いた新しい文字列を返す `TrimRight<T>` を実装してください。

例:

```ts
type Trimmed = TrimRight<'   Hello World    '> // expected to be '   Hello World'
```

## 解答

この課題は、[Trim](./medium-trim.md) や [Trim Left](./medium-trimleft.md) と実質的に同じです。ただし今回は、右側の空白を取り除く必要があります。

いつものように、実装すべき空の型から始めます:

```typescript
type TrimRight<S extends string> = any;
```

では、文字列が空白で終わるかどうかを、どうやって確認すればよいでしょうか？ 入力の文字列リテラル型の末尾に空白を加えた Conditional 型を使えます:

```typescript
type TrimRight<S extends string> = S extends `${infer T} ` ? never : never;
```

`infer T` の部分に注目してください。文字列が本当に空白で終わっているなら、空白を除いた部分を取得する必要があります。そこで、空白を除いた文字列の部分を型パラメータ `T` に推論します。

右側の空白を除いた文字列が得られたので、それを返せます:

```typescript
type TrimRight<S extends string> = S extends `${infer T} ` ? T : never;
```

しかし、これでは空白が 1 つの場合しか解決できません。もっと多い場合はどうでしょうか？ それに対応するには、なくなるまで取り除き続ける必要があります。同じ型を再帰的に呼び出せば、簡単に実現できます:

```typescript
type TrimRight<S extends string> = S extends `${infer T} `
  ? TrimRight<T>
  : never;
```

これで、この型は空白がなくなるまで 1 つずつ再帰的に取り除きます。空白がなくなると、Conditional 型は一致せず、偽の分岐に入ります。この段階では空白がないので、入力の文字列をそのまま返せます:

```typescript
type TrimRight<S extends string> = S extends `${infer T} ` ? TrimRight<T> : S;
```

これで解けたと思ったのですが、テストケースを見ると、いくつか失敗しています。タブと改行の文字を扱っていないからです。そこで、扱う文字の一覧を `Whitespace` という別の型に移しましょう:

```typescript
type Whitespace = " " | "\n" | "\t";
```

あとは、直接書いた文字をこの型に置き換えるだけです:

```typescript
type TrimRight<S extends string> = S extends `${infer T}${Whitespace}`
  ? TrimRight<T>
  : S;
```

2 つの型を含む解答の全体は次のとおりです:

```typescript
type Whitespace = " " | "\n" | "\t";
type TrimRight<S extends string> = S extends `${infer T}${Whitespace}`
  ? TrimRight<T>
  : S;
```

## 参考

- [Union Types](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html#union-types)
- [Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html)
- [Type inference in conditional types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html#inferring-within-conditional-types)
- [Recursive conditional types](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-1.html#recursive-conditional-types)
- [Template Literal Types](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-1.html#template-literal-types)
