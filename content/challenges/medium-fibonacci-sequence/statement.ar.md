نفّذ نوعًا عامًا `Fibonacci<T>` يأخذ عددًا `T` ويعيد [عدد فيبوناتشي](https://en.wikipedia.org/wiki/Fibonacci_number) المقابل له.

تبدأ المتتالية هكذا: 1, 1, 2, 3, 5, 8, 13, 21, 34, 55, 89, 144, ...

على سبيل المثال

```ts
type Result1 = Fibonacci<3> // 2
type Result2 = Fibonacci<8> // 21
```
