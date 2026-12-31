Implémentez le générique `ClassPublicKeys<T>`, qui renvoie toutes les clés publiques d’une classe.

Par exemple :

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
