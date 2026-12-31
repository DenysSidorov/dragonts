### Descrição

Implemente o tipo `Maximum`, que recebe um tipo `T` e retorna o maior valor em `T`.

Se `T` for um array vazio, retorna `never`. **Números negativos** não são considerados.

Por exemplo:

```ts
Maximum<[]> // never
Maximum<[0, 2, 1]> // 2
Maximum<[1, 20, 200, 150]> // 200
```

### Avançado

Você consegue implementar o tipo `Minimum` inspirado em `Maximum`?
