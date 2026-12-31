---
id: 106
title: Trim Left
lang: ur
level: medium
tags: template-literal
origin: ghaiklor
---

## چیلنج

`TrimLeft<T>` بنائیں جو ایک مخصوص سٹرنگ ٹائپ لے اور شروع کی خالی جگہ ہٹا کر نئی سٹرنگ لوٹائے۔

مثال کے طور پر

```ts
type trimmed = TrimLeft<'  Hello World  '> // expected to be 'Hello World  '
```

## حل

ٹائپ میں ٹیمپلیٹ سٹرنگ کے ساتھ کام کرنا ہو تو [ٹیمپلیٹ لٹرل ٹائپ](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-1.html#template-literal-types) استعمال کرنے ہوتے ہیں۔ ان سے ٹائپ سسٹم میں سٹرنگ دکھائی جا سکتی ہیں۔

یہاں دو صورتیں ہیں: بائیں طرف سپیس والی سٹرنگ اور بغیر سپیس والی سٹرنگ۔ اگر سپیس ہے تو سٹرنگ کا دوسرا حصہ infer کر کے اس میں پھر سے سپیس جانچنی ہے۔ ورنہ infer کیا ہوا حصہ بغیر بدلے لوٹاتے ہیں۔

ایک کنڈیشنل ٹائپ لکھتے ہیں تاکہ ٹائپ انفرنس استعمال کر سکیں، اور اسے ٹیمپلیٹ لٹرل ٹائپ سے ملاتے ہیں:

```ts
type TrimLeft<S> = S extends ` ${infer T}` ? TrimLeft<T> : S;
```

پتا چلا کہ یہ حل نہیں ہے۔ کچھ ٹیسٹ پاس نہیں ہوتے۔ وجہ یہ ہے کہ ہم نئی سطر اور ٹیب نہیں سنبھالتے۔ سپیس کی جگہ تینوں کی یونین رکھ کر اسے ٹھیک کرتے ہیں:

```ts
type TrimLeft<S> = S extends `${" " | "\n" | "\t"}${infer T}` ? TrimLeft<T> : S;
```

## حوالہ جات

- [Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html)
- [Type inference in conditional types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html#inferring-within-conditional-types)
- [Recursive Conditional Types](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-1.html#recursive-conditional-types)
- [Template Literal Types](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-1.html#template-literal-types)
