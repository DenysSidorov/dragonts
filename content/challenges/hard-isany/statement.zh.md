有时检测一个值是否为 `any` 类型会很有用。在使用第三方 TypeScript 模块时尤其如此，因为它们的 API 可能会导出 `any` 值。当你关闭 implicitAny 检查时，了解哪里有 `any` 也很有好处。

那么，让我们编写一个工具类型 `IsAny<T>`，它接受输入类型 `T`。如果 `T` 是 `any`，返回 `true`，否则返回 `false`。
