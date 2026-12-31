نفّذ `Replace<S, From, To>` الذي يستبدل السلسلة `From` بـ `To` مرة واحدة في السلسلة المعطاة `S`

على سبيل المثال

```ts
type replaced = Replace<'types are fun!', 'fun', 'awesome'> // expected to be 'types are awesome!'
```
