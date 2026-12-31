---
id: 20
title: Promise.all
lang: ur
level: medium
tags: array built-in
origin: ghaiklor
---

## چیلنج

فنکشن `PromiseAll` کو ٹائپ دیں جو PromiseLike آبجیکٹ کا ایرے لیتا ہے۔ لوٹائی جانے والی قدر `Promise<T>` ہونی چاہیے جہاں `T` مکمل ہوئے نتائج کا ایرے ہے۔

```ts
const promise1 = Promise.resolve(3);
const promise2 = 42;
const promise3 = new Promise<string>((resolve, reject) => {
  setTimeout(resolve, 100, 'foo');
});

// expected to be `Promise<[number, 42, string]>`
const p = PromiseAll([promise1, promise2, promise3] as const)
```

## حل

میری رائے میں دلچسپ چیلنج ہے۔ اسے قدم بہ قدم سمجھاتا ہوں۔

سب سے سادہ حل سے شروع کرتے ہیں: `Promise<T>` لوٹانے والا فنکشن۔ آخر `Promise<T>` ہی لوٹانا ہے، جہاں `T` مکمل ہوئے پرامس کے ٹائپ کا ایرے ہے:

```ts
declare function PromiseAll<T>(values: T): Promise<T>;
```

اب سوچتے ہیں کہ مکمل ہوئے پرامس کے ٹائپ کیسے نکالیں۔ شروعات اس بات سے کہ `values` ایک ایرے ہے۔ اسے ٹائپ میں دکھاتے ہیں۔ [ویری ایڈک ٹپل ٹائپ](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-0.html#variadic-tuple-types) سے اس کے ٹائپ کھول سکتے ہیں، جس سے عناصر کے ساتھ کام آسان ہو جائے:

```ts
declare function PromiseAll<T extends unknown[]>(values: [...T]): Promise<T>;
```

اُف، کمپائل کی خرابی ملی: “Argument of type ‘readonly [1, 2, 3]’ is not assignable to parameter of type ‘[1, 2, 3]’.“۔ وجہ یہ ہے کہ ہم نے `values` پیرامیٹر میں `readonly` موڈیفائر کی توقع نہیں کی تھی۔ پیرامیٹر میں موڈیفائر لگا کر اسے ٹھیک کرتے ہیں:

```ts
declare function PromiseAll<T extends unknown[]>(
  values: readonly [...T],
): Promise<T>;
```

اب حل ایک ٹیسٹ پر کام بھی کرتا ہے۔ وجہ یہ ہے کہ اس ٹیسٹ میں پرامس نہیں ہیں۔ ہم `Promise<T>` لوٹاتے ہیں، جہاں `T` بس `values` پیرامیٹر والے ٹائپ کا ایرے ہے۔ لیکن `values` میں `Promise` آتے ہی سب بگڑ جاتا ہے۔

وجہ یہ ہے کہ ہم `Promise` سے ٹائپ نہیں کھولتے، اسے جوں کا توں لوٹا دیتے ہیں۔ اس لیے `T` کو ایسے کنڈیشنل ٹائپ سے بدلتے ہیں جو جانچے کہ عنصر واقعی `Promise` ہے یا نہیں۔ اگر ہے تو اندر کا ٹائپ لوٹاتے ہیں، ورنہ ٹائپ بغیر بدلے:

```ts
declare function PromiseAll<T extends unknown[]>(
  values: readonly [...T],
): Promise<T extends Promise<infer R> ? R : T>;
```

حل اب بھی کام نہیں کرتا، کیونکہ `T` یونین نہیں، ٹپل ہے۔ اس لیے ٹپل کے ہر عنصر پر چل کر جانچنا ہے کہ قدر `Promise` ہے یا نہیں:

```ts
declare function PromiseAll<T extends unknown[]>(
  values: readonly [...T],
): Promise<{ [P in keyof T]: T[P] extends Promise<infer R> ? R : T[P] }>;
```

## حوالہ جات

- [Variadic Tuple Types](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-0.html#variadic-tuple-types)
- [Mapped Types](https://www.typescriptlang.org/docs/handbook/2/mapped-types.html)
- [Index Types](https://www.typescriptlang.org/docs/handbook/2/indexed-access-types.html)
- [Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html)
- [Type inference in conditional types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html#inferring-within-conditional-types)
