实现泛型 `Fibonacci<T>`，它接受数字 `T`，并返回对应的[斐波那契数](https://en.wikipedia.org/wiki/Fibonacci_number)。

该数列的开头为：
1, 1, 2, 3, 5, 8, 13, 21, 34, 55, 89, 144, ...

例如
```js
type Result1 = Fibonacci<3> // 2
type Result2 = Fibonacci<8> // 21
```
