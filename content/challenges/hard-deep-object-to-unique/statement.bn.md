TypeScript-এর টাইপ সিস্টেম কাঠামোভিত্তিক। তবে কখনও কখনও আপনি চান ফাংশন কেবল আগে থেকে সংজ্ঞায়িত কিছু অনন্য অবজেক্ট নিক (যেমন নমিনাল টাইপ সিস্টেমে), দরকারি ফিল্ড থাকা যেকোনো অবজেক্ট নয়।

এমন একটি টাইপ তৈরি করুন, যা একটি অবজেক্ট নেয় এবং সেটিকে ও তার ভেতরে গভীরে নেস্ট করা সব অবজেক্টকে অনন্য করে, আর সব অবজেক্টের স্ট্রিং ও সংখ্যা কী এবং সেসব কী-এর সব প্রপার্টির মান অক্ষুণ্ন রাখে।

মূল টাইপ ও তৈরি হওয়া অনন্য টাইপ পরস্পরকে অ্যাসাইন করা যেতে হবে, কিন্তু হুবহু এক (identical) হওয়া যাবে না।

উদাহরণস্বরূপ,

```ts
import { Equal } from "@type-challenges/utils"

type Foo = { foo: 2; bar: { 0: 1 }; baz: { 0: 1 } }

type UniqFoo = DeepObjectToUniq<Foo>

declare let foo: Foo
declare let uniqFoo: UniqFoo

uniqFoo = foo // ok
foo = uniqFoo // ok

type T0 = Equal<UniqFoo, Foo> // false
type T1 = UniqFoo["foo"] // 2
type T2 = Equal<UniqFoo["bar"], UniqFoo["baz"]> // false
type T3 = UniqFoo["bar"][0] // 1
type T4 = Equal<keyof Foo & string, keyof UniqFoo & string> // true
```
