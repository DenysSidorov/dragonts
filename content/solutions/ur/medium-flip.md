---
id: 4179
title: Flip
lang: ur
level: medium
tags: object-keys
origin: ghaiklor
---

## چیلنج

`just-flip-object` کا ٹائپ بنائیں۔ مثالیں:

```typescript
Flip<{ a: "x", b: "y", c: "z" }>; // {x: 'a', y: 'b', z: 'c'}
Flip<{ a: 1, b: 2, c: 3 }>; // {1: 'a', 2: 'b', 3: 'c'}
Flip<{ a: false, b: true }>; // {false: 'a', true: 'b'}
```

نیسٹڈ آبجیکٹ اور ایسی قدریں سنبھالنے کی ضرورت نہیں جو آبجیکٹ کی کلید نہیں بن سکتیں، جیسے ایرے

## حل

بنیادی اینٹ سے شروع کر کے وہی آبجیکٹ بناتے ہیں، لیکن قدر کی جگہ خود کلید لوٹاتے ہیں۔

```ts
type Flip<T> = { [P in keyof T]: P };
// {key: key, ...}
```

اب بنے ہوئے ٹائپ کی کلیدوں کو [“as” سنٹیکس](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-1.html#key-remapping-in-mapped-types) سے ان کی قدروں سے بدلتے ہیں:

```ts
type Flip<T> = {
  [P in keyof T as T[P] extends AllowedTypes ? T[P] : never]: P;
};
// {value: key, ...}
```

ہمارے مددگار ٹائپ `AllowedTypes` میں وہ تمام ٹائپ ہونے چاہییں جو آبجیکٹ کی کلید بن سکتے ہیں۔ ٹیسٹ دیکھنے سے پتا چلتا ہے کہ string، number اور boolean کلید بن سکتے ہیں۔

```ts
type AllowedTypes = string | number | boolean;
```

خیال رہے، یہ اب بھی تمام ٹیسٹ پاس نہیں کرتا۔ وجہ یہ ہے کہ آبجیکٹ کی کلیدیں صرف سٹرنگ ٹائپ کی ہو سکتی ہیں۔ اس لیے کلیدوں کو سٹرنگ میں بدلنا ہے۔

```ts
type Flip<T> = {
  [P in keyof T as T[P] extends AllowedTypes ? `${T[P]}` : never]: P;
};
```

## حوالہ جات

- [Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html)
- [Key remapping in mapped types](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-1.html#key-remapping-in-mapped-types)
- [Mapped Types](https://www.typescriptlang.org/docs/handbook/2/mapped-types.html)
