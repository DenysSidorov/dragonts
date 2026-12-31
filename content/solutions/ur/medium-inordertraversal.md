---
id: 3376
title: InOrder Traversal
lang: ur
level: medium
tags: object-keys
origin: ghaiklor
---

## چیلنج

بائنری درخت کے اِن آرڈر ٹریورسل کا ٹائپ ورژن بنائیں۔

مثال کے طور پر:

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

## حل

بائنری درخت کے اِن آرڈر ٹریورسل میں ہم نوڈ کے ایک ذیلی درخت پر چلتے ہیں، پھر نوڈ پر "جاتے" ہیں، اور پھر اس کے دوسرے ذیلی درخت پر چلتے ہیں۔ عموماً پہلے نوڈ کا بایاں ذیلی درخت اور پھر دایاں لیا جاتا ہے۔

نیچے بائنری درخت کے اِن آرڈر ٹریورسل کا سوڈو کوڈ ہے:

```text
procedure in_order(p : reference to a tree node)
    if p !== null
        in_order(p.left)
        Visit the node pointed to by p
        in_order(p.right)
    end if
end procedure
```

بائنری درخت کے اِن آرڈر ٹریورسل کی ایک مثال:

```text
      A
    /   \
   B     C
 /   \
D     E

In-order Traversal: D, B, E, A, C
```

تو سوڈو کوڈ کو بنانے سے شروع کرتے ہیں۔

```ts
type InOrderTraversal<T extends TreeNode | null> = T extends TreeNode
  ? never
  : never;
```

اگر `TreeNode` نہ ہو تو خالی ایرے لوٹاتے ہیں۔

```ts
type InOrderTraversal<T extends TreeNode | null> = T extends TreeNode
  ? never
  : [];
```

سوڈو کوڈ کے مطابق ہم `null` ملنے تک بائیں ذیلی درخت پر ریکرسو طور پر چلتے ہیں، اور ملنے پر جڑ والا نوڈ لکھ کر اس کے دائیں ذیلی درخت پر چلتے ہیں۔

ایک مددگار ٹائپ بناتے ہیں جو نوڈ پر ریکرسو طور پر اِن آرڈر چلے اور `null` ملنے پر خالی ایرے لوٹائے۔

```ts
type Traverse<F, S extends keyof F> = F[S] extends TreeNode
  ? InOrderTraversal<F[S]>
  : [];
```

آخر میں اس مددگار ٹائپ کو اپنے حل میں استعمال کرتے ہیں۔

```ts
type InOrderTraversal<T extends TreeNode | null> = T extends TreeNode
  ? [...Traverse<T, "left">, T["val"], ...Traverse<T, "right">]
  : [];
```

## حوالہ جات

- [Binary Tree Traversal](https://www.geeksforgeeks.org/tree-traversals-inorder-preorder-and-postorder/)
- [Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html)
