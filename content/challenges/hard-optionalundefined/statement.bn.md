ইউটিলিটি টাইপ `OptionalUndefined<T, Props>` তৈরি করুন, যা `T`-এর যেসব প্রপার্টি `undefined` হতে পারে সেগুলোকে ঐচ্ছিক করে। এ ছাড়া দ্বিতীয়, ঐচ্ছিক, জেনেরিক `Props` দিয়ে কোন প্রপার্টি বদলানো যাবে তা সীমিত করা যায়।

```ts
OptionalUndefined<{ value: string | undefined, description: string }>
// { value?: string | undefined; description: string }

OptionalUndefined<{ value: string | undefined, description: string | undefined, author: string | undefined }, 'description' | 'author'>
// { value: string | undefined; description?: string | undefined, author?: string | undefined }
```
