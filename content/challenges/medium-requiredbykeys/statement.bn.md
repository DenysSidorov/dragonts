জেনেরিক `RequiredByKeys<T,  K>` তৈরি করুন, যা দুটি টাইপ আর্গুমেন্ট `T` ও `K` নেয়।

`K` বলে দেয় `T`-এর কোন প্রপার্টিগুলো আবশ্যক হবে। `K` না দিলে সাধারণ `Required<T>`-এর মতো সব প্রপার্টি আবশ্যক হবে।

উদাহরণস্বরূপ

```typescript
interface User {
  name?: string
  age?: number
  address?: string
}

type UserRequiredName = RequiredByKeys<User, 'name'> // { name: string; age?: number; address?: string }

```
