Quand on travaille avec des littéraux numériques, il faut parfois exclure (ou imposer) que le nombre fourni soit un entier positif.

Pour cela, il faut d’abord savoir si le nombre est négatif.

Écrivez une fonction au niveau des types `IsNegativeNumber` qui accepte un nombre `N` et renvoie :

- `true` si `N` est négatif
- `false` si `N` est positif
- `false` si `N` vaut `0`,
- `never` si `N` est `number`
- `never` si `N` est une union
