---
id: 1367
title: Remove Index Signature
lang: ur
level: medium
tags: object-keys
origin: ghaiklor
---

## چیلنج

`RemoveIndexSignature<T>` بنائیں جو آبجیکٹ ٹائپ سے انڈیکس سگنیچر نکال دے۔

مثال کے طور پر:

```ts
type Foo = {
  [key: string]: any
  foo(): void
}

type A = RemoveIndexSignature<Foo> // expected { foo(): void }
```

## حل

یہاں ہمارا واسطہ آبجیکٹ سے ہے۔ شرط لگاتا ہوں کہ آگے میپڈ ٹائپ کام آئیں گے۔ لیکن پہلے مسئلے کو سمجھ کر ضرورت معلوم کرتے ہیں۔

ہمیں آبجیکٹ ٹائپ سے انڈیکس سگنیچر نکالنے کو کہا گیا ہے۔ وہ کیسے ظاہر ہوتے ہیں؟ `keyof` آپریٹر سے جھانک کر دیکھ سکتے ہیں۔

مثلاً “Bar” نام کے ٹائپ پر `keyof` لگانے سے ملتا ہے:

```typescript
type Bar = { [key: number]: any; bar(): void }; // number | “bar”
```

دلچسپ بات ہے، آبجیکٹ کی معلوم کلیدیں سٹرنگ ٹائپ لٹرل کی شکل میں ظاہر ہوتی ہیں۔ جبکہ انڈیکس سگنیچر کا ٹائپ بس `number` یا `string` جیسا ہوتا ہے۔

اس سے مجھے خیال آیا کہ جو کلیدیں ٹائپ لٹرل نہیں ہیں انہیں چھاننا ہے۔ لیکن کیسے جانچیں کہ ٹائپ، ٹائپ لٹرل ہے یا نہیں؟ سیٹ کی خصوصیت استعمال کر کے دیکھ سکتے ہیں کہ ایک سیٹ دوسرے کا ذیلی سیٹ ہے یا نہیں۔ مثلاً ٹائپ لٹرل “foo” string کو extend کرتا ہے، لیکن اس کا الٹ نہیں، کیونکہ “foo” اتنا محدود ہے کہ سارے string اس میں نہیں آ سکتے۔

```typescript
"foo" extends string // true
string extends "foo" // false
```

اسی سے ایسا ٹائپ بناتے ہیں جو string اور number کو چھان کر صرف ٹائپ لٹرل چھوڑے۔ پہلے `string` والی صورت جانچتے ہیں:

```typescript
type TypeLiteralOnly<T> = string extends T ? never : never;
```

اگر `T`، `string` ہو تو شرط `true` ہوتی ہے۔ `string` ملے تو کیا کریں؟ `never` ٹائپ لوٹا کر اسے چھوڑ دیتے ہیں۔ ورنہ یہی جانچ `number` ٹائپ کے لیے کرتے ہیں:

```typescript
type TypeLiteralOnly<T> = string extends T
  ? never
  : number extends T
  ? never
  : never;
```

اگر `T` نہ `string` ہو نہ `number` تو؟ مطلب یہ ٹائپ لٹرل ہے، اس لیے اسے لوٹا دیتے ہیں:

```typescript
type TypeLiteralOnly<T> = string extends T
  ? never
  : number extends T
  ? never
  : T;
```

اب ہمارے پاس ایسا ریپر ہے جو انڈیکس سگنیچر چھان کر صرف ٹائپ لٹرل لوٹاتا ہے۔ اسے ہر کلید پر کیسے لگائیں؟ میپڈ ٹائپ سے!

پہلے ٹائپ کی ایک نقل بناتے ہیں:

```typescript
type RemoveIndexSignature<T> = { [P in keyof T]: T[P] };
```

کلیدوں پر چلتے ہوئے اپنے ریپر سے انہیں ری میپ کر سکتے ہیں۔ ہر کلید پر `TypeLiteralOnly` کال کرتے ہیں:

```typescript
type RemoveIndexSignature<T> = { [P in keyof T as TypeLiteralOnly<P>]: T[P] };
```

اس طرح کلیدوں پر چلتے ہوئے انڈیکس سگنیچر چھن جاتے ہیں اور صرف ٹائپ لٹرل بچتے ہیں۔

```typescript
type TypeLiteralOnly<T> = string extends T
  ? never
  : number extends T
  ? never
  : T;
type RemoveIndexSignature<T> = { [P in keyof T as TypeLiteralOnly<P>]: T[P] };
```

## حوالہ جات

- [Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html)
- [Mapped Types](https://www.typescriptlang.org/docs/handbook/2/mapped-types.html)
- [Key remapping via as](https://www.typescriptlang.org/docs/handbook/2/mapped-types.html#key-remapping-via-as)
