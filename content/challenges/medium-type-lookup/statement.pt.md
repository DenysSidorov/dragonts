Às vezes você pode querer procurar um tipo em uma união pelos atributos dele.

Neste desafio, queremos obter o tipo correspondente procurando pelo campo comum `type` na união `Cat | Dog`. Em outras palavras, no exemplo a seguir esperamos obter `Dog` com `LookUp<Dog | Cat, 'dog'>` e `Cat` com `LookUp<Dog | Cat, 'cat'>`.

```ts
interface Cat {
  type: 'cat'
  breeds: 'Abyssinian' | 'Shorthair' | 'Curl' | 'Bengal'
}

interface Dog {
  type: 'dog'
  breeds: 'Hound' | 'Brittany' | 'Bulldog' | 'Boxer'
  color: 'brown' | 'white' | 'black'
}

type MyDogType = LookUp<Cat | Dog, 'dog'> // expected to be `Dog`
```
