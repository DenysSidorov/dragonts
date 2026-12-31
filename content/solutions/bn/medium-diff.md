---
id: 645
title: Diff
lang: bn
level: medium
tags: object
origin: ghaiklor
---

## চ্যালেঞ্জ

এমন একটি `Object` বের করুন যা `O` ও `O1`-এর পার্থক্য

## সমাধান

দেখা যাচ্ছে, এই চ্যালেঞ্জে অবজেক্ট নিয়ে কাজ করতে হবে। তাই খুব সম্ভবত ম্যাপড টাইপ কাজে আসবে।

এমন ম্যাপড টাইপ দিয়ে শুরু করি যেখানে দুই অবজেক্টের প্রপার্টির ইউনিয়ন ধরে এগোই। কারণ পার্থক্য হিসাবের আগে দুই অবজেক্টের সব প্রপার্টি জড়ো করা দরকার।

```typescript
type Diff<O, O1> = { [P in keyof O | keyof O1]: never };
```

প্রপার্টি ধরে এগোনোর সময় যাচাই করতে হবে প্রপার্টিটি `O`-তে আছে নাকি `O1`-এ। তাই এখানে একটি কন্ডিশনাল টাইপ যোগ করতে হবে, যাতে জানা যায় মানের টাইপ কোথা থেকে নেব।

```typescript
type Diff<O, O1> = {
  [P in keyof O | keyof O1]: P extends keyof O
    ? O[P]
    : P extends keyof O1
    ? O1[P]
    : never;
};
```

দারুণ! দুই অবজেক্টের সব প্রপার্টির ইউনিয়ন নিয়ে গড়া একটি অবজেক্ট পেলাম। শেষ ধাপ হলো দুই অবজেক্টেই আছে এমন প্রপার্টি বাদ দেওয়া।

দুই অবজেক্টেই থাকা সব প্রপার্টি কীভাবে পাব? ইন্টারসেকশন টাইপ দিয়ে! ইন্টারসেকশন টাইপ নিয়ে সেটি আমাদের ম্যাপড টাইপ `P` থেকে বাদ দিই।

```typescript
type Diff<O, O1> = {
  [P in keyof O | keyof O1 as Exclude<P, keyof O & keyof O1>]: P extends keyof O
    ? O[P]
    : P extends keyof O1
    ? O1[P]
    : never;
};
```

## তথ্যসূত্র

- [Mapped Types](https://www.typescriptlang.org/docs/handbook/2/mapped-types.html)
- [Key remapping in Mapped Types](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-1.html#key-remapping-in-mapped-types)
- [Union Types](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html#union-types)
- [Intersection Types](https://www.typescriptlang.org/docs/handbook/2/objects.html#intersection-types)
- [Index Types](https://www.typescriptlang.org/docs/handbook/2/indexed-access-types.html)
- [Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html)
- [keyof and Lookup Types](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-2-1.html#keyof-and-lookup-types)
