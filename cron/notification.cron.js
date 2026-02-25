const cron = require('node-cron');
const pool = require('../config/db');
const { sendMail } = require('../utils/mailer');

module.exports = () => {
  cron.schedule('*/5 * * * *', async () => {
    const [rows] = await pool.query('SELECT * FROM notifications WHERE status="pending"');

    for (const n of rows) {
      await sendMail(n.employeeId, n.message);
      await pool.query('UPDATE notifications SET status="sent" WHERE id=?', [n.id]);
    }

    console.log('Cron executed');
  });
};