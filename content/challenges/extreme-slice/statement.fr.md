Implémentez la fonction JavaScript `Array.slice` dans le système de types. `Slice<Arr, Start, End>` prend trois arguments. Le résultat doit être le sous-tableau de `Arr` allant de l’index `Start` à `End`. Les index négatifs se comptent à partir de la fin.

Par exemple

```ts
type Arr = [1, 2, 3, 4, 5]
type Result = Slice<Arr, 2, 4> // expected to be [3, 4]
```
