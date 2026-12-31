---
id: 7
title: Readonly
lang: ur
level: easy
tags: built-in readonly object-keys
origin: ghaiklor
---

## چیلنج

بلٹ اِن جینرک `Readonly<T>` کو استعمال کیے بغیر اسے بنائیں۔

ایسا ٹائپ بناتا ہے جس میں T کی تمام پراپرٹیاں readonly ہوں، یعنی بنے ہوئے ٹائپ کی پراپرٹیوں کو دوبارہ قدر نہیں دی جا سکتی۔

مثال کے طور پر:

```ts
interface Todo {
  title: string
  description: string
}

const todo: MyReadonly<Todo> = {
  title: "Hey",
  description: "foobar"
}

todo.title = "Hello" // Error: cannot reassign a readonly property
todo.description = "barFoo" // Error: cannot reassign a readonly property
```

## حل

ہمیں آبجیکٹ کی تمام پراپرٹیوں کو صرف پڑھنے کے قابل (read-only) بنانا ہے۔ اس لیے تمام پراپرٹیوں پر چل کر ان پر ایک موڈیفائر لگانا ہو گا۔

یہاں ہم عام [میپڈ ٹائپ](https://www.typescriptlang.org/docs/handbook/2/mapped-types.html) استعمال کریں گے، کچھ خاص نہیں۔ ٹائپ کی ہر پراپرٹی کے لیے ہم اس کی کلید لیتے ہیں اور اس پر `readonly` موڈیفائر لگاتے ہیں:

```ts
type MyReadonly<T> = { readonly [K in keyof T]: T[K] };
```

## حوالہ جات

- [Mapped Types](https://www.typescriptlang.org/docs/handbook/2/mapped-types.html)
