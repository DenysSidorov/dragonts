---
id: 12
title: Chainable Options
lang: pt
level: medium
tags: application
origin: ghaiklor
---

## Desafio

Opções encadeáveis são comuns no JavaScript. Mas, ao mudar para o TypeScript, você sabe tipá-las corretamente?

Neste desafio, você precisa tipar um objeto ou uma classe, como preferir, que ofereça duas funções: `option(key, value)` e `get()`. Em `option`, você pode estender o tipo da configuração atual com a chave e o valor dados. O resultado final é acessado por `get`.

Por exemplo

```ts
declare const config: Chainable

const result = config
  .option('foo', 123)
  .option('name', 'type-challenges')
  .option('bar', { value: 'Hello World' })
  .get()

// expect the type of result to be:
interface Result {
  foo: number
  name: string
  bar: {
    value: string
  }
}
```

Você não precisa escrever nenhuma lógica em js/ts para resolver o problema, só tipos.

Você pode supor que `key` só aceita `string` e que `value` pode ser qualquer coisa; deixe como está. A mesma `key` não será passada duas vezes.

## Solução

É um desafio muito interessante, com uso prático no mundo real. Eu mesmo o usei bastante ao implementar diferentes padrões Builder.

O que o autor nos pede? Precisamos implementar dois métodos, `option(key, value)` e `get()`. Cada nova chamada de `option(key, value)` deve acumular em algum lugar as informações de tipo sobre `key` e `value`. A acumulação continua até que o método `get()` seja chamado e retorne as informações acumuladas como um tipo de objeto.

Vamos começar pela interface que o autor fornece:

```ts
type Chainable = {
  option(key: string, value: any): any;
  get(): any;
};
```

Antes de acumular as informações de tipo, seria bom obtê-las. Então trocamos `string` em `key` e `any` em `value` por parâmetros de tipo, para que o TypeScript possa inferir os tipos e atribuí-los a eles:

```ts
type Chainable = {
  option<K, V>(key: K, value: V): any;
  get(): any;
};
```

Ótimo! Agora temos as informações de tipo sobre `key` e `value`. O TypeScript vai inferir `key` como um tipo literal de string e `value` como o tipo comum. Por exemplo, a chamada `option(‘foo’, 123)` resulta nos tipos `key = ‘foo’` e `value = number`.

Temos a informação, mas onde guardá-la? Precisa ser um lugar que mantenha o estado entre diferentes chamadas de métodos. O único lugar aqui é o próprio tipo `Chainable`!

Vamos acrescentar um novo parâmetro de tipo `O` ao tipo `Chainable`, sem esquecer que por padrão ele é um objeto vazio:

```ts
type Chainable<O = {}> = {
  option<K, V>(key: K, value: V): any;
  get(): any;
};
```

Agora, a parte mais interessante, preste atenção! Queremos que `option(key, value)` retorne o próprio tipo `Chainable` (queremos poder encadear as chamadas, certo?), mas com as informações de tipo acumuladas no parâmetro de tipo. Vamos usar [tipos de interseção](https://www.typescriptlang.org/docs/handbook/2/objects.html#intersection-types) para acrescentar novos tipos ao acumulador:

```ts
type Chainable<O = {}> = {
  option<K, V>(key: K, value: V): Chainable<O & { [P in K]: V }>;
  get(): any;
};
```

Faltam pequenos detalhes. Recebemos o erro de compilação “Type ‘K’ is not assignable to type ‘string | number | symbol’.”. Isso acontece porque não temos uma restrição sobre o parâmetro de tipo `K` dizendo que ele deve ser uma `string`:

```ts
type Chainable<O = {}> = {
  option<K extends string, V>(key: K, value: V): Chainable<O & { [P in K]: V }>;
  get(): any;
};
```

Está tudo pronto! Agora, quando alguém chamar o método `get()`, ele deve retornar o parâmetro de tipo `O` de `Chainable`, que tem as informações de tipo acumuladas nas chamadas anteriores de `option(key, value)`:

```ts
type Chainable<O = {}> = {
  option<K extends string, V>(key: K, value: V): Chainable<O & { [P in K]: V }>;
  get(): O;
};
```

## Referências

- [Intersection Types](https://www.typescriptlang.org/docs/handbook/2/objects.html#intersection-types)
- [Mapped Types](https://www.typescriptlang.org/docs/handbook/2/mapped-types.html)
- [Generics](https://www.typescriptlang.org/docs/handbook/2/generics.html)
