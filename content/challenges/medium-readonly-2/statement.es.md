Implementa un genérico `MyReadonly2<T, K>` que reciba dos argumentos de tipo, `T` y `K`.

`K` indica el conjunto de propiedades de `T` que deben ser readonly. Si no se proporciona `K`, todas las propiedades deben ser readonly, igual que con el `Readonly<T>` normal.

Por ejemplo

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
