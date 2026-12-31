---
id: 5310
title: Join
lang: ur
level: medium
tags: array
origin: ghaiklor
---

## چیلنج

Array.join کا ٹائپ ورژن بنائیں۔ Join<T, U> ایرے T اور سٹرنگ یا عدد U لیتا ہے اور U سے جڑا ہوا ایرے T لوٹاتا ہے۔

```ts
type Res = Join<["a", "p", "p", "l", "e"], "-">; // expected to be 'a-p-p-l-e'
type Res1 = Join<["Hello", "World"], " ">; // expected to be 'Hello World'
type Res2 = Join<["2", "2", "2"], 1>; // expected to be '21212'
type Res3 = Join<["o"], "u">; // expected to be 'o'
```

## حل

پہلی نظر میں سب سے آسان حل یہ ہے کہ ٹپل کے آئٹم پر ایک ایک کر کے چلیں اور ان کے مواد اور جداکار والا ٹیمپلیٹ لٹرل ٹائپ لوٹائیں۔

جس ٹائپ کو بنانا ہے، اس کی خالی شکل سے شروع کرتے ہیں:

```typescript
type Join<T, U> = any;
```

ٹپل پر چلنے کی کلاسیکی ترکیب ہے پہلا عنصر اور باقی infer کرنا، پھر ریکرشن۔ پہلے انفرنس لگاتے ہیں:

```typescript
type Join<T, U> = T extends [infer S, ...infer R] ? never : never;
```

یہاں ہم ٹپل کی سٹرنگ (`S`) اور باقی (`R`) infer کرتے ہیں۔ infer کی ہوئی سٹرنگ کا کیا کریں؟ اس کے بعد ٹائپ پیرامیٹر `U` سے جداکار جوڑنا ہے:

```typescript
type Join<T, U> = T extends [infer S, ...infer R] ? `${S}${U}` : never;
```

اس ٹائپ سے ہم ٹپل کے پہلے عنصر میں جداکار جوڑ سکتے ہیں۔ لیکن یہ ٹپل کے آخر تک کرنا ہے، اس لیے باقی کو جوڑتے رہتے ہیں:

```typescript
type Join<T, U> = T extends [infer S, ...infer R]
  ? `${S}${U}${Join<R, U>}`
  : never;
```

لیکن وہ صورت رہ گئی جب جوڑنے کو کوئی عنصر نہ ہو۔ تب خالی سٹرنگ لوٹاتے ہیں تاکہ نتیجے میں کچھ خراب نہ ہو:

```typescript
type Join<T, U> = T extends [infer S, ...infer R]
  ? `${S}${U}${Join<R, U>}`
  : "";
```

حل کام کرتا لگتا ہے، لیکن کمپائلر کی کچھ خرابیاں ہیں۔ پہلے انہیں ٹھیک کرتے ہیں۔ پہلی یہ ہے “Type 'S' is not assignable to type 'string | number | bigint | boolean | null | undefined'”۔ یہی خرابی ٹائپ پیرامیٹر `U` پر بھی ہے۔ جینرک پر پابندیاں لگا کر اسے ٹھیک کر سکتے ہیں:

```typescript
type Join<T extends string[], U extends string | number> = T extends [
  infer S,
  ...infer R,
]
  ? `${S}${U}${Join<R, U>}`
  : "";
```

یہ پابندیاں جانچتی ہیں کہ ان پٹ ٹائپ پیرامیٹر وہی ہیں جن کی توقع ہے۔ اب کمپائلر کو بتانا ہے کہ جو ٹائپ ہم infer کر رہے ہیں وہ بھی سٹرنگ ہیں۔ اس لیے انفرنس والی جگہ پر بھی یہی لگاتے ہیں:

```typescript
type Join<T extends string[], U extends string | number> = T extends [
  infer S extends string,
  ...infer R extends string[],
]
  ? `${S}${U}${Join<R, U>}`
  : "";
```

کافی قریب ہیں، لیکن ابھی نہیں... یہ حل آخر میں ایک ڈیش جوڑ دیتا ہے جو ہمیں نہیں چاہیے۔ مثلاً apple دینے پر ملے گا:

```typescript
type R0 = Join<["a", "p", "p", "l", "e"], "-">;
// type R0 = "a-p-p-l-e-"
```

اسے وہاں سے کیسے ہٹائیں؟ سیدھا جداکار رکھنے کے بجائے جانچتے ہیں کہ کچھ سٹرنگ باقی ہیں یا نہیں:

```typescript
type Join<T extends string[], U extends string | number> = T extends [
  infer S extends string,
  ...infer R extends string[],
]
  ? `${S}${R["length"] extends 0 ? never : never}${Join<R, U>}`
  : "";
```

اس کے لیے ٹپل `R` کی `length` دیکھتے ہیں جس میں باقی حصہ ہے۔ اگر باقی خالی ہو تو آگے کچھ کرنا نہیں، اس لیے وہاں جداکار کی ضرورت نہیں:

```typescript
type Join<T extends string[], U extends string | number> = T extends [
  infer S extends string,
  ...infer R extends string[],
]
  ? `${S}${R["length"] extends 0 ? "" : never}${Join<R, U>}`
  : "";
```

باقی تمام صورتوں میں جداکار رکھتے ہیں:

```typescript
type Join<T extends string[], U extends string | number> = T extends [
  infer S extends string,
  ...infer R extends string[],
]
  ? `${S}${R["length"] extends 0 ? "" : U}${Join<R, U>}`
  : "";
```

## حوالہ جات

- [Generics](https://www.typescriptlang.org/docs/handbook/2/generics.html)
- [Generic Constraints](https://www.typescriptlang.org/docs/handbook/2/generics.html#generic-constraints)
- [Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html)
- [Inferring within Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html#inferring-within-conditional-types)
- [Variadic Tuple Types](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-0.html#variadic-tuple-types)
- [Template Literal Types](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-1.html#template-literal-types)
- [Indexed Access Types](https://www.typescriptlang.org/docs/handbook/2/indexed-access-types.html)
- [Recursive Conditional Types](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-1.html#recursive-conditional-types)
