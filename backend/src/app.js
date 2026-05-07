const express = require('express');
const cors = require('cors');
const postsRouter = require('./routes/posts');
const errorHandler = require('./middleware/errorHandler');

const app = express();
app.use(cors());
app.use(express.json());


app.use('/api/posts', postsRouter);

app.get('/hello', (req, res) => res.send({ status: 'ok' }));

// Not Found middleware
app.use((req, res, next) => res.status(404)
	.json({
	    error: 'Not Found',
	    path: req.originalUrl
	}));

app.use(errorHandler);

module.exports = app;
