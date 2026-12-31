Реализуйте на уровне типов парсер, который превращает строку параметров URL в объединение.

```ts
ParseUrlParams<':id'> // id
ParseUrlParams<'posts/:id'> // id
ParseUrlParams<'posts/:id/:user'> // id | user
```
