# Ikasi Euskara - Aditz trinkoak

Aplicación interactiva para estudiar y practicar los aditz trinkoak (formas simples) en euskera, organizados por NOR y NORK en orainaldia y lehenaldia.

Ahora con soporte multilingüe (Euskara y Castellano). Euskara es el idioma por defecto y se puede cambiar con el selector en la barra superior.

## Contenido
Se incluyen las tablas:
- NOR - Orainaldia
- NOR - Lehenaldia
- NORK - Orainaldia (Ukan, Eduki, Jakin / Ekarri, Eraman)
- NORK - Lehenaldia (Ukan, Eduki, Jakin / Ekarri, Eraman)

En NOR cada verbo se muestra con una sola columna (no hay distinción singular/plural).
En NORK cada verbo se muestra con dos columnas (Singular y Plural).
Todas las tablas tienen filas por izenordainak.

## Modos
- Estudio / Ikastea: muestra las soluciones directamente.
- Ejercicio / Ariketa: inputs vacíos para rellenar. Puede activarse "Mostrar soluciones / Erantzunak erakutsi" como ayuda.

## Internacionalización
Las cadenas de texto están en `src/i18n/eu.json` y `src/i18n/es.json`. Para añadir nuevos idiomas crea otro archivo JSON y amplía `messages` en `src/i18n/index.js`.
El idioma seleccionado se guarda automáticamente en `localStorage` (clave `locale`) y se restaura al recargar.

## Tema (Claro / Oscuro)
Selector de tema en la barra superior (por defecto oscuro). La preferencia se guarda en `localStorage` con clave `theme` y puede forzar claro incluso si el sistema está en modo oscuro.

## Estructura de datos
Los datos están en `src/data/verbTables.js` con claves `titleKey` para traducir títulos. Para NOR se usa `expandNorData` que normaliza las formas a objetos `{ singular, plural }`.

## Requisitos
- Node >= 20 (según `package.json`).

## Instalación y ejecución
```sh
npm install
npm run dev
```
Abre la URL que indique Vite (por defecto http://localhost:5173/).

## Build producción
```sh
npm run build
npm run preview
```

## Próximos pasos sugeridos
- Añadir exportación a PDF/impresión de tablas.
- Añadir modo aleatorio (solo algunas celdas vacías).
- Guardar progreso en localStorage.
- Incluir más tiempos (geroaldia, subjuntiboa, etab.).
- Añadir más idiomas.

## Licencia
Datos verbales proporcionados por el usuario. Código libre para uso educativo.
