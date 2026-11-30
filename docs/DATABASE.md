# TrackFit — Base de datos

Base de datos en **Supabase (PostgreSQL)**. El esquema completo está en [`supabase/schema.sql`](../supabase/schema.sql).

Cubre las funciones de la app: registro e inicio de sesión, tracking GPS, historial y estadísticas.

## Diagrama entidad-relación

```mermaid
erDiagram
    AUTH_USERS ||--|| PROFILES : "tiene"
    AUTH_USERS ||--o{ CONSENTS : "acepta"
    AUTH_USERS ||--o{ ACTIVITIES : "registra"
    ACTIVITIES ||--o{ ACTIVITY_POINTS : "contiene"

    AUTH_USERS {
        uuid id PK "lo administra Supabase Auth"
        text email
    }
    PROFILES {
        uuid id PK, FK
        text username "opcional, unico"
        text avatar_url "opcional"
        timestamptz created_at
        timestamptz updated_at
    }
    CONSENTS {
        uuid id PK
        uuid user_id FK
        text kind "terms | location_activity"
        text version
        timestamptz accepted_at
    }
    ACTIVITIES {
        uuid id PK
        uuid user_id FK
        text type "run | walk | bike"
        text title "opcional"
        timestamptz started_at
        int duration_s
        numeric distance_m
        numeric elevation_gain_m
        numeric avg_speed_ms "calculado"
        timestamptz created_at
    }
    ACTIVITY_POINTS {
        bigint id PK
        uuid activity_id FK
        uuid user_id FK
        int seq "orden en la ruta"
        double lat
        double lng
        real altitude_m
        real speed_ms
        timestamptz recorded_at
    }
```

## Tablas

### `profiles`
Un perfil por usuario (1:1 con `auth.users`). Se crea solo al registrarse, mediante un trigger.

| Columna | Tipo | Notas |
| --- | --- | --- |
| `id` | uuid, PK | Igual al ID del usuario en Supabase Auth |
| `username` | text, único | Opcional, de 3 a 30 caracteres |
| `avatar_url` | text | Opcional |
| `created_at`, `updated_at` | timestamptz | `updated_at` se actualiza sola |

### `consents`
Prueba de qué aceptó el usuario. Solo se inserta, nunca se edita ni se borra (salvo con la cuenta).

| Columna | Tipo | Notas |
| --- | --- | --- |
| `kind` | text | `terms` (términos y política) o `location_activity` (ubicación y actividad física) |
| `version` | text | Versión del texto que aceptó, por ejemplo `1.0` |
| `accepted_at` | timestamptz | Fecha y hora |

Hay una restricción única por `(user_id, kind, version)`.

### `activities`
Una fila por actividad grabada.

| Columna | Tipo | Notas |
| --- | --- | --- |
| `type` | text | `run`, `walk` o `bike` |
| `title` | text | Opcional, máximo 100 caracteres |
| `started_at` | timestamptz | Inicio de la actividad |
| `duration_s` | integer | Tiempo en movimiento, en segundos |
| `distance_m` | numeric | Distancia en metros |
| `elevation_gain_m` | numeric | Desnivel positivo acumulado, en metros |
| `avg_speed_ms` | numeric | **Se calcula sola** (distancia / duración), en m/s |

Índice por `(user_id, started_at desc)` para que el historial cargue rápido.

### `activity_points`
Puntos GPS de la ruta, en orden (`seq`). Se borran en cascada con su actividad.

| Columna | Tipo | Notas |
| --- | --- | --- |
| `activity_id` | uuid, FK | Actividad a la que pertenece |
| `user_id` | uuid, FK | Se repite a propósito para que la seguridad por fila sea rápida |
| `seq` | integer | Orden dentro de la ruta, desde 0 |
| `lat`, `lng` | double | Validados: latitud de -90 a 90 y longitud de -180 a 180 |
| `altitude_m`, `speed_ms` | real | Opcionales |
| `recorded_at` | timestamptz | Momento de la lectura |

## Seguridad (Row Level Security)

Las cuatro tablas tienen RLS activado, así que **un usuario solo ve y modifica lo suyo**, aunque alguien llame a la API directamente.

