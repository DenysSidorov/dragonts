---
id: 2070
title: Drop Char
lang: ur
level: medium
tags: template-literal infer
origin: ghaiklor
---

## چیلنج

سٹرنگ سے بتایا گیا حرف نکال دیں۔

مثال کے طور پر:

```ts
type Butterfly = DropChar<' b u t t e r f l y ! ', ' '> // 'butterfly!'
```

## حل

یہ چیلنج حل کرنے کے لیے ٹیمپلیٹ لٹرل ٹائپ جاننا ضروری ہے۔ آپ TypeScript ہینڈ بک میں ان کے بارے میں [مزید پڑھ سکتے ہیں](https://www.typescriptlang.org/docs/handbook/2/template-literal-types.html)۔

ٹیمپلیٹ لٹرل ٹائپ سے ہم سٹرنگ کے ضروری حصے infer کر کے جانچ سکتے ہیں کہ حصہ وہی ہے جس کی توقع تھی۔ سب سے سادہ صورت سے شروع کرتے ہیں: سٹرنگ کا بایاں اور دایاں حصہ infer کرنا۔ ان کے بیچ کا جداکار خود وہی حرف ہے۔

```typescript
type DropChar<S, C> = S extends `${infer L}${C}${infer R}` ? never : never;
```

یوں لکھنے پر ہمیں کمپائل کی خرابی “Type ‘C’ is not assignable to type ‘string | number | bigint | boolean | null | undefined’.“ ملتی ہے۔ جینرک پابندی لگانے سے یہ ٹھیک ہو جائے گی۔

```typescript
type DropChar<S, C extends string> = S extends `${infer L}${C}${infer R}`
  ? never
  : never;
```

اب صاف نظر آتا ہے کہ ہمارے پاس تمام حصے اور ان کے بیچ `C` والا حرف ہے۔ چونکہ `C` کو نکالنا ہے، ہم اس کے بغیر بایاں اور دایاں حصہ لوٹاتے ہیں۔

```typescript
type DropChar<S, C extends string> = S extends `${infer L}${C}${infer R}`
  ? `${L}${R}`
  : never;
```

اس طرح ہم نے سٹرنگ سے ایک حرف نکال دیا۔ باقیوں کو نکالنے کے لیے ٹائپ کو ریکرسو طور پر کال کر کے نکالتے رہنا ہے۔

```typescript
type DropChar<S, C extends string> = S extends `${infer L}${C}${infer R}`
  ? DropChar<`${L}${R}`, C>
  : never;
```

ہم نے تمام صورتیں سنبھال لیں، سوائے اس کے جب مطلوبہ پیٹرن موجود ہی نہ ہو۔ تب ہم آئی ہوئی سٹرنگ ہی لوٹا دیتے ہیں۔

```typescript
type DropChar<S, C extends string> = S extends `${infer L}${C}${infer R}`
  ? DropChar<`${L}${R}`, C>
  : S;
```

## حوالہ جات

- [Template Literal Types](https://www.typescriptlang.org/docs/handbook/2/template-literal-types.html)
- [Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html)
- [Inferring within Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html#inferring-within-conditional-types)
