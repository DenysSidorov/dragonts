Dans ce défi, vous devez trier des tableaux d’entiers naturels par ordre croissant ou décroissant.

Exemples par ordre croissant :

```ts
Sort<[]> // []
Sort<[1]> // [1]
Sort<[2, 4, 7, 6, 6, 6, 5, 8, 9]> //  [2, 4, 5, 6, 6, 6, 7, 8, 9]
```

Le type `Sort` doit aussi accepter un booléen. Lorsqu’il vaut `true`, le résultat doit être trié par ordre décroissant. Quelques exemples :

```ts
Sort<[3, 2, 1], true> // [3, 2, 1]
Sort<[3, 2, 0, 1, 0, 0, 0], true> // [3, 2, 1, 0, 0, 0, 0]
```

Défis supplémentaires :
1. Prendre en charge les entiers naturels de plus de 15 chiffres.
2. Prendre en charge les nombres à virgule.
