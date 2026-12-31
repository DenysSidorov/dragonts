ٹائپ `AllCombinations<S>` بنائیں جو سٹرنگ کے وہ تمام مجموعے لوٹائے جن میں `S` کا ہر حرف زیادہ سے زیادہ ایک بار استعمال ہو۔

مثال کے طور پر:

```ts
type AllCombinations_ABC = AllCombinations<'ABC'>;
// should be '' | 'A' | 'B' | 'C' | 'AB' | 'AC' | 'BA' | 'BC' | 'CA' | 'CB' | 'ABC' | 'ACB' | 'BAC' | 'BCA' | 'CAB' | 'CBA'
```
