---
id: 3376
title: InOrder Traversal
lang: bn
level: medium
tags: object-keys
origin: ghaiklor
---

## চ্যালেঞ্জ

বাইনারি ট্রির ইন-অর্ডার ট্রাভার্সালের টাইপ সংস্করণ তৈরি করুন।

উদাহরণস্বরূপ:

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

## সমাধান

বাইনারি ট্রির ইন-অর্ডার ট্রাভার্সালে আমরা একটি নোডের এক সাবট্রি ঘুরি, তারপর নোডটি "দেখি", তারপর তার অন্য সাবট্রি ঘুরি। সাধারণত নোডের বাঁ সাবট্রি আগে, তারপর ডান সাবট্রি ঘোরা হয়।

নিচে বাইনারি ট্রির ইন-অর্ডার ট্রাভার্সালের সিউডোকোড:

```text
procedure in_order(p : reference to a tree node)
    if p !== null
        in_order(p.left)
        Visit the node pointed to by p
        in_order(p.right)
    end if
end procedure
```

বাইনারি ট্রির ইন-অর্ডার ট্রাভার্সালের একটি উদাহরণ:

```text
      A
    /   \
   B     C
 /   \
D     E

In-order Traversal: D, B, E, A, C
```

তাহলে সিউডোকোডটি তৈরি করে শুরু করি।

```ts
type InOrderTraversal<T extends TreeNode | null> = T extends TreeNode
  ? never
  : never;
```

`TreeNode` না থাকলে খালি অ্যারে ফেরত দিই।

```ts
type InOrderTraversal<T extends TreeNode | null> = T extends TreeNode
  ? never
  : [];
```

সিউডোকোড অনুযায়ী `null` না পাওয়া পর্যন্ত বাঁ সাবট্রি রিকার্সিভভাবে ঘুরি, আর পেলে মূল নোডটি লিখে তার ডান সাবট্রি ঘুরি।

একটি সহায়ক টাইপ বানাই, যা নোডটি রিকার্সিভভাবে ইন-অর্ডারে ঘোরে এবং `null` পেলে খালি অ্যারে ফেরত দেয়।

```ts
type Traverse<F, S extends keyof F> = F[S] extends TreeNode
  ? InOrderTraversal<F[S]>
  : [];
```

সবশেষে এই সহায়ক টাইপটি আমাদের সমাধানে ব্যবহার করি।

```ts
type InOrderTraversal<T extends TreeNode | null> = T extends TreeNode
  ? [...Traverse<T, "left">, T["val"], ...Traverse<T, "right">]
  : [];
```

## তথ্যসূত্র

- [Binary Tree Traversal](https://www.geeksforgeeks.org/tree-traversals-inorder-preorder-and-postorder/)
- [Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html)
