# API EventHub

Base URL locale: `http://localhost:3000`. La [collezione Postman](postman/Eventhub%20postman%20v2.json) include esempi e salva i token restituiti dal login. Per provare il login da admin, imposta le variabili `adminEmail` e `adminPassword` sul tuo ambiente Postman, usando i valori del backend locale.

Le rotte protette richiedono `Authorization: Bearer <token>`; il ruolo richiesto varia per endpoint. Per verificare l’avvio del backend usa `GET /health`.

### Users

```text
POST   /api/users/registra
POST   /api/users/login
GET    /api/users
GET    /api/users/:id
PATCH  /api/users/:id
PATCH  /api/users/:id/img-profile
PATCH  /api/users/:id/promuovi
DELETE /api/users/:id
```

### Events

```text
POST   /api/events
GET    /api/events
GET    /api/events/:id
GET    /api/events/category/:category
GET    /api/events/organizer/:id
PATCH  /api/events/:id
PATCH  /api/events/:id/image
DELETE /api/events/:id
```

### Registrations

```text
POST   /api/registrations
GET    /api/registrations
GET    /api/registrations/:id
GET    /api/registrations/event/:id
GET    /api/registrations/event/:id/public
GET    /api/registrations/user/:id
DELETE /api/registrations/:id
```
