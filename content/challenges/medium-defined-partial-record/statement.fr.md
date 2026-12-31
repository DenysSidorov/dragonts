### Defined Partial Record

Un Record dont les clés sont une union ne permet pas de créer un objet n’ayant que certaines d’entre elles

```ts
const record: Record<'a' | 'b' | 'c', number> = { a: 42, b: 10 } 
// error: Property 'c' is missing in type '{ a: number; b: number; }' 
// but required in type 'Record<"a" | "b" | "c", number>'
```

Un Partial Record dont les clés sont une union permet de créer un objet sans tous les membres de l’union, mais rend toutes les clés et valeurs facultatives, donc éventuellement undefined

```ts
const partial: Partial<Record<'a' | 'b' | 'c', number>> = { a: 42 } 
const partialType = typeof partial // { a?: number | undefined, b? : number | undefined, c? : number | undefined }
const operation = 0 + partial.a // error: 'partial.a' is possibly 'undefined'
const access = partial.c // possible, type doesn't know that there is no such key
```

Vous devez créer un type qui réunit le meilleur des deux mondes : il crée toutes les combinaisons des types de l’union, de sorte qu’une clé présente dans l’objet donne un type défini, tandis qu’une clé présente dans l’union mais pas dans l’objet provoque une erreur

```ts
const best: DefinedPartial<Record<'a' | 'b' | 'c', number>> = { a: 42 } 
const sum = 0 + best.a // 42
const error = best.b // error: property 'b' does not exist on type '{ a: number; }'
```
