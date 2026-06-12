require('dotenv').config();
const express = require('express');
const app = express();
const authRouter = require('./src/routes/auth');

app.use(express.json());
app.use('/auth', authRouter);

const PORT = process.env.PORT || 3000;
if (require.main === module) {
	app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
}

module.exports = app;
