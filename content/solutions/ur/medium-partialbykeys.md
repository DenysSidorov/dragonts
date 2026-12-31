---
id: 2757
title: PartialByKeys
lang: ur
level: medium
tags: object-keys union
origin: ghaiklor
---

## چیلنج

ایک جینرک `PartialByKeys<T, K>` بنائیں جو دو ٹائپ آرگیومنٹ `T` اور `K` لے۔

`K` بتاتا ہے کہ `T` کی کون سی پراپرٹیاں اختیاری ہوں۔ جب `K` نہ دیا جائے تو عام `Partial<T>` کی طرح تمام پراپرٹیاں اختیاری ہو جائیں۔

مثال کے طور پر

```typescript
interface User {
  name: string
  age: number
  address: string
}

type UserPartialName = PartialByKeys<User, 'name'> // { name?:string; age:number; address:string }
```

## حل

ٹھیک ہے، چیلنج کو تین حصوں میں بانٹتے ہیں۔

- `T` کی وہ تمام پراپرٹیاں نکالیں جو `K` میں ہیں، اور انہیں اختیاری بنائیں۔
- `T` کی وہ تمام پراپرٹیاں نکالیں جو `K` میں نہیں ہیں، اور انہیں ویسا ہی رکھیں۔
- جواب کے لیے اوپر کے دونوں ٹائپ ملا دیں۔

ٹھیک ہے، `K` کو چھوڑ کر `T` کی تمام پراپرٹیاں چن کر نیا ٹائپ کیسے بنائیں؟

درست سمجھے۔ ہم TypeScript کا دیا ہوا `Omit` یوٹیلیٹی ٹائپ استعمال کر سکتے ہیں یا اپنا Omit مددگار ٹائپ بنا سکتے ہیں۔

```typescript
type MyOmit<F, S> = { [P in keyof F as P extends S ? never : P]: F[P] };
type EverythingFromTExceptK<T, K> = MyOmit<T, K>;
```

اب `K` کی وہ تمام پراپرٹیاں لیتے ہیں جو `T` میں ہیں، اور انہیں اختیاری بناتے ہیں۔ یہ [میپڈ ٹائپ](https://www.typescriptlang.org/docs/handbook/2/mapped-types.html) سے ہو سکتا ہے۔

```typescript
type OptionalProperties<T, K> = {
  [P in keyof T as P extends K ? P : never]?: T[P];
};
```

زبردست، ہے نا؟ اب حل کے دونوں حصے ہمارے پاس ہیں، انہیں ملاتے ہیں۔

```typescript
type PartialByKeys<T, K = keyof T> = OptionalProperties<T, K> &
  EverythingFromTExceptK<T, K>;
```

خیال رہے کہ اس سے مسئلہ اب بھی حل نہیں ہوا۔ بنے ہوئے ٹائپ کو غور سے دیکھیں تو `PartialByKeys` سے `{...properties} & {...some other properties}` نکلتا ہے۔ اس لیے حتمی جواب کے لیے دونوں ٹائپ کو ایک ہی ٹائپ میں ملانا ہو گا۔

```typescript
type MyMerge<T> = { [P in keyof T]: T[P] };
type PartialByKeys<T, K = keyof T> = MyMerge<
  OptionalProperties<T, K> & EverythingFromTExceptK<T, K>
>;
```

## حوالہ جات

- [Mapped Types](https://www.typescriptlang.org/docs/handbook/2/mapped-types.html)
- [Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html)
