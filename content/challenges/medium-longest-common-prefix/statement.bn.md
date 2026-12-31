### দীর্ঘতম সাধারণ উপসর্গ

টাইপ `LongestCommonPrefix` লিখুন, যা স্ট্রিংয়ের টাপলের মধ্যে দীর্ঘতম সাধারণ উপসর্গ ফেরত দেয়।

সাধারণ উপসর্গ না থাকলে খালি স্ট্রিং `""` ফেরত দিন।

```ts
type Common = LongestCommonPrefix<["flower", "flow", "flight"]>
//   ?^ "fl"

type Uncommon = LongestCommonPrefix<["dog", "racecar", "race"]>
//   ?^ ""
```

[LeetCode 14. Longest Common Prefix](https://leetcode.com/problems/longest-common-prefix/description/) থেকে অনুপ্রাণিত
