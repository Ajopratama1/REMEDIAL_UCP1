require('dotenv').config();
const express = require('express');
const bodyParser = require('body-parser');
const path = require('path');

const caffeRoutes = require('./routes/caffeRoutes');

const app = express();


app.use(bodyParser.urlencoded({ extended: false }));
app.use(bodyParser.json());


app.set('views', path.join(__dirname, 'views'));
app.set('view engine', 'ejs');


app.use('/menu', caffeRoutes);


app.get('/', (req, res) => {
    res.redirect('/menu');
});

const PORT = process.env.PORT || 3001;
app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
    console.log(`Server running on port http://localhost:${PORT}`);
});