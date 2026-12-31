> TypeScript 4.0 est recommandé pour ce défi

Implémentez un générique `Last<T>` qui prend un tableau `T` et renvoie son dernier élément.

Par exemple

```ts
type arr1 = ['a', 'b', 'c']
type arr2 = [3, 2, 1]

type tail1 = Last<arr1> // expected to be 'c'
type tail2 = Last<arr2> // expected to be 1
```
