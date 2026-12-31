URL パラメータの文字列をユニオンにパースする、型レベルのパーサーを実装してください。

```ts
ParseUrlParams<':id'> // id
ParseUrlParams<'posts/:id'> // id
ParseUrlParams<'posts/:id/:user'> // id | user
```
