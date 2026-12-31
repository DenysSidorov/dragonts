---
id: 4471
title: Zip
lang: pt
level: medium
tags: tuple
origin: ghaiklor
---

## Desafio

Neste desafio, você deve implementar um tipo `Zip<T, U>`; T e U devem ser `Tuple`

```ts
type exp = Zip<[1, 2], [true, false]> // expected to be [[1, true], [2, false]]
```

## Solução

Vamos começar declarando o tipo inicial que usaremos para implementar a solução. O parâmetro de tipo `T` recebe a primeira tupla a combinar, e `U`, a segunda:

```typescript
type Zip<T, U> = any;
```

Antes de mergulhar na implementação, vou dar um exemplo do que “zip” significa aqui. Se você tem uma tupla `[1, 2]` e uma tupla `[true, false]`, precisa combinar os primeiros elementos delas em uma nova tupla: `[1, true]`. Depois, faz o mesmo com os segundos: `[2, false]`. No fim, coloca essas tuplas em outra tupla: `[[1, true], [2, false]]`. É isso que zip significa.

Como você vê, precisamos conseguir obter o primeiro elemento de uma tupla. Podemos fazer isso com a inferência! Pegamos a primeira tupla, `T`, e inferimos dela o item (`TI`) e a cauda (`TT`):

```typescript
type Zip<T, U> = T extends [infer TI, ...infer TT] ? never : never;
```

Mas há outra tupla que não consideramos. Então pegamos a tupla `U` e fazemos o mesmo: inferimos o item (`UI`) e a cauda (`UT`):

```typescript
type Zip<T, U> = T extends [infer TI, ...infer TT]
  ? U extends [infer UI, ...infer UT]
    ? never
    : never
  : never;
```

Se as duas tuplas têm item e cauda, podemos combiná-las. Para isso, retornamos uma tupla com `TI` e `UI`:

```typescript
type Zip<T, U> = T extends [infer TI, ...infer TT]
  ? U extends [infer UI, ...infer UT]
    ? [TI, UI]
    : never
  : never;
```

O problema é que não processamos os outros itens. Obtemos uma única tupla, e só. Para resolver isso, podemos chamar `Zip` de novo e passar as caudas a ele. Também não esqueça que precisamos de uma tupla de tuplas, então a colocamos entre colchetes mais uma vez:

```typescript
type Zip<T, U> = T extends [infer TI, ...infer TT]
  ? U extends [infer UI, ...infer UT]
    ? [[TI, UI], Zip<TT, UT>]
    : never
  : never;
```

É ótimo ter uma forma recursiva de combinar a cauda até ela acabar. Mas o tipo `Zip` nos dá no fim uma tupla de tuplas, que vai para dentro da nossa, e não precisamos disso. Precisamos dela desdobrada, então podemos usar o tipo de tupla variádico ao chamar `Zip`:

```typescript
type Zip<T, U> = T extends [infer TI, ...infer TT]
  ? U extends [infer UI, ...infer UT]
    ? [[TI, UI], ...Zip<TT, UT>]
    : never
  : never;
```

A última pergunta é: o que fazer quando não há mais cauda? Em vez de retornar o tipo `never`, podemos retornar apenas uma tupla vazia. Assim, o spread não acrescenta nada à tupla.

```typescript
type Zip<T, U> = T extends [infer TI, ...infer TT]
  ? U extends [infer UI, ...infer UT]
    ? [[TI, UI], ...Zip<TT, UT>]
    : []
  : [];
```

## Referências

- [Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html)
- [Inferring within Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html#inferring-within-conditional-types)
- [Variadic Tuple Types](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-0.html#variadic-tuple-types)
