# TextField

Campo de texto con etiqueta arriba, ayuda o error abajo.

- Caja `surface`, borde 1 px `border-strong`, radio `radius-field`, alto `size-field` (52), texto `body`.
- Foco: borde 2 px `primary`. Error: borde 2 px `danger` y mensaje con icono `alertc` en `danger` (el color nunca va solo).
- Contraseña: botón de ojo de 40 × 40 para mostrar u ocultar, con etiqueta "Mostrar contraseña" / "Ocultar contraseña".
- Campos opcionales llevan "(opcional)" en `text-secondary`: título de la actividad y nombre de usuario.
- La etiqueta es siempre visible; el placeholder no la sustituye.
- Props: `label`, `value`, `placeholder`, `secureTextEntry`, `error`, `help`, `optional`.
