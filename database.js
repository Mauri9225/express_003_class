const {Sequelize} = require('sequelize')

const sequelize = new Sequelize('products_db', 'admin', 'admin', {
    host: 'localhost',
    dialect: 'postgres',
    logging: true,
    port: 5439

})

sequelize.authenticate()
    .then(() => console.log('Conexion exitosa'))
    .catch((err) => console.log('Error de conexion:', err))

module.exports = sequelize