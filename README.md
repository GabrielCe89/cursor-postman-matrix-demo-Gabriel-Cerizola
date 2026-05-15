
# Cursor + Postman Matrix Demo

## Alto impacto / bajo esfuerzo
- Validar inputs con Zod
- Testear endpoints en Postman
- Logs claros

## Alto impacto / alto esfuerzo
- Crear API completa
- Middleware auth
- Arquitectura backend

## Ejecutar

```bash
npm install
npm start
```

## Endpoint

POST http://localhost:3000/users

### Body válido

```json
{
  "email": "test@test.com",
  "password": "12345678",
  "age": 20
}
```

### Body inválido

```json
{
  "email": "badmail",
  "password": "123",
  "age": 10
}
```
