---
id: 110
title: Capitalize
lang: ar
level: medium
tags: template-literal
origin: ghaiklor
---

## التحدي

نفّذ `Capitalize<T>` الذي يجعل الحرف الأول من السلسلة كبيرًا ويترك الباقي كما هو.

على سبيل المثال

```ts
type capitalized = Capitalize<'hello world'> // expected to be 'Hello world'
```

## الحل

لم أفهم التحدي في البداية. لا يمكننا تنفيذ حل عام لتكبير الحروف في نوع السلسلة الحرفية. فإذا استخدمت النوع المدمج `Capitalize` يصبح الأمر مباشرًا:

```ts
type MyCapitalize<S extends string> = Capitalize<S>;
```

أظن أن هذا لم يكن المقصود. لا يمكننا استخدام النوع المدمج `Capitalize`، ولا تنفيذ حل عام. فكيف نكبّر الحروف دونهما؟ باستخدام قاموس بالطبع!

لتبسيط الحل صنعت قاموسًا للحروف المطلوبة فقط، أي `f`:

```ts
interface CapitalizedChars {
  f: "F";
}
```

لدينا القاموس، لنستنتج الآن الحرف الأول من النوع. نستخدم البنية المعتادة من نوع شرطي مع استنتاج:

```ts
type Capitalize<S> = S extends `${infer C}${infer T}` ? C : S;
```

يحتوي معامل النوع `C` الآن على الحرف الأول. علينا التحقق من وجود الحرف في قاموسنا. فإن كان موجودًا نعيد الحرف الكبير من القاموس، وإلا نعيد الحرف الأول دون تغيير:

```ts
interface CapitalizedChars {
  f: "F";
}
type Capitalize<S> = S extends `${infer C}${infer T}`
  ? `${C extends keyof CapitalizedChars ? CapitalizedChars[C] : C}${T}`
  : S;
```

## المراجع

- [Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html)
- [Type inference in conditional types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html#inferring-within-conditional-types)
- [Template Literal Types](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-1.html#template-literal-types)
- [keyof and Lookup Types](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-2-1.html#keyof-and-lookup-types)
