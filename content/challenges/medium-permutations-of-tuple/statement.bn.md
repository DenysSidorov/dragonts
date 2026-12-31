জেনেরিক টাপল টাইপ `T extends unknown[]` দেওয়া আছে। এমন টাইপ লিখুন যা `T`-এর সব বিন্যাস ইউনিয়ন হিসেবে দেয়।

উদাহরণস্বরূপ:

```ts
PermutationsOfTuple<[1, number, unknown]>
// Should return:
// | [1, number, unknown]
// | [1, unknown, number]
// | [number, 1, unknown]
// | [unknown, 1, number]
// | [number, unknown, 1]
// | [unknown, number ,1]
```
