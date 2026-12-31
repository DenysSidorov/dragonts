---
id: 2793
title: Mutable
lang: ar
level: medium
tags: readonly object-keys
origin: ghaiklor
---

## التحدي

نفّذ النوع العام `Mutable<T>` الذي يجعل كل خصائص `T` قابلة للتغيير (ليست readonly).

على سبيل المثال

```typescript
interface Todo {
  readonly title: string
  readonly description: string
  readonly completed: boolean
}

type MutableTodo = Mutable<Todo> // { title: string; description: string; completed: boolean; }

```

## الحل

مرة أخرى تحدٍّ لا ينبغي، في رأيي، أن يكون في فئة medium. حللته دون أي مشكلات. على أي حال، نحن نحلها كلها، فلا داعي للانشغال بذلك.

نعرف أن هناك نوعًا يضع مُعدِّلات القراءة فقط على خصائص الكائن. وهو المُعدِّل نفسه الذي استخدمناه منذ وقت غير بعيد في [تحدي Readonly](./easy-readonly.md). لكن يُطلب منا هذه المرة إزالته من النوع.

لنبدأ بأبسط شيء، ننسخ النوع كما هو باستخدام نوع mapped:

```typescript
type Mutable<T> = { [P in keyof T]: T[P] };
```

هذا الآن نسخة من `T` مع مُعدِّلات القراءة فقط. كيف نزيلها؟ تذكّر أننا في التحدي السابق استخدمنا الكلمة المفتاحية `readonly` في النوع mapped لإضافتها فحسب:

```typescript
type Mutable<T> = { readonly [P in keyof T]: T[P] };
```

يضيف TypeScript ضمنيًا العلامة `+` إلى الكلمة المفتاحية `readonly`، ومعناها أننا نريد إضافة المُعدِّل إلى الخاصية. لكننا في حالتنا نريد إزالته، فيمكننا استخدام `-` بدلًا منها:

```typescript
type Mutable<T> = { -readonly [P in keyof T]: T[P] };
```

بهذه الطريقة نفذنا نوعًا يزيل مُعدِّلات القراءة فقط من الخصائص.

## المراجع

- [Mapped Types](https://www.typescriptlang.org/docs/handbook/2/mapped-types.html)
- [Mapping Modifiers](https://www.typescriptlang.org/docs/handbook/2/mapped-types.html#mapping-modifiers)
