---
id: 2946
title: ObjectEntries
lang: pt
level: medium
tags: object-keys
origin: ghaiklor
---

## Desafio

Implemente a versão de tipos de ```Object.entries```

Por exemplo

```typescript
interface Model {
  name: string;
  age: number;
  locations: string[] | null;
}
type modelEntries = ObjectEntries<Model> // ['name', string] | ['age', number] | ['locations', string[] | null];
```

## Solução

Olhando para o problema, a ideia é usar [tipos mapeados](https://www.typescriptlang.org/docs/handbook/2/mapped-types.html) para percorrer cada chave do objeto e gerar `[key, typeof key]` para cada uma.

```ts
type ObjectEntries<T> = { [P in keyof T]: [P, T[P]] };
// { key: [key, typeof key], ... }
```

Por fim, para converter o tipo gerado em uma união, acrescentamos `keyof T` no final.

```ts
type ObjectEntries<T> = { [P in keyof T]: [P, T[P]] }[keyof T];
// [key, typeof key] | ...
```

E como acrescentar `keyof T` gera uma união? Bem, digamos que você tem um objeto:

```ts
const obj = {
  foo: "bar",
};
```

Para acessar a propriedade `foo`, poderíamos usar o operador ponto (`obj.foo`) ou os colchetes (`obj["foo"]`).

Na solução acima, usamos o mesmo truque. Como `keyof T` pode ser qualquer uma das chaves de `T`, o TypeScript gera todos os resultados possíveis e os transforma em uma união.

Voltando ao nosso problema, observe que alguns testes já passaram. Olhando com mais atenção os que falharam, vemos que:

- Todas as chaves opcionais precisam virar obrigatórias. Podemos fazer isso com um “modificador de mapeamento”.
- Como o tipo `Partial` acrescenta undefined a um tipo, precisamos cuidar disso.

```ts
type HandleUndefined<F, S extends keyof F> = F[S] extends infer R | undefined
  ? R
  : F[S];
type ObjectEntries<T> = {
  [P in keyof T]-?: [P, HandleUndefined<T, P>];
}[keyof T];
```

## Referências

- [Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html)
- [Mapped Types](https://www.typescriptlang.org/docs/handbook/2/mapped-types.html)
- [Mapping Modifiers](https://www.typescriptlang.org/docs/handbook/2/mapped-types.html#mapping-modifiers)
