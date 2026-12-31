इस चुनौती में आपको टाइप `Zip<T, U>` बनाना है, T और U को `Tuple` होना चाहिए

```ts
type exp = Zip<[1, 2], [true, false]> // expected to be [[1, true], [2, false]]
```
