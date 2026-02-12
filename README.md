# Issue Tracker Application

A full-stack issue tracking application built with React, TypeScript, Express.js, and MongoDB.

## 🚀 Features

- **Authentication**: Secure user registration and login with JWT
- **Dashboard**: Real-time statistics showing Open, In Progress, and Resolved issues
- **Issue Management**: Full CRUD operations for issues
- **Search & Filter**: Debounced search with status and priority filters
- **Pagination**: Efficient loading of large issue lists
- **Export**: Download issues as CSV or JSON
- **Responsive Design**: Beautiful glassmorphism UI that works on all devices
- **TypeScript**: Full type safety across frontend and backend

## 🛠️ Tech Stack

### Frontend
- React 18 with Vite
- TypeScript
- Zustand (State Management)
- React Router
- Axios

### Backend
- Express.js
- TypeScript
- MongoDB with Mongoose
- JWT Authentication
- bcrypt for password hashing

## 📦 Installation

### Prerequisites
- Node.js (v16 or higher)
- MongoDB (local or Atlas)

### Backend Setup

1. Navigate to the server directory:
```bash
cd server
```

2. Install dependencies:
```bash
npm install
```

3. Create a `.env` file based on `.env.example`:
```
PORT=5000
MONGODB_URI=mongodb://localhost:27017/issue-tracker
JWT_SECRET=your-super-secret-jwt-key-change-in-production
NODE_ENV=development
```

4. Start MongoDB (if running locally):
```bash
# Windows
net start MongoDB

# macOS/Linux
sudo systemctl start mongod
```

5. Run the development server:
```bash
npm run dev
```

The backend will run on `http://localhost:5000`

### Frontend Setup

1. Navigate to the client directory:
```bash
cd client
```

2. Install dependencies:
```bash
npm install
```

3. Create a `.env` file:
```
VITE_API_URL=http://localhost:5000/api
```

4. Start the development server:
```bash
npm run dev
```

The frontend will run on `http://localhost:5173`

## 🎯 Usage

1. Open `http://localhost:5173` in your browser
2. Register a new account
3. Login with your credentials
4. Start creating and managing issues!

## 📝 API Endpoints

### Authentication
- `POST /api/auth/register` - Register a new user
- `POST /api/auth/login` - Login user

### Issues (Protected Routes)
- `GET /api/issues` - Get all issues (with pagination, filters, search)
- `GET /api/issues/:id` - Get single issue
- `POST /api/issues` - Create new issue
- `PUT /api/issues/:id` - Update issue
- `DELETE /api/issues/:id` - Delete issue
- `GET /api/issues/stats` - Get issue statistics

## 🎨 Features Breakdown

### Authentication System
- Secure password hashing with bcrypt
- JWT token-based authentication
- Protected routes on both frontend and backend
- Persistent login with localStorage

### Issue Management
- Create issues with title, description, priority, and severity
- Update issue status (Open → In Progress → Resolved)
- Edit existing issues
- Delete with confirmation prompt
- Real-time stats updates

### Search & Filtering
- Debounced search (500ms delay) for performance
- Filter by status (Open, In Progress, Resolved)
- Filter by priority (High, Medium, Low)
- Combined filters work together

### Data Export
- Export as CSV for spreadsheet analysis
- Export as JSON for data processing
- Includes all issue details

## 🏗️ Project Structure

```
Assignment/
├── client/                 # React frontend
│   ├── src/
│   │   ├── components/    # Reusable components
│   │   ├── pages/         # Page components
│   │   ├── store/         # Zustand stores
│   │   ├── types/         # TypeScript types
│   │   ├── lib/           # Utilities (API client)
│   │   ├── App.tsx        # Main app component
│   │   └── index.css      # Global styles
│   └── package.json
│
└── server/                # Express backend
    ├── src/
    │   ├── config/        # Configuration files
    │   ├── controllers/   # Route controllers
    │   ├── middleware/    # Auth middleware
    │   ├── models/        # Mongoose models
    │   ├── routes/        # API routes
    │   └── index.ts       # Server entry point
    └── package.json
```

## 🔒 Security Features

- Password hashing with bcrypt (salt rounds: 10)
- JWT token expiration (7 days)
- Protected API routes
- Input validation on both frontend and backend
- CORS enabled
- Environment variables for sensitive data

## 🚢 Deployment

### Backend (Render/Railway)
1. Create a new web service
2. Connect your GitHub repository
3. Set environment variables
4. Deploy!

### Frontend (Vercel/Netlify)
1. Create a new project
2. Connect your GitHub repository
3. Set build command: `npm run build`
4. Set output directory: `dist`
5. Add environment variable: `VITE_API_URL=<your-backend-url>/api`
6. Deploy!

## 📄 License

MIT

## 👨‍💻 Author

Built with ❤️ for efficient issue tracking
