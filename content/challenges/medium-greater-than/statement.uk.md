У цій задачі потрібно реалізувати тип `GreaterThan<T, U>`, тобто `T > U`

Від’ємні числа враховувати не потрібно.

Наприклад

```ts
GreaterThan<2, 1> //should be true
GreaterThan<1, 1> //should be false
GreaterThan<10, 100> //should be false
GreaterThan<111, 11> //should be true
```

Успіхів!
