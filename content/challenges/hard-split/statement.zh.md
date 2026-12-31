众所周知的 `split()` 方法通过查找分隔符把字符串拆分为子字符串数组，并返回新数组。本挑战的目标是在类型系统中使用分隔符拆分字符串！

例如：

```ts
type result = Split<'Hi! How are you?', ' '>  // should be ['Hi!', 'How', 'are', 'you?']
```
