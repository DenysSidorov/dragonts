---
id: 9
title: Deep Readonly
lang: ja
level: medium
tags: readonly object-keys deep
origin: ghaiklor
---

## 課題

オブジェクトのすべてのパラメーター（およびそのサブオブジェクトを再帰的に）を読み取り専用にする`DeepReadonly<T>`を実装します。

この課題ではオブジェクトのみを扱っていると想定してください。配列、関数、クラスなどは考慮する必要はありません。しかし、可能な限り様々なケースをカバーすることで、自分自身に挑戦することができます。

例えば

```ts
type X = { 
  x: { 
    a: 1
    b: 'hi'
  }
  y: 'hey'
}

type Expected = { 
  readonly x: { 
    readonly a: 1
    readonly b: 'hi'
  }
  readonly y: 'hey' 
}

type Todo = DeepReadonly<X> // should be same as `Expected`
```

## 解答

この課題では、[`Readonly<T>`](./easy-readonly.md) と同じ型を作る必要があります。唯一の違いは、再帰的にしなければならないことです。

定番から始めて、通常の [`Readonly<T>`](./easy-readonly.md) 型を実装しましょう:

```ts
type DeepReadonly<T> = { readonly [P in keyof T]: T[P] };
```

しかしご存じのとおり、この型ですべてが読み取り専用になるわけではなく、深い階層にないフィールドだけが対象です。`T[P]` がプリミティブではなくオブジェクトの場合、そのプロパティを読み取り専用にせず、そのまま渡してしまうからです。

そこで、`T[P]` を `DeepReadonly<T>` の再帰的な利用に置き換える必要があります。ただし、再帰を使うときは基本ケースを忘れないでください。

アルゴリズムは単純です。`T[P]` がオブジェクトなら `DeepReadonly` でさらに深く進み、そうでなければ `T[P]` を返します:

```ts
type DeepReadonly<T> = {
  readonly [P in keyof T]: T[P] extends Record<string, unknown>
    ? DeepReadonly<T[P]>
    : T[P];
};
```

## 参考

- [Index Types](https://www.typescriptlang.org/docs/handbook/2/indexed-access-types.html)
- [Mapped Types](https://www.typescriptlang.org/docs/handbook/2/mapped-types.html)
- [Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html)
- [Recursive Conditional Types](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-1.html#recursive-conditional-types)
