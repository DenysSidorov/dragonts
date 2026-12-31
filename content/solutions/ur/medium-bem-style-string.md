---
id: 3326
title: BEM Style String
lang: ur
level: medium
tags: template-literal union tuple
origin: ghaiklor
---

## چیلنج

Block, Element, Modifier طریقہ (BEM)، CSS میں کلاسوں کے نام رکھنے کا ایک مقبول طریقہ ہے۔

مثلاً بلاک کمپوننٹ `btn` لکھا جاتا ہے، بلاک پر منحصر ایلیمنٹ `btn__price`، اور بلاک کی شکل بدلنے والا موڈیفائر `btn--big` یا `btn__price--warning`۔

`BEM<B, E, M>` بنائیں جو ان تین پیرامیٹروں سے سٹرنگ کی یونین بنائے۔ یہاں `B` سٹرنگ لٹرل ہے، `E` اور `M` سٹرنگ کے ایرے ہیں (خالی ہو سکتے ہیں)۔

## حل

اس چیلنج میں ہمیں قاعدوں کے مطابق ایک خاص سٹرنگ بنانی ہے۔ قاعدے 3 ہیں: Block، Element اور Modifier۔ حل کو سادہ دکھانے کے لیے میری تجویز ہے کہ انہیں تین الگ ٹائپ میں بانٹ دیں۔

پہلے سے شروع کرتے ہیں، یعنی Block سے:

```typescript
type Block<B extends string> = any;
```

یہ کافی آسان ہے، کیونکہ یہاں بس ان پٹ ٹائپ پیرامیٹر والا ٹیمپلیٹ لٹرل ٹائپ لوٹانا ہے:

```typescript
type Block<B extends string> = `${B}`;
```

اگلا Element ہے۔ یہ Block جیسا سیدھا ٹیمپلیٹ لٹرل ٹائپ نہیں، کیونکہ عناصر کا ایرے خالی بھی ہو سکتا ہے۔ اس لیے جانچنا ہے کہ ایرے خالی نہیں، اور تبھی سٹرنگ بنانی ہے۔ ہم جانتے ہیں کہ خالی ایرے پر `T[number]` سے `never` ٹائپ ملتا ہے، اس لیے کنڈیشنل ٹائپ سے یہ جانچ سکتے ہیں:

```typescript
type Element<E extends string[]> = E[number] extends never ? never : never;
```

اگر عناصر کا ایرے خالی ہو تو بس خالی لٹرل ٹائپ لوٹانا ہے (سابقہ `__` والی سٹرنگ کی ضرورت نہیں):

```typescript
type Element<E extends string[]> = E[number] extends never ? `` : never;
```

جب معلوم ہو جائے کہ ایرے خالی نہیں تو سابقہ `__` لگا کر ان عناصر کو ٹیمپلیٹ لٹرل ٹائپ میں ملانا ہے:

```typescript
type Element<E extends string[]> = E[number] extends never
  ? ``
  : `__${E[number]}`;
```

یہی منطق آخری، یعنی Modifier پر لگاتے ہیں۔ اگر موڈیفائر کا ایرے خالی ہو تو خالی لٹرل ٹائپ لوٹائیں۔ ورنہ سابقے کے ساتھ موڈیفائر کی یونین لوٹائیں:

```typescript
type Modifier<M extends string[]> = M[number] extends never
  ? ``
  : `--${M[number]}`;
```

اب بس ان 3 ٹائپ کو اپنے ابتدائی ٹائپ میں ملانا ہے:

```typescript
type BEM<
  B extends string,
  E extends string[],
  M extends string[],
> = `${Block<B>}${Element<E>}${Modifier<M>}`;
```

تمام 4 ٹائپ سمیت پورا حل یوں دکھتا ہے:

```typescript
type Block<B extends string> = `${B}`;
type Element<E extends string[]> = E[number] extends never
  ? ``
  : `__${E[number]}`;
type Modifier<M extends string[]> = M[number] extends never
  ? ``
  : `--${M[number]}`;
type BEM<
  B extends string,
  E extends string[],
  M extends string[],
> = `${Block<B>}${Element<E>}${Modifier<M>}`;
```

## حوالہ جات

- [Generics](https://www.typescriptlang.org/docs/handbook/2/generics.html)
- [Generic Constraints](https://www.typescriptlang.org/docs/handbook/2/generics.html#generic-constraints)
- [Template Literal Types](https://www.typescriptlang.org/docs/handbook/2/template-literal-types.html)
- [Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html)
