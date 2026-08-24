# API Testing

## 1. Register
POST `/api/v1/auth/register`
```json
{"name":"Ridwan","email":"ridwan@example.com","password":"Password123!"}
```
Simpan `api_key` dari response.

## 2. Login
POST `/api/v1/auth/login`
```json
{"email":"ridwan@example.com","password":"Password123!"}
```
Simpan `token` JWT.

## 3. Profil
GET `/api/v1/profile`
Header: `Authorization: Bearer <JWT>`

## 4. Weather
GET `/api/v1/weather?city=Yogyakarta&limit=10`
Header: `x-api-key: <API_KEY>`

## 5. Filter
`/api/v1/weather?condition=Light%20Rain&min_temp=24&max_temp=32&page=1&limit=10`

## 6. Summary
GET `/api/v1/weather/summary`
Header: `x-api-key: <API_KEY>`
