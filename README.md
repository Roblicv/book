# El problema de los dos cuerpos

Libro en formato web. Todos los archivos van juntos en la raíz del repositorio.

| Archivo | Qué es |
|---|---|
| `index.html` | Portada con el título y el índice de capítulos |
| `capitulo-1.html` | Capítulo I: La anomalía del potasio y el hierro |
| `capitulo-2.html` | Capítulo II: La divergencia de Lorenz |
| `capitulo-3.html` | Capítulo III: La lección de Feynman |
| `capitulo-4.html` | Capítulo IV: La conjetura del piano |
| `capitulo-5.html` | Capítulo V: El principio de correspondencia |
| `capitulo-6.html` | Capítulo VI: El sabor del neutrino |
| `capitulo-k.html` | Capítulo K: La discordancia, escrito por Karen |
| `styles.css` | Diseño compartido por todo el libro |
| `libro.js` | Comportamiento compartido (notas, etiquetas de quién habla, tamaño de texto) |
| `capitulo-1.js` | Recuadros K y Fe, contador hacia el Nobel |
| `capitulo-2.js`, `capitulo-2.css` | Línea temporal con decisiones en espiral |
| `capitulo-3.js`, `capitulo-3.css` | Diagrama de Feynman, un intercambio por día |
| `capitulo-4.js`, `capitulo-4.css` | Piano que suena y mazo de cartas |
| `capitulo-5.js`, `capitulo-5.css` | Dos imanes con los motivos de El beso que se atraen |
| `capitulo-6.js`, `capitulo-6.css` | Neutrinos que atraviesan a una persona, con contador |
| `capitulo-k.js`, `capitulo-k.css` | Corte de roca con seis tipos de discordancia e ilustraciones de Karen |
| `indice.js`, `indice.css` | Índice: dedicatoria en sobre, entrada animada, capítulos bloqueados, música y nota sobre el nombre de la canción |
| `variaciones.mp3` | Variaciones de los dos cuerpos, música de la portada (solo suena en el índice) |

## Actualizar en GitHub
1. Sube los archivos modificados a la raíz (Add file > Upload files). Los que tienen el mismo nombre reemplazan a los anteriores.

## Agregar un capítulo nuevo
Se copia el último capítulo, se cambia el texto y se enlaza desde `index.html` quitando el bloqueo de la fila correspondiente.


## Fotografías del museo

Las diez fotos de la colección están en `fotos/`. El orden, los títulos en japonés y español, la fecha opcional, la nota y el texto alternativo se editan en `recuerdos.mjs`. Las fechas y las notas se dejaron vacías; los títulos son provisionales.

Los marcos se adaptan a las proporciones de cada imagen y muestran la foto completa. El encuadre se ajusta al ancho de la pantalla; se conservan el recorrido por la madera y la parada del patio. Las texturas se cargan con un máximo de dos descargas simultáneas y la foto seleccionada tiene prioridad. Las imágenes de esta copia son JPEG sRGB, con un máximo de 1600 píxeles en el lado largo, sin los metadatos privados de la fototeca.

Vista local: `http://localhost:8765/jardin.html`. Una foto concreta puede abrirse con `#recuerdo-1` hasta `#recuerdo-10`; el patio, con `#bosque`. La iluminación utiliza la hora real del dispositivo.
