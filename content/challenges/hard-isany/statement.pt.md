Às vezes é útil detectar se um valor é do tipo `any`. Isso ajuda principalmente ao trabalhar com módulos TypeScript de terceiros, que podem exportar valores `any` em sua API. Também é bom saber sobre `any` quando você desativa as verificações de implicitAny.

Então, vamos escrever um tipo utilitário `IsAny<T>` que recebe um tipo `T`. Se `T` for `any`, retorne `true`; caso contrário, retorne `false`.
