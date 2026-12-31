টাইপ `Distribute Unions` তৈরি করুন, যা ইউনিয়ন টাইপ থাকা কোনো ডেটা কাঠামোর টাইপকে এমন সব সম্ভাব্য ডেটা কাঠামোর ইউনিয়নে বদলায় যেগুলোতে কোনো ইউনিয়ন নেই। ডেটা কাঠামোটি যেকোনো স্তরে নেস্ট করা অবজেক্ট ও টাপলের যেকোনো মিশ্রণ হতে পারে।

উদাহরণস্বরূপ:

```ts
type T1 = DistributeUnions<[1 | 2, 'a' | 'b']>
// =>   [1, 'a'] | [2, 'a'] | [1, 'b'] | [2, 'b']

type T2 = DistributeUnions<{ type: 'a', value: number | string } | { type: 'b', value: boolean }>
//  =>  | { type 'a', value: number }
//      | { type 'a', value: string }
//      | { type 'b', value: boolean }

type T3 = DistributeUnions<[{ value: 'a' | 'b' },  { x: { y: 2 | 3  } }] | 17>
//  =>  | [{ value: 'a' },  { x: { y: 2  } }]
//      | [{ value: 'a' },  { x: { y: 3  } }]
//      | [{ value: 'b' },  { x: { y: 2  } }]
//      | [{ value: 'b' },  { x: { y: 3  } }]
//      | 17
```

প্রসঙ্গ হিসেবে, গভীর ডেটা কাঠামোয় কোনো একটি ক্ষেত্র বাদ দিতে চাইলে এই টাইপ খুব কাজে লাগে:

```ts
type ExcludeDeep<A, B> = Exclude<DistributeUnions<A>, B>

type T0 = ExcludeDeep<[{ value: 'a' | 'b' },  { x: { y: 2 | 3  } }] | 17, [{ value: 'a' },  any]>
//  =>  | [{ value: 'b' },  { x: { y: 2  } }]
//      | [{ value: 'b' },  { x: { y: 3  } }]
//      | 17
```
