实现类型 `UnionToTuple`，把联合类型转换为元组。

我们知道，联合类型是无序结构，而元组是有序的。这意味着在创建或转换联合类型时，我们不应预设其成员之间会保留任何顺序。

因此在本挑战中，**输出元组中元素的任意排列都可以接受**。

你的类型应当解析为以下两个类型之一，但***不能***是它们的联合类型！

```ts
UnionToTuple<1>           // [1], and correct
UnionToTuple<'any' | 'a'> // ['any','a'], and correct
```

或者

```ts
UnionToTuple<'any' | 'a'> // ['a','any'], and correct
```

它不应该是所有可接受元组的联合类型……

```ts
UnionToTuple<'any' | 'a'> // ['a','any'] | ['any','a'], which is incorrect
```

另外，联合类型可能会坍缩，也就是说某些类型会吸收其他类型（或被其他类型吸收），而且无法阻止这种吸收。请看以下示例：

```ts
Equal<UnionToTuple<any | 'a'>,       UnionToTuple<any>>         // will always be a true
Equal<UnionToTuple<unknown | 'a'>,   UnionToTuple<unknown>>     // will always be a true
Equal<UnionToTuple<never | 'a'>,     UnionToTuple<'a'>>         // will always be a true
Equal<UnionToTuple<'a' | 'a' | 'a'>, UnionToTuple<'a'>>         // will always be a true
```
