A veces quieres buscar un tipo dentro de una unión por sus atributos.

En este reto queremos obtener el tipo correspondiente buscando por el campo común `type` en la unión `Cat | Dog`. Es decir, en el ejemplo siguiente esperamos obtener `Dog` con `LookUp<Dog | Cat, 'dog'>` y `Cat` con `LookUp<Dog | Cat, 'cat'>`.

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
