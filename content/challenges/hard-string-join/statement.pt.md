Crie um utilitário de junção de strings com segurança de tipos que possa ser usado assim:

```ts
const hyphenJoiner = join('-')
const result = hyphenJoiner('a', 'b', 'c'); // = 'a-b-c'
```

Ou então:

```ts
join('#')('a', 'b', 'c') // = 'a#b#c'
```

Quando passamos um delimitador vazio (ou seja, '') para join, as strings devem ser concatenadas como estão, ou seja:

```ts
join('')('a', 'b', 'c') // = 'abc'
```

Quando só um item é passado, devemos obter o item original (sem nenhum delimitador):

```ts
join('-')('a') // = 'a'
```
