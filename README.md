# Pedal Presets

Configuración de pedales de guitarra por canción, con backing tracks.

**[Abrir la app](https://clulloa1983.github.io/pedal-presets/)**

## Qué hace

- **Canciones:** los ajustes de cada pedal, un link de YouTube, BPM, tono, afinación y notas.
- **Repertorios:** listas ordenadas de canciones, con notas y descansos.
- **Práctica:** los pedales de la canción en pantalla completa. En un repertorio, «Qué cambia» dice qué encender, apagar y girar al pasar a la siguiente.
- **Pedales propios:** si el tuyo no está, créalo con sus perillas, switch y color.

## Instalar

Instalada, la app funciona sin internet y mantiene la pantalla encendida en Práctica.

- **Computador y Android:** botón **Instalar** de la app, o la opción de instalar en el menú del navegador.
- **iPhone y iPad:** la app instalada no comparte datos con Safari.
  1. En Safari, toca **Exportar** para guardar tus canciones.
  2. Toca **Compartir** y elige **Agregar a inicio**.
  3. Abre la app nueva y toca **Importar**. Desde ahí, usa siempre esa.

En iPhone, la pantalla encendida en la app instalada requiere iOS 18.4 o posterior.

## Tus datos

Se guardan solo en el navegador donde usas la app: no hay cuentas ni servidor. Si borras los datos del navegador, se pierden. Exporta un respaldo de vez en cuando.

Para pasar cambios entre dos equipos:

1. En el primero, toca **Exportar**.
2. En el segundo, toca **Importar**, elige el archivo y deja marcado **Combinar**. Queda el último cambio de cada cosa, y lo que eliminaste en uno se elimina también en el otro.
3. Para que los dos queden iguales, repite en el sentido contrario.

**Reemplazar** descarta lo que hay y deja solo lo del archivo.

## Crear un pedal

1. Al crear una canción o añadir un pedal, abre la lista de pedales y toca **+ Crear un pedal**.
2. Escribe el modelo y el nombre de cada perilla (hasta 8).
3. Si una perilla elige entre posiciones fijas, escríbelas así: `TYPE: ROOM, HALL, PLATE`. El switch, así: `HI, MID, LO`.

Para cambiarlo después, usa el lápiz junto a su nombre en la lista. Las canciones que lo usan mantienen sus ajustes.

## Desarrollo

Es un solo archivo, `index.html`, sin dependencias ni compilación. Para verlo en tu equipo:

```
python -m http.server 5185 --bind 127.0.0.1
```

y abre <http://127.0.0.1:5185/>.

GitHub Pages publica la rama `main`. Van juntos `index.html`, `sw.js` (uso sin internet), `manifest.webmanifest` e `icons/`.
