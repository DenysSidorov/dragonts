جینرک `ClassPublicKeys<T>` بنائیں جو کلاس کی تمام public کلیدیں لوٹائے۔

مثال کے طور پر:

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
