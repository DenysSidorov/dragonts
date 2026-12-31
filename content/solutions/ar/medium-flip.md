---
id: 4179
title: Flip
lang: ar
level: medium
tags: object-keys
origin: ghaiklor
---

## التحدي

نفّذ نوع `just-flip-object`. أمثلة:

```typescript
Flip<{ a: "x", b: "y", c: "z" }>; // {x: 'a', y: 'b', z: 'c'}
Flip<{ a: 1, b: 2, c: 3 }>; // {1: 'a', 2: 'b', 3: 'c'}
Flip<{ a: false, b: true }>; // {false: 'a', true: 'b'}
```

لا حاجة إلى دعم الكائنات المتداخلة والقيم التي لا يمكن أن تكون مفاتيح كائن مثل المصفوفات

## الحل

لنبدأ من اللبنات الأساسية ونبني الكائن نفسه، لكن بدلًا من القيمة نعيد المفتاح نفسه.

```ts
type Flip<T> = { [P in keyof T]: P };
// {key: key, ...}
```

والآن لنستبدل مفاتيح النوع الناتج بقيمها باستخدام [صيغة “as”](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-1.html#key-remapping-in-mapped-types):

```ts
type Flip<T> = {
  [P in keyof T as T[P] extends AllowedTypes ? T[P] : never]: P;
};
// {value: key, ...}
```

يجب أن يتضمن نوعنا المساعد `AllowedTypes` كل الأنواع التي يمكن أن تكون مفتاحًا للكائن. وبالنظر إلى الاختبارات يتضح أن string و number و boolean يمكن أن تكون مفاتيح.

```ts
type AllowedTypes = string | number | boolean;
```

لاحظ أن هذا ما زال لا يجتاز كل الاختبارات. وذلك لأن مفاتيح الكائن لا يمكن أن تكون إلا من نوع السلسلة. لذلك علينا تحويل المفاتيح إلى سلاسل.

```ts
type Flip<T> = {
  [P in keyof T as T[P] extends AllowedTypes ? `${T[P]}` : never]: P;
};
```

## المراجع

- [Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html)
- [Key remapping in mapped types](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-1.html#key-remapping-in-mapped-types)
- [Mapped Types](https://www.typescriptlang.org/docs/handbook/2/mapped-types.html)
