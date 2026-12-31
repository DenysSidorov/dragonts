**Este desafio continua o [6 - Simple Vue](//tsch.js.org/6). Termine aquele primeiro e modifique o código dele para começar este**.

Além do que havia no Simple Vue, agora temos um novo campo `props` nas opções. É uma versão simplificada da opção `props` do Vue. Aqui estão algumas das regras.

`props` é um objeto em que cada campo é a chave de uma prop real injetada em `this`. As props injetadas ficam acessíveis em todos os contextos, incluindo `data`, `computed` e `methods`.

Uma prop é definida por um construtor ou por um objeto com um campo `type` que contém um ou mais construtores.

Por exemplo

```js
props: {
  foo: Boolean
}
// or
props: {
  foo: { type: Boolean }
}
```

deve ser inferido como `type Props = { foo: boolean }`.

Quando vários construtores são passados, o tipo deve ser inferido como uma união.

```ts
props: {
  foo: { type: [Boolean, Number, String] }
}
// -->
type Props = { foo: boolean | number | string }
```

Quando um objeto vazio é passado, a chave deve ser inferida como `any`.

Para casos mais específicos, veja a seção de testes.

> `required`, `default` e props do tipo array do Vue não são considerados neste desafio.
