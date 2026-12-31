---
id: 2759
title: RequiredByKeys
lang: ur
level: medium
tags: object-keys
origin: ghaiklor
---

## چیلنج

ایک جینرک `RequiredByKeys<T,  K>` بنائیں جو دو ٹائپ آرگیومنٹ `T` اور `K` لے۔

`K` بتاتا ہے کہ `T` کی کون سی پراپرٹیاں لازمی ہوں۔ جب `K` نہ دیا جائے تو عام `Required<T>` کی طرح تمام پراپرٹیاں لازمی ہو جائیں۔

مثال کے طور پر

```typescript
interface User {
  name?: string
  age?: number
  address?: string
}

type UserRequiredName = RequiredByKeys<User, 'name'> // { name: string; age?: number; address?: string }

```

## حل

چیلنج کہتا ہے کہ `K` میں موجود تمام پراپرٹیوں کو لازمی بنانا ہے۔ تو پہلے یہ تمام پراپرٹیاں لیتے ہیں۔

```ts
type RequiredProperties<T, K> = {
  [P in keyof T as P extends K ? P : never]-?: T[P];
};
```

دھیان دیں کہ اوپر ہم نے `-?` استعمال کیا ہے۔ اسے [Mapping Modifier](https://www.typescriptlang.org/docs/handbook/2/mapped-types.html#mapping-modifiers) کہتے ہیں۔ یہ TypeScript کو بتاتا ہے کہ کسی بھی پراپرٹی پر اختیاری موڈیفائر `?` نہیں چاہیے۔

اب **لازمی** پراپرٹیاں ہمارے پاس ہیں، تو وہ تمام پراپرٹیاں لیتے ہیں جنہیں چھونا نہیں ہے۔ یہ وہ پراپرٹیاں ہیں جو `K` میں نہیں ہیں۔

```ts
type MyOmit<F, S> = { [P in keyof F as P extends S ? never : P]: F[P] };

type EverythingFromTExceptK<T, K> = MyOmit<T, K>;
```

حل کے دونوں حصے ہمارے پاس ہیں، تو انہیں ایک ہی ٹائپ میں ملاتے ہیں۔

```ts
type MyMerge<T> = { [P in keyof T]: T[P] };

type RequiredByKeys<T, K = keyof T> = MyMerge<
  RequiredProperties<T, K> & EverythingFromTExceptK<T, K>
>;
```

## حوالہ جات

- [Mapped Types](https://www.typescriptlang.org/docs/handbook/2/mapped-types.html)
- [Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html)
- [Mapping Modifier](https://www.typescriptlang.org/docs/handbook/2/mapped-types.html#mapping-modifiers)
