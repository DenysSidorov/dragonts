---
id: 3376
title: InOrder Traversal
lang: hi
level: medium
tags: object-keys
origin: ghaiklor
---

## चुनौती

बाइनरी ट्री के इन-ऑर्डर ट्रैवर्सल का टाइप संस्करण बनाएँ।

उदाहरण के लिए:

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

## हल

बाइनरी ट्री के इन-ऑर्डर ट्रैवर्सल में हम नोड के एक उप-वृक्ष पर चलते हैं, फिर नोड पर "जाते" हैं, और फिर उसके दूसरे उप-वृक्ष पर चलते हैं। आम तौर पर पहले नोड का बायाँ उप-वृक्ष और फिर दायाँ उप-वृक्ष लिया जाता है।

नीचे बाइनरी ट्री के इन-ऑर्डर ट्रैवर्सल का स्यूडोकोड है:

```text
procedure in_order(p : reference to a tree node)
    if p !== null
        in_order(p.left)
        Visit the node pointed to by p
        in_order(p.right)
    end if
end procedure
```

बाइनरी ट्री के इन-ऑर्डर ट्रैवर्सल का एक उदाहरण:

```text
      A
    /   \
   B     C
 /   \
D     E

In-order Traversal: D, B, E, A, C
```

तो स्यूडोकोड को लागू करने से शुरू करते हैं।

```ts
type InOrderTraversal<T extends TreeNode | null> = T extends TreeNode
  ? never
  : never;
```

अगर `TreeNode` नहीं है, तो खाली ऐरे लौटाते हैं।

```ts
type InOrderTraversal<T extends TreeNode | null> = T extends TreeNode
  ? never
  : [];
```

स्यूडोकोड के अनुसार हम `null` मिलने तक बाएँ उप-वृक्ष पर रिकर्सिव रूप से चलते हैं, और मिलने पर मूल नोड लिखकर उसके दाएँ उप-वृक्ष पर चलते हैं।

एक सहायक टाइप बनाते हैं, जो नोड पर रिकर्सिव रूप से इन-ऑर्डर चले और `null` मिलने पर खाली ऐरे लौटाए।

```ts
type Traverse<F, S extends keyof F> = F[S] extends TreeNode
  ? InOrderTraversal<F[S]>
  : [];
```

अंत में, इस सहायक टाइप को अपने हल में इस्तेमाल करते हैं।

```ts
type InOrderTraversal<T extends TreeNode | null> = T extends TreeNode
  ? [...Traverse<T, "left">, T["val"], ...Traverse<T, "right">]
  : [];
```

## संदर्भ

- [Binary Tree Traversal](https://www.geeksforgeeks.org/tree-traversals-inorder-preorder-and-postorder/)
- [Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html)
