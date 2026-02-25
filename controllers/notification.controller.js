const pool = require('../config/db');

exports.runNotifications = async (req, res) => {
  try {
    // 1. fetch pending
    const [rows] = await pool.query(
      'SELECT * FROM notifications WHERE status="pending"'
    );

    if (rows.length === 0) {
      return res.json({ message: 'No pending notifications' });
    }

    // 2. send + update
    for (const n of rows) {
      console.log(`Sending email to ${n.employeeId} -> ${n.message}`);

      await pool.query(
        'UPDATE notifications SET status="sent" WHERE id=?',
        [n.id]
      );
    }

    res.json({
      message: 'Notifications processed',
      count: rows.length
    });

  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};