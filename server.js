const express = require('express');
const dotenv = require('dotenv');
const cors = require('cors');
const connectDB = require('./config/db');
const patientRoutes = require('./routes/patientRoutes');
const { notFound, errorHandler } = require('./middleware/errorMiddleware');

// Load environment variables
dotenv.config();

// Connect to MongoDB
connectDB();

const app = express();

// ─── Middleware ───────────────────────────────────────────
app.use(cors());
app.use(express.json());

// ─── Welcome Route ────────────────────────────────────────
app.get('/', (req, res) => {
  res.status(200).json({
    success: true,
    message: '🏥 Hospital Patient Management API is running!',
    endpoints: {
      registerPatient: 'POST   /api/patients',
      getAllPatients:  'GET    /api/patients',
      getPatientById:  'GET    /api/patients/:id',
      updatePatient:  'PUT    /api/patients/:id',
      deletePatient:  'DELETE /api/patients/:id',
      searchPatients: 'GET    /api/patients/search?name=xyz  OR  ?disease=xyz',
    },
  });
});

// ─── Routes ───────────────────────────────────────────────
app.use('/api/patients', patientRoutes);

// ─── Error Handling Middleware ────────────────────────────
app.use(notFound);
app.use(errorHandler);

// ─── Start Server ─────────────────────────────────────────
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
});
