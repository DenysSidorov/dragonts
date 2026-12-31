نفّذ النوع العام المدمج `Readonly<T>` دون استخدامه.

يبني نوعًا تكون فيه كل خصائص T للقراءة فقط (readonly)، أي لا يمكن إعادة إسناد خصائص النوع الناتج.

على سبيل المثال:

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
