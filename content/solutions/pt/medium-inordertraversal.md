---
id: 3376
title: InOrder Traversal
lang: pt
level: medium
tags: object-keys
origin: ghaiklor
---

## Desafio

Implemente a versão de tipos do percurso em ordem de uma árvore binária.

Por exemplo:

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

## Solução

No percurso em ordem de uma árvore binária, percorremos uma subárvore de um nó, depois “visitamos” o nó e então percorremos a outra subárvore. Normalmente, percorremos primeiro a subárvore esquerda do nó e depois a direita.

Abaixo está o pseudocódigo do percurso em ordem de uma árvore binária:

```text
procedure in_order(p : reference to a tree node)
    if p !== null
        in_order(p.left)
        Visit the node pointed to by p
        in_order(p.right)
    end if
end procedure
```

Aqui está um exemplo de percurso em ordem de uma árvore binária:

```text
      A
    /   \
   B     C
 /   \
D     E

In-order Traversal: D, B, E, A, C
```

Então vamos começar implementando o pseudocódigo.

```ts
type InOrderTraversal<T extends TreeNode | null> = T extends TreeNode
  ? never
  : never;
```

Se não tivermos um `TreeNode`, retornamos um array vazio.

```ts
type InOrderTraversal<T extends TreeNode | null> = T extends TreeNode
  ? never
  : [];
```

De acordo com o pseudocódigo, percorremos recursivamente a subárvore esquerda até chegar a `null`; quando isso acontece, imprimimos o nó raiz e percorremos a subárvore direita.

Vamos criar um tipo auxiliar que percorre um nó em ordem, recursivamente, até chegar a `null`, quando retornamos um array vazio.

```ts
type Traverse<F, S extends keyof F> = F[S] extends TreeNode
  ? InOrderTraversal<F[S]>
  : [];
```

Por fim, vamos usar esse tipo auxiliar na nossa solução.

```ts
type InOrderTraversal<T extends TreeNode | null> = T extends TreeNode
  ? [...Traverse<T, "left">, T["val"], ...Traverse<T, "right">]
  : [];
```

## Referências

- [Binary Tree Traversal](https://www.geeksforgeeks.org/tree-traversals-inorder-preorder-and-postorder/)
- [Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html)
