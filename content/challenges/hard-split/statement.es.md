El conocido método `split()` divide una cadena en un array de subcadenas buscando un separador y devuelve el array nuevo. El objetivo de este reto es dividir una cadena con un separador, ¡pero en el sistema de tipos!

Por ejemplo:

```ts
type result = Split<'Hi! How are you?', ' '>  // should be ['Hi!', 'How', 'are', 'you?']
```
