### Plus long préfixe commun

Écrivez un type `LongestCommonPrefix` qui renvoie le plus long préfixe commun d’un tuple de chaînes.

S’il n’y a pas de préfixe commun, renvoyez une chaîne vide `""`.

```ts
type Common = LongestCommonPrefix<["flower", "flow", "flight"]>
//   ?^ "fl"

type Uncommon = LongestCommonPrefix<["dog", "racecar", "race"]>
//   ?^ ""
```

Inspiré de [LeetCode 14. Longest Common Prefix](https://leetcode.com/problems/longest-common-prefix/description/)
