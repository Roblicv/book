# El problema de los dos cuerpos

Libro en formato web. Todos los archivos van juntos en la raíz del repositorio.

| Archivo | Qué es |
|---|---|
| `index.html` | Portada con el título y el índice de capítulos |
| `capitulo-1.html` | Capítulo I: La anomalía del potasio y el hierro |
| `capitulo-2.html` | Capítulo II: La divergencia de Lorenz |
| `capitulo-3.html` | Capítulo III: La lección de Feynman |
| `capitulo-4.html` | Capítulo IV: La conjetura del piano |
| `styles.css` | Diseño compartido por todo el libro |
| `libro.js` | Comportamiento compartido (notas, etiquetas de quién habla, tamaño de texto) |
| `capitulo-1.js` | Recuadros K y Fe, contador hacia el Nobel |
| `capitulo-2.js`, `capitulo-2.css` | Línea temporal con decisiones en espiral |
| `capitulo-3.js`, `capitulo-3.css` | Diagrama de Feynman, un intercambio por día |
| `capitulo-4.js`, `capitulo-4.css` | Piano que suena y mazo de cartas |
| `indice.js`, `indice.css` | Índice: dedicatoria en sobre, entrada animada, capítulos bloqueados, música y gotas de luz sincronizadas con la partitura |
| `variaciones.mp3` | Variaciones de los dos cuerpos, música de la portada (solo suena en el índice) |

## Actualizar en GitHub
1. Sube los archivos modificados a la raíz (Add file > Upload files). Los que tienen el mismo nombre reemplazan a los anteriores.

## Agregar un capítulo nuevo
Se copia el último capítulo, se cambia el texto y se enlaza desde `index.html` quitando el bloqueo de la fila correspondiente.
