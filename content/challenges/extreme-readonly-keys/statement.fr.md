Implémentez un générique `GetReadonlyKeys<T>` qui renvoie une union des clés readonly d’un objet.

Par exemple

```ts
interface Todo {
  readonly title: string
  readonly description: string
  completed: boolean
}

type Keys = GetReadonlyKeys<Todo> // expected to be "title" | "description"
```
