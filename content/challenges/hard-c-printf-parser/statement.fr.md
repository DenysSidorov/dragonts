En langage C, il existe une fonction `printf` qui permet d’afficher du texte avec mise en forme. Comme ceci :

```c
printf("The result is %d.", 42);
```

Ce défi vous demande d’analyser la chaîne d’entrée et d’en extraire les marqueurs de format, comme `%d` et `%f`. Par exemple, si l’entrée est `"The result is %d."`, le résultat est le tuple `['dec']`.

Voici la correspondance :

```typescript
type ControlsMap = {
  c: 'char',
  s: 'string',
  d: 'dec',
  o: 'oct',
  h: 'hex',
  f: 'float',
  p: 'pointer',
}
```
