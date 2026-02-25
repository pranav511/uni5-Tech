const routes = require('express').Router();
const { 
    addPerformance,
    bulkInsert
 } = require('../controllers/perfomancerecord.controller');

routes.post('/addPerfomance',addPerformance);
routes.post('/bulk',bulkInsert);



module.exports = routes;