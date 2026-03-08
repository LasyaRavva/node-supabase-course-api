const express = require('express');
const cors = require('cors');
const logger = require('./middleware/logger');
const coursesRouter = require('./routes/courses');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());
app.use(logger);

app.use('/', coursesRouter);

app.listen(PORT, () =>{
    console.log(`server running on http://localhost:${PORT}`);
})