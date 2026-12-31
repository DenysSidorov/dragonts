Реализуйте обобщённый тип DeepMutable<T>, который делает изменяемыми все свойства объекта и рекурсивно его вложенных объектов.

Например

```ts
type X = {
  readonly a: () => 1
  readonly b: string
  readonly c: {
    readonly d: boolean
    readonly e: {
      readonly g: {
        readonly h: {
          readonly i: true
          readonly j: "s"
        }
        readonly k: "hello"
      }
    }
  }
}

type Expected = {
  a: () => 1
  b: string
  c: {
    d: boolean
    e: {
      g: {
        h: {
          i: true
          j: "s"
        }
        k: "hello"
      }
    }
  }
}

type Todo = DeepMutable<X> // should be same as `Expected`
```

В этой задаче можно считать, что мы имеем дело только с объектами. Массивы, функции, классы и прочее учитывать не нужно. Впрочем, можете усложнить себе задачу и охватить как можно больше случаев.
