احذف الحروف المحددة من سلسلة نصية.

على سبيل المثال:

```ts
type Butterfly = DropString<'foobar!', 'fb'> // 'ooar!'
```
