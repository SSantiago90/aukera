const trazos = {
  flecha: 'M3 12h18m-7-7 7 7-7 7',
  volver: 'M21 12H3m7-7-7 7 7 7',
  abrir: 'M5 19 19 5M5 5h14v14',
  buscar: 'M18 10.5a7.5 7.5 0 1 1-15 0 7.5 7.5 0 0 1 15 0ZM16 16l5 5',
  bolsa: 'M4 7h16l1 14H3L4 7Zm4 2V6a4 4 0 0 1 8 0v3',
  mas: 'M12 4v16M4 12h16',
  menu: 'M2 8h20M2 16h20',
  cerrar: 'M5 5l14 14M19 5 5 19',
  lugar: 'M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 0 1 16 0ZM15 10a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z'
}

export function icono(nombre) {
  return `<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="${trazos[nombre]}"/></svg>`
}

const dibujos = {
  hogar: 'M12 29V18Q12 11 19 11H45Q52 11 52 18V29 M15 39V31C15 24 5 24 5 31V44Q5 48 10 48H54Q59 48 59 44V31C59 24 49 24 49 31V39 M15 39H49 M15 36Q15 33 18 33H46Q49 33 49 36 M32 33V12 M11 48V54 M53 48V54',
  oficina: 'M9 28H57V32H9Z M12 32V54 M54 32V54 M39 32V49H54 M39 41H54 M45 36H48 M45 45H48 M21 27V23 M14 27H28 M10 8H32V23H10Z M36 28H44 M40 28L49 15L44 10 M44 10L41 7L35 13L38 16Z',
  medida: 'M7 7H54V54H7Z M7 12H54 M7 49H54 M23 12V49 M38 12V49 M19 28V34 M27 28V34 M42 28V34 M38 37H54 M38 43H54 M44 40H48 M44 46H48'
}

export function dibujo(nombre) {
  return `<svg aria-hidden="true" class="dibujo" viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="1.45" stroke-linejoin="round" stroke-linecap="round"><path d="${dibujos[nombre]}"/></svg>`
}
