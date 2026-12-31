---
id: 3376
title: InOrder Traversal
lang: es
level: medium
tags: object-keys
origin: ghaiklor
---

## Reto

Implementa la versión de tipos del recorrido inorden de un árbol binario.

Por ejemplo:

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

## Solución

En el recorrido inorden de un árbol binario, recorremos un subárbol de un nodo, después «visitamos» el nodo y luego recorremos su otro subárbol. Normalmente se recorre primero el subárbol izquierdo del nodo y después el derecho.

Este es el pseudocódigo del recorrido inorden de un árbol binario:

```text
procedure in_order(p : reference to a tree node)
    if p !== null
        in_order(p.left)
        Visit the node pointed to by p
        in_order(p.right)
    end if
end procedure
```

Este es un ejemplo de recorrido inorden de un árbol binario:

```text
      A
    /   \
   B     C
 /   \
D     E

In-order Traversal: D, B, E, A, C
```

Empecemos entonces implementando el pseudocódigo.

```ts
type InOrderTraversal<T extends TreeNode | null> = T extends TreeNode
  ? never
  : never;
```

Si no tenemos un `TreeNode`, devolvemos un array vacío.

```ts
type InOrderTraversal<T extends TreeNode | null> = T extends TreeNode
  ? never
  : [];
```

Según nuestro pseudocódigo, recorremos de forma recursiva el subárbol izquierdo hasta llegar a `null`; entonces imprimimos el nodo raíz y recorremos su subárbol derecho.

Creemos un tipo auxiliar que recorra en inorden y de forma recursiva un nodo hasta llegar a `null`, momento en el que devolvemos un array vacío.

```ts
type Traverse<F, S extends keyof F> = F[S] extends TreeNode
  ? InOrderTraversal<F[S]>
  : [];
```

Por último, usemos este tipo auxiliar en nuestra solución.

```ts
type InOrderTraversal<T extends TreeNode | null> = T extends TreeNode
  ? [...Traverse<T, "left">, T["val"], ...Traverse<T, "right">]
  : [];
```

## Referencias

- [Binary Tree Traversal](https://www.geeksforgeeks.org/tree-traversals-inorder-preorder-and-postorder/)
- [Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html)
