نفّذ النوع `CheckRepeatedChars<T>` الذي يخبر هل يحتوي النوع `T` على عضو مكرر

على سبيل المثال:

```ts
type CheckRepeatedTuple<[1, 2, 3]>   // false
type CheckRepeatedTuple<[1, 2, 1]>   // true
```
