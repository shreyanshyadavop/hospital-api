# 🏥 Hospital Patient Management API

Backend API for managing hospital patient records built with **Node.js + Express + MongoDB**.

---

## 🚀 Tech Stack
- Node.js
- Express.js
- MongoDB (Mongoose)
- dotenv
- CORS

---

## 📁 Project Structure

```
hospital-api/
├── config/
│   └── db.js                  # MongoDB connection
├── controllers/
│   └── patientController.js   # All CRUD logic
├── middleware/
│   └── errorMiddleware.js     # Error handling
├── models/
│   └── Patient.js             # Patient Schema
├── routes/
│   └── patientRoutes.js       # API Routes
├── .env                       # Environment variables (DO NOT push)
├── .env.example               # Example env file
├── .gitignore
├── package.json
└── server.js                  # Entry point
```

---

## ⚙️ Setup & Installation

### Step 1: Clone the repo
```bash
git clone https://github.com/<your-username>/hospital-api.git
cd hospital-api
```

### Step 2: Install dependencies
```bash
npm install
```

### Step 3: Create .env file
```bash
cp .env.example .env
```
Then fill in your MongoDB URI in `.env`:
```
PORT=5000
MONGO_URI=mongodb+srv://<username>:<password>@cluster0.xxxxx.mongodb.net/hospitalDB
```

### Step 4: Run the server
```bash
# Development (with auto-reload)
npm run dev

# Production
npm start
```

---

## 📡 API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/patients` | Register new patient |
| GET | `/api/patients` | Get all patients |
| GET | `/api/patients/:id` | Get patient by ID |
| PUT | `/api/patients/:id` | Update patient |
| DELETE | `/api/patients/:id` | Delete patient |
| GET | `/api/patients/search?name=xyz` | Search by name |
| GET | `/api/patients/search?disease=xyz` | Search by disease |

---

## 📝 Sample Patient JSON (for Postman)

```json
{
  "fullName": "Rahul Sharma",
  "email": "rahul@example.com",
  "phoneNumber": "9876543210",
  "age": 35,
  "gender": "Male",
  "disease": "Diabetes",
  "doctorAssigned": "Dr. Priya Mehta",
  "admissionDate": "2025-06-01",
  "roomNumber": "A-101",
  "patientType": "Inpatient",
  "status": "Admitted"
}
```

---

## 🌐 Deployment

- **GitHub**: https://github.com/<your-username>/hospital-api
- **Render**: https://<your-app>.onrender.com

---

## 📊 HTTP Status Codes Used

| Code | Meaning |
|------|---------|
| 200 | Success |
| 201 | Created |
| 400 | Bad Request |
| 404 | Not Found |
| 500 | Server Error |
