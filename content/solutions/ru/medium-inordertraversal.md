---
id: 3376
title: InOrder Traversal
lang: ru
level: medium
tags: object-keys
origin: ghaiklor
---

## Проблема

Реализуйте типовую версию симметричного (in-order) обхода двоичного дерева.

Например:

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

## Решение

При симметричном (in-order) обходе двоичного дерева мы обходим одно поддерево узла, затем «посещаем» сам узел, а затем обходим другое поддерево. Обычно сначала обходят левое поддерево узла, а потом правое.

Ниже псевдокод симметричного обхода двоичного дерева:

```text
procedure in_order(p : reference to a tree node)
    if p !== null
        in_order(p.left)
        Visit the node pointed to by p
        in_order(p.right)
    end if
end procedure
```

Вот пример симметричного обхода двоичного дерева:

```text
      A
    /   \
   B     C
 /   \
D     E

In-order Traversal: D, B, E, A, C
```

Начнём с реализации псевдокода.

```ts
type InOrderTraversal<T extends TreeNode | null> = T extends TreeNode
  ? never
  : never;
```

Если `TreeNode` нет, возвращаем пустой массив.

```ts
type InOrderTraversal<T extends TreeNode | null> = T extends TreeNode
  ? never
  : [];
```

Согласно псевдокоду, рекурсивно обходим левое поддерево, пока не встретим `null`, а затем выводим корневой узел и обходим его правое поддерево.

Создадим вспомогательный тип, который рекурсивно обходит узел в симметричном порядке, пока не встретит `null`, и тогда возвращает пустой массив.

```ts
type Traverse<F, S extends keyof F> = F[S] extends TreeNode
  ? InOrderTraversal<F[S]>
  : [];
```

Наконец, используем этот вспомогательный тип в решении.

```ts
type InOrderTraversal<T extends TreeNode | null> = T extends TreeNode
  ? [...Traverse<T, "left">, T["val"], ...Traverse<T, "right">]
  : [];
```

## Что почитать

- [Binary Tree Traversal](https://www.geeksforgeeks.org/tree-traversals-inorder-preorder-and-postorder/)
- [Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html)
