एक जेनेरिक `ClassPublicKeys<T>` बनाएँ, जो क्लास की सभी public कुंजियाँ लौटाए।

उदाहरण के लिए:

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
