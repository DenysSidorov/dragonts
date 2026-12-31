Implémentez un type `LengthOfString<S>` qui calcule la longueur de la chaîne de gabarit (comme dans [298 - Length of String](https://tsch.js.org/298)) :

```ts
type T0 = LengthOfString<"foo"> // 3
```

Le type doit prendre en charge des chaînes de plusieurs centaines de caractères (le calcul récursif habituel est limité par la profondeur des appels récursifs dans TS : il accepte des chaînes d’environ 45 caractères au maximum).
