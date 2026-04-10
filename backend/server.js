const app = require('./app');
const { PORT } = require('./config/env');

const sequelize = require('./config/db');

await sequelize.authenticate()
   .then(() => console.log('Database connected...'))
   .catch(err => console.log('Error: ' + err));


app.listen(PORT, () => {
   console.log(`Server is running on port ${PORT}`);
});