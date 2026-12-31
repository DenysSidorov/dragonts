C 语言中有一个函数 `printf`，它可以按格式打印内容，像这样：

```c
printf("The result is %d.", 42);
```

本挑战要求你解析输入字符串，并提取 `%d`、`%f` 之类的格式占位符。例如，如果输入字符串是 `"The result is %d."`，解析结果就是元组 `['dec']`。

对应关系如下：

```typescript
type ControlsMap = {
  c: 'char',
  s: 'string',
  d: 'dec',
  o: 'oct',
  h: 'hex',
  f: 'float',
  p: 'pointer',
}
```
