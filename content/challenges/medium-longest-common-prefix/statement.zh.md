### 最长公共前缀

编写类型 `LongestCommonPrefix`，返回字符串元组中的最长公共前缀。

如果没有公共前缀，返回空字符串 `""`。

```ts
type Common = LongestCommonPrefix<["flower", "flow", "flight"]>
//   ?^ "fl"

type Uncommon = LongestCommonPrefix<["dog", "racecar", "race"]>
//   ?^ ""
```

灵感来自 [LeetCode 14. Longest Common Prefix](https://leetcode.com/problems/longest-common-prefix/description/)
