# Campus Lost and Found Portal

## Project Overview

The Campus Lost and Found Portal is a web-based application developed for Sai University. It helps students report lost and found items, search for belongings, and submit claims to recover their lost items.

Administrators can manage student claims and monitor portal statistics.

## Technologies Used

**Frontend**
- HTML5
- CSS3
- JavaScript

**Backend**
- Node.js
- Express.js

**Database**
- MongoDB
- Mongoose

**Tools**
- Visual Studio Code
- Postman
- Git and GitHub

## Main Features

1. Student Registration and Login
2. Secure Authentication
3. Report Lost Items
4. Report Found Items
5. Search Items by Keyword
6. Filter by Category, Location and Type
7. Submit Item Claims
8. Track Claim Status
9. Admin Dashboard
10. Approve or Reject Claims
11. Dashboard Statistics

## Project Structure

```text
campus-LF/
├── backend/
│   ├── config/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── frontend/
│   │   ├── css/
│   │   ├── js/
│   │   └── HTML pages
│   ├── server.js
│   └── package.json
├── postman/
├── .gitignore
└── README.md
```

## Installation and Setup

### 1. Clone the Repository

```bash
git clone https://github.com/saimanikanta3366/campus-lost-found.git
```

### 2. Open the Backend Folder

```bash
cd campus-lost-found/backend
```

### 3. Install Dependencies

```bash
npm install
```

### 4. Configure Environment Variables

Create a `.env` file inside the backend folder:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_key
```

Replace the example values with your own credentials.

### 5. Start the Backend

```bash
npm run dev
```

### 6. Open the Frontend

Open `backend/frontend/index.html` using the VS Code Live Server extension.

## API Endpoints

| Method | Endpoint | Purpose |
|---|---|---|
| POST | /api/auth/register | Register student |
| POST | /api/auth/login | Student login |
| GET | /api/items | Get all items |
| POST | /api/items | Report an item |
| POST | /api/claims/:itemId | Submit a claim |
| GET | /api/claims/my-claims | View student claims |
| GET | /api/claims | Admin view claims |
| PUT | /api/claims/:claimId | Approve or reject claim |
| GET | /api/dashboard/stats | Admin statistics |

## Testing

API endpoints are tested using Postman.

Sample lost and found item records are stored in MongoDB for demonstration.

## Developed For

Sai University

## Project Type

Individual Full Stack Web Development Project