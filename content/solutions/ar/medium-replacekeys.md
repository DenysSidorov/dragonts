---
id: 1130
title: ReplaceKeys
lang: ar
level: medium
tags: object-keys
origin: ghaiklor
---

## التحدي

نفّذ النوع ReplaceKeys الذي يستبدل المفاتيح في أنواع الاتحاد. إذا لم يكن المفتاح موجودًا في نوع ما فتجاوز الاستبدال. يأخذ النوع ثلاثة وسائط.

على سبيل المثال:

```ts
type NodeA = {
  type: "A"
  name: string
  flag: number
}

type NodeB = {
  type: "B"
  id: number
  flag: number
}

type NodeC = {
  type: "C"
  name: string
  flag: number
}

type Nodes = NodeA | NodeB | NodeC

type ReplacedNodes = ReplaceKeys<
  Nodes,
  "name" | "flag",
  { name: number; flag: string }
> // {type: 'A', name: number, flag: string} | {type: 'B', id: number, flag: string} | {type: 'C', name: number, flag: string} // would replace name from string to number, replace flag from number to string.

type ReplacedNotExistKeys = ReplaceKeys<Nodes, "name", { aa: number }> // {type: 'A', name: never, flag: number} | NodeB | {type: 'C', name: never, flag: number} // would replace name to never
```

## الحل

لدينا واجهات في اتحاد علينا المرور عليها واستبدال مفاتيحها. ستساعدنا التوزيعية بالتأكيد هنا، وكذلك أنواع mapped.

سأبدأ بحقيقة أن أنواع mapped في TypeScript توزيعية أيضًا. ومعناه أننا نستطيع البدء بكتابة نوع mapped للمرور على مفاتيح الواجهة، ونحصل في الوقت نفسه على التوزيع على الاتحاد. لكن لنتمهل، وسأشرح ذلك قليلًا.

أنت تعرف أننا نستطيع كتابة نوع شرطي يقبل اتحادًا فيمر على عناصر الاتحاد. وقد ساعدنا ذلك كثيرًا في التحديات السابقة. في كل مرة تكتب فيها البنية `U extends any ? U[] : never` فإن ما يحدث فعليًا هو أن `U` في فرع الصحة يصبح في كل دورة عنصرًا واحدًا من الاتحاد `U`.

وينطبق الأمر نفسه على أنواع mapped. يمكننا كتابة نوع mapped يمر على مفاتيح معامل النوع، وما يحدث فعليًا هو أنه يمر على عنصر واحد من الاتحاد لا على الاتحاد كله.

لذلك نبدأ بأبسط شيء. نأخذ كل عنصر من الاتحاد `U` (بفضل التوزيعية)، ونمر على مفاتيحه لكل عنصر ونعيد نسخة.

```typescript
type ReplaceKeys<U, T, Y> = { [P in keyof U]: U[P] };
```

بهذه الطريقة حصلنا على نسخة مما جاء عبر معامل النوع `U`. والآن علينا ترشيح المفاتيح الموجودة في `T` و `Y`.

سنتحقق أولًا مما إذا كانت الخاصية الحالية في قائمة المفاتيح التي يجب تحديثها (في معامل النوع `T`).

```typescript
type ReplaceKeys<U, T, Y> = {
  [P in keyof U]: P extends T ? never : never;
};
```

إذا كانت كذلك فمعناه أن المطوّر طلب تحديث هذا المفتاح وقدّم النوع البديل. لكننا لسنا متأكدين من أن المفتاح موجود هناك. لذلك علينا التحقق مما إذا كانت الخاصية نفسها موجودة في مفاتيح `Y`.

```typescript
type ReplaceKeys<U, T, Y> = {
  [P in keyof U]: P extends T ? (P extends keyof Y ? never : never) : never;
};
```

إذا تحقق الشرطان فمعناه أننا نعرف المفتاح ونوعه البديل. لذلك نعيد النوع المحدد في `Y`.

```typescript
type ReplaceKeys<U, T, Y> = {
  [P in keyof U]: P extends T ? (P extends keyof Y ? Y[P] : never) : never;
};
```

لكن إذا كان هناك مفتاح في معامل النوع `T` يجب استبداله ولم يكن موجودًا في معامل النوع `Y` فعلينا إعادة `never` (وفق مواصفات التحدي). وبقيت حالة عدم وجود المفتاح في `T` ولا في `Y`. في هذه الحالة نتجاوز الاستبدال ونأخذ النوع الموجود في الواجهة الأصلية.

```typescript
type ReplaceKeys<U, T, Y> = {
  [P in keyof U]: P extends T ? (P extends keyof Y ? Y[P] : never) : U[P];
};
```

لقد جعل استخدام أنواع mapped التوزيعية الحل أسهل قراءة بكثير حقًا. وبدونها كنا سنضطر إلى استخدام أنواع شرطية للمرور على `U` ووضع نوع mapped داخل فرع الصحة.

## المراجع

- [Mapped Types](https://www.typescriptlang.org/docs/handbook/2/mapped-types.html)
- [Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html)
- [Indexed Access Types](https://www.typescriptlang.org/docs/handbook/2/indexed-access-types.html)
