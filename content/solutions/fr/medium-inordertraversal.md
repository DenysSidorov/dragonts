---
id: 3376
title: InOrder Traversal
lang: fr
level: medium
tags: object-keys
origin: ghaiklor
---

## Défi

Implémentez la version typée du parcours infixe d’un arbre binaire.

Par exemple :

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

## Solution

Dans le parcours infixe d’un arbre binaire, on parcourt un sous-arbre d’un nœud, puis on « visite » le nœud, puis on parcourt son autre sous-arbre. En général, on parcourt d’abord le sous-arbre gauche du nœud, puis le droit.

Voici le pseudo-code du parcours infixe d’un arbre binaire :

```text
procedure in_order(p : reference to a tree node)
    if p !== null
        in_order(p.left)
        Visit the node pointed to by p
        in_order(p.right)
    end if
end procedure
```

Voici un exemple de parcours infixe d’un arbre binaire :

```text
      A
    /   \
   B     C
 /   \
D     E

In-order Traversal: D, B, E, A, C
```

Commençons donc par implémenter le pseudo-code.

```ts
type InOrderTraversal<T extends TreeNode | null> = T extends TreeNode
  ? never
  : never;
```

Si nous n’avons pas de `TreeNode`, nous renvoyons un tableau vide.

```ts
type InOrderTraversal<T extends TreeNode | null> = T extends TreeNode
  ? never
  : [];
```

D’après notre pseudo-code, nous parcourons récursivement le sous-arbre gauche jusqu’à rencontrer `null` ; nous affichons alors le nœud racine et parcourons son sous-arbre droit.

Créons un type auxiliaire qui parcourt récursivement un nœud en ordre infixe jusqu’à rencontrer `null`, auquel cas nous renvoyons un tableau vide.

```ts
type Traverse<F, S extends keyof F> = F[S] extends TreeNode
  ? InOrderTraversal<F[S]>
  : [];
```

Enfin, utilisons ce type auxiliaire dans notre solution.

```ts
type InOrderTraversal<T extends TreeNode | null> = T extends TreeNode
  ? [...Traverse<T, "left">, T["val"], ...Traverse<T, "right">]
  : [];
```

## Références

- [Binary Tree Traversal](https://www.geeksforgeeks.org/tree-traversals-inorder-preorder-and-postorder/)
- [Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html)
