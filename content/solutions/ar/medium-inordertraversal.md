---
id: 3376
title: InOrder Traversal
lang: ar
level: medium
tags: object-keys
origin: ghaiklor
---

## التحدي

نفّذ نسخة الأنواع من اجتياز الشجرة الثنائية بالترتيب الوسطي (inorder).

على سبيل المثال:

```typescript
const tree1 = {
  val: 1,
  left: null,
  right: {
    val: 2,
    left: {
      val: 3,
      left: null,
      right: null,
    },
    right: null,
  },
} as const

type A = InorderTraversal<typeof tree1> // [1, 3, 2]
```

## الحل

في الاجتياز الوسطي للشجرة الثنائية نجتاز إحدى الشجرتين الفرعيتين للعقدة، ثم "نزور" العقدة، ثم نجتاز شجرتها الفرعية الأخرى. وعادةً نجتاز الشجرة الفرعية اليسرى للعقدة أولًا ثم اليمنى.

في ما يلي الكود الزائف للاجتياز الوسطي لشجرة ثنائية:

```text
procedure in_order(p : reference to a tree node)
    if p !== null
        in_order(p.left)
        Visit the node pointed to by p
        in_order(p.right)
    end if
end procedure
```

مثال على الاجتياز الوسطي لشجرة ثنائية:

```text
      A
    /   \
   B     C
 /   \
D     E

In-order Traversal: D, B, E, A, C
```

لنبدأ إذًا بتنفيذ الكود الزائف.

```ts
type InOrderTraversal<T extends TreeNode | null> = T extends TreeNode
  ? never
  : never;
```

إذا لم يكن هناك `TreeNode` فإننا نعيد مصفوفة فارغة.

```ts
type InOrderTraversal<T extends TreeNode | null> = T extends TreeNode
  ? never
  : [];
```

وفقًا للكود الزائف نجتاز الشجرة الفرعية اليسرى ذاتيًا حتى نصل إلى `null`، وعند الوصول إليه نطبع العقدة الجذرية ونجتاز شجرتها الفرعية اليمنى.

لنصنع نوعًا مساعدًا يجتاز العقدة ذاتيًا بالترتيب الوسطي، ويعيد مصفوفة فارغة عندما يصادف `null`.

```ts
type Traverse<F, S extends keyof F> = F[S] extends TreeNode
  ? InOrderTraversal<F[S]>
  : [];
```

وأخيرًا لنستخدم هذا النوع المساعد في حلنا.

```ts
type InOrderTraversal<T extends TreeNode | null> = T extends TreeNode
  ? [...Traverse<T, "left">, T["val"], ...Traverse<T, "right">]
  : [];
```

## المراجع

- [Binary Tree Traversal](https://www.geeksforgeeks.org/tree-traversals-inorder-preorder-and-postorder/)
- [Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html)
