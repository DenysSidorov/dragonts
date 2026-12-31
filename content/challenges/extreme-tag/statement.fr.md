Malgré le typage structurel de TypeScript, il est parfois pratique de marquer certains types avec des étiquettes, sans que celles-ci empêchent d’assigner entre elles des valeurs de ces types.

Par exemple, les étiquettes permettent de vérifier qu’une valeur passe par les appels des fonctions requises, et dans le bon ordre :

```ts
const doA = <T extends string>(x: T) => {
  const result = x

  return result as Tag<typeof result, 'A'>
}

const doB = <T extends string>(x: T) => {
  const result = x

  return result as Tag<typeof result, 'B'>
};

const a = doA('foo')
const b = doB(a)

type Check0 = IsTrue<HasTags<typeof b, ['A', 'B']>>
```

Écrivez une fonction `Tag<B, T extends string>` qui prend un type `B` autre que `null` et `undefined` et renvoie un type étiqueté avec le type littéral de chaîne `T`.

Les types étiquetés doivent être mutuellement assignables avec les types d’origine correspondants :

```ts
declare let x: string
declare let y: Tag<string, 'A'>

x = y = x
```

Quand on étiquette un type déjà marqué, la nouvelle étiquette doit s’ajouter à la fin de la liste des étiquettes du type :

```ts
type T0 = Tag<{ foo: string }, 'A'>
type T1 = Tag<T0, 'B'>

type Check1 = IsTrue<HasExactTags<T1, ['A', 'B']>>
```

Ajoutez quelques fonctions pour vérifier les étiquettes d’un type.

`GetTags<B>` récupère la liste de toutes les étiquettes d’un type `B` :

```ts
type T2 = Tag<number, 'C'>

type Check2 = IsTrue<Equal<GetTags<T2>, ['C']>>
```

`HasTag<B, T extends string>` vérifie si le type `B` porte l’étiquette `T` (et renvoie `true` ou `false`) :

```ts
type T3 = Tag<0 | 1, 'D'>

type Check3 = IsTrue<HasTag<T3, 'D'>>
```

`HasTags<B, T extends readonly string[]>` vérifie si le type `B` porte successivement les étiquettes du tuple `T` :

```ts
type T4 = Tag<Tag<Tag<{}, 'A'>, 'B'>, 'C'>

type Check4 = IsTrue<HasTags<T4, ['B', 'C']>>
```

`HasExactTags<B, T extends readonly string[]>` vérifie si la liste de toutes les étiquettes du type `B` est exactement égale au tuple `T` :

```ts
type T5 = Tag<Tag<unknown, 'A'>, 'B'>

type Check5 = IsTrue<HasExactTags<T5, ['A', 'B']>>
```

Enfin, ajoutez le type `UnTag<B>`, qui retire toutes les étiquettes du type `B` :

```ts
type T6 = Tag<{ bar: number }, 'A'>
type T7 = UnTag<T6>

type Check6 = IsFalse<HasTag<T7, 'A'>>
```
