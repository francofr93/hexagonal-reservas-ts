# Reservas de salas con arquitectura hexagonal

Ejemplo didáctico de TypeScript para la semana 8. Un monolito sirve una API HTTP; el caso de uso depende de contratos de aplicación y no de Express ni de una base de datos concreta. El adaptador de salida en memoria permite recorrer el flujo sin instalar PostgreSQL.

## Requisitos

- Node.js 24 o superior.
- npm.

## Ejecutar

En PowerShell, desde esta carpeta:

```powershell
npm install
npm run dev
```

El servidor escucha en `http://localhost:3000`.

## Rutas

- `GET /health`: confirma que el proceso HTTP está activo.
- `GET /api/reservations`: devuelve las reservas creadas en este proceso.
- `POST /api/reservations`: registra una reserva.

Ejemplo PowerShell:

```powershell
$body = @{
  requester = "Ana Pérez"
  room = "Sala A"
  startsAt = "2026-12-15T14:00:00-05:00"
  endsAt = "2026-12-15T15:00:00-05:00"
} | ConvertTo-Json

Invoke-RestMethod -Method Post `
  -Uri http://localhost:3000/api/reservations `
  -ContentType "application/json" `
  -Body $body

Invoke-RestMethod -Method Get -Uri http://localhost:3000/api/reservations
```

Una solicitud válida devuelve `201`. Una entrada incompleta o con fechas inválidas devuelve `400`. La lista se vacía cuando el proceso se reinicia porque este ejemplo usa memoria.

## Recorrido de dependencias

```text
Cliente HTTP
  -> adaptador de entrada (Express)
  -> puerto de entrada (caso de uso)
  -> dominio y aplicación
  -> puerto de salida (repositorio)
  -> adaptador en memoria
```

El flujo de respuesta vuelve al cliente. La regla de dependencias mira el código: los adaptadores externos conocen los puertos hacia el núcleo; el dominio y los casos de uso no importan Express ni el repositorio concreto.

