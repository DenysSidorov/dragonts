---
id: 8
title: Readonly 2
lang: ja
level: medium
tags: readonly object-keys
origin: ghaiklor
---

## 課題

2つの型引数`T`と`K`を取る`MyReadonly2<T, K>`を実装します。

`K`が指定されている場合は、`T`の中の`K`のプロパティのみを読み取り専用にします。`K`が指定されていない場合は、通常の`Readonly<T>`と同様に、すべてのプロパティを読み取り専用にします。

例えば

```ts
interface Todo {
  title: string
  description: string
  completed: boolean
}

const todo: MyReadonly2<Todo, 'title' | 'description'> = {
  title: "Hey",
  description: "foobar",
  completed: false,
}

todo.title = "Hello" // Error: cannot reassign a readonly property
todo.description = "barFoo" // Error: cannot reassign a readonly property
todo.completed = true // OK
```

## 解答

この課題は [`Readonly<T>`](./easy-readonly.md) の課題の続きです。ほとんど同じですが、読み取り専用にするプロパティを指定できるように、新しい型パラメータ `K` を加える必要があります。

いちばん簡単な場合、つまり `K` が空集合で、読み取り専用にするものが何もない場合から始めます。`T` を返すだけです:

```ts
type MyReadonly2<T, K> = T;
```

次に、`K` にプロパティが渡された場合を扱う必要があります。`&` 演算子を使って、[2 つの型の交差型](https://www.typescriptlang.org/docs/handbook/2/objects.html#intersection-types)を作れます。1 つは先ほどの `T`、もう 1 つは読み取り専用のプロパティを持つ型です:

```ts
type MyReadonly2<T, K> = T & { readonly [P in K]: T[P] };
```

これで解けたように見えますが、「Type ‘P’ cannot be used to index type ‘T’」というコンパイルエラーが出ます。そのとおりで、`K` に制約を設定していません。「`T` のすべてのキー」である必要があります:

```ts
type MyReadonly2<T, K extends keyof T> = T & { readonly [P in K]: T[P] };
```

これで動くでしょうか？ いいえ！ `K` がまったく指定されない場合を扱っていません。その場合は、通常の `Readonly<T>` 型と同じように動作しなければなりません。これを修正するには、型パラメータ `K` のデフォルトを「`T` のすべてのキー」に指定します:

```ts
type MyReadonly2<T, K extends keyof T = keyof T> = T & {
  readonly [P in K]: T[P];
};
```

上の解答は TypeScript 4.5 以降では動きません。元の動作は TypeScript のバグだったからです。このバグは [microsoft/TypeScript#45122](https://github.com/microsoft/TypeScript/issues/45122) で報告され、[microsoft/TypeScript#45263](https://github.com/microsoft/TypeScript/pull/45263) で修正されました。

交差型は概念的には「かつ」を意味するので、`{readonly a: string} & {a: string}` は `{a: string}` と同等になるはずです。つまり、プロパティ `a` は書き込みも読み取りも可能です。TypeScript 4.5 より前は、これとは逆の誤った動作をしていました。交差型のメンバーのどれかで `readonly` であれば、最終的なオブジェクトのプロパティも `readonly` になっていたのです。これが、上の解答が動かない理由です。

これを修正するために、キーを除外します:

```ts
type MyReadonly2<T, K extends keyof T = keyof T> = Omit<T, K> & {
  readonly [P in K]: T[P];
};
```

## 参考

- [Intersection types](https://www.typescriptlang.org/docs/handbook/2/objects.html#intersection-types)
- [Mapped Types](https://www.typescriptlang.org/docs/handbook/2/mapped-types.html)
- [Index Types](https://www.typescriptlang.org/docs/handbook/2/indexed-access-types.html)
- [Using type parameters in generic constraints](https://www.typescriptlang.org/docs/handbook/2/generics.html#using-type-parameters-in-generic-constraints)
