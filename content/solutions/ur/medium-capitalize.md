---
id: 110
title: Capitalize
lang: ur
level: medium
tags: template-literal
origin: ghaiklor
---

## چیلنج

`Capitalize<T>` بنائیں جو سٹرنگ کا پہلا حرف بڑا کرے اور باقی کو جوں کا توں چھوڑے۔

مثال کے طور پر

```ts
type capitalized = Capitalize<'hello world'> // expected to be 'Hello world'
```

## حل

پہلے مجھے چیلنج سمجھ نہیں آیا۔ سٹرنگ لٹرل ٹائپ میں حروف بڑے کرنے کا کوئی عمومی حل ہم نہیں بنا سکتے۔ بلٹ اِن ٹائپ `Capitalize` سے تو یہ بالکل سیدھا ہے:

```ts
type MyCapitalize<S extends string> = Capitalize<S>;
```

میرا خیال ہے کہ ارادہ یہ نہیں تھا۔ بلٹ اِن `Capitalize` استعمال نہیں کر سکتے، عمومی حل بھی نہیں بنا سکتے۔ تو ان کے بغیر حروف کیسے بڑے کریں؟ لغت (dictionary) سے، اور کیسے!

حل کو سادہ رکھنے کے لیے میں نے صرف ضروری حرف، یعنی `f`، کی لغت بنائی:

```ts
interface CapitalizedChars {
  f: "F";
}
```

لغت تیار ہے، اب ٹائپ کا پہلا حرف infer کرتے ہیں۔ ہم کنڈیشنل ٹائپ اور انفرنس والی وہی جانی پہچانی ساخت استعمال کرتے ہیں:

```ts
type Capitalize<S> = S extends `${infer C}${infer T}` ? C : S;
```

اب ٹائپ پیرامیٹر `C` میں پہلا حرف ہے۔ جانچنا ہے کہ وہ ہماری لغت میں ہے یا نہیں۔ اگر ہے تو لغت سے بڑا حرف لوٹاتے ہیں، ورنہ پہلا حرف بغیر بدلے لوٹاتے ہیں:

```ts
interface CapitalizedChars {
  f: "F";
}
type Capitalize<S> = S extends `${infer C}${infer T}`
  ? `${C extends keyof CapitalizedChars ? CapitalizedChars[C] : C}${T}`
  : S;
```

## حوالہ جات

- [Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html)
- [Type inference in conditional types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html#inferring-within-conditional-types)
- [Template Literal Types](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-1.html#template-literal-types)
- [keyof and Lookup Types](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-2-1.html#keyof-and-lookup-types)
