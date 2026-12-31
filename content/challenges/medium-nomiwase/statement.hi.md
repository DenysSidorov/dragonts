टाइप `AllCombinations<S>` बनाएँ, जो स्ट्रिंग के वे सभी संयोजन लौटाए जिनमें `S` का हर अक्षर अधिकतम एक बार आए।

उदाहरण के लिए:

```ts
type AllCombinations_ABC = AllCombinations<'ABC'>;
// should be '' | 'A' | 'B' | 'C' | 'AB' | 'AC' | 'BA' | 'BC' | 'CA' | 'CB' | 'ABC' | 'ACB' | 'BAC' | 'BCA' | 'CAB' | 'CBA'
```
