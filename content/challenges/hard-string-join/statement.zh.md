创建一个类型安全的字符串连接工具，可以这样使用：

```ts
const hyphenJoiner = join('-')
const result = hyphenJoiner('a', 'b', 'c'); // = 'a-b-c'
```

或者：

```ts
join('#')('a', 'b', 'c') // = 'a#b#c'
```

当我们向 join 传入空分隔符（即 ''）时，应该把字符串原样拼接，即：

```ts
join('')('a', 'b', 'c') // = 'abc'
```

当只传入一个元素时，应该得到原来的元素（不添加任何分隔符）：

```ts
join('-')('a') // = 'a'
```
