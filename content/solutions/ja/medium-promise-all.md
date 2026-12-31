---
id: 20
title: Promise.all
lang: ja
level: medium
tags: array built-in
origin: ghaiklor
---

## 課題

Promise ライクなオブジェクトの配列を受け取る関数 `PromiseAll` に型を付けてください。戻り値は `Promise<T>` である必要があります。ここで、`T` は解決された結果の配列です。

```ts
const promise1 = Promise.resolve(3);
const promise2 = 42;
const promise3 = new Promise<string>((resolve, reject) => {
  setTimeout(resolve, 100, 'foo');
});

// expected to be `Promise<[number, 42, string]>`
const p = PromiseAll([promise1, promise2, promise3] as const)
```

## 解答

面白い課題だと思います。順を追って説明します。

いちばん簡単な解答、つまり `Promise<T>` を返す関数から始めます。最終的には `Promise<T>` を返す必要があり、`T` は解決された Promise の型の配列です:

```ts
declare function PromiseAll<T>(values: T): Promise<T>;
```

次に、解決された Promise の型をどう求めるかを考えましょう。`values` が配列であるという事実から始めます。それを型で表しましょう。[Variadic Tuple 型](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-0.html#variadic-tuple-types)を使えば型を展開でき、要素を扱いやすくなります:

```ts
declare function PromiseAll<T extends unknown[]>(values: [...T]): Promise<T>;
```

おっと、「Argument of type ‘readonly [1, 2, 3]’ is not assignable to parameter of type ‘[1, 2, 3]’.」というコンパイルエラーが出ました。`values` パラメータに `readonly` 修飾子が付くことを想定していなかったからです。パラメータに修飾子を加えて修正しましょう:

```ts
declare function PromiseAll<T extends unknown[]>(
  values: readonly [...T],
): Promise<T>;
```

テストケースの 1 つで動く解答ができました。そのテストケースには Promise が含まれていないからです。`Promise<T>` を返していますが、`T` は `values` パラメータと同じ型の配列にすぎません。しかし、`values` パラメータの中に `Promise` が入ると、うまくいかなくなります。

原因は、`Promise` から型をアンラップせず、そのまま返していることです。そこで、`T` を Conditional 型に置き換え、要素が実際に `Promise` かどうかを確認しましょう。そうであれば内側の型を、そうでなければ型をそのまま返します:

```ts
declare function PromiseAll<T extends unknown[]>(
  values: readonly [...T],
): Promise<T extends Promise<infer R> ? R : T>;
```

この解答はまだ動きません。`T` はユニオンではなくタプルだからです。そこで、タプルの各要素を走査し、値が `Promise` かどうかを確認する必要があります:

```ts
declare function PromiseAll<T extends unknown[]>(
  values: readonly [...T],
): Promise<{ [P in keyof T]: T[P] extends Promise<infer R> ? R : T[P] }>;
```

## 参考

- [Variadic Tuple Types](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-0.html#variadic-tuple-types)
- [Mapped Types](https://www.typescriptlang.org/docs/handbook/2/mapped-types.html)
- [Index Types](https://www.typescriptlang.org/docs/handbook/2/indexed-access-types.html)
- [Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html)
- [Type inference in conditional types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html#inferring-within-conditional-types)
