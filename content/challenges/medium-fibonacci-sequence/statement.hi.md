एक जेनेरिक `Fibonacci<T>` बनाएँ, जो संख्या `T` ले और उससे जुड़ी [फ़िबोनाची संख्या](https://en.wikipedia.org/wiki/Fibonacci_number) लौटाए।

अनुक्रम ऐसे शुरू होता है: 1, 1, 2, 3, 5, 8, 13, 21, 34, 55, 89, 144, ...

उदाहरण के लिए

```ts
type Result1 = Fibonacci<3> // 2
type Result2 = Fibonacci<8> // 21
```
