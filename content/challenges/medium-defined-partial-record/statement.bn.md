### Defined Partial Record

ইউনিয়ন টাইপকে কী হিসেবে নেওয়া Record দিয়ে শুধু কয়েকটি কী-সহ অবজেক্ট বানানো যায় না

```ts
const record: Record<'a' | 'b' | 'c', number> = { a: 42, b: 10 } 
// error: Property 'c' is missing in type '{ a: number; b: number; }' 
// but required in type 'Record<"a" | "b" | "c", number>'
```

ইউনিয়ন টাইপকে কী হিসেবে নেওয়া Partial Record দিয়ে ইউনিয়নের সব সদস্য ছাড়াও অবজেক্ট বানানো যায়, তবে সব কী ও মান ঐচ্ছিক হয়ে যায়, ফলে সেগুলো undefined থেকে যেতে পারে

```ts
const partial: Partial<Record<'a' | 'b' | 'c', number>> = { a: 42 } 
const partialType = typeof partial // { a?: number | undefined, b? : number | undefined, c? : number | undefined }
const operation = 0 + partial.a // error: 'partial.a' is possibly 'undefined'
const access = partial.c // possible, type doesn't know that there is no such key
```

এমন একটি টাইপ বানাতে হবে যা দুটিরই ভালো দিক নেয়: ইউনিয়নের সব টাইপের সব সমাবেশ তৈরি করে, যাতে অবজেক্টে থাকা কী ব্যবহার করলে সংজ্ঞায়িত টাইপ পাওয়া যায়, আর যে কী ইউনিয়নে আছে কিন্তু অবজেক্টে নেই তা ব্যবহার করলে ত্রুটি হয়

```ts
const best: DefinedPartial<Record<'a' | 'b' | 'c', number>> = { a: 42 } 
const sum = 0 + best.a // 42
const error = best.b // error: property 'b' does not exist on type '{ a: number; }'
```
