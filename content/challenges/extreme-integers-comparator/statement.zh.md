实现一个类型层面的整数比较器。我们提供了一个枚举来表示比较结果，如下所示：

- 如果 `a` 大于 `b`，类型应为 `Comparison.Greater`。
- 如果 `a` 与 `b` 相等，类型应为 `Comparison.Equal`。
- 如果 `a` 小于 `b`，类型应为 `Comparison.Lower`。

**注意，`a` 和 `b` 可以是正整数、负整数或零，甚至可以一正一负。**
