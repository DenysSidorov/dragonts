---
id: 3376
title: InOrder Traversal
lang: ko
level: medium
tags: object-keys
origin: ghaiklor
---

## 챌린지

이진 트리 중위 순회의 타입 버전을 구현하세요.

예시:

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

## 해답

이진 트리의 중위 순회에서는 노드의 한쪽 하위 트리를 순회하고, 노드를 “방문”한 다음, 다른 쪽 하위 트리를 순회합니다. 보통 왼쪽 하위 트리를 먼저, 그다음 오른쪽 하위 트리를 순회합니다.

다음은 이진 트리 중위 순회의 의사 코드입니다:

```text
procedure in_order(p : reference to a tree node)
    if p !== null
        in_order(p.left)
        Visit the node pointed to by p
        in_order(p.right)
    end if
end procedure
```

이진 트리 중위 순회의 예시입니다:

```text
      A
    /   \
   B     C
 /   \
D     E

In-order Traversal: D, B, E, A, C
```

그럼 의사 코드를 구현하는 것부터 시작합시다.

```ts
type InOrderTraversal<T extends TreeNode | null> = T extends TreeNode
  ? never
  : never;
```

`TreeNode`가 없으면 빈 배열을 반환합니다.

```ts
type InOrderTraversal<T extends TreeNode | null> = T extends TreeNode
  ? never
  : [];
```

의사 코드대로 `null`을 만날 때까지 왼쪽 하위 트리를 재귀적으로 순회하고, 그다음 루트 노드를 출력한 뒤 오른쪽 하위 트리를 순회합니다.

`null`을 만날 때까지 노드를 재귀적으로 중위 순회하고, 만나면 빈 배열을 반환하는 도우미 타입을 만듭시다.

```ts
type Traverse<F, S extends keyof F> = F[S] extends TreeNode
  ? InOrderTraversal<F[S]>
  : [];
```

마지막으로 이 도우미 타입을 풀이에 활용합시다.

```ts
type InOrderTraversal<T extends TreeNode | null> = T extends TreeNode
  ? [...Traverse<T, "left">, T["val"], ...Traverse<T, "right">]
  : [];
```

## 참고

- [Binary Tree Traversal](https://www.geeksforgeeks.org/tree-traversals-inorder-preorder-and-postorder/)
- [Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html)
