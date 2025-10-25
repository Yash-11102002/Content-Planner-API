# Content Planner API

## Description
**Content Planner API** is a backend service designed for **creators and influencers** to plan, schedule, and manage content efficiently.  
It allows you to track the workflow from idea → planned → editing → scheduled → published, manage captions, hashtags, audio, priorities, and get content statistics.  
Built with **Node.js, Express, MongoDB**, and integrated with **Swagger UI** for testing.

---

## Features
- Plan content ideas and schedule posts
- Track content status: idea → planned → editing → scheduled → published
- Add captions, hashtags, audio, and priority notes
- Content analytics: number of posts by status, scheduled vs published
- Supports multiple platforms: Instagram, YouTube, TikTok, Twitter, Other
- Built-in user info: track who created each content
- Swagger UI integrated for API testing

---

## Installation / Setup
1. Clone the repository:
```bash

git clone https://github.com/Yash-11102002/Content-Planner-API.git
cd Content-Planner-API

Install dependencies:
npm install


Create a .env file in the root directory with the following:
PORT=5000
MONGO_URI=<your-mongodb-uri>


Start the server:
npm run dev


Server will run on http://localhost:5000

API Endpoints:
Method	Endpoint	Description
POST	/api/content	Create new content
GET	/api/content	Get all content
GET	/api/content/stats	Get content statistics
PUT	/api/content/:id	Update content by ID
DELETE	/api/content/:id	Delete content by ID
Swagger Documentation

Swagger UI is integrated for testing all API endpoints.
Open in browser after running the server:
http://localhost:5000/api-docs


Test all requests like POST, GET, PUT, DELETE from the browser.

Project Structure
content-planner-api/
├── config/          # DB and Swagger setup
├── controllers/     # API logic
├── models/          # Mongoose schemas
├── routes/          # API routes
├── middleware/      # Optional middleware
├── app.js           # Entry point
├── package.json
├── .env             # Environment variables
└── README.md