---
id: 3192
title: Reverse
lang: pt
level: medium
tags: tuple
origin: ghaiklor
---

## Desafio

Implemente a versão de tipos de ```Array.reverse```

Por exemplo:

```typescript
type a = Reverse<['a', 'b']> // ['b', 'a']
type b = Reverse<['a', 'b', 'c']> // ['c', 'b', 'a']
```

## Solução

Inverter uma tupla é mais fácil do que parece. Você precisa pegar o último elemento dela e colocá-lo em primeiro em outra tupla. Repetindo essa operação recursivamente, no fim temos uma tupla invertida.

Começamos com o tipo inicial, que depois preencheremos com a implementação:

```typescript
type Reverse<T> = any;
```

Como dissemos, precisamos obter o último elemento da tupla e o resto dela. Para isso, usamos a inferência em tipos condicionais:

```typescript
type Reverse<T> = T extends [...infer H, infer T] ? never : never;
```

Preste atenção no spread da primeira parte da tupla. Com essa construção, dizemos: “TypeScript, dê-nos a tupla inteira sem o último elemento e atribua o último elemento ao parâmetro de tipo `T`”. Com o último elemento da tupla, podemos criar uma nova e colocar `T` dentro dela:

```typescript
type Reverse<T> = T extends [...infer H, infer T] ? [T] : never;
```

Assim, o último elemento fica em primeiro. Mas precisamos aplicar a mesma operação aos outros elementos da tupla. É fácil conseguir isso chamando `Reverse` de novo, recursivamente:

```typescript
type Reverse<T> = T extends [...infer H, infer T] ? [T, Reverse<H>] : never;
```

Mas chamar `Reverse` nos dá uma tupla dentro de outra e, quanto mais o chamamos, mais profundidade obtemos. Não é o que queremos: precisamos de uma tupla plana. Aplicando o operador spread ao resultado do tipo `Reverse`, podemos achatá-la:

```typescript
type Reverse<T> = T extends [...infer H, infer T] ? [T, ...Reverse<H>] : never;
```

E se o parâmetro de tipo `T` não corresponder ao padrão de cabeça e cauda? Nesse caso, retornamos a tupla vazia para não quebrar o spread:

```typescript
type Reverse<T> = T extends [...infer H, infer T] ? [T, ...Reverse<H>] : [];
```

## Referências

- [Generics](https://www.typescriptlang.org/docs/handbook/2/generics.html)
- [Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html)
- [Inferring within Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html#inferring-within-conditional-types)
- [Recursive Conditional Types](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-1.html#recursive-conditional-types)
- [Variadic Tuple Types](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-0.html#variadic-tuple-types)
