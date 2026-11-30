# Checkbox

Casilla de 24 px con texto que puede ocupar varias líneas; toda la fila es el objetivo táctil (mínimo 48).

- Apagada: borde 2 px `border-strong`. Encendida: relleno `primary` con marca `on-primary`.
- En 02 Registro hay tres casillas separadas y **siempre empiezan sin marcar**. Los enlaces dentro del texto van en `primary`, subrayados.
- `accessibilityRole="checkbox"` y `accessibilityState={{ checked }}`.
- Al registrarse, la casilla 1 se envía como `terms_version: '1.0'` y la 2 como `location_consent_version: '1.0'` en `signUp` (el trigger crea las filas de `consents`). La casilla 3 (16 años o más) solo habilita el botón; no se guarda en la base de datos.
