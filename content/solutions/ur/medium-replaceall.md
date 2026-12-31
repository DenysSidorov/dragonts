---
id: 119
title: ReplaceAll
lang: ur
level: medium
tags: template-literal
origin: ghaiklor
---

## چیلنج

`ReplaceAll<S, From, To>` بنائیں جو دی گئی سٹرنگ `S` میں تمام ذیلی سٹرنگ `From` کو `To` سے بدلے

مثال کے طور پر

```ts
type replaced = ReplaceAll<'t y p e s', ' ', ''> // expected to be 'types'
```

## حل

ہم یہ حل [`Replace`](./medium-replace.md) ٹائپ کے حل پر بنائیں گے۔

ان پٹ سٹرنگ `S` کو تین حصوں میں بانٹنا ہے: `From` سے پہلے کا بایاں حصہ، خود `From`، اور `From` کے بعد کا دایاں حصہ۔ یہ کنڈیشنل ٹائپ اور انفرنس سے ہو سکتا ہے۔

سٹرنگ infer ہونے اور حصے معلوم ہونے پر ان حصوں اور مطلوبہ `To` سے بنا نیا ٹیمپلیٹ لٹرل ٹائپ لوٹا سکتے ہیں:

```ts
type ReplaceAll<
  S extends string,
  From extends string,
  To extends string,
> = From extends ""
  ? S
  : S extends `${infer L}${From}${infer R}`
  ? `${L}${To}${R}`
  : S;
```

یہ حل ایک میچ بدلے گا، لیکن ہمیں تمام میچ بدلنے ہیں۔ نئی سٹرنگ کو خود اسی ٹائپ کے پیرامیٹر میں (ریکرسو طور پر) دینے سے یہ آسانی سے ہو جاتا ہے:

```ts
type ReplaceAll<
  S extends string,
  From extends string,
  To extends string,
> = From extends ""
  ? S
  : S extends `${infer L}${From}${infer R}`
  ? ReplaceAll<`${L}${To}${R}`, From, To>
  : S;
```

لیکن اگلی ریکرسو کالوں میں حروف غیر متوقع طور پر بدل سکتے ہیں۔ مثلاً `ReplaceAll<"fooo", "fo", "f">` کال کرنے پر `foo -> fo -> f` ہو جائے گا۔ اس لیے پہلے والی سٹرنگ کا حساب رکھنا ہے:

```typescript
type ReplaceAll<
  S extends string,
  From extends string,
  To extends string,
  Before extends string = "",
> = From extends ""
  ? S
  : S extends `${Before}${infer L}${From}${infer R}`
  ? ReplaceAll<`${Before}${L}${To}${R}`, From, To, `${Before}${L}${To}`>
  : S;
```

## حوالہ جات

- [Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html)
- [Type inference in conditional types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html#inferring-within-conditional-types)
- [Recursive Conditional Types](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-1.html#recursive-conditional-types)
- [Template Literal Types](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-1.html#template-literal-types)
