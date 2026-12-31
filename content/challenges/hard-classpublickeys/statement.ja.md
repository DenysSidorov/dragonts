クラスのすべての public なキーを返すジェネリック型 `ClassPublicKeys<T>` を実装してください。

例:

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
