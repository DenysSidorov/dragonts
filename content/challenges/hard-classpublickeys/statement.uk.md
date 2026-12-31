Реалізуйте узагальнений тип `ClassPublicKeys<T>`, який повертає всі публічні ключі класу.

Наприклад:

```ts
class A {
  public str: string
  protected num: number
  private bool: boolean
  getNum() {
    return Math.random()
  }
}

type publicKeys = ClassPublicKeys<A> // 'str' | 'getNum'
```
