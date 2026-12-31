> TypeScript 4.0 est recommandé pour ce défi

Implémentez un générique `Pop<T>` qui prend un tableau `T` et renvoie un tableau sans son dernier élément.

Par exemple

```ts
type arr1 = ['a', 'b', 'c', 'd']
type arr2 = [3, 2, 1]

type re1 = Pop<arr1> // expected to be ['a', 'b', 'c']
type re2 = Pop<arr2> // expected to be [3, 2]
```

**Bonus** : de la même façon, pouvez-vous implémenter aussi `Shift`, `Push` et `Unshift` ?
