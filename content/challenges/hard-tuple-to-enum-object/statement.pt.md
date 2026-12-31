O enum é uma sintaxe própria do TypeScript (não existe no JavaScript). Por isso, ao ser transpilado, ele é convertido em algo assim:

```js
let OperatingSystem;
(function (OperatingSystem) {
    OperatingSystem[OperatingSystem["MacOS"] = 0] = "MacOS";
    OperatingSystem[OperatingSystem["Windows"] = 1] = "Windows";
    OperatingSystem[OperatingSystem["Linux"] = 2] = "Linux";
})(OperatingSystem || (OperatingSystem = {}));
```

Nesta questão, o tipo deve converter uma tupla de strings em um objeto que se comporta como um enum. Além disso, é preferível que as propriedades do enum estejam em PascalCase.

```ts
Enum<["macOS", "Windows", "Linux"]>
// -> { readonly MacOS: "macOS", readonly Windows: "Windows", readonly Linux: "Linux" }
```

Se `true` for passado no segundo argumento, o valor deve ser um literal numérico.

```ts
Enum<["macOS", "Windows", "Linux"], true>
// -> { readonly MacOS: 0, readonly Windows: 1, readonly Linux: 2 }
```
