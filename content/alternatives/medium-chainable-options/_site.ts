type Chainable<Config = {}> = {
  option<K extends string, V>(key: K extends keyof Config ? never : K, value: V): Chainable<Omit<Config, K> & Record<K, V>>
  get(): Config
}
