**この課題は [476 - Sum](https://tsch.js.org/476) の続きです。先にそちらを終わらせ、そのコードを変更してこの課題を始めることをおすすめします。**

2 つの非負整数を掛け、その積を文字列で返す型 `Multiply<A, B>` を実装してください。数値は string、number、bigint のいずれでも指定できます。

たとえば、

```ts
type T0 = Multiply<2, 3> // '6'
type T1 = Multiply<3, '5'> // '15'
type T2 = Multiply<'4', 10> // '40'
type T3 = Multiply<0, 16> // '0'
type T4 = Multiply<'13', '21'> // '273'
type T5 = Multiply<'43423', 321543n> // '13962361689'
```
