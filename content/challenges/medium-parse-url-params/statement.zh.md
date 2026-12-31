你需要实现一个类型层面的解析器，把 URL 参数字符串解析为联合类型。

```ts
ParseUrlParams<':id'> // id
ParseUrlParams<'posts/:id'> // id
ParseUrlParams<'posts/:id/:user'> // id | user
```
