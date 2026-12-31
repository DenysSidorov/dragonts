### سب سے لمبا مشترک سابقہ

ٹائپ `LongestCommonPrefix` لکھیں جو سٹرنگ کے ٹپل میں سب سے لمبا مشترک سابقہ لوٹائے۔

اگر کوئی مشترک سابقہ نہ ہو تو خالی سٹرنگ `""` لوٹائیں۔

```ts
type Common = LongestCommonPrefix<["flower", "flow", "flight"]>
//   ?^ "fl"

type Uncommon = LongestCommonPrefix<["dog", "racecar", "race"]>
//   ?^ ""
```

[LeetCode 14. Longest Common Prefix](https://leetcode.com/problems/longest-common-prefix/description/) سے متاثر
