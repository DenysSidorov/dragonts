El enum es una sintaxis propia de TypeScript (no existe en JavaScript). Por eso, al transpilarlo, se convierte en algo así:

```js
let OperatingSystem;
(function (OperatingSystem) {
    OperatingSystem[OperatingSystem["MacOS"] = 0] = "MacOS";
    OperatingSystem[OperatingSystem["Windows"] = 1] = "Windows";
    OperatingSystem[OperatingSystem["Linux"] = 2] = "Linux";
})(OperatingSystem || (OperatingSystem = {}));
```

En este reto, el tipo debe convertir una tupla de cadenas en un objeto que se comporte como un enum. Además, es preferible que las propiedades del enum estén en PascalCase.

```ts
Enum<["macOS", "Windows", "Linux"]>
// -> { readonly MacOS: "macOS", readonly Windows: "Windows", readonly Linux: "Linux" }
```

Si el segundo argumento es `true`, el valor debe ser un literal numérico.

```ts
Enum<["macOS", "Windows", "Linux"], true>
// -> { readonly MacOS: 0, readonly Windows: 1, readonly Linux: 2 }
```
