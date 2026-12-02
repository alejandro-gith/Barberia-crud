var sequelize = require('sequelize')
var citaModelo = require('./models/cita')

// conexion local la bd
const conexion = new sequelize('barberia_nueva','root','ggxd12.com',{
    host: 'localhost',
    port: '3306',
    dialect: 'mysql'
});

const cita = citaModelo(conexion);

conexion.sync({force:false})
.then(()=>{
    console.log('Conectado correctamente a la BD')
})
.catch((e)=>{
    console.log('Error de conexion:' + e)
})

module.exports ={
    cita
}
