---
id: 12
title: Chainable Options
lang: ar
level: medium
tags: application
origin: ghaiklor
---

## التحدي

الخيارات المتسلسلة شائعة الاستخدام في JavaScript. لكن عند الانتقال إلى TypeScript، هل يمكنك تحديد أنواعها بشكل صحيح؟

في هذا التحدي عليك تحديد نوع كائن أو صنف (كما تشاء) يوفّر دالتين `option(key, value)` و `get()`. في `option` يمكنك توسيع نوع الإعدادات الحالي بالمفتاح والقيمة المعطيين. ويجب أن نصل إلى النتيجة النهائية عبر `get`.

على سبيل المثال

```ts
declare const config: Chainable

const result = config
  .option('foo', 123)
  .option('name', 'type-challenges')
  .option('bar', { value: 'Hello World' })
  .get()

// expect the type of result to be:
interface Result {
  foo: number
  name: string
  bar: {
    value: string
  }
}
```

لا تحتاج إلى كتابة أي منطق js/ts لمعالجة المسألة، بل على مستوى الأنواع فقط.

يمكنك افتراض أن `key` لا يقبل إلا `string` وأن `value` يمكن أن يكون أي شيء، فمرّره كما هو. ولن يُمرر `key` نفسه مرتين.

## الحل

هذا تحدٍّ ممتع حقًا وله استخدام في الواقع. لقد استخدمته شخصيًا كثيرًا عند تنفيذ أنماط Builder مختلفة.

ماذا يطلب منا المؤلف؟ علينا تنفيذ دالتين `option(key, value)` و `get()`. يجب أن يجمع كل استدعاء تالٍ لـ `option(key, value)` معلومات نوع `key` و `value` في مكان ما. وتستمر عملية التجميع حتى استدعاء الدالة `get()` التي تعيد المعلومات المجمَّعة كنوع كائن.

لنبدأ بالواجهة التي يقدمها لنا المؤلف:

```ts
type Chainable = {
  option(key: string, value: any): any;
  get(): any;
};
```

قبل أن نبدأ بتجميع معلومات الأنواع علينا الحصول عليها أولًا. لذلك نستبدل `string` في `key` و `any` في `value` بمعاملات أنواع، حتى يتمكن TypeScript من استنتاج أنواعها وإسنادها إلى تلك المعاملات:

```ts
type Chainable = {
  option<K, V>(key: K, value: V): any;
  get(): any;
};
```

جيد! لدينا الآن معلومات النوع عن `key` و `value`. سيستنتج TypeScript أن `key` نوع سلسلة حرفي وأن `value` نوع عادي. مثلًا، سيؤدي استدعاء `option(‘foo’, 123)` إلى النوعين `key = ‘foo’` و `value = number`.

لدينا المعلومات، لكن أين نجمعها؟ يجب أن يكون مكانًا يحافظ على حالته عبر عدد من استدعاءات الدوال. والمكان الوحيد هنا هو النوع `Chainable` نفسه!

لنضف معامل نوع جديدًا `O` إلى النوع `Chainable`، ولا ننسى أنه كائن فارغ افتراضيًا:

```ts
type Chainable<O = {}> = {
  option<K, V>(key: K, value: V): any;
  get(): any;
};
```

والآن إلى أكثر الأجزاء إثارة، انتبه! نريد أن تعيد `option(key, value)` النوع `Chainable` نفسه (نريد إمكانية تسلسل الاستدعاءات، أليس كذلك) لكن مع معلومات الأنواع المجمَّعة في معامل نوعه. لنستخدم [أنواع التقاطع](https://www.typescriptlang.org/docs/handbook/2/objects.html#intersection-types) لإضافة أنواع جديدة إلى المُجمِّع:

```ts
type Chainable<O = {}> = {
  option<K, V>(key: K, value: V): Chainable<O & { [P in K]: V }>;
  get(): any;
};
```

بقيت أشياء صغيرة. نحصل على خطأ الترجمة “Type ‘K’ is not assignable to type ‘string | number | symbol’.“. والسبب أنه لا يوجد قيد على معامل النوع `K` يقول إنه يجب أن يكون `string`:

```ts
type Chainable<O = {}> = {
  option<K extends string, V>(key: K, value: V): Chainable<O & { [P in K]: V }>;
  get(): any;
};
```

كل شيء جاهز! والآن عندما يستدعي المطوّر الدالة `get()` يجب أن تعيد معامل النوع `O` من `Chainable`، وهو يحتوي على معلومات الأنواع المجمَّعة من استدعاءات `option(key, value)` السابقة:

```ts
type Chainable<O = {}> = {
  option<K extends string, V>(key: K, value: V): Chainable<O & { [P in K]: V }>;
  get(): O;
};
```

## المراجع

- [Intersection Types](https://www.typescriptlang.org/docs/handbook/2/objects.html#intersection-types)
- [Mapped Types](https://www.typescriptlang.org/docs/handbook/2/mapped-types.html)
- [Generics](https://www.typescriptlang.org/docs/handbook/2/generics.html)
