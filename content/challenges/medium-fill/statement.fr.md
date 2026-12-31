`Fill` est une fonction JavaScript courante ; implémentons-la avec des types. Comme vous le voyez dans `Fill<T, N, Start?, End?>`, `Fill` accepte quatre paramètres de type : `T` et `N` sont obligatoires, `Start` et `End` sont facultatifs. Les exigences sont les suivantes : `T` doit être un `tuple`, `N` peut être n’importe quel type de valeur, `Start` et `End` doivent être des entiers supérieurs ou égaux à 0.

```ts
type exp = Fill<[1, 2, 3], 0> // expected to be [0, 0, 0]
```

Pour simuler la vraie fonction, les tests peuvent contenir des cas limites. J’espère que vous y prendrez plaisir :)
