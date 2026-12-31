---
id: 116
title: Replace
lang: ur
level: medium
tags: template-literal
origin: ghaiklor
---

## چیلنج

`Replace<S, From, To>` بنائیں جو دی گئی سٹرنگ `S` میں سٹرنگ `From` کو ایک بار `To` سے بدلے

مثال کے طور پر

```ts
type replaced = Replace<'types are fun!', 'fun', 'awesome'> // expected to be 'types are awesome!'
```

## حل

ہمارے پاس ان پٹ سٹرنگ `S` ہے، جس میں `From` کا میچ ڈھونڈ کر اسے `To` سے بدلنا ہے۔ مطلب سٹرنگ کو تین حصوں میں بانٹ کر ہر ایک کو infer کرنا ہے۔

اسی سے شروع کرتے ہیں۔ `From` ملنے تک سٹرنگ کا بایاں حصہ، خود `From`، اور اس کے بعد کا سب کچھ دائیں حصے کے طور پر infer کرتے ہیں:

```ts
type Replace<
  S,
  From extends string,
  To,
> = S extends `${infer L}${From}${infer R}` ? S : S;
```

انفرنس کامیاب ہو تو `From` مل گیا اور آس پاس کی سٹرنگ کے حصے بھی ہمارے پاس ہیں۔ اس لیے ان حصوں کو جوڑ کر اور میچ کو بدل کر نیا ٹیمپلیٹ لٹرل ٹائپ لوٹا سکتے ہیں:

```ts
type Replace<
  S,
  From extends string,
  To extends string,
> = S extends `${infer L}${From}${infer R}` ? `${L}${To}${R}` : S;
```

حل بغیر دقت کام کرتا ہے، سوائے تب جب `From` خالی سٹرنگ ہو۔ تب TypeScript حصے infer نہیں کرے گا۔ خالی سٹرنگ کے لیے سرحدی صورت لگا کر اسے ٹھیک کرتے ہیں:

```ts
type Replace<
  S extends string,
  From extends string,
  To extends string,
> = From extends ""
  ? S
  : S extends `${infer L}${From}${infer R}`
  ? `${L}${To}${R}`
  : S;
```

## حوالہ جات

- [Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html)
- [Type inference in conditional types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html#inferring-within-conditional-types)
- [Template Literal Types](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-1.html#template-literal-types)
