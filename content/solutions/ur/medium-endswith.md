---
id: 2693
title: EndsWith
lang: ur
level: medium
tags: template-literal
origin: ghaiklor
---

## چیلنج

`EndsWith<T, U>` بنائیں جو دو مخصوص سٹرنگ ٹائپ لے اور بتائے کہ کیا `T`، `U` پر ختم ہوتا ہے

مثال کے طور پر:

```typescript
type a = EndsWith<'abc', 'bc'> // expected to be true
type b = EndsWith<'abc', 'abc'> // expected to be true
type c = EndsWith<'abc', 'd'> // expected to be false
```

## حل

یہ چیلنج medium زمرے میں ہے، اگرچہ میرے خیال میں اسے وہاں نہیں ہونا چاہیے۔ یہ medium سے زیادہ آسان درجے کا ہے۔ لیکن فیصلہ کرنے والا میں کون ہوتا ہوں۔

ہمیں جانچنا ہے کہ سٹرنگ بتائی گئی سٹرنگ پر ختم ہوتی ہے یا نہیں۔ ظاہر ہے کہ ٹیمپلیٹ لٹرل ٹائپ کام آئیں گے۔

ایسے ٹیمپلیٹ لٹرل ٹائپ سے شروع کرتے ہیں جو کسی بھی سٹرنگ کو ظاہر کرے۔ ابھی ہمیں اس کے مواد سے غرض نہیں، اس لیے یہاں `any` ٹائپ چھوڑ سکتے ہیں:

```typescript
type EndsWith<T extends string, U extends string> = T extends `${any}`
  ? never
  : never;
```

یہاں ہم کہہ رہے ہیں، “سنو کمپائلر، دیکھو کہ `T` کا سٹرنگ لٹرل ٹائپ، `any` ٹائپ کو extend کرتا ہے یا نہیں۔” اور یہ درست ہے، کرتا ہے۔

اب وہ ذیلی سٹرنگ شامل کرتے ہیں جسے جانچنا ہے۔ ذیلی سٹرنگ ٹائپ پیرامیٹر `U` سے آتی ہے، اور ہمیں دیکھنا ہے کہ وہ سٹرنگ کے آخر میں ہے یا نہیں۔ تو یوں ہی کرتے ہیں:

```typescript
type EndsWith<T extends string, U extends string> = T extends `${any}${U}`
  ? never
  : never;
```

اس ساخت سے ہم جانچتے ہیں کہ سٹرنگ کسی بھی چیز سے شروع ہو مگر `U` پر ختم ہو، بس اتنا سا۔ اب صرف نتیجے کے مطابق بولین لٹرل ٹائپ لوٹانے ہیں:

```typescript
type EndsWith<T extends string, U extends string> = T extends `${any}${U}`
  ? true
  : false;
```

## حوالہ جات

- [Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html)
- [Template Literal Types](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-1.html#template-literal-types)
