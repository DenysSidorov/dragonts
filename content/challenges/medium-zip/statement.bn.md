এই চ্যালেঞ্জে টাইপ `Zip<T, U>` তৈরি করতে হবে, T ও U হতে হবে `Tuple`

```ts
type exp = Zip<[1, 2], [true, false]> // expected to be [[1, true], [2, false]]
```
