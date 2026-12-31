---
id: 2070
title: Drop Char
lang: pt
level: medium
tags: template-literal infer
origin: ghaiklor
---

## Desafio

Remova de uma string o caractere indicado.

Por exemplo:

```ts
type Butterfly = DropChar<' b u t t e r f l y ! ', ' '> // 'butterfly!'
```

## Solução

Para resolver o desafio, precisamos conhecer os tipos de template literal. Você pode [ler mais sobre eles](https://www.typescriptlang.org/docs/handbook/2/template-literal-types.html) no manual do TypeScript.

Com os tipos de template literal, podemos inferir as partes necessárias da string e verificar se são o que esperamos. Vamos começar pelo caso mais simples: inferir a parte esquerda e a parte direita da string. O delimitador entre elas é o próprio caractere procurado.

```typescript
type DropChar<S, C> = S extends `${infer L}${C}${infer R}` ? never : never;
```

Com essa notação, recebemos o erro de compilação “Type ‘C’ is not assignable to type ‘string | number | bigint | boolean | null | undefined’.”. Uma restrição genérica resolve.

```typescript
type DropChar<S, C extends string> = S extends `${infer L}${C}${infer R}`
  ? never
  : never;
```

Agora vemos claramente que temos todas as partes e o caractere de `C` entre elas. Como precisamos remover `C`, retornamos as partes esquerda e direita sem ele.

```typescript
type DropChar<S, C extends string> = S extends `${infer L}${C}${infer R}`
  ? `${L}${R}`
  : never;
```

Assim removemos um caractere da string. Para remover os outros, precisamos continuar chamando o tipo recursivamente.

```typescript
type DropChar<S, C extends string> = S extends `${infer L}${C}${infer R}`
  ? DropChar<`${L}${R}`, C>
  : never;
```

Cobrimos todos os casos, exceto aquele em que o padrão procurado não existe. Nesse caso, apenas retornamos a própria string de entrada.

```typescript
type DropChar<S, C extends string> = S extends `${infer L}${C}${infer R}`
  ? DropChar<`${L}${R}`, C>
  : S;
```

## Referências

- [Template Literal Types](https://www.typescriptlang.org/docs/handbook/2/template-literal-types.html)
- [Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html)
- [Inferring within Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html#inferring-within-conditional-types)
