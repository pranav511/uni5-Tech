const express = require('express');
require('dotenv').config();
const app = express();
const db = require('./config/db');
const { default: helmet } = require('helmet');
const empRoutes = require('./routes/employee.routes');
const perfomanceRoutes = require('./routes/perfomance.routes');
const recordRoutes = require('./routes/record.routes');
const notificationRoutes = require('./routes/notification.routes');
const morgan = require('morgan');
const cors = require('cors');
const e = require('cors');

const PORT = process.env.PORT || 8080;

//middleware
app.use(cors());
app.use(helmet());
app.use(morgan("dev"));
app.use(express.json());

//routes
app.use('/employee',empRoutes);
app.use('/perfomance',perfomanceRoutes);
app.use('/reports',recordRoutes);
app.use('/notifications', notificationRoutes);


//healthcheck
app.use('/',(req,res)=>{
    res.send('Health check');
})

async function startServer() {
    try {
        await db.query("SELECT 1");
        console.log("DB Connected..")
        app.listen(PORT, () => {
            console.log(`server is live at ${PORT}`)
        });
    } catch (err) {
        console.error("DB connection failed:", err.message);
        process.exit(1);
    }
}

startServer();