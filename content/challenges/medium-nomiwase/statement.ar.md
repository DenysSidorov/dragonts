نفّذ النوع `AllCombinations<S>` الذي يعيد كل تركيبات السلاسل التي تستخدم حروف `S` مرة واحدة على الأكثر.

على سبيل المثال:

```ts
type AllCombinations_ABC = AllCombinations<'ABC'>;
// should be '' | 'A' | 'B' | 'C' | 'AB' | 'AC' | 'BA' | 'BC' | 'CA' | 'CB' | 'ABC' | 'ACB' | 'BAC' | 'BCA' | 'CAB' | 'CBA'
```
