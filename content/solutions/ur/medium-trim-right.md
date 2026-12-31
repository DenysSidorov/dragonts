---
id: 4803
title: Trim Right
lang: ur
level: medium
tags: template-literal
origin: ghaiklor
---

## چیلنج

`TrimRight<T>` بنائیں جو ایک مخصوص سٹرنگ ٹائپ لے اور آخر کی خالی جگہ ہٹا کر نئی سٹرنگ لوٹائے۔

مثال کے طور پر:

```ts
type Trimmed = TrimRight<'   Hello World    '> // expected to be '   Hello World'
```

## حل

یہ چیلنج دراصل [Trim](./medium-trim.md) اور [Trim Left](./medium-trimleft.md) جیسا ہی ہے۔ لیکن اس بار دائیں طرف کی خالی جگہ ہٹانی ہے۔

ہمیشہ کی طرح، جس ٹائپ کو بنانا ہے اس کی خالی شکل سے شروع کرتے ہیں:

```typescript
type TrimRight<S extends string> = any;
```

اب کیسے جانچیں کہ سٹرنگ خالی جگہ پر ختم ہوتی ہے؟ اس کے لیے کنڈیشنل ٹائپ میں ان پٹ سٹرنگ لٹرل ٹائپ لے کر اس کے آخر میں سپیس لگا سکتے ہیں:

```typescript
type TrimRight<S extends string> = S extends `${infer T} ` ? never : never;
```

وہاں `infer T` والے حصے پر دھیان دیں۔ اگر سٹرنگ واقعی سپیس پر ختم ہوتی ہے تو سپیس کے بغیر والا حصہ لینا ہے۔ اس لیے سٹرنگ کا وہ حصہ ٹائپ پیرامیٹر `T` میں infer کرتے ہیں۔

دائیں طرف کی سپیس کے بغیر سٹرنگ کا حصہ مل گیا تو اسے لوٹا سکتے ہیں:

```typescript
type TrimRight<S extends string> = S extends `${infer T} ` ? T : never;
```

لیکن اس سے صرف ایک سپیس کا مسئلہ حل ہو گا۔ اگر سپیس زیادہ ہوں تو؟ ان کے لیے تب تک ہٹاتے رہنا ہے جب تک ایک بھی نہ بچے۔ اسی ٹائپ کو ریکرسو طور پر کال کرنے سے یہ آسانی سے ہو جاتا ہے:

```typescript
type TrimRight<S extends string> = S extends `${infer T} `
  ? TrimRight<T>
  : never;
```

اب ہمارا ٹائپ ایک ایک کر کے ریکرسو طور پر سپیس ہٹائے گا، جب تک کوئی سپیس نہ بچے۔ تب کنڈیشنل ٹائپ میل نہیں کھائے گا اور غلط والی شاخ میں جائے گا۔ وہاں، چونکہ اس مرحلے پر کوئی سپیس نہیں، ان پٹ سٹرنگ بغیر بدلے لوٹا سکتے ہیں:

```typescript
type TrimRight<S extends string> = S extends `${infer T} ` ? TrimRight<T> : S;
```

مجھے لگا کہ بس یہی حل ہے۔ لیکن کچھ ٹیسٹ ناکام ہیں۔ وجہ یہ ہے کہ ہم ٹیب اور نئی سطر کے حروف نہیں سنبھالتے۔ اس لیے انہیں `Whitespace` نام کے الگ ٹائپ میں رکھتے ہیں، جہاں سنبھالے جانے والے حروف کی فہرست بناتے ہیں:

```typescript
type Whitespace = " " | "\n" | "\t";
```

اب بس سیدھے لکھے ہوئے حرف کی جگہ یہ ٹائپ رکھیں:

```typescript
type TrimRight<S extends string> = S extends `${infer T}${Whitespace}`
  ? TrimRight<T>
  : S;
```

دونوں ٹائپ والا پورا حل یہ ہے:

```typescript
type Whitespace = " " | "\n" | "\t";
type TrimRight<S extends string> = S extends `${infer T}${Whitespace}`
  ? TrimRight<T>
  : S;
```

## حوالہ جات

- [Union Types](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html#union-types)
- [Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html)
- [Type inference in conditional types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html#inferring-within-conditional-types)
- [Recursive conditional types](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-1.html#recursive-conditional-types)
- [Template Literal Types](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-1.html#template-literal-types)
