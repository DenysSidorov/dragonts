`Fill` é uma função comum do JavaScript; agora vamos implementá-la com tipos. Como você vê em `Fill<T, N, Start?, End?>`, `Fill` aceita quatro parâmetros de tipo: `T` e `N` são obrigatórios, e `Start` e `End` são opcionais. Os requisitos são: `T` deve ser uma `tupla`, `N` pode ser qualquer tipo de valor, e `Start` e `End` devem ser inteiros maiores ou iguais a 0.

```ts
type exp = Fill<[1, 2, 3], 0> // expected to be [0, 0, 0]
```

Para simular a função real, os testes podem conter alguns casos-limite. Espero que você goste :)
