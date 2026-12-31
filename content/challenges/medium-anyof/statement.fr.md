Implémentez dans le système de types une fonction `any` à la Python. Le type prend un tableau et renvoie `true` si l’un de ses éléments est vrai. Si le tableau est vide, renvoyez `false`.

Par exemple :

```ts
type Sample1 = AnyOf<[1, "", false, [], {}]> // expected to be true.
type Sample2 = AnyOf<[0, "", false, [], {}]> // expected to be false.
```
