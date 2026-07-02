// Main entry point
const express = require('express');
const dotenv = require('dotenv');
const cors = require('cors');
const helmet = require('helmet');
const morgan = require('morgan');
const connectDB = require('./config/db');

// Load env vars
dotenv.config({ override: true });

// Connect to database
connectDB();

const app = express();

// Body parser
app.use(express.json());

// Security middleware
app.use(helmet());
app.use(helmet.crossOriginResourcePolicy({ policy: "cross-origin" }));

// Enable CORS
app.use(cors());

// Logging
if (process.env.NODE_ENV === 'development') {
  app.use(morgan('dev'));
}

// Route files
const auth = require('./routes/authRoutes');
const profile = require('./routes/profileRoutes');
const publications = require('./routes/publicationRoutes');
const projects = require('./routes/projectRoutes');
const grants = require('./routes/grantRoutes');
const patents = require('./routes/patentRoutes');
const search = require('./routes/searchRoutes');
const reports = require('./routes/reportRoutes');
const notifications = require('./routes/notificationRoutes');
const ai = require('./routes/aiRoutes');

// Mount routers
app.use('/api/auth', auth);
app.use('/api/profile', profile);
app.use('/api/publications', publications);
app.use('/api/projects', projects);
app.use('/api/grants', grants);
app.use('/api/patents', patents);
app.use('/api/search', search);
app.use('/api/reports', reports);
app.use('/api/notifications', notifications);
app.use('/api/ai', ai);

// Routes will be mounted here
app.get('/api/health', (req, res) => {
  res.status(200).json({ success: true, message: 'API is running...' });
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running in ${process.env.NODE_ENV} mode on port ${PORT}`);
});
