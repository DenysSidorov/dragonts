**本挑战是 [476 - Sum](https://tsch.js.org/476) 的后续，建议先完成那一题，再在其代码基础上修改来开始本挑战。**

实现类型 `Multiply<A, B>`，将两个非负整数相乘，并以字符串形式返回乘积。数字可以用 string、number 或 bigint 指定。

例如，

```ts
type T0 = Multiply<2, 3> // '6'
type T1 = Multiply<3, '5'> // '15'
type T2 = Multiply<'4', 10> // '40'
type T3 = Multiply<0, 16> // '0'
type T4 = Multiply<'13', '21'> // '273'
type T5 = Multiply<'43423', 321543n> // '13962361689'
```
