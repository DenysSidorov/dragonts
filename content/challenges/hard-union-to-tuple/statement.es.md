Implementa un tipo `UnionToTuple` que convierta una unión en una tupla.

Como sabemos, una unión es una estructura sin orden, mientras que una tupla sí está ordenada. Por eso no debemos suponer que se conserve ningún orden entre los miembros de una unión cuando esta se crea o se transforma.

De ahí que en este reto **se acepte cualquier permutación de los elementos en la tupla resultante**.

Tu tipo debe resolverse a uno de los dos tipos siguientes, ¡pero ***NO*** a una unión de ambos!

```ts
UnionToTuple<1>           // [1], and correct
UnionToTuple<'any' | 'a'> // ['any','a'], and correct
```

o

```ts
UnionToTuple<'any' | 'a'> // ['a','any'], and correct
```

No debe ser una unión de todas las tuplas aceptables...

```ts
UnionToTuple<'any' | 'a'> // ['a','any'] | ['any','a'], which is incorrect
```

Además, una unión puede colapsar, es decir, algunos tipos pueden absorber a otros (o ser absorbidos por ellos), y no hay forma de evitarlo. Mira los ejemplos siguientes:

```ts
Equal<UnionToTuple<any | 'a'>,       UnionToTuple<any>>         // will always be a true
Equal<UnionToTuple<unknown | 'a'>,   UnionToTuple<unknown>>     // will always be a true
Equal<UnionToTuple<never | 'a'>,     UnionToTuple<'a'>>         // will always be a true
Equal<UnionToTuple<'a' | 'a' | 'a'>, UnionToTuple<'a'>>         // will always be a true
```
