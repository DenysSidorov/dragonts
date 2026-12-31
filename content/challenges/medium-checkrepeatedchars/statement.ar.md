نفّذ النوع `CheckRepeatedChars<S>` الذي يخبر هل يحتوي النوع `S` على حروف مكررة.

على سبيل المثال:

```ts
type CheckRepeatedChars<'abc'>   // false
type CheckRepeatedChars<'aba'>   // true
```
