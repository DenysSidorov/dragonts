---
id: 8
title: Readonly 2
lang: ur
level: medium
tags: readonly object-keys
origin: ghaiklor
---

## چیلنج

ایک جینرک `MyReadonly2<T, K>` بنائیں جو دو ٹائپ آرگیومنٹ `T` اور `K` لے۔

`K` بتاتا ہے کہ `T` کی کون سی پراپرٹیاں Readonly ہوں۔ جب `K` نہ دیا جائے تو عام `Readonly<T>` کی طرح تمام پراپرٹیاں readonly ہو جائیں۔

مثال کے طور پر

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

## حل

یہ چیلنج [`Readonly<T>`](./easy-readonly.md) چیلنج کا اگلا حصہ ہے۔ تقریباً سب کچھ وہی ہے، بس ایک نیا ٹائپ پیرامیٹر `K` لگانا ہے، تاکہ بتا سکیں کہ بالکل کون سی پراپرٹیاں read-only بنانی ہیں۔

سب سے سادہ حل سے شروع کرتے ہیں: جب `K` خالی سیٹ ہو اور کچھ بھی read-only نہیں بنانا۔ بس `T` لوٹاتے ہیں:

```ts
type MyReadonly2<T, K> = T;
```

اب وہ صورت سنبھالنی ہے جب `K` میں پراپرٹی دی گئی ہو۔ `&` آپریٹر سے [دونوں ٹائپ کا انٹرسیکشن](https://www.typescriptlang.org/docs/handbook/2/objects.html#intersection-types) بنا سکتے ہیں: ایک پہلے والا `T`، اور دوسرا read-only پراپرٹیوں والا ٹائپ:

```ts
type MyReadonly2<T, K> = T & { readonly [P in K]: T[P] };
```

حل جیسا لگتا ہے، لیکن کمپائل کی خرابی ملتی ہے: “Type ‘P’ cannot be used to index type ‘T’”۔ بات درست ہے، ہم نے `K` پر پابندی نہیں لگائی۔ وہ “`T` کی کوئی بھی کلید” ہونی چاہیے:

```ts
type MyReadonly2<T, K extends keyof T> = T & { readonly [P in K]: T[P] };
```

اب کام کرتا ہے؟ نہیں! ہم نے وہ صورت نہیں سنبھالی جب `K` دیا ہی نہ جائے۔ تب ہمارے ٹائپ کو عام `Readonly<T>` کی طرح برتاؤ کرنا چاہیے۔ اس کے لیے ٹائپ پیرامیٹر `K` کا ڈیفالٹ “`T` کی تمام کلیدیں” رکھتے ہیں:

```ts
type MyReadonly2<T, K extends keyof T = keyof T> = T & {
  readonly [P in K]: T[P];
};
```

اوپر کا حل TypeScript 4.5+ میں کام نہیں کرتا، کیونکہ پرانا رویہ TypeScript کا ایک بگ تھا، جو [microsoft/TypeScript#45122](https://github.com/microsoft/TypeScript/issues/45122) میں درج ہوا اور [microsoft/TypeScript#45263](https://github.com/microsoft/TypeScript/pull/45263) میں ٹھیک ہوا۔

انٹرسیکشن کا مطلب “اور” ہے، اس لیے `{readonly a: string} & {a: string}` کو `{a: string}` کے برابر ہونا چاہیے، یعنی پراپرٹی `a` پڑھی بھی جا سکے اور لکھی بھی۔ TypeScript 4.5 سے پہلے اس کا رویہ الٹا اور غلط تھا: اگر انٹرسیکشن کے کسی رکن میں پراپرٹی `readonly` ہوتی تو حتمی آبجیکٹ میں بھی وہ `readonly` ہوتی تھی۔ اسی وجہ سے اوپر کا حل کام نہیں کرتا۔

اسے ٹھیک کرنے کے لیے ہم کلیدیں نکال دیتے ہیں:

```ts
type MyReadonly2<T, K extends keyof T = keyof T> = Omit<T, K> & {
  readonly [P in K]: T[P];
};
```

## حوالہ جات

- [Intersection types](https://www.typescriptlang.org/docs/handbook/2/objects.html#intersection-types)
- [Mapped Types](https://www.typescriptlang.org/docs/handbook/2/mapped-types.html)
- [Index Types](https://www.typescriptlang.org/docs/handbook/2/indexed-access-types.html)
- [Using type parameters in generic constraints](https://www.typescriptlang.org/docs/handbook/2/generics.html#using-type-parameters-in-generic-constraints)
