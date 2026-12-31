জেনেরিক `ClassPublicKeys<T>` তৈরি করুন, যা একটি ক্লাসের সব public কী ফেরত দেয়।

উদাহরণস্বরূপ:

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
