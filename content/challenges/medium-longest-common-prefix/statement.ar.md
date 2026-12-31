### أطول بادئة مشتركة

اكتب النوع `LongestCommonPrefix` الذي يعيد أطول بادئة مشتركة بين سلاسل tuple.

إذا لم توجد بادئة مشتركة فأعد سلسلة فارغة `""`.

```ts
type Common = LongestCommonPrefix<["flower", "flow", "flight"]>
//   ?^ "fl"

type Uncommon = LongestCommonPrefix<["dog", "racecar", "race"]>
//   ?^ ""
```

مستوحى من [LeetCode 14. Longest Common Prefix](https://leetcode.com/problems/longest-common-prefix/description/)
