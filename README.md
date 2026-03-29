# DevCommunity

A full-stack community platform for developers built with React, Node.js, Express, MongoDB, and GitHub OAuth.

## Features

- GitHub OAuth authentication
- Community feed with posts, likes, and comments
- GitHub repository dashboard with live stats
- Contributor visualization with activity charts
- CI/CD pipeline with GitHub Actions

## Tech Stack

**Frontend:** React.js, React Router, Recharts, Axios  
**Backend:** Node.js, Express.js, Passport.js  
**Database:** MongoDB, Mongoose  
**Auth:** GitHub OAuth 2.0  
**DevOps:** GitHub Actions CI/CD  

## Project Structure

```
community-app/
├── client/                  # React frontend
│   └── src/
│       ├── components/      # Navbar, ProtectedRoute
│       ├── context/         # Auth context
│       ├── pages/           # Home, Dashboard, Repos, Login
│       └── utils/           # Axios instance
├── server/                  # Express backend
│   ├── config/              # DB and Passport config
│   ├── middleware/          # Auth middleware
│   ├── models/              # User, Post schemas
│   └── routes/              # Auth, GitHub API, Posts
└── .github/workflows/       # CI/CD pipeline
```

## Local Setup

### Prerequisites
- Node.js v18+
- MongoDB (local or Atlas)
- GitHub OAuth App

### 1. Clone the repo
```bash
git clone https://github.com/YOUR_USERNAME/community-app.git
cd community-app
```

### 2. Create a GitHub OAuth App
1. Go to https://github.com/settings/developers → OAuth Apps → New OAuth App
2. Set Homepage URL: `http://localhost:3000`
3. Set Callback URL: `http://localhost:5000/auth/github/callback`
4. Copy the Client ID and Client Secret

### 3. Configure environment variables
```bash
cd server
cp .env.example .env
```

Fill in `server/.env`:
```
MONGODB_URI=mongodb://localhost:27017/communityapp
GITHUB_CLIENT_ID=your_client_id
GITHUB_CLIENT_SECRET=your_client_secret
SESSION_SECRET=any_long_random_string
CLIENT_URL=http://localhost:3000
PORT=5000
```

### 4. Install dependencies
```bash
# Terminal 1 - Backend
cd server && npm install

# Terminal 2 - Frontend
cd client && npm install
```

### 5. Run the app
```bash
# Terminal 1
cd server && npm run dev

# Terminal 2
cd client && npm start
```

Open http://localhost:3000

## API Endpoints

| Method | Endpoint | Auth | Description |
|--------|----------|------|-------------|
| GET | /auth/github | No | GitHub OAuth login |
| GET | /auth/me | No | Current session |
| GET | /auth/logout | Yes | Logout |
| GET | /api/github/profile | Yes | GitHub profile stats |
| GET | /api/github/repos | Yes | User repositories |
| GET | /api/github/repos/:name/contributors | Yes | Repo contributors |
| GET | /api/github/repos/:name/activity | Yes | Commit activity |
| GET | /api/posts | No | Community feed |
| POST | /api/posts | Yes | Create post |
| PATCH | /api/posts/:id/like | Yes | Toggle like |
| POST | /api/posts/:id/comments | Yes | Add comment |

## CI/CD

GitHub Actions pipeline runs on every push to `main`:
- Installs dependencies
- Checks server syntax
- Builds the React app

## License

MIT
