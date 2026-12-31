Implémentez le générique intégré `Readonly<T>` sans l’utiliser.

Construit un type dont toutes les propriétés de T sont en readonly, c’est-à-dire que les propriétés du type construit ne peuvent pas être réassignées.

Par exemple :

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
