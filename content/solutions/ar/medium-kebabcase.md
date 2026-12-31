---
id: 612
title: KebabCase
lang: ar
level: medium
tags: template-literal
origin: ghaiklor
---

## التحدي

حوّل سلسلة `camelCase` أو `PascalCase` إلى `kebab-case`.

`FooBarBaz` -> `foo-bar-baz`

على سبيل المثال

```ts
type FooBarBaz = KebabCase<"FooBarBaz">
const foobarbaz: FooBarBaz = "foo-bar-baz"

type DoNothing = KebabCase<"do-nothing">
const doNothing: DoNothing = "do-nothing"
```

## الحل

هناك تشابه كبير مع تحدي ["CamelCase"](./hard-camelcase.md). نبدأ بالاستنتاج، فعلينا معرفة الحرف الأول والذيل.

```typescript
type KebabCase<S> = S extends `${infer C}${infer T}` ? never : never;
```

عندما لا يوجد نمط بالحرف والذيل فمعناه أن السلسلة انتهت ولم يبقَ شيء. لذلك نعيد السلسلة المدخلة دون تغيير.

```typescript
type KebabCase<S> = S extends `${infer C}${infer T}` ? never : S;
```

لكن إذا وُجد هذا النمط فعلينا معالجة حالتين. الأولى عندما لا يبدأ الذيل بحرف كبير، والثانية عندما يبدأ به. ولاكتشاف ذلك يمكننا استخدام النوع `Uncapitalize`.

```typescript
type KebabCase<S> = S extends `${infer C}${infer T}`
  ? T extends Uncapitalize<T>
    ? never
    : never
  : S;
```

ماذا علينا أن نفعل إذا لم يبدأ الذيل بحرف كبير؟ معناه أن لدينا شيئًا مثل “Foo” أو “foo”. لذلك نجعل الحرف الأول صغيرًا ونترك الذيل كما هو. ولا تنسَ مواصلة تطبيق النوع لمعالجة الحروف الأخرى.

```typescript
type KebabCase<S> = S extends `${infer C}${infer T}`
  ? T extends Uncapitalize<T>
    ? `${Uncapitalize<C>}${KebabCase<T>}`
    : never
  : S;
```

بقيت الآن الحالة التي يبدأ فيها الذيل بحرف كبير، مثل “fooBar”. علينا جعل الحرف الأول صغيرًا وإضافة الشرطة ومواصلة معالجة الذيل ذاتيًا. ولا نحتاج هنا إلى تصغير الذيل لأنه سيُصغَّر في كل الأحوال عند `Uncapitalize<C>`.

```typescript
type KebabCase<S> = S extends `${infer C}${infer T}`
  ? T extends Uncapitalize<T>
    ? `${Uncapitalize<C>}${KebabCase<T>}`
    : `${Uncapitalize<C>}-${KebabCase<T>}`
  : S;
```

## المراجع

- [Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html)
- [Type inference in conditional types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html#inferring-within-conditional-types)
- [Recursive Conditional Types](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-1.html#recursive-conditional-types)
- [Template Literal Types](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-1.html#template-literal-types)
