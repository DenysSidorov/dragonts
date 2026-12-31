---
id: 1130
title: ReplaceKeys
lang: ja
level: medium
tags: object-keys
origin: ghaiklor
---

## 課題

ユニオン型のキーを置き換える型 ReplaceKeys を実装してください。そのキーを持たない型がある場合は、置き換えをスキップします。この型は 3 つの引数を取ります。

例:

```ts
type NodeA = {
  type: "A"
  name: string
  flag: number
}

type NodeB = {
  type: "B"
  id: number
  flag: number
}

type NodeC = {
  type: "C"
  name: string
  flag: number
}

type Nodes = NodeA | NodeB | NodeC

type ReplacedNodes = ReplaceKeys<
  Nodes,
  "name" | "flag",
  { name: number; flag: string }
> // {type: 'A', name: number, flag: string} | {type: 'B', id: number, flag: string} | {type: 'C', name: number, flag: string} // would replace name from string to number, replace flag from number to string.

type ReplacedNotExistKeys = ReplaceKeys<Nodes, "name", { aa: number }> // {type: 'A', name: never, flag: number} | NodeB | {type: 'C', name: never, flag: number} // would replace name to never
```

## 解答

インターフェースのユニオンがあり、それらを走査してキーを置き換える必要があります。ここでは分配法則が確実に役立ちます。Mapped 型も同様です。

まず、TypeScript の Mapped 型も分配的であるという事実から始めます。つまり、インターフェースのキーを走査する Mapped 型を書くと、同時にユニオンに対する分配も得られるということです。しかし、急がずに少し説明します。

ユニオンを受け取る Conditional 型を書くと、ユニオンの要素が走査されることは、すでにご存じでしょう。これまでの課題でも大いに役立ちました。`U extends any ? U[] : never` のように書くと、実際には、繰り返しのたびに真の分岐で `U` がユニオン `U` の 1 つの要素になります。

同じことが Mapped 型にも当てはまります。型パラメータのキーを走査する Mapped 型を書くと、実際には、ユニオン全体ではなくユニオンの 1 つの要素が走査されます。

いちばん簡単なことから始めます。（分配法則のおかげで）ユニオン `U` からすべての要素を取り出し、それぞれのキーを走査してコピーを返します。

```typescript
type ReplaceKeys<U, T, Y> = { [P in keyof U]: U[P] };
```

こうすると、型パラメータ `U` に渡されたもののコピーが得られるだけです。次に、`T` と `Y` に含まれるキーを選り分ける必要があります。

まず、現在のプロパティが、更新すべきキーのリスト（型パラメータ `T`）に含まれているかを確認します。

```typescript
type ReplaceKeys<U, T, Y> = {
  [P in keyof U]: P extends T ? never : never;
};
```

含まれていれば、開発者がそのキーの更新を求め、置き換える型を指定したということです。しかし、そのキーが実際に存在するとは限りません。そこで、同じプロパティが `Y` のキーに存在するかを確認する必要があります。

```typescript
type ReplaceKeys<U, T, Y> = {
  [P in keyof U]: P extends T ? (P extends keyof Y ? never : never) : never;
};
```

両方の条件が真であれば、置き換えるべきキーとその型がわかっているということです。そこで、`Y` で指定された型を返します。

```typescript
type ReplaceKeys<U, T, Y> = {
  [P in keyof U]: P extends T ? (P extends keyof Y ? Y[P] : never) : never;
};
```

一方、更新すべきキーが型パラメータ `T` にあるのに、型パラメータ `Y` にない場合は、（課題の仕様に従って）`never` を返す必要があります。最後は、そのようなキーが `T` にも `Y` にもない場合です。このときは置き換えをスキップし、元のインターフェースの型をそのまま取得します。

```typescript
type ReplaceKeys<U, T, Y> = {
  [P in keyof U]: P extends T ? (P extends keyof Y ? Y[P] : never) : U[P];
};
```

分配的な Mapped 型のおかげで、より読みやすい解答になりました。もしそれがなければ、`U` を走査するために Conditional 型を適用し、その真の分岐の中に Mapped 型を書かなければなりませんでした。

## 参考

- [Mapped Types](https://www.typescriptlang.org/docs/handbook/2/mapped-types.html)
- [Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html)
- [Indexed Access Types](https://www.typescriptlang.org/docs/handbook/2/indexed-access-types.html)
