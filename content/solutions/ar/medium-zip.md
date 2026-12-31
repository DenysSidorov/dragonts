---
id: 4471
title: Zip
lang: ar
level: medium
tags: tuple
origin: ghaiklor
---

## التحدي

في هذا التحدي عليك تنفيذ النوع `Zip<T, U>`، ويجب أن يكون T و U من نوع `Tuple`

```ts
type exp = Zip<[1, 2], [true, false]> // expected to be [[1, true], [2, false]]
```

## الحل

لنصرّح أولًا بنوع أولي سننفذ به حل التحدي. لدينا معاملا نوع: `T` للـ tuple الأول الذي سنجري عليه zip و `U` للثاني:

```typescript
type Zip<T, U> = any;
```

قبل أن نتعمق في التنفيذ دعني أعرض لك بمثال ما معنى zip هنا. لنفترض أن لديك الـ tuple `[1, 2]` والـ tuple `[true, false]`. عليك دمج أول عنصرين من كل tuple في tuple جديد، أي `[1, true]`. ثم تفعل الشيء نفسه مع العنصرين الثانيين، أي `[2, false]`. وأخيرًا عليك وضع هذه الـ tuple في tuple آخر، أي `[[1, true], [2, false]]`. هذا هو معنى zip.

كما ترى، من المهم أن نتمكن من الحصول على العناصر الأولى من الـ tuple. ويمكننا استخدام الاستنتاج لفعل ذلك! خذ الـ tuple الأول `T` واستنتج منه العنصر (`TI`) والذيل (`TT`):

```typescript
type Zip<T, U> = T extends [infer TI, ...infer TT] ? never : never;
```

لكن هناك أيضًا tuple آخر لم نغطه. خذ الـ tuple الثاني `U` وافعل الشيء نفسه: استنتج العنصر (`UI`) والذيل (`UT`):

```typescript
type Zip<T, U> = T extends [infer TI, ...infer TT]
  ? U extends [infer UI, ...infer UT]
    ? never
    : never
  : never;
```

إذا كان في كلا الـ tuple عناصر وذيول يمكننا إجراء zip عليهما. لذلك نعيد tuple فيه `TI` و `UI`:

```typescript
type Zip<T, U> = T extends [infer TI, ...infer TT]
  ? U extends [infer UI, ...infer UT]
    ? [TI, UI]
    : never
  : never;
```

المشكلة أن العناصر الأخرى لا تُعالج. نحصل على tuple واحد فقط ولا شيء غيره. ولإصلاح ذلك يمكننا استدعاء `Zip` من جديد وتمرير الذيلين إليه. وتذكّر أيضًا أننا نحتاج إلى الحصول على tuple من tuple، لذلك نحيطه بأقواس مربعة مرة أخرى:

```typescript
type Zip<T, U> = T extends [infer TI, ...infer TT]
  ? U extends [infer UI, ...infer UT]
    ? [[TI, UI], Zip<TT, UT>]
    : never
  : never;
```

من الرائع إجراء zip على الـ tuple ذاتيًا حتى تنتهي الذيول. لكن النوع `Zip` يعيد في النهاية tuple من tuple، فيُمرَّر داخل tuple من tuple، ولا نريد ذلك. علينا فكّه، فيمكننا استخدام أنواع tuple المتغيرة وفكّ الـ tuple عند استدعاء `Zip`:

```typescript
type Zip<T, U> = T extends [infer TI, ...infer TT]
  ? U extends [infer UI, ...infer UT]
    ? [[TI, UI], ...Zip<TT, UT>]
    : never
  : never;
```

السؤال الأخير الذي بقي هو: ماذا علينا أن نفعل إذا لم تعد هناك ذيول؟ بدلًا من إعادة النوع `never` يمكننا إعادة tuple فارغ فحسب. وبهذا لن يضيف النشر شيئًا إلى الـ tuple.

```typescript
type Zip<T, U> = T extends [infer TI, ...infer TT]
  ? U extends [infer UI, ...infer UT]
    ? [[TI, UI], ...Zip<TT, UT>]
    : []
  : [];
```

## المراجع

- [Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html)
- [Inferring within Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html#inferring-within-conditional-types)
- [Variadic Tuple Types](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-0.html#variadic-tuple-types)
