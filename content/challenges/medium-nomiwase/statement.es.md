Implementa el tipo ```AllCombinations<S>```, que devuelve todas las combinaciones de cadenas que usan cada carácter de ```S``` como máximo una vez.

Por ejemplo:

```ts
type AllCombinations_ABC = AllCombinations<'ABC'>;
// should be '' | 'A' | 'B' | 'C' | 'AB' | 'AC' | 'BA' | 'BC' | 'CA' | 'CB' | 'ABC' | 'ACB' | 'BAC' | 'BCA' | 'CAB' | 'CBA'
```
