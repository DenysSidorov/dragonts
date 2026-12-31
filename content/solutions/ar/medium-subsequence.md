---
id: 8987
title: Subsequence
lang: ar
level: medium
tags: union
origin: ghaiklor
---

## التحدي

لديك مصفوفة من عناصر فريدة، أعد كل المتتاليات الجزئية الممكنة.

المتتالية الجزئية هي متتالية يمكن اشتقاقها من المصفوفة بحذف بعض العناصر أو دون حذف أي عنصر، ودون تغيير ترتيب العناصر المتبقية.

على سبيل المثال:

```typescript
type A = Subsequence<[1, 2]> // [] | [1] | [2] | [1, 2]
```

## الحل

كان هذا التحدي صعبًا حقًا. أثناء حله تذكرت تحديًا آخر شديد الشبه به: [Permutation](./medium-permutation.md). هناك استخدمنا الاستدعاء الذاتي مع أنواع tuple المتغيرة لإنشاء أجزاء من الـ tuple. لكن لنركز على هذا التحدي ونحله خطوة بخطوة.

كالمعتاد، سأبدأ بالحالة الفارغة للنوع الذي نحتاج إلى تنفيذه:

```typescript
type Subsequence<T extends any[]> = any;
```

يبدو التحدي كبيرًا نوعًا ما، لذلك أقترح أن نقسّمه أولًا إلى مهام أصغر. باتباع طريقة “divide and conquer” سيكون من الأسهل تنفيذ هذا النوع.

لنفترض أن لدينا tuple من عنصر واحد. يمكننا استخدام نوع شرطي لاستنتاج قيمته:

```typescript
type Subsequence<T extends any[]> = T extends [infer I] ? never : never;
```

عندما يحتوي معامل النوع `T` على tuple من عنصر واحد سيُستنتج ذلك في معامل النوع `I`. وبهذا نحصل على العنصر من الـ tuple ويمكننا إعادته:

```typescript
type Subsequence<T extends any[]> = T extends [infer I] ? I : never;
```

لكن عندما لا تكون هناك أي عناصر في الـ tuple يمكننا إعادة tuple فارغ:

```typescript
type Subsequence<T extends any[]> = T extends [infer I] ? I : [];
```

بنوع كهذا يمكننا معالجة tuple بلا عناصر أو بعنصر واحد. لكن الأمر يصعب إذا أضفنا عنصرًا آخر إلى الـ tuple المدخل. لن يعالج نوعنا الشرطي أكثر من عنصر واحد، لذلك علينا استنتاج بقية الـ tuple في معامل النوع `R`:

```typescript
type Subsequence<T extends any[]> = T extends [infer I, ...infer R] ? I : [];
```

عند هذه النقطة قسّمنا الـ tuple المدخل إلى عنصر واحد في معامل النوع `I` وبقية الـ tuple في معامل النوع `R`.

وفق مواصفات التحدي علينا إعادة المتتاليات الجزئية كـ tuple. لذلك نغلّف النوع `I` الذي نعيده في tuple:

```typescript
type Subsequence<T extends any[]> = T extends [infer I, ...infer R] ? [I] : [];
```

بدون الاستدعاء الذاتي ليس لدينا إلا متتالية جزئية واحدة، لكن علينا أيضًا تغطية المتتاليات الجزئية لبقية الـ tuple. ولفعل ذلك نستدعي النوع نفسه ذاتيًا لكن على بقية الـ tuple دون العنصر الذي في `I`:

```typescript
type Subsequence<T extends any[]> = T extends [infer I, ...infer R]
  ? [I, ...Subsequence<R>]
  : [];
```

والآن علينا إضافة متتاليات أخرى إلى نوع الاتحاد لنحصل على كل الاحتمالات:

```typescript
type Subsequence<T extends any[]> = T extends [infer I, ...infer R]
  ? [I, ...Subsequence<R>] | Subsequence<R>
  : [];
```

لنلخص ما لدينا بحسب الحالات:

- عندما يكون `T` عبارة عن tuple فارغ لن ينطبق النوع الشرطي وسيعيد tuple فارغًا.
- عندما يكون `T` عبارة عن tuple من عنصر واحد سيتطابق النوع الشرطي. وسيُستنتج العنصر في معامل النوع `I` بينما يكون `R` عبارة عن tuple فارغ. ويعيد استدعاء النوع ذاتيًا مع tuple فارغ، كما في النقطة السابقة، tuple فارغًا.
- عندما يحتوي `T` على أكثر من عنصر فإنه يقسّم الـ tuple إلى tuple أصغر ويمررها ذاتيًا حتى تتحقق الحالتان الأساسيتان أعلاه. وتستمر النتائج في التجمع في نوع الاتحاد.

وهكذا نفذنا نوعًا يعطي المتتاليات الجزئية من الـ tuple.

## المراجع

- [Generics](https://www.typescriptlang.org/docs/handbook/2/generics.html)
- [Generic Constraints](https://www.typescriptlang.org/docs/handbook/2/generics.html#generic-constraints)
- [Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html)
- [Inferring within Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html#inferring-within-conditional-types)
- [Variadic Tuple Types](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-0.html#variadic-tuple-types)
- [Union Types](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html#union-types)
