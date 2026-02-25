const routes = require('express').Router();
const { 
    addEmployee,
    updateEmployee,
    getEmployee,
    listEmployee
 } = require('../controllers/employee.controller');

routes.post('/addEmployee',addEmployee);
routes.put('/updateEmployee/:id',updateEmployee);
routes.get('/getEmployee/:id',getEmployee);
routes.get('/listEmployee/',listEmployee);


module.exports = routes;