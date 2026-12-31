---
id: 1978
title: Percentage Parser
lang: ar
level: medium
tags: parser
origin: ghaiklor
---

## التحدي

نفّذ PercentageParser<T extends string>. وفق التعبير النمطي `/^(\+|\-)?(\d*)?(\%)?$/` طابق T واحصل على ثلاث مطابقات.

يجب أن تكون البنية: [`زائد أو ناقص`, `العدد`, `الوحدة`]. إذا لم تُلتقط قيمة فالافتراضي سلسلة فارغة.

على سبيل المثال:

```ts
type PString1 = ""
type PString2 = "+85%"
type PString3 = "-85%"
type PString4 = "85%"
type PString5 = "85"

type R1 = PercentageParser<PString1> // expected ['', '', '']
type R2 = PercentageParser<PString2> // expected ["+", "85", "%"]
type R3 = PercentageParser<PString3> // expected ["-", "85", "%"]
type R4 = PercentageParser<PString4> // expected ["", "85", "%"]
type R5 = PercentageParser<PString5> // expected ["", "85", ""]
```

## الحل

تحليل شيء ما مهمة ممتعة حقًا (بالنسبة لي على الأقل). لكن لا يوجد الكثير مما يمكننا فعله هنا، لأن كل ما لدينا هو نظام الأنواع. لن يكون الحل مذهلًا تتذكره الأجيال، لكنه سيكون معقولًا بالتأكيد.

علينا تحليل ثلاثة أشياء من السلسلة: الإشارة والعدد وعلامة النسبة المئوية. ولتبسيط الحل لنقسّم المهمة إلى ثلاثة أنواع منفصلة. سيحلل النوع الأول الإشارة من السلسلة، ويعيد الثاني العدد، ويعيد الثالث علامة النسبة المئوية.

لنبدأ بالإشارة أولًا. علينا التحقق مما إذا كان الحرف الأول في السلسلة زائدًا أو ناقصًا. ولفعل ذلك علينا استنتاج الحرف الأول:

```typescript
type ParseSign<T extends string> = T extends `${infer S}${any}` ? never : never;
```

بوجود الحرف الأول في معامل النوع `S` يمكننا التحقق مما إذا كان زائدًا أو ناقصًا. فإذا كان كذلك نعيد `S`، أي الإشارة التي استنتجناها للتو. وفي كل الحالات الأخرى نعيد سلسلة فارغة، ومعناها أنه لا توجد علامة زائد أو ناقص:

```typescript
type ParseSign<T extends string> = T extends `${infer S}${any}`
  ? S extends "+" | "-"
    ? S
    : ""
  : "";
```

بهذه الطريقة حصلنا على نوع يعيد الإشارة إذا كانت موجودة في السلسلة. ويمكننا الآن فعل الشيء نفسه لعلامة النسبة المئوية.

لنتحقق مما إذا كانت هناك علامة نسبة مئوية في نهاية السلسلة الواردة:

```typescript
type ParsePercent<T extends string> = T extends `${any}%` ? never : never;
```

إذا كانت هناك علامة نسبة مئوية نعيد... علامة النسبة المئوية، وإلا نعيد سلسلة فارغة. هذا كل ما في الأمر.

```typescript
type ParsePercent<T extends string> = T extends `${any}%` ? "%" : "";
```

بوجود محللين يحللان العلامتين يمكننا البدء بالتفكير في العدد نفسه. علينا استنتاج جزء السلسلة الواقع بين العلامتين. والمشكلة أن العلامتين اختياريتان.

لمعالجة الحرف الاختياري علينا إعادة الفحص نفسه الذي أجريناه من قبل. لماذا؟ لأننا إذا لم نحذف العلامات فستظهر في العدد. ولا نريد ذلك. إذا وُجدت علامات نريد حذفها، وإذا لم توجد فلا.

لكننا محظوظون، فقد فعلنا ذلك بالفعل في المحللين السابقين. ولم يبقَ إلا دمجهما واستنتاج العدد:

```typescript
type ParseNumber<T extends string> =
  T extends `${ParseSign<T>}${infer N}${ParsePercent<T>}` ? never : never;
```

هل ترى ما يحدث؟ نحلل الإشارة أولًا، فإذا كانت موجودة نحصل على حرف الإشارة، فيصبح جزءًا من نوع القالب الحرفي. ونتيجة لذلك تُستبعد الإشارة من الجزء المستنتج. وكذلك علامة النسبة المئوية. إذا كانت موجودة فستصبح جزءًا من نوع القالب الحرفي لا من الجزء المستنتج.

لم يبقَ لدينا إلا العدد الذي نستنتجه بواسطة `infer`. لنُعِده:

```typescript
type ParseNumber<T extends string> =
  T extends `${ParseSign<T>}${infer N}${ParsePercent<T>}` ? N : "";
```

أراهن أنك عرفت كيف نجمعها كلها. وفق مواصفات التحدي علينا إعادة tuple من ثلاثة عناصر. لنفعل ذلك ونملأه بأنواعنا:

```typescript
type PercentageParser<A extends string> = [
  ParseSign<A>,
  ParseNumber<A>,
  ParsePercent<A>,
];
```

تهانينا! لقد نفذنا محللًا بسيطًا في نظام الأنواع.

## المراجع

- [Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html)
- [Inferring within Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html#inferring-within-conditional-types)
- [Template Literal Types](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-1.html#template-literal-types)
