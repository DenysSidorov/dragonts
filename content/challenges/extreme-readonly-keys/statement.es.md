Implementa un genérico `GetReadonlyKeys<T>` que devuelva una unión de las claves readonly de un objeto.

Por ejemplo

```ts
interface Todo {
  readonly title: string
  readonly description: string
  completed: boolean
}

type Keys = GetReadonlyKeys<Todo> // expected to be "title" | "description"
```
