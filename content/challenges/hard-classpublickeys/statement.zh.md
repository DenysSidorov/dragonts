实现泛型 `ClassPublicKeys<T>`，返回一个类的所有公有键。

例如：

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
