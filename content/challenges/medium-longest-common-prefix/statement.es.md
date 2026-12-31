### Prefijo común más largo

Escribe un tipo `LongestCommonPrefix` que devuelva el prefijo común más largo de una tupla de cadenas.

Si no hay prefijo común, devuelve una cadena vacía `""`.

```ts
type Common = LongestCommonPrefix<["flower", "flow", "flight"]>
//   ?^ "fl"

type Uncommon = LongestCommonPrefix<["dog", "racecar", "race"]>
//   ?^ ""
```

Inspirado en [LeetCode 14. Longest Common Prefix](https://leetcode.com/problems/longest-common-prefix/description/)
