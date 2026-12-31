L’enum est une syntaxe propre à TypeScript (elle n’existe pas en JavaScript). Après transpilation, elle prend donc la forme suivante :

```js
let OperatingSystem;
(function (OperatingSystem) {
    OperatingSystem[OperatingSystem["MacOS"] = 0] = "MacOS";
    OperatingSystem[OperatingSystem["Windows"] = 1] = "Windows";
    OperatingSystem[OperatingSystem["Linux"] = 2] = "Linux";
})(OperatingSystem || (OperatingSystem = {}));
```

Dans ce défi, le type doit convertir un tuple de chaînes en un objet qui se comporte comme un enum. De plus, les propriétés de l’enum doivent de préférence être en PascalCase.

```ts
Enum<["macOS", "Windows", "Linux"]>
// -> { readonly MacOS: "macOS", readonly Windows: "Windows", readonly Linux: "Linux" }
```

Si le second argument vaut `true`, la valeur doit être un littéral numérique.

```ts
Enum<["macOS", "Windows", "Linux"], true>
// -> { readonly MacOS: 0, readonly Windows: 1, readonly Linux: 2 }
```
