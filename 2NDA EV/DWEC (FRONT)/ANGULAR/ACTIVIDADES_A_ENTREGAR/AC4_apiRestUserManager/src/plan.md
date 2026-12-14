# Diagnóstico de usuarios que no aparecen

## Objetivo

Determinar por qué la lista de usuarios aparece vacía, comprobando el endpoint, la forma de su respuesta, el flujo del servicio y la vista en el navegador integrado. Mantener el repositorio sin cambios.

## Todos

- Revisar la URL y el parseo de la respuesta en `FetchService`.
- Contrastar en el navegador la documentación del API y la respuesta JSON real.
- Observar en el navegador integrado el error de ejecución y cómo la vista obtiene sus usuarios.
- Comunicar las causas encontradas sin editar archivos.

## Notas

- El endpoint del servicio apunta a `/users`, que devuelve una página HTML; la API documentada está en `/api/users`.
- La respuesta JSON del endpoint API usa un objeto con una propiedad `results`, y los campos de los usuarios difieren del modelo local.
- La vista consulta `UserManager.usuarios`; la respuesta de `FetchService` solo se registra en consola y no se copia al `UserManager`.
