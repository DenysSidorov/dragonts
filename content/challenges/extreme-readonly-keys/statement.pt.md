Implemente um genérico `GetReadonlyKeys<T>` que retorna uma união das chaves readonly de um objeto.

Por exemplo

```ts
interface Todo {
  readonly title: string
  readonly description: string
  completed: boolean
}

type Keys = GetReadonlyKeys<Todo> // expected to be "title" | "description"
```
