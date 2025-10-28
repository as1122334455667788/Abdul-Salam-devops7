var db = require('../database.js');
db.sequelize.sync();
console.log('Database migrated (sync executed).');
