Implementa el genérico integrado `Readonly<T>` sin usarlo.

Construye un tipo con todas las propiedades de T marcadas como readonly, es decir, las propiedades del tipo construido no se pueden reasignar.

Por ejemplo:

```ts
interface Todo {
  title: string
  description: string
}

const todo: MyReadonly<Todo> = {
  title: "Hey",
  description: "foobar"
}

todo.title = "Hello" // Error: cannot reassign a readonly property
todo.description = "barFoo" // Error: cannot reassign a readonly property
```
