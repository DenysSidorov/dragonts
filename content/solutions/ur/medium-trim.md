---
id: 108
title: Trim
lang: ur
level: medium
tags: template-literal
origin: ghaiklor
---

## چیلنج

`Trim<T>` بنائیں جو ایک مخصوص سٹرنگ ٹائپ لے اور دونوں سروں کی خالی جگہ ہٹا کر نئی سٹرنگ لوٹائے۔

مثال کے طور پر

```ts
type trimmed = Trim<'  Hello World  '> // expected to be 'Hello World'
```

## حل

[`TrimLeft<T>`](./medium-trimleft.md) جیسا ہی کام ہے (تقریباً)۔ وہاں ہم نے ٹائپ سسٹم میں سٹرنگ دکھانے کے لیے [ٹیمپلیٹ لٹرل ٹائپ](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-1.html#template-literal-types) استعمال کیے تھے۔

اب تین صورتیں ہیں: سٹرنگ کے بائیں طرف سپیس، دائیں طرف سپیس، اور دونوں طرف بغیر سپیس والی سٹرنگ۔

بائیں طرف سپیس والی صورت سے شروع کرتے ہیں۔ ٹیمپلیٹ لٹرل ٹائپ کو کنڈیشنل ٹائپ سے ملا کر سپیس کے بغیر باقی سٹرنگ infer کر سکتے ہیں۔ ایسی صورت میں بائیں طرف کی سپیس ریکرسو طور پر ہٹاتے رہتے ہیں، جب تک وہ ختم نہ ہو جائیں، اور پھر سٹرنگ بغیر بدلے لوٹاتے ہیں:

```ts
type Trim<S> = S extends ` ${infer R}` ? Trim<R> : S;
```

بائیں طرف سپیس نہ بچنے پر جانچنا ہے کہ دائیں طرف ہیں یا نہیں، اور وہاں بھی یہی کرنا ہے:

```ts
type Trim<S> = S extends ` ${infer R}`
  ? Trim<R>
  : S extends `${infer L} `
  ? Trim<L>
  : S;
```

اس طرح پہلے بائیں طرف کی، پھر دائیں طرف کی سپیس الگ کرتے ہیں۔ جب کوئی سپیس نہ بچے تو خود سٹرنگ لوٹا دیتے ہیں۔

لیکن اب کچھ ٹیسٹ ناکام ہیں۔ وجہ یہ ہے کہ ہم نئی سطر اور ٹیب نہیں سنبھالتے۔

میں یونین ٹائپ دہرانا نہیں چاہتا، اس لیے میں نے الگ ٹائپ بنایا اور سپیس کی جگہ اس کا یونین ٹائپ رکھا:

```ts
type Whitespace = " " | "\n" | "\t";
type Trim<S> = S extends `${Whitespace}${infer R}`
  ? Trim<R>
  : S extends `${infer L}${Whitespace}`
  ? Trim<L>
  : S;
```

## حوالہ جات

- [Union Types](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html#union-types)
- [Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html)
- [Type inference in conditional types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html#inferring-within-conditional-types)
- [Recursive conditional types](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-1.html#recursive-conditional-types)
- [Template Literal Types](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-1.html#template-literal-types)
