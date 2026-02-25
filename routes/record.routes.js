const routes = require('express').Router();
const { 
    employeeReport,
    departmentReport,
    topPerformers
 } = require('../controllers/record.controller');

routes.get('/employeeReport/:id',employeeReport);
routes.get('/departmentReport/:department',departmentReport);
routes.get('/topPerformers',topPerformers);



module.exports = routes;