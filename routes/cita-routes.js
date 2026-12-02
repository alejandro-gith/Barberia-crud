var router = require('express').Router()
const { where } = require('sequelize')
var { cita } = require('../conexion')

// ruta raiz
router.get('/', (req, res) => {
    res.render('pages/index')
})

// ruta para abrir la pagina de insertar cita (Cliente)
router.get('/insertarCita', (req, res) => {
    res.render('pages/insertarCita')
})

// ruta para insertar una cita nueva (directo, sin validar horario ni barbero)
router.post('/guardarCita', (req, res) => {
    cita.create(req.body)
        .then(() => {
            console.log('Se inserto correctamente la cita')
            res.redirect('/')
        })
        .catch((e) => {
            console.log('Error al insertar: ' + e)
            res.send('Error al insertar: ' + e)
        })
})

// ruta de peticion para obtener todas las citas (Barbero)
router.get('/listaCitas', (req, res) => {
    cita.findAll()
        .then((data) => {
            res.render('pages/listaCitas', { cita: data })
        })
        .catch((e) => {
            console.log('Error en la consulta: ' + e)
        })
})

// ruta para buscar una cita por su ID
router.get('/buscarCita/:idcita', (req, res) => {
    cita.findAll({
        where: {
            idcita: req.params.idcita
        }
    })
        .then((data) => {
            res.render('pages/modificarCita', { cita: data })
        })
        .catch((e) => {
            console.log('Error en la consulta: ' + e)
        })
})

// ruta para modificar una cita (sin barbero)
router.post('/modificarCita', (req, res) => {
    var idcita = req.body.idcita
    const citaModificada = {
        nombreCliente: req.body.nombreCliente,
        telefono: req.body.telefono,
        servicio: req.body.servicio,
        fecha: req.body.fecha,
        hora: req.body.hora,
        precio: req.body.precio,
        estado: req.body.estado
    }

    cita.update(citaModificada, {
        where: {
            idcita: idcita
        }
    })
        .then(() => {
            console.log('Cita modificada exitosamente')
            res.redirect('/listaCitas')
        })
        .catch((e) => {
            console.log('Error al modificar: ' + e)
        })
})

// ruta para cambiar solo el estado desde la tabla
router.post('/cambiarEstado', (req, res) => {
    var idcita = req.body.idcita
    const estadoModificado = {
        estado: req.body.estado
    }

    cita.update(estadoModificado, {
        where: {
            idcita: idcita
        }
    })
        .then(() => {
            console.log('Estado actualizado correctamente')
            res.redirect('/listaCitas')
        })
        .catch((e) => {
            console.log('Error al actualizar estado: ' + e)
        })
})

// Ruta para eliminar una cita
router.get('/eliminarCita/:idcita', (req, res) => {
    cita.destroy({
        where: {
            idcita: req.params.idcita
        }
    })
        .then(() => {
            console.log('Cita eliminada correctamente')
            res.redirect('/listaCitas')
        })
        .catch((e) => {
            console.log('Error al eliminar la cita: ' + e)
        })
})

module.exports = router;