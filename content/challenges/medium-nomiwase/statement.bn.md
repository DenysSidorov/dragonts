টাইপ `AllCombinations<S>` তৈরি করুন, যা স্ট্রিংয়ের এমন সব সমাবেশ ফেরত দেয় যেখানে `S`-এর প্রতিটি অক্ষর সর্বোচ্চ একবার ব্যবহৃত হয়।

উদাহরণস্বরূপ:

```ts
type AllCombinations_ABC = AllCombinations<'ABC'>;
// should be '' | 'A' | 'B' | 'C' | 'AB' | 'AC' | 'BA' | 'BC' | 'CA' | 'CB' | 'ABC' | 'ACB' | 'BAC' | 'BCA' | 'CAB' | 'CBA'
```
