# Hello World But Cooler - API

A simple API that takes a name as input and returns a "Thanks" message.

## Setup

1. Install dependencies:
   ```bash
   npm install
   ```

2. Start the server:
   ```bash
   npm start
   ```

The API will be available at `http://localhost:3000`

## Usage

### GET endpoint:
```bash
curl http://localhost:3000/thanks/John
```
Response:
```json
{ "message": "Thanks John" }
```

### POST endpoint:
```bash
curl -X POST http://localhost:3000/thanks \
  -H "Content-Type: application/json" \
  -d '{"name":"John"}'
```
Response:
```json
{ "message": "Thanks John" }
```
