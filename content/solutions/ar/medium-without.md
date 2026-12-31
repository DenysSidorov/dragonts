---
id: 5117
title: Without
lang: ar
level: medium
tags: union array
origin: ghaiklor
---

## التحدي

نفّذ نسخة الأنواع من Lodash.without، حيث يأخذ Without<T, U> مصفوفة T وعددًا أو مصفوفة U ويعيد مصفوفة بدون عناصر U.

```ts
type Res = Without<[1, 2], 1>; // expected to be [2]
type Res1 = Without<[1, 2, 4, 1, 5], [1, 2]>; // expected to be [4, 5]
type Res2 = Without<[2, 3, 2, 3, 2, 3, 2, 3], [2, 3]>; // expected to be []
```

## الحل

كان هذا التحدي ممتعًا حقًا. علينا تنفيذ النوع الذي يستطيع ترشيح عناصر من الـ tuple. نبدأ بالنوع الأولي:

```typescript
type Without<T, U> = any;
```

بما أن علينا العمل مع عنصر محدد في الـ tuple، أستخدم الاستنتاج للحصول على عنصر محدد وعلى بقية الـ tuple:

```typescript
type Without<T, U> = T extends [infer H, ...infer T] ? never : never;
```

بوجود عنصر من الـ tuple يمكننا التحقق مما إذا كان هذا العنصر من النوع `U`. نحتاج إلى هذا الفحص لنقرر ما إذا كنا سنضيف العنصر إلى النتيجة أم لا:

```typescript
type Without<T, U> = T extends [infer H, ...infer T]
  ? H extends U
    ? never
    : never
  : never;
```

إذا كان “يوسّع” النوع المدخل `U` فمعناه أننا لا نحتاج إليه في النتيجة. لذلك نتجاوزه ونعيد الـ tuple دونه. لكن بما أن علينا معالجة العناصر الأخرى أيضًا فإننا لا نعيد tuple فارغًا، بل tuple فيه استدعاء ذاتي آخر لـ `Without`:

```typescript
type Without<T, U> = T extends [infer H, ...infer T]
  ? H extends U
    ? [...Without<T, U>]
    : never
  : never;
```

بهذه الطريقة نتجاوز أي شيء محدد في `U` من `T`. لكن إذا قال الفحص إننا لسنا بحاجة إلى تجاوز العنصر فإننا نعيد tuple فيه العنصر نفسه:

```typescript
type Without<T, U> = T extends [infer H, ...infer T]
  ? H extends U
    ? [...Without<T, U>]
    : [H, ...Without<T, U>]
  : never;
```

بقي نوع `never` أخير علينا استبداله. وبما أننا نعمل مع أنواع tuple المتغيرة وننشرها، فعلينا إعادة tuple فارغ بدلًا من `never`:

```typescript
type Without<T, U> = T extends [infer H, ...infer T]
  ? H extends U
    ? [...Without<T, U>]
    : [H, ...Without<T, U>]
  : [];
```

لدينا حل يعمل للحالات التي يُحدَّد فيها `U` كنوع بدائي. لكن في مواصفات التحدي حالة أخرى يمكن فيها تحديده كـ tuple من الأعداد. ولدعم ذلك يمكننا توسيع النوع `U` في `H extends U` إلى نوع شرطي يتحقق من ذلك.

إذا كان `U` عبارة عن tuple من الأعداد فأعد كل عناصره كاتحاد، وإلا فأعد `U` فقط:

```typescript
type Without<T, U> = T extends [infer H, ...infer T]
  ? H extends (U extends number[] ? U[number] : U)
    ? [...Without<T, U>]
    : [H, ...Without<T, U>]
  : [];
```

تهانينا! لقد نفذنا الدالة `.without()` من lodash في نظام الأنواع.

## المراجع

- [Generics](https://www.typescriptlang.org/docs/handbook/2/generics.html)
- [Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html)
- [Inferring within Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html#inferring-within-conditional-types)
- [Recursive Conditional Types](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-1.html#recursive-conditional-types)
