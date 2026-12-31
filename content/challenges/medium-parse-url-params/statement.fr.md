Vous devez implémenter au niveau des types un analyseur qui convertit la chaîne de paramètres d’une URL en union.

```ts
ParseUrlParams<':id'> // id
ParseUrlParams<'posts/:id'> // id
ParseUrlParams<'posts/:id/:user'> // id | user
```
