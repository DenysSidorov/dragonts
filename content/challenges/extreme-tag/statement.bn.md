TypeScript-এর টাইপিং কাঠামোভিত্তিক হলেও কখনও কখনও কিছু টাইপে ট্যাগ লাগানো সুবিধাজনক, এমনভাবে যাতে ট্যাগগুলো ওই টাইপের মান একে অপরকে অ্যাসাইন করতে বাধা না দেয়।

যেমন, ট্যাগ দিয়ে আপনি যাচাই করতে পারেন যে কোনো মান দরকারি ফাংশনগুলোর কলের মধ্য দিয়ে সঠিক ক্রমে গেছে:

```ts
const doA = <T extends string>(x: T) => {
  const result = x

  return result as Tag<typeof result, 'A'>
}

const doB = <T extends string>(x: T) => {
  const result = x

  return result as Tag<typeof result, 'B'>
};

const a = doA('foo')
const b = doB(a)

type Check0 = IsTrue<HasTags<typeof b, ['A', 'B']>>
```

একটি ফাংশন `Tag<B, T extends string>` লিখুন, যা `null` ও `undefined` ছাড়া যেকোনো টাইপ `B` নেয় এবং স্ট্রিং লিটারেল টাইপ `T` দিয়ে চিহ্নিত টাইপ ফেরত দেয়।

চিহ্নিত টাইপ ও তাদের মূল টাইপ পরস্পরকে অ্যাসাইন করা যেতে হবে:

```ts
declare let x: string
declare let y: Tag<string, 'A'>

x = y = x
```

আগে থেকেই ট্যাগ থাকা টাইপে নতুন ট্যাগ লাগালে সেটি টাইপের সব ট্যাগের তালিকার শেষে যোগ হবে:

```ts
type T0 = Tag<{ foo: string }, 'A'>
type T1 = Tag<T0, 'B'>

type Check1 = IsTrue<HasExactTags<T1, ['A', 'B']>>
```

টাইপের ট্যাগ যাচাই করার জন্য কয়েকটি ফাংশন যোগ করুন।

`GetTags<B>` টাইপ `B`-এর সব ট্যাগের তালিকা দেয়:

```ts
type T2 = Tag<number, 'C'>

type Check2 = IsTrue<Equal<GetTags<T2>, ['C']>>
```

`HasTag<B, T extends string>` যাচাই করে টাইপ `B`-তে ট্যাগ `T` আছে কি না (এবং `true` বা `false` ফেরত দেয়):

```ts
type T3 = Tag<0 | 1, 'D'>

type Check3 = IsTrue<HasTag<T3, 'D'>>
```

`HasTags<B, T extends readonly string[]>` যাচাই করে টাইপ `B`-তে টাপল `T`-এর ট্যাগগুলো পরপর আছে কি না:

```ts
type T4 = Tag<Tag<Tag<{}, 'A'>, 'B'>, 'C'>

type Check4 = IsTrue<HasTags<T4, ['B', 'C']>>
```

`HasExactTags<B, T extends readonly string[]>` যাচাই করে টাইপ `B`-এর সব ট্যাগের তালিকা ঠিক টাপল `T`-এর সমান কি না:

```ts
type T5 = Tag<Tag<unknown, 'A'>, 'B'>

type Check5 = IsTrue<HasExactTags<T5, ['A', 'B']>>
```

সবশেষে টাইপ `UnTag<B>` যোগ করুন, যা টাইপ `B` থেকে সব ট্যাগ সরিয়ে দেয়:

```ts
type T6 = Tag<{ bar: number }, 'A'>
type T7 = UnTag<T6>

type Check6 = IsFalse<HasTag<T7, 'A'>>
```
