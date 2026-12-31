Реалізуйте узагальнений тип DeepMutable<T>, який робить змінюваними всі властивості об’єкта й рекурсивно його вкладених об’єктів.

Наприклад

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

У цій задачі можна вважати, що ми маємо справу лише з об’єктами. Масиви, функції, класи тощо враховувати не потрібно. Утім, можете ускладнити собі завдання й охопити якомога більше випадків.
