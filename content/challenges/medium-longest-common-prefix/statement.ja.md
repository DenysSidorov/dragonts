### 最長共通接頭辞

文字列のタプルの中で最長の共通接頭辞を返す型 `LongestCommonPrefix` を書いてください。

共通の接頭辞がない場合は、空文字列 `""` を返してください。

```ts
type Common = LongestCommonPrefix<["flower", "flow", "flight"]>
//   ?^ "fl"

type Uncommon = LongestCommonPrefix<["dog", "racecar", "race"]>
//   ?^ ""
```

[LeetCode 14. Longest Common Prefix](https://leetcode.com/problems/longest-common-prefix/description/) に着想を得ています
