const express = require('express')
const router = express.Router()
const userControllers = require('../controllers/userControllers')

router.post('/usuarios', userControllers.createUser)
router.get('/usuarios', userControllers.getUsers)
router.put('/usuarios/:id', userControllers.updateUser)
router.delete('/usuarios/:id', userControllers.deleteUser)

module.exports = router
