Реализуйте тип ```AllCombinations<S>```, который возвращает все комбинации строк, использующие каждый символ из ```S``` не более одного раза.

Например:

```ts
type AllCombinations_ABC = AllCombinations<'ABC'>;
// should be '' | 'A' | 'B' | 'C' | 'AB' | 'AC' | 'BA' | 'BC' | 'CA' | 'CB' | 'ABC' | 'ACB' | 'BAC' | 'BCA' | 'CAB' | 'CBA'
```
