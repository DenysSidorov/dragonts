Apesar da tipagem estrutural do TypeScript, às vezes é conveniente marcar alguns tipos com tags, sem que essas tags impeçam atribuir valores desses tipos uns aos outros.

Por exemplo, com tags você pode verificar se um valor passa pelas chamadas das funções necessárias e na ordem correta:

```ts
const doA = <T extends string>(x: T) => {
  const result = x

  return result as Tag<typeof result, 'A'>
}

const doB = <T extends string>(x: T) => {
  const result = x

  return result as Tag<typeof result, 'B'>
};

const a = doA('foo')
const b = doB(a)

type Check0 = IsTrue<HasTags<typeof b, ['A', 'B']>>
```

Escreva uma função `Tag<B, T extends string>` que recebe um tipo `B` diferente de `null` e `undefined` e retorna um tipo marcado com o tipo literal de string `T`.

Os tipos marcados devem ser mutuamente atribuíveis com os tipos originais correspondentes:

```ts
declare let x: string
declare let y: Tag<string, 'A'>

x = y = x
```

Ao marcar um tipo que já tem uma tag, a nova tag deve ser acrescentada ao fim da lista de tags do tipo:

```ts
type T0 = Tag<{ foo: string }, 'A'>
type T1 = Tag<T0, 'B'>

type Check1 = IsTrue<HasExactTags<T1, ['A', 'B']>>
```

Acrescente algumas funções para verificar as tags de um tipo.

`GetTags<B>` obtém a lista de todas as tags de um tipo `B`:

```ts
type T2 = Tag<number, 'C'>

type Check2 = IsTrue<Equal<GetTags<T2>, ['C']>>
```

`HasTag<B, T extends string>` verifica se o tipo `B` está marcado com a tag `T` (e retorna `true` ou `false`):

```ts
type T3 = Tag<0 | 1, 'D'>

type Check3 = IsTrue<HasTag<T3, 'D'>>
```

`HasTags<B, T extends readonly string[]>` verifica se o tipo `B` está marcado em sequência com as tags da tupla `T`:

```ts
type T4 = Tag<Tag<Tag<{}, 'A'>, 'B'>, 'C'>

type Check4 = IsTrue<HasTags<T4, ['B', 'C']>>
```

`HasExactTags<B, T extends readonly string[]>` verifica se a lista de todas as tags do tipo `B` é exatamente igual à tupla `T`:

```ts
type T5 = Tag<Tag<unknown, 'A'>, 'B'>

type Check5 = IsTrue<HasExactTags<T5, ['A', 'B']>>
```

Por fim, acrescente o tipo `UnTag<B>`, que remove todas as tags do tipo `B`:

```ts
type T6 = Tag<{ bar: number }, 'A'>
type T7 = UnTag<T6>

type Check6 = IsFalse<HasTag<T7, 'A'>>
```
