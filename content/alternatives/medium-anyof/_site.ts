type Falsy = 0 | '' | false | [] | undefined | null | { [key: string]: never }

type AnyOf<T extends readonly any[]> = T[number] extends Falsy ? false : true
