Implémentez un type `UnionToTuple` qui convertit une union en tuple.

Comme on le sait, une union est une structure non ordonnée, alors qu’un tuple est ordonné. Il ne faut donc pas supposer qu’un ordre quelconque soit conservé entre les membres d’une union lorsqu’elle est créée ou transformée.

C’est pourquoi, dans ce défi, **toute permutation des éléments dans le tuple obtenu est acceptée**.

Votre type doit se résoudre en l’un des deux types suivants, mais ***PAS*** en une union des deux !

```ts
UnionToTuple<1>           // [1], and correct
UnionToTuple<'any' | 'a'> // ['any','a'], and correct
```

ou

```ts
UnionToTuple<'any' | 'a'> // ['a','any'], and correct
```

Ce ne doit pas être une union de tous les tuples acceptables...

```ts
UnionToTuple<'any' | 'a'> // ['a','any'] | ['any','a'], which is incorrect
```

Une union peut aussi se réduire : certains types peuvent en absorber d’autres (ou être absorbés par eux), et rien ne permet de l’empêcher. Voyez les exemples suivants :

```ts
Equal<UnionToTuple<any | 'a'>,       UnionToTuple<any>>         // will always be a true
Equal<UnionToTuple<unknown | 'a'>,   UnionToTuple<unknown>>     // will always be a true
Equal<UnionToTuple<never | 'a'>,     UnionToTuple<'a'>>         // will always be a true
Equal<UnionToTuple<'a' | 'a' | 'a'>, UnionToTuple<'a'>>         // will always be a true
```
