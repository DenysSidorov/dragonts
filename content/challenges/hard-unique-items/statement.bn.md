TypeScript-এর কিছু ধারণা টাইপ দিয়ে বর্ণনা করা যায় না, কিন্তু টাইপের সীমাবদ্ধতা (constraints) দিয়ে প্রকাশ করা যায়। যেমন, ধনাত্মক সংখ্যার টাইপ সংজ্ঞায়িত করা যায় না, তবে কোনো সংখ্যা লিটারেল টাইপ ধনাত্মক কি না তা যাচাই করা যায়। এমন সীমাবদ্ধতা প্রয়োগের একটি প্যাটার্ন হলো constrained identity function (CIF)। CIF একটি প্যারামিটার নেয়, তার টাইপ infer করে, বাড়তি যাচাই করে এবং প্যারামিটারটি অপরিবর্তিত ফেরত দেয়।

```ts
// Ensures `n` is a positive number
function positive<const N extends number>(n: `${N}` extends `-${string}` ? never : N) {
  return n
}

const a = positive(1) // Ok
const b = positive(-1) // Error, -1 is not assignable to never
```

একটি CIF `uniqueItems` লিখুন, যা লিটারেলের টাপল নেয় এবং নিশ্চিত করে সেগুলো সবই অনন্য। পরিবর্তনযোগ্য বা readonly, যেকোনো টাপল ব্যবহার করতে পারেন।

বোনাস কাজ: `not assignable to never`-এর বদলে সহায়ক ত্রুটিবার্তা। বোনাস কাজ: পুরো আর্গুমেন্ট নয়, শুধু পুনরাবৃত্ত টাপল উপাদানকে ত্রুটি ধরা।
