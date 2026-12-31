Implemente um genérico `MyReadonly2<T, K>` que recebe dois argumentos de tipo, `T` e `K`.

`K` especifica o conjunto de propriedades de `T` que devem ser readonly. Quando `K` não é fornecido, todas as propriedades devem ser readonly, assim como no `Readonly<T>` normal.

Por exemplo

```ts
interface Todo {
  title: string
  description: string
  completed: boolean
}

const todo: MyReadonly2<Todo, 'title' | 'description'> = {
  title: "Hey",
  description: "foobar",
  completed: false,
}

todo.title = "Hello" // Error: cannot reassign a readonly property
todo.description = "barFoo" // Error: cannot reassign a readonly property
todo.completed = true // OK
```
