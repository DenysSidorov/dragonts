---
id: 3376
title: InOrder Traversal
lang: ja
level: medium
tags: object-keys
origin: ghaiklor
---

## 課題

二分木の中順走査の型バージョンを実装してください。

例:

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

## 解答

二分木の中順走査では、ノードの一方の部分木を走査し、次にノードを「訪問」し、それからもう一方の部分木を走査します。通常は、先に左の部分木、次に右の部分木を走査します。

以下は、二分木の中順走査の疑似コードです:

```text
procedure in_order(p : reference to a tree node)
    if p !== null
        in_order(p.left)
        Visit the node pointed to by p
        in_order(p.right)
    end if
end procedure
```

二分木の中順走査の例です:

```text
      A
    /   \
   B     C
 /   \
D     E

In-order Traversal: D, B, E, A, C
```

それでは、疑似コードの実装から始めましょう。

```ts
type InOrderTraversal<T extends TreeNode | null> = T extends TreeNode
  ? never
  : never;
```

`TreeNode` がない場合は、空の配列を返します。

```ts
type InOrderTraversal<T extends TreeNode | null> = T extends TreeNode
  ? never
  : [];
```

疑似コードに従い、`null` に達するまで左の部分木を再帰的に走査し、達したら根のノードを出力して、右の部分木を走査します。

ノードを再帰的に中順走査し、`null` に達したら空の配列を返す補助型を作りましょう。

```ts
type Traverse<F, S extends keyof F> = F[S] extends TreeNode
  ? InOrderTraversal<F[S]>
  : [];
```

最後に、この補助型を解答で利用しましょう。

```ts
type InOrderTraversal<T extends TreeNode | null> = T extends TreeNode
  ? [...Traverse<T, "left">, T["val"], ...Traverse<T, "right">]
  : [];
```

## 参考

- [Binary Tree Traversal](https://www.geeksforgeeks.org/tree-traversals-inorder-preorder-and-postorder/)
- [Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html)
