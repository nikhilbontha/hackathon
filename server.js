require('dotenv').config();
const express = require('express');
const path = require('path');
const bodyParser = require('body-parser');
const cookieParser = require('cookie-parser');
const session = require('express-session');
const flash = require('connect-flash');
const mongoose = require('mongoose');

const app = express();
const PORT = process.env.PORT || 3000;

mongoose.connect(process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/smart_ai_agent', {
  useNewUrlParser: true,
  useUnifiedTopology: true
}).then(()=> console.log('MongoDB connected'))
.catch(err => console.error('MongoDB error', err));

// setup view engine
app.set('views', path.join(__dirname, 'views'));
app.set('view engine', 'ejs');

app.use(express.static(path.join(__dirname, 'public')));
app.use(bodyParser.urlencoded({ extended: true }));
app.use(bodyParser.json());
app.use(cookieParser());
app.use(session({ secret: process.env.SESSION_SECRET || 'secret', resave: false, saveUninitialized: true }));
app.use(flash());

// make user available in templates
app.use((req, res, next) => {
  res.locals.user = req.session.user || null;
  res.locals.messages = req.flash();
  next();
});

// routes
const authRoutes = require('./routes/auth');
const searchRoutes = require('./routes/search');
const profileRoutes = require('./routes/profile');
const suggestionsRoutes = require('./routes/suggestions');

app.use('/', authRoutes);
app.use('/', searchRoutes);
app.use('/', profileRoutes);
app.use('/', suggestionsRoutes);

app.get('/', (req, res) => {
  res.render('index');
});

app.listen(PORT, ()=> {
  console.log(`Server running at http://localhost:${PORT}`);
});