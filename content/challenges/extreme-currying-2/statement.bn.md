[কারিইং](https://en.wikipedia.org/wiki/Currying) হলো একাধিক আর্গুমেন্ট নেওয়া ফাংশনকে একটি করে আর্গুমেন্ট নেওয়া ফাংশনের ধারায় রূপান্তরের কৌশল।

তবে দৈনন্দিন কাজে ডায়নামিক আর্গুমেন্টের কারিইংও প্রচলিত, যেমন `Function.bind(this, [...params])` API।

```ts
const func = (a: number, b: number, c: number) => {
  return a + b + c
}

const bindFunc = func(null, 1, 2)

const result = bindFunc(3) // result: 6
```

তাই `Currying 1`-এর ভিত্তিতে আমাদের ডায়নামিক আর্গুমেন্টের সংস্করণ দরকার:

```ts
const add = (a: number, b: number, c: number) => a + b + c
const three = add(1, 1, 1) 

const curriedAdd = DynamicParamsCurrying(add)
const six = curriedAdd(1, 2, 3)
const seven = curriedAdd(1, 2)(4)
const nine = curriedAdd(2)(3)(4)
```

এই চ্যালেঞ্জে `DynamicParamsCurrying` শূন্য বা তার বেশি আর্গুমেন্টের ফাংশন নিতে পারে, আর আপনাকে সেটির সঠিক টাইপ দিতে হবে। ফেরত দেওয়া ফাংশনটি অন্তত একটি আর্গুমেন্ট নিতে পারে। সব আর্গুমেন্ট পাওয়া গেলে সেটিকে মূল ফাংশনের রিটার্ন টাইপ সঠিকভাবে দিতে হবে।
