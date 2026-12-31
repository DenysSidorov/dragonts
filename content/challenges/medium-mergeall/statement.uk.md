Об’єднайте змінну кількість типів в один новий. Якщо ключі збігаються, їхні значення треба зібрати в об’єднання.

Наприклад:

```ts
type Foo = { a: 1; b: 2 }
type Bar = { a: 2 }
type Baz = { c: 3 }

type Result = MergeAll<[Foo, Bar, Baz]> // expected to be { a: 1 | 2; b: 2; c: 3 }
```
