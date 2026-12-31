Você precisa implementar no nível dos tipos um parser que converta a string de parâmetros de uma URL em uma união.

```ts
ParseUrlParams<':id'> // id
ParseUrlParams<'posts/:id'> // id
ParseUrlParams<'posts/:id/:user'> // id | user
```
