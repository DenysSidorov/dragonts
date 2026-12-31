টাইপ `IsUnion` তৈরি করুন, যা ইনপুট টাইপ `T` নেয় এবং জানায় `T` ইউনিয়ন টাইপে পৌঁছায় কি না।

উদাহরণস্বরূপ:

```ts
type case1 = IsUnion<string> // false
type case2 = IsUnion<string | number> // true
type case3 = IsUnion<[string | number]> // false
```
