---
id: 459
title: Flatten
lang: ur
level: medium
tags: array
origin: ghaiklor
---

## چیلنج

اس چیلنج میں آپ کو ایسا ٹائپ لکھنا ہے جو ایرے لے اور ہموار کیے ہوئے (flatten) ایرے کا ٹائپ دے۔

مثال کے طور پر:

```ts
type flatten = Flatten<[1, 2, [3, 4], [[[5]]]]> // [1, 2, 3, 4, 5]
```

## حل

یہاں بنیادی صورت خالی ایرے ہے۔ خالی ایرے ملے تو خالی ایرے ہی لوٹاتے ہیں، وہ ویسے بھی ہموار ہے۔ ورنہ خود `T`:

```typescript
type Flatten<T> = T extends [] ? [] : T;
```

لیکن اگر `T` خالی ایرے نہیں تو یا ہمارے پاس عناصر والا ایرے ہے یا خود ایک عنصر۔ عناصر والا ایرے ہو تو کیا کرنا ہے؟ اس سے ایک آئٹم اور دُم infer کرنی ہے۔ فی الحال infer کیے ہوئے آئٹم ہی لوٹا دیتے ہیں:

```typescript
type Flatten<T> = T extends []
  ? []
  : T extends [infer H, ...infer T]
  ? [H, T]
  : [T];
```

ویسے اس صورت پر دھیان دیں جب یہ عناصر والا ایرے نہ ہو۔ مطلب یہ ایرے ہے ہی نہیں، اس لیے ہم اسے خود ایک عنصر مانتے ہیں اور ٹپل میں لپیٹ کر لوٹا دیتے ہیں۔

ایرے کا سر اور دُم جان لینے کے بعد ہم `Flatten` کو بار بار ریکرسو طور پر کال کر کے یہ infer کیے ہوئے آئٹم دے سکتے ہیں۔ اس طرح ہم ہر آئٹم کو تب تک ہموار کرتے ہیں جب تک وہ ایرے نہ رہے، اور پھر خود آئٹم `[T]` لوٹاتے ہیں:

```typescript
type Flatten<T> = T extends []
  ? []
  : T extends [infer H, ...infer T]
  ? [...Flatten<H>, ...Flatten<T>]
  : [T];
```

## حوالہ جات

- [Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html)
- [Type inference in conditional types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html#inferring-within-conditional-types)
- [Recursive Conditional Types](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-1.html#recursive-conditional-types)
- [Variadic Tuple Types](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-0.html#variadic-tuple-types)
