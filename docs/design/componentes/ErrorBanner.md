# ErrorBanner

Banner de error o aviso con icono, texto y, si aplica, "Reintentar".

- Error: `danger-soft` / `danger`. Aviso de GPS débil: `warning-soft` / `warning`. Radio `radius-field`.
- Textos: "Sin conexión. Revisa tu internet e inténtalo de nuevo.", "Algo salió mal. Inténtalo de nuevo.", "No pudimos guardar la actividad. Tu ruta sigue aquí.", "Señal GPS débil. Seguimos intentando."
- Va arriba del contenido que falló; los datos de la pantalla no se borran. Anúncialo con `accessibilityLiveRegion="polite"`.
