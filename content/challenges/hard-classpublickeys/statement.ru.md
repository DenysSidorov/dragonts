Реализуйте обобщённый тип `ClassPublicKeys<T>`, который возвращает все публичные ключи класса.

Например:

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
