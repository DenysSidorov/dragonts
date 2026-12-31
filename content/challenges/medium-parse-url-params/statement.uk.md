Реалізуйте на рівні типів парсер, який перетворює рядок параметрів URL на об’єднання.

```ts
ParseUrlParams<':id'> // id
ParseUrlParams<'posts/:id'> // id
ParseUrlParams<'posts/:id/:user'> // id | user
```
