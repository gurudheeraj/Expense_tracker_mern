# Expense & Task Tracker (MERN)

## 1. Project Name and Description
A lightweight full-stack application to record and manage daily expenses and tasks using the MERN stack.

## 2. Features and Functionality
- Add and list expense/task entries via React UI
- RESTful GET and POST endpoints using Express.js
- Mongoose schema definition for structured item storage

## 3. Technologies Used
- MongoDB (Mongoose ODM)
- Express.js
- React.js
- Node.js

## 4. Application Architecture
Client-server architecture with `/client` handling the React frontend and `/server` exposing REST APIs and data models on port 5000.

## 5. Setup and Installation Instructions
1. Clone the repository
2. Run `npm install` inside `/server` and `/client`

## 6. Instructions to Run the Application
1. Backend: `cd server && node index.js`
2. Frontend: `cd client && npm start`

## 7. Demonstration
Basic local UI components and API endpoints verified during development.

## 8. AI Development Experience (Code0)
Used the Code0 VS Code extension during development to assist with component structuring, Mongoose schema definition, and API boilerplate setup, verifying route handlers and state logic independently.

## 9. Specific Tasks Assisted by Code0
1. Scaffolding the Express server and middleware configuration (`cors`, `express.json`).
2. Designing the Mongoose `Item` schema in `server/models/Item.js`.
3. Structuring GET and POST API routes in `server/index.js`.
4. Generating the React controlled input form and list rendering in `App.js`.

## Known Limitations
- Live MongoDB Atlas connection string and persistent database queries are not yet connected.
- Authentication and edit/delete endpoints are pending.
