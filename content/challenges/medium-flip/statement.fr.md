Implémentez le type de `just-flip-object`. Exemples :

```typescript
Flip<{ a: "x", b: "y", c: "z" }>; // {x: 'a', y: 'b', z: 'c'}
Flip<{ a: 1, b: 2, c: 3 }>; // {1: 'a', 2: 'b', 3: 'c'}
Flip<{ a: false, b: true }>; // {false: 'a', true: 'b'}
```

Inutile de prendre en charge les objets imbriqués ni les valeurs qui ne peuvent pas être des clés d’objet, comme les tableaux
