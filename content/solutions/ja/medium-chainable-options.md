---
id: 12
title: Chainable Options
lang: ja
level: medium
tags: application
origin: ghaiklor
---

## 課題

JavaScript では、チェイン可能なオプションがよく使われます。しかし、TypeScript に切り替えたとき、正しく型を付けることができますか？

この課題では、オブジェクトでもクラスでも何でもいいので、 `option(key, value)` と `get()` の 2 つの関数を提供する型を定義してください。`option` では、与えられたキーと値を使って現在の config の型を拡張できます。最終的な結果は `get` で取得することにしましょう。

例えば

```ts
declare const config: Chainable

const result = config
  .option('foo', 123)
  .option('name', 'type-challenges')
  .option('bar', { value: 'Hello World' })
  .get()

// expect the type of result to be:
interface Result {
  foo: number
  name: string
  bar: {
    value: string
  }
}
```

この問題を解くために js/ts のロジックを書く必要はありません。型レベルのロジックだけを書いてください。

`key` は `string` のみを受け付け、`value` は任意の型を受け付けると仮定しても構いません。同じ `key` が 2 回渡されることはありません。

## 解答

実世界でも実用的な、とても面白い課題です。私自身、さまざまな Builder パターンを実装するときによく使ってきました。

作者は何を求めているのでしょうか？ `option(key, value)` と `get()` という 2 つのメソッドを実装する必要があります。`option(key, value)` を呼び出すたびに、`key` と `value` の型情報をどこかに蓄積しなければなりません。蓄積は `get()` メソッドが呼び出されるまで続き、`get()` は蓄積された型情報をオブジェクト型として返します。

作者が用意したインターフェースから始めましょう:

```ts
type Chainable = {
  option(key: string, value: any): any;
  get(): any;
};
```

型情報を蓄積する前に、まずそれを取得する必要があります。そこで、`key` の `string` と `value` の `any` を型パラメータに置き換え、TypeScript が型を推論して型パラメータに割り当てられるようにします:

```ts
type Chainable = {
  option<K, V>(key: K, value: V): any;
  get(): any;
};
```

いいですね！ これで `key` と `value` の型情報が得られました。TypeScript は `key` を文字列リテラル型として、`value` を一般的な型として推論します。たとえば `option(‘foo’, 123)` を呼び出すと、型は `key = ‘foo’`、`value = number` になります。

情報は手に入りましたが、どこに保存すればよいでしょうか？ 複数のメソッド呼び出しをまたいで状態が保たれる場所でなければなりません。ここでは、`Chainable` 型そのものしかありません！

`Chainable` 型に新しい型パラメータ `O` を追加しましょう。デフォルトが空のオブジェクトであることを忘れないでください:

```ts
type Chainable<O = {}> = {
  option<K, V>(key: K, value: V): any;
  get(): any;
};
```

ここからがいちばん面白いところです。注目してください！ `option(key, value)` が `Chainable` 型自体を返すようにします（呼び出しを連鎖できるようにしたいからですね）。ただし、型情報は型パラメータに蓄積します。[交差型](https://www.typescriptlang.org/docs/handbook/2/objects.html#intersection-types)を使って、蓄積先に新しい型を加えましょう:

```ts
type Chainable<O = {}> = {
  option<K, V>(key: K, value: V): Chainable<O & { [P in K]: V }>;
  get(): any;
};
```

あと少しです。「Type ‘K’ is not assignable to type ‘string | number | symbol’.」というコンパイルエラーが出ています。型パラメータ `K` が `string` であることを示す制約がないからです:

```ts
type Chainable<O = {}> = {
  option<K extends string, V>(key: K, value: V): Chainable<O & { [P in K]: V }>;
  get(): any;
};
```

準備が整いました！ 開発者が `get()` メソッドを呼び出すと、それまでの `option(key, value)` の呼び出しで蓄積された型情報を持つ、`Chainable` の型パラメータ `O` を返します:

```ts
type Chainable<O = {}> = {
  option<K extends string, V>(key: K, value: V): Chainable<O & { [P in K]: V }>;
  get(): O;
};
```

## 参考

- [Intersection Types](https://www.typescriptlang.org/docs/handbook/2/objects.html#intersection-types)
- [Mapped Types](https://www.typescriptlang.org/docs/handbook/2/mapped-types.html)
- [Generics](https://www.typescriptlang.org/docs/handbook/2/generics.html)
