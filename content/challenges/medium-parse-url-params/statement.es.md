Debes implementar a nivel de tipos un parser que convierta la cadena de parámetros de una URL en una unión.

```ts
ParseUrlParams<':id'> // id
ParseUrlParams<'posts/:id'> // id
ParseUrlParams<'posts/:id/:user'> // id | user
```
