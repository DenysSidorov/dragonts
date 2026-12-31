### Найдовший спільний префікс

Напишіть тип `LongestCommonPrefix`, який повертає найдовший спільний префікс кортежу рядків.

Якщо спільного префікса немає, поверніть порожній рядок `""`.

```ts
type Common = LongestCommonPrefix<["flower", "flow", "flight"]>
//   ?^ "fl"

type Uncommon = LongestCommonPrefix<["dog", "racecar", "race"]>
//   ?^ ""
```

Натхненно [LeetCode 14. Longest Common Prefix](https://leetcode.com/problems/longest-common-prefix/description/)
