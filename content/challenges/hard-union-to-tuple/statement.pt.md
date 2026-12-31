Implemente um tipo `UnionToTuple` que converte uma união em uma tupla.

Como sabemos, a união é uma estrutura sem ordem, mas a tupla é ordenada. Isso significa que não devemos supor que alguma ordem será preservada entre os membros de uma união quando ela é criada ou transformada.

Por isso, neste desafio, **qualquer permutação dos elementos na tupla de saída é aceita**.

Seu tipo deve se resolver em um dos dois tipos a seguir, mas ***NÃO*** em uma união deles!

```ts
UnionToTuple<1>           // [1], and correct
UnionToTuple<'any' | 'a'> // ['any','a'], and correct
```

ou

```ts
UnionToTuple<'any' | 'a'> // ['a','any'], and correct
```

Não deve ser uma união de todas as tuplas aceitáveis...

```ts
UnionToTuple<'any' | 'a'> // ['a','any'] | ['any','a'], which is incorrect
```

Além disso, uma união pode colapsar, ou seja, alguns tipos podem absorver outros (ou ser absorvidos por eles), e não há como impedir isso. Veja os exemplos a seguir:

```ts
Equal<UnionToTuple<any | 'a'>,       UnionToTuple<any>>         // will always be a true
Equal<UnionToTuple<unknown | 'a'>,   UnionToTuple<unknown>>     // will always be a true
Equal<UnionToTuple<never | 'a'>,     UnionToTuple<'a'>>         // will always be a true
Equal<UnionToTuple<'a' | 'a' | 'a'>, UnionToTuple<'a'>>         // will always be a true
```
