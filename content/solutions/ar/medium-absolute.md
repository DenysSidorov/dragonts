---
id: 529
title: Absolute
lang: ar
level: medium
tags: math template-literal
origin: ghaiklor
---

## التحدي

نفّذ النوع `Absolute` الذي يقبل string أو number أو bigint. يجب أن يكون الناتج سلسلة تمثل عددًا موجبًا

على سبيل المثال

```ts
type Test = -100
type Result = Absolute<Test> // expected to be "100"
```

## الحل

أسهل طريقة للحصول على القيمة المطلقة لعدد هي تحويله إلى سلسلة وحذف الإشارة “-”. لا أمزح، حرفيًا، احذف الإشارة “-”.

يمكننا فعل ذلك بالتحقق مما إذا كان القالب الحرفي للنوع يحتوي على الإشارة “-”، فإن كان كذلك نستنتج الجزء الخالي من الإشارة “-”، وإلا نعيد النوع نفسه:

```typescript
type Absolute<T extends number | string | bigint> = T extends `-${infer N}`
  ? N
  : T;
```

مثلًا، إذا أعطينا النوع `T = “-50”` فسيطابق `“-<N>”`، حيث يصبح `N` هو “50” فقط. هكذا يعمل الأمر.

نلاحظ أن بعض الاختبارات ما زالت تفشل. والسبب أننا لا نعيد سلسلة نصية في كل مرة. فعند إعطاء عدد موجب لا يطابق النوع الحرفي فيُعاد العدد، بينما علينا إعادة سلسلة نصية.

لنصلح ذلك بتغليف `T` في نوع قالب حرفي:

```typescript
type Absolute<T extends number | string | bigint> = T extends `-${infer N}`
  ? N
  : `${T}`;
```

ومع ذلك تفشل بعض الاختبارات. نحن لا نعالج الحالة التي يكون فيها `T` عددًا سالبًا. لن يطابق العدد نوع القالب الحرفي في الشرط، فيُعاد العدد السالب كسلسلة نصية. ولتجاوز ذلك يمكننا تحويل العدد إلى سلسلة:

```typescript
type Absolute<T extends number | string | bigint> = `${T}` extends `-${infer N}`
  ? N
  : `${T}`;
```

وفي النتيجة حصلنا على نوع يأخذ أي `number` أو `string` أو `bigint` ويحوّله إلى سلسلة. بعد ذلك يستنتج العدد دون الإشارة “-” ويعيده، أو يعيد السلسلة دون تغيير.

## المراجع

- [Template Literal Types](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-1.html#template-literal-types)
- [Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html)
- [Type inference in conditional types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html#inferring-within-conditional-types)
