### सबसे लंबा साझा उपसर्ग

टाइप `LongestCommonPrefix` लिखें, जो स्ट्रिंग के टपल का सबसे लंबा साझा उपसर्ग लौटाए।

अगर कोई साझा उपसर्ग न हो, तो खाली स्ट्रिंग `""` लौटाएँ।

```ts
type Common = LongestCommonPrefix<["flower", "flow", "flight"]>
//   ?^ "fl"

type Uncommon = LongestCommonPrefix<["dog", "racecar", "race"]>
//   ?^ ""
```

[LeetCode 14. Longest Common Prefix](https://leetcode.com/problems/longest-common-prefix/description/) से प्रेरित
