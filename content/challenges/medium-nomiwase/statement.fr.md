Implémentez le type ```AllCombinations<S>```, qui renvoie toutes les combinaisons de chaînes utilisant chaque caractère de ```S``` une fois au plus.

Par exemple :

```ts
type AllCombinations_ABC = AllCombinations<'ABC'>;
// should be '' | 'A' | 'B' | 'C' | 'AB' | 'AC' | 'BA' | 'BC' | 'CA' | 'CB' | 'ABC' | 'ACB' | 'BAC' | 'BCA' | 'CAB' | 'CBA'
```
