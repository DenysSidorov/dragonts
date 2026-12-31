Implémentez la version typée de ```_.flip``` de lodash.

Le type ```FlipArguments<T>``` exige un type de fonction ```T``` et renvoie un nouveau type de fonction ayant le même type de retour que T, mais des paramètres inversés.

Par exemple :

```typescript
type Flipped = FlipArguments<(arg0: string, arg1: number, arg2: boolean) => void> 
// (arg0: boolean, arg1: number, arg2: string) => void
```
