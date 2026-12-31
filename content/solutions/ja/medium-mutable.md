---
id: 2793
title: Mutable
lang: ja
level: medium
tags: readonly object-keys
origin: ghaiklor
---

## 課題

`T` のすべてのプロパティを変更可能に（readonly でなく）するジェネリック型 `Mutable<T>` を実装してください。

例

```typescript
interface Todo {
  readonly title: string
  readonly description: string
  readonly completed: boolean
}

type MutableTodo = Mutable<Todo> // { title: string; description: string; completed: boolean; }

```

## 解答

またしても、medium に分類されるべきではない課題だと思います。問題なく解けました。とはいえ、すべての課題を解いているのですから、気にすることはありません。

オブジェクトのプロパティに読み取り専用の修飾子が付いた型があります。少し前に [Readonly の課題](./easy-readonly.md)を解くときに使った修飾子と同じものです。ただし今回は、それを型から取り除くよう求められています。

いちばん簡単なことから始めましょう。Mapped 型を使って、型をそのままコピーします:

```typescript
type Mutable<T> = { [P in keyof T]: T[P] };
```

これは、読み取り専用の修飾子が付いた `T` のコピーです。どうすれば修飾子を取り除けるでしょうか？ 以前の課題で修飾子を加えるときは、Mapped 型にキーワード `readonly` を加えただけでした:

```typescript
type Mutable<T> = { readonly [P in keyof T]: T[P] };
```

実は TypeScript は、`readonly` キーワードに暗黙的に `+` を付けています。これは、プロパティに修飾子を加えたいという意味です。しかし今回は取り除きたいので、代わりに `-` を使います:

```typescript
type Mutable<T> = { -readonly [P in keyof T]: T[P] };
```

こうして、プロパティから読み取り専用の修飾子を取り除く型を実装できました。

## 参考

- [Mapped Types](https://www.typescriptlang.org/docs/handbook/2/mapped-types.html)
- [Mapping Modifiers](https://www.typescriptlang.org/docs/handbook/2/mapped-types.html#mapping-modifiers)
