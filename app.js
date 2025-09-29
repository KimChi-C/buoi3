require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const app = express();
var cors = require('cors');

app.use(express.json());
// Kết nối đến MongoDB
mongoose.connect(process.env.MONGODB_URI)
  .then(() => console.log('Connected to MongoDB'))
  .catch(err => console.error('MongoDB connection error:', err));
app.use(cors());

const locationV1Routes = require('./API/routes/location.v1.routes');
const locationV2Routes = require('./API/routes/location.v2.routes');

app.use('/v1/locations', locationV1Routes);
app.use('/v2/locations', locationV2Routes);
 
app.listen(process.env.PORT)