### 가장 긴 공통 접두사

문자열 튜플에서 가장 긴 공통 접두사를 반환하는 타입 `LongestCommonPrefix`를 작성하세요.

공통 접두사가 없으면 빈 문자열 `""`을 반환하세요.

```ts
type Common = LongestCommonPrefix<["flower", "flow", "flight"]>
//   ?^ "fl"

type Uncommon = LongestCommonPrefix<["dog", "racecar", "race"]>
//   ?^ ""
```

[LeetCode 14. Longest Common Prefix](https://leetcode.com/problems/longest-common-prefix/description/)에서 영감을 받았습니다
