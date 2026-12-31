টাইপ `CheckRepeatedChars<S>` তৈরি করুন, যা জানায় টাইপ `S`-এ পুনরাবৃত্ত অক্ষর আছে কি না।

উদাহরণস্বরূপ:

```ts
type CheckRepeatedChars<'abc'>   // false
type CheckRepeatedChars<'aba'>   // true
```
