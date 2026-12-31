---
id: 2946
title: ObjectEntries
lang: ur
level: medium
tags: object-keys
origin: ghaiklor
---

## چیلنج

`Object.entries` کا ٹائپ ورژن بنائیں

مثال کے طور پر

```typescript
interface Model {
  name: string;
  age: number;
  locations: string[] | null;
}
type modelEntries = ObjectEntries<Model> // ['name', string] | ['age', number] | ['locations', string[] | null];
```

## حل

مسئلہ دیکھ کر خیال آتا ہے کہ [میپڈ ٹائپ](https://www.typescriptlang.org/docs/handbook/2/mapped-types.html) سے آبجیکٹ کی ہر کلید پر چلیں اور ہر کلید کے لیے `[key, typeof key]` بنائیں۔

```ts
type ObjectEntries<T> = { [P in keyof T]: [P, T[P]] };
// { key: [key, typeof key], ... }
```

آخر میں، بنے ہوئے ٹائپ کو یونین میں بدلنے کے لیے بس آخر میں `keyof T` لگا دیں گے۔

```ts
type ObjectEntries<T> = { [P in keyof T]: [P, T[P]] }[keyof T];
// [key, typeof key] | ...
```

آپ پوچھیں گے کہ `keyof T` لگانے سے یونین کیسے بنتی ہے؟ فرض کریں آپ کے پاس یہ آبجیکٹ ہے:

```ts
const obj = {
  foo: "bar",
};
```

`foo` پراپرٹی تک پہنچنے کے لیے ڈاٹ آپریٹر (`obj.foo`) یا مربع بریکٹ (`obj["foo"]`) استعمال کر سکتے ہیں۔

اوپر کے حل میں بھی یہی ترکیب ہے۔ چونکہ `keyof T`، `T` کی کوئی بھی کلید ہو سکتی ہے، TypeScript تمام ممکنہ نتائج بنا کر انہیں یونین ٹائپ میں بدل دیتا ہے۔

اپنے مسئلے پر واپس آئیں تو کچھ ٹیسٹ پاس ہو گئے ہیں۔ ناکام ٹیسٹ غور سے دیکھنے پر پتا چلتا ہے:

- تمام اختیاری کلیدوں کو لازمی بنانا ہے۔ یہ "Mapping Modifier" سے ہو سکتا ہے۔
- `Partial` ٹائپ کسی ٹائپ میں undefined شامل کر دیتا ہے، اس لیے اس کا دھیان رکھنا ہے۔

```ts
type HandleUndefined<F, S extends keyof F> = F[S] extends infer R | undefined
  ? R
  : F[S];
type ObjectEntries<T> = {
  [P in keyof T]-?: [P, HandleUndefined<T, P>];
}[keyof T];
```

## حوالہ جات

- [Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html)
- [Mapped Types](https://www.typescriptlang.org/docs/handbook/2/mapped-types.html)
- [Mapping Modifiers](https://www.typescriptlang.org/docs/handbook/2/mapped-types.html#mapping-modifiers)
