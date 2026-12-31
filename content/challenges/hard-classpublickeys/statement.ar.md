نفّذ النوع العام `ClassPublicKeys<T>` الذي يعيد كل المفاتيح العامة (public) لصنف.

على سبيل المثال:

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
