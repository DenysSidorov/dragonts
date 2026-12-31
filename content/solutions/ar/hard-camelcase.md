---
id: 114
title: CamelCase
lang: ar
level: hard
tags: template-literal
origin: ghaiklor
---

## التحدي

نفّذ `CamelCase<T>` الذي يحوّل سلسلة من `snake_case` إلى `camelCase`.

على سبيل المثال

```ts
type camelCase1 = CamelCase<'hello_world_with_types'> // expected to be 'helloWorldWithTypes'
type camelCase2 = CamelCase<'HELLO_WORLD_WITH_TYPES'> // expected to be same as previous one
```

## الحل

هناك نمط شائع نستخدمه لاستنتاج أجزاء من السلسلة، وهو الشرطة. كل ما قبل الشرطة هو الرأس، وكل ما بعدها هو الذيل. لنستنتج هذين الجزأين.

```typescript
type CamelCase<S> = S extends `${infer H}-${infer T}` ? never : never;
```

وماذا لو لم يوجد هذا النمط؟ نعيد السلسلة المدخلة دون تغيير.

```typescript
type CamelCase<S> = S extends `${infer H}-${infer T}` ? never : S;
```

أما إذا وُجد النمط فعلينا حذف الشرطة وجعل الحرف الأول من الذيل كبيرًا. كذلك لا ننسى أنه قد توجد سلاسل جزئية أخرى للمعالجة، لذا نفعل ذلك بشكل ذاتي متكرر.

```typescript
type CamelCase<S> = S extends `${infer H}-${infer T}`
  ? `${H}${CamelCase<Capitalize<T>>}`
  : S;
```

المشكلة الآن أننا لا نعالج الحالات التي يبدأ فيها الذيل بحرف كبير أصلًا. يمكننا إصلاح ذلك بالتحقق من إمكانية إسناد الذيل إلى الذيل المكبَّر.

```typescript
type CamelCase<S> = S extends `${infer H}-${infer T}`
  ? T extends Capitalize<T>
    ? never
    : `${H}${CamelCase<Capitalize<T>>}`
  : S;
```

ماذا نفعل إذا صادفنا ذيلًا يبدأ بحرف كبير أصلًا؟ علينا الاحتفاظ بالشرطة وتجاوزه فقط. وبالطبع علينا فعل ذلك بشكل ذاتي أيضًا.

```typescript
type CamelCase<S> = S extends `${infer H}-${infer T}`
  ? T extends Capitalize<T>
    ? `${H}-${CamelCase<T>}`
    : `${H}${CamelCase<Capitalize<T>>}`
  : S;
```

حصلنا على نوع يستطيع تحويل أنواع القوالب الحرفية إلى "camelCase"، رائع!

## المراجع

- [Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html)
- [Type inference in conditional types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html#inferring-within-conditional-types)
- [Recursive Conditional Types](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-1.html#recursive-conditional-types)
- [Template Literal Types](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-1.html#template-literal-types)
