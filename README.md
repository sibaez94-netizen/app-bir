# BIR · Banco de preguntas

App de estudio para el examen BIR: 1.050 preguntas oficiales (exámenes de enero de 2022 a enero de 2026) con respuesta oficial, explicación de cada opción, píldora teórica y análisis de progreso.

## Publicarla en GitHub Pages

1. Crea un repositorio nuevo en GitHub (puede ser privado si tu plan lo permite con Pages; si no, público).
2. Sube todo el contenido de esta carpeta tal cual: `index.html`, la carpeta `data/` y el archivo `.nojekyll`.
3. En el repositorio: **Settings → Pages → Build and deployment → Source: Deploy from a branch**, rama `main`, carpeta `/ (root)`. Guarda.
4. En un par de minutos estará en `https://<tu-usuario>.github.io/<nombre-del-repo>/`. En el iPhone: Compartir → Añadir a pantalla de inicio.

## Instalarla en el iPhone y usarla sin conexión

1. Abre la dirección de GitHub Pages en **Safari** (tiene que ser Safari, no Chrome).
2. Espera a que cargue la pantalla de inicio de la app: en ese momento se descargan la app y las 1.050 preguntas.
3. Pulsa **Compartir** (cuadrado con flecha) → **Añadir a pantalla de inicio** → Añadir.
4. Ábrela una vez desde el icono «BIR» con conexión. A partir de ahí funciona en modo avión: preguntas, explicaciones, estrategia, progreso y simulacros.

Sin red solo deja de funcionar la consulta a Gemini (necesita internet).

**Actualizaciones**: cuando subas una versión nueva al repositorio, abre la app con conexión; se actualiza sola en segundo plano y la verás nueva la siguiente vez que la abras.

**Copia de seguridad**: el progreso vive en el iPhone. Exporta el progreso de vez en cuando (Ajustes → Exportar progreso) por si borras la app o cambias de teléfono.

En Android funciona igual con Chrome (menú ⋮ → Instalar aplicación) y en el PC con Chrome o Edge (icono de instalar en la barra de direcciones).

## Gemini (profundizar y preguntar dudas)

1. Crea una clave en Google AI Studio (aistudio.google.com → Get API key).
2. **Restríngela**: en Google Cloud Console → APIs y servicios → Credenciales → tu clave → Restricciones de aplicación: *Sitios web (referentes HTTP)* → añade `https://<tu-usuario>.github.io/*`. Restricción de API: *Generative Language API*. Así, aunque alguien viera la clave, no podría usarla desde otra web.
3. En la app: pantalla de inicio → **Ajustes** → pega la clave → **Guardar y probar**.

La clave se guarda solo en el navegador de cada dispositivo (localStorage). **Nunca la escribas en ningún archivo del repositorio.** Tendrás que pegarla una vez en cada dispositivo.

El modelo por defecto es `gemini-flash-latest` (apunta siempre al Flash más reciente). Puedes cambiarlo en Ajustes.

## Progreso entre dispositivos

Fuera de Claude, el progreso se guarda en cada navegador. Para pasarlo de un dispositivo a otro: **Ajustes → Exportar progreso** en uno, e **Importar progreso** en el otro (los datos se combinan, no se sobrescriben).

## Actualizar las preguntas

Cuando haya una versión nueva de los archivos de `data/`, basta con sustituirlos en el repositorio.
