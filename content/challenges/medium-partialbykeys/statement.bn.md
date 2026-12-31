জেনেরিক `PartialByKeys<T, K>` তৈরি করুন, যা দুটি টাইপ আর্গুমেন্ট `T` ও `K` নেয়।

`K` বলে দেয় `T`-এর কোন প্রপার্টিগুলো ঐচ্ছিক হবে। `K` না দিলে সাধারণ `Partial<T>`-এর মতো সব প্রপার্টি ঐচ্ছিক হবে।

উদাহরণস্বরূপ

```typescript
interface User {
  name: string
  age: number
  address: string
}

type UserPartialName = PartialByKeys<User, 'name'> // { name?:string; age:number; address:string }
```
