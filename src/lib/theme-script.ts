export const THEME_KEY = 'typeclimb:theme'

/** Runs before the first paint, so a saved choice never flashes the other theme. */
export const themeScript = `try{if(localStorage.getItem('${THEME_KEY}')==='light')document.documentElement.dataset.theme='light'}catch(e){}`
