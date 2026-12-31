클래스의 모든 public 키를 반환하는 제네릭 `ClassPublicKeys<T>`를 구현하세요.

예시:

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
