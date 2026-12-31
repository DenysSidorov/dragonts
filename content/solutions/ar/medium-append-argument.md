---
id: 191
title: Append Argument
lang: ar
level: medium
tags: arguments
origin: ghaiklor
---

## التحدي

لنوع دالة معطى `Fn` وأي نوع `A` (المقصود بكلمة “أي” هنا أننا لا نقيّد النوع، ولا أقصد النوع any 😉) أنشئ نوعًا عامًا يأخذ `Fn` كوسيط أول و `A` كوسيط ثانٍ، ويعطي نوع الدالة `G` المطابق لـ `Fn` لكن مع إضافة الوسيط `A` في آخره.

على سبيل المثال،

```typescript
type Fn = (a: number, b: string) => number

type Result = AppendArgument<Fn, boolean> 
// expected be (a: number, b: string, x: boolean) => number
```

> هذا السؤال منقول من [المقال الأصلي](https://dev.to/macsikora/advanced-typescript-exercises-question-4-495c) للكاتب [@maciejsikora](https://github.com/maciejsikora)

## الحل

تحدٍّ ممتع! فيه استنتاج أنواع وأنواع tuple متغيرة وأنواع شرطية والكثير من الأشياء المثيرة.

لنبدأ باستنتاج معاملات الدالة ونوع إرجاعها. ستساعدنا الأنواع الشرطية في ذلك. وبعد استنتاج الأنواع يمكننا إعادة توقيع الدالة الخاص بنا، وهو حتى الآن نسخة من المدخل:

```ts
type AppendArgument<Fn, A> = Fn extends (args: infer P) => infer R
  ? (args: P) => R
  : never;
```

من الواضح أن هذا الحل ليس جاهزًا بعد. لماذا؟ لأننا نتحقق من أن `Fn` قابل للإسناد إلى الدالة ذات المعامل الواحد `args`. وهذا غير صحيح، فقد يكون لدينا أكثر من معامل أو لا يكون لدينا أي معامل.

لإصلاح ذلك يمكننا استخدام معاملات النشر:

```ts
type AppendArgument<Fn, A> = Fn extends (...args: infer P) => infer R
  ? (args: P) => R
  : never;
```

أصبح الشرط في النوع الشرطي الآن محققًا، فندخل فرع “الصحة” ومعنا معامل النوع `P` (معاملات الدالة) ومعامل النوع `R` (نوع الإرجاع). ومعامل النوع `P` يحتوي على ما نحتاج إليه. لم يبقَ إلا بناء توقيع الدالة الجديد من الأنواع المستنتجة:

```ts
type AppendArgument<Fn, A> = Fn extends (...args: infer P) => infer R
  ? (...args: [...P]) => R
  : never;
```

لدينا نوع يأخذ دالة مدخلة ويعيد دالة جديدة بالأنواع المستنتجة. وبوجوده يمكننا إضافة المعامل المطلوب `A` إلى قائمة المعاملات:

```ts
type AppendArgument<Fn, A> = Fn extends (...args: infer P) => infer R
  ? (...args: [...P, A]) => R
  : never;
```

## المراجع

- [Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html)
- [Type inference in conditional types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html#inferring-within-conditional-types)
- [Variadic Tuple Types](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-0.html#variadic-tuple-types)
- [Rest parameters in function type](https://www.typescriptlang.org/docs/handbook/2/functions.html#rest-parameters-and-arguments)