| Tabla | Leer | Crear | Editar | Borrar |
| --- | --- | --- | --- | --- |
| `profiles` | Propio | Propio | Propio | No (se borra con la cuenta) |
| `consents` | Propios | Propios | No | No |
| `activities` | Propias | Propias | Propias | Propias |
| `activity_points` | Propios | Solo en actividades propias | No | Propios |

Borrar un usuario de `auth.users` elimina en cascada su perfil, consentimientos, actividades y puntos.

## Funciones y vistas

### `save_activity(...)`: guardar una actividad completa
Guarda la actividad y toda su ruta en **una sola llamada atómica**: si algo falla, no queda nada a medias.

```ts
const { data: activityId, error } = await supabase.rpc('save_activity', {
  p_type: 'run',
  p_started_at: new Date().toISOString(),
  p_duration_s: 1800,
  p_distance_m: 5120.5,
  p_elevation_gain_m: 34,
  p_points: [
    { lat: 29.0729, lng: -110.9559, alt: 210, speed: 2.8, t: '2026-11-28T14:00:03Z' },
    // ...
  ],
  p_title: 'Carrera matutina', // opcional
});
```

Acepta hasta 20,000 puntos por actividad. Corre con los permisos del usuario, así que aplica RLS.

### Vistas de estadísticas
Respetan RLS (`security_invoker`): cada usuario consulta solo sus números.

| Vista | Qué devuelve |
| --- | --- |
| `weekly_stats` | Por semana y tipo: número de actividades, distancia, tiempo y desnivel totales |
| `personal_records` | Por tipo: mayor distancia, mayor duración, mejor velocidad media y mayor desnivel |

```ts
const { data } = await supabase.from('weekly_stats').select('*').order('week_start', { ascending: false });
```

Las semanas empiezan en lunes y se calculan en UTC.

## Registro: cómo se guardan los consentimientos

El cliente manda las versiones aceptadas al crear la cuenta, y un trigger crea el perfil y los registros de `consents`:

```ts
await supabase.auth.signUp({
  email,
  password,
  options: {
    data: { terms_version: '1.0', location_consent_version: '1.0' },
  },
});
```

La app debe mostrar las casillas **sin marcar** y no permitir el registro hasta que el usuario las acepte.

## Cómo aplicarlo en Supabase

1. Entra a [supabase.com](https://supabase.com) y crea un proyecto. Elige una región cercana y anota la contraseña de la base de datos.
2. Ve a **SQL Editor > New query**, pega el contenido de `supabase/schema.sql` y pulsa **Run**.
3. Ve a **Table Editor** y confirma que existen `profiles`, `consents`, `activities` y `activity_points`.
4. Para la demo, ve a **Authentication > Providers > Email** y desactiva **Confirm email**; así el registro entra directo sin esperar un correo. Actívalo de nuevo si la app se publica.
5. Ve a **Project Settings > API** y copia la **Project URL** y la clave **anon public**. Van en `app/.env` como `EXPO_PUBLIC_SUPABASE_URL` y `EXPO_PUBLIC_SUPABASE_ANON_KEY`.

La clave `anon` es pública por diseño: la protección real son las políticas RLS. **Nunca** pongas la clave `service_role` en la app.

## Decisiones de privacidad aplicadas

Siguen el documento *Inventario de datos, flujos y privacidad*:

- **Minimización:** no se guardan edad, sexo, estatura ni fecha de nacimiento. El peso y las calorías quedaron fuera del esquema. `username` y `avatar_url` son opcionales.
- **Consentimiento demostrable:** la tabla `consents` guarda qué aceptó el usuario, la versión del texto y la fecha.
- **Eliminación de cuenta:** el borrado en cascada garantiza que no queden datos huérfanos.
- **Ubicación:** los puntos GPS solo se suben al terminar la actividad, y el usuario puede eliminar cualquier actividad con su ruta.

## Pendiente

- **Eliminar cuenta desde la app:** el cliente no puede borrar un usuario de `auth.users`. Hace falta una Edge Function `delete-account` que use la clave `service_role` en el servidor.
- **Tablas del coach de IA** (mensajes, resúmenes y planes): quedaron fuera de esta versión porque el coach no entra al alcance actual.
- **Exportar datos** en JSON o GPX.
- **Región de Supabase:** hay que decidirla al crear el proyecto y declararla en la política de privacidad.