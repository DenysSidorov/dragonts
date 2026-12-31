type PartialByKeys<T, K extends keyof T = keyof T> = Omit<Omit<T, K> & Partial<Pick<T, K>>, never>
