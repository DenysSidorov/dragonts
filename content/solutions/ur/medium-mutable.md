---
id: 2793
title: Mutable
lang: ur
level: medium
tags: readonly object-keys
origin: ghaiklor
---

## چیلنج

جینرک `Mutable<T>` بنائیں جو `T` کی تمام پراپرٹیوں کو قابلِ تبدیلی بنائے (readonly نہیں)۔

مثال کے طور پر

```typescript
interface Todo {
  readonly title: string
  readonly description: string
  readonly completed: boolean
}

type MutableTodo = Mutable<Todo> // { title: string; description: string; completed: boolean; }

```

## حل

پھر سے ایسا چیلنج جو، میری رائے میں، medium زمرے میں نہیں ہونا چاہیے۔ میں نے اسے بغیر کسی دقت کے حل کر لیا۔ خیر، ہم سبھی حل کر رہے ہیں، تو پروا کیوں کریں۔

ہم جانتے ہیں کہ ایک ٹائپ ہے جس میں آبجیکٹ کی پراپرٹیوں پر read-only موڈیفائر ہوتے ہیں۔ یہی موڈیفائر ہم نے کچھ عرصہ پہلے [Readonly چیلنج](./easy-readonly.md) میں استعمال کیا تھا۔ لیکن اس بار ہمیں اسے ٹائپ سے ہٹانے کو کہا گیا ہے۔

سب سے سادہ چیز سے شروع کرتے ہیں، میپڈ ٹائپ سے ٹائپ کی جوں کی توں نقل بناتے ہیں:

```typescript
type Mutable<T> = { [P in keyof T]: T[P] };
```

اب یہ read-only موڈیفائر سمیت `T` کی نقل ہے۔ انہیں کیسے ہٹائیں؟ یاد کریں کہ پچھلے چیلنج میں انہیں لگانے کے لیے ہم نے میپڈ ٹائپ میں بس `readonly` کا لفظ استعمال کیا تھا:

```typescript
type Mutable<T> = { readonly [P in keyof T]: T[P] };
```

TypeScript خود بخود `readonly` کے آگے `+` مان لیتا ہے، یعنی ہم پراپرٹی پر موڈیفائر لگانا چاہتے ہیں۔ لیکن ہمیں اسے ہٹانا ہے، اس لیے اس کی جگہ `-` استعمال کر سکتے ہیں:

```typescript
type Mutable<T> = { -readonly [P in keyof T]: T[P] };
```

اس طرح ہم نے ایسا ٹائپ بنایا جو پراپرٹیوں سے read-only موڈیفائر ہٹا دیتا ہے۔

## حوالہ جات

- [Mapped Types](https://www.typescriptlang.org/docs/handbook/2/mapped-types.html)
- [Mapping Modifiers](https://www.typescriptlang.org/docs/handbook/2/mapped-types.html#mapping-modifiers)
