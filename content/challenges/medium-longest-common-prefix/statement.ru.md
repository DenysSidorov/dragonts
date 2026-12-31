### Самый длинный общий префикс

Напишите тип `LongestCommonPrefix`, который возвращает самый длинный общий префикс кортежа строк.

Если общего префикса нет, верните пустую строку `""`.

```ts
type Common = LongestCommonPrefix<["flower", "flow", "flight"]>
//   ?^ "fl"

type Uncommon = LongestCommonPrefix<["dog", "racecar", "race"]>
//   ?^ ""
```

По мотивам [LeetCode 14. Longest Common Prefix](https://leetcode.com/problems/longest-common-prefix/description/)
