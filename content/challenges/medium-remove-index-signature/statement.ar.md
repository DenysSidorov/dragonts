نفّذ `RemoveIndexSignature<T>` الذي يستبعد توقيع الفهرس من أنواع الكائنات.

على سبيل المثال:

```ts
type Foo = {
  [key: string]: any
  foo(): void
}

type A = RemoveIndexSignature<Foo> // expected { foo(): void }
```
