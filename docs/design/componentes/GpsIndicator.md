# GpsIndicator

Indicador del estado del GPS, flotando sobre el mapa: Buscando GPS…, GPS bueno, GPS débil.

- Píldora `surface-raised` con `shadow-float`; el punto cambia de color y el texto siempre dice el estado.
- Débil: fondo `warning-soft`, texto `warning`. Buscando: punto `text-secondary` que parpadea.
- En 05 Grabando, si la señal se debilita aparece además el banner "Señal GPS débil. Seguimos intentando."
