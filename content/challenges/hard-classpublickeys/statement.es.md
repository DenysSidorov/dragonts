Implementa el genérico `ClassPublicKeys<T>`, que devuelve todas las claves públicas de una clase.

Por ejemplo:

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
