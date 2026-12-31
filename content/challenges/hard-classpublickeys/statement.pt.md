Implemente o genérico `ClassPublicKeys<T>`, que retorna todas as chaves públicas de uma classe.

Por exemplo:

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
