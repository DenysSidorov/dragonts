Implémentez un générique `MyReadonly2<T, K>` qui prend deux arguments de type, `T` et `K`.

`K` indique l’ensemble des propriétés de `T` qui doivent être en readonly. Si `K` n’est pas fourni, toutes les propriétés doivent être en readonly, comme avec le `Readonly<T>` normal.

Par exemple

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
