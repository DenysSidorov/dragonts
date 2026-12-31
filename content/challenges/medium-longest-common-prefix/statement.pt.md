### Maior prefixo comum

Escreva um tipo `LongestCommonPrefix` que retorna o maior prefixo comum de uma tupla de strings.

Se não houver prefixo comum, retorne uma string vazia `""`.

```ts
type Common = LongestCommonPrefix<["flower", "flow", "flight"]>
//   ?^ "fl"

type Uncommon = LongestCommonPrefix<["dog", "racecar", "race"]>
//   ?^ ""
```

Inspirado no [LeetCode 14. Longest Common Prefix](https://leetcode.com/problems/longest-common-prefix/description/)
