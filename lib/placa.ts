export const limparPlaca = (v: string) => v.toUpperCase().replace(/[^A-Z0-9]/g, '').slice(0, 7)
/** Aceita o padrão antigo (ABC1234) e o Mercosul (ABC1D23). */
export const placaValida = (v: string) => /^[A-Z]{3}\d[A-Z0-9]\d{2}$/.test(v)
