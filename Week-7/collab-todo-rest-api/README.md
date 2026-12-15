# Collaborative To-Do List REST API

A Node.js, Express 5 and MongoDB API for creating, viewing, updating and deleting tasks.

## Requirements
- Node.js 18 or newer
- MongoDB Community Server running locally, or a MongoDB Atlas connection string
- Postman (for endpoint testing)

## Installation
1. Open this project folder in VS Code.
2. Run `npm install`.
3. Copy `.env.example` and rename the copy to `.env`.
4. Set `MONGODB_URI` to your local MongoDB URL or Atlas connection string.
5. Run `npm run dev` (or `npm start`).
6. Visit `http://localhost:5000/` to confirm the server is running.

Never upload `.env` to GitHub. The `.gitignore` file excludes it.

## Endpoints
| Method | URL | Purpose |
|---|---|---|
| POST | `/api/tasks` | Create a task |
| GET | `/api/tasks` | List tasks |
| GET | `/api/tasks?completed=true` | Filter completed tasks |
| GET | `/api/tasks/:id` | Read one task |
| PATCH / PUT | `/api/tasks/:id` | Update task fields |
| DELETE | `/api/tasks/:id` | Delete a task |

### Example POST body
```json
{
  "title": "Prepare database assignment",
  "description": "Complete the API and test each route",
  "isCompleted": false,
  "dueDate": "2026-12-20T12:00:00.000Z"
}
```

For updates, send only the fields that need changing. The API returns 204 with an empty response body after a successful deletion.

## Postman
Import `postman/Collaborative-Tasks.postman_collection.json`. First create a task. Copy its `_id` from the response and replace `{{taskId}}` in the collection variables before testing the individual, update and delete requests.

## Suggested screenshot evidence
Capture your own screenshots after running the project:
1. VS Code Explorer showing the project folders.
2. `src/models/Task.js` showing the schema.
3. `src/controllers/taskController.js` showing the endpoint logic.
4. Postman successful POST (201) and GET All (200).
5. Postman GET One and PATCH (200).
6. Postman DELETE (204), missing task (404), and invalid title (400).
7. MongoDB Compass showing the saved task document and timestamps.

## Operational video
Record a 3–5 minute screen walkthrough: show the project layout, `.env` setup without exposing credentials, start the server, import the collection, run create/list/read/update/delete, demonstrate one validation or not-found response, and show the stored document in MongoDB Compass.

## Notes
This is an educational CRUD API foundation, not a fully secured production deployment. Before public production use, add authentication/authorization, rate limiting, request logging, HTTPS, monitoring, backups and automated tests.