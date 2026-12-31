### Description

Implémentez le type `Maximum`, qui prend un type `T` et renvoie la valeur maximale de `T`.

Si `T` est un tableau vide, il renvoie `never`. Les **nombres négatifs** ne sont pas pris en compte.

Par exemple :

```ts
Maximum<[]> // never
Maximum<[0, 2, 1]> // 2
Maximum<[1, 20, 200, 150]> // 200
```

### Pour aller plus loin

Pouvez-vous implémenter le type `Minimum` en vous inspirant de `Maximum` ?
