Crea una utilidad con tipado seguro para unir cadenas que se pueda usar así:

```ts
const hyphenJoiner = join('-')
const result = hyphenJoiner('a', 'b', 'c'); // = 'a-b-c'
```

O bien:

```ts
join('#')('a', 'b', 'c') // = 'a#b#c'
```

Cuando pasamos un delimitador vacío (es decir, '') a join, las cadenas deben concatenarse tal cual, es decir:

```ts
join('')('a', 'b', 'c') // = 'abc'
```

Cuando se pasa un solo elemento, debemos obtener el elemento original (sin ningún delimitador añadido):

```ts
join('-')('a') // = 'a'
```
