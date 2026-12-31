Implémentez un générique `First<T>` qui prend un tableau `T` et renvoie le type de son premier élément.

Par exemple :

```ts
type arr1 = ['a', 'b', 'c']
type arr2 = [3, 2, 1]

type head1 = First<arr1> // expected to be 'a'
type head2 = First<arr2> // expected to be 3
```
