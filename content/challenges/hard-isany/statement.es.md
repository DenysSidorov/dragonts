A veces es útil detectar si tienes un valor de tipo `any`. Resulta especialmente práctico al trabajar con módulos de TypeScript de terceros, cuya API puede exportar valores `any`. También conviene saber si hay un `any` cuando suprimes las comprobaciones de implicitAny.

Escribamos entonces un tipo de utilidad `IsAny<T>` que reciba un tipo `T`. Si `T` es `any`, devuelve `true`; en caso contrario, devuelve `false`.
