const pool = require('../config/db');

exports.addPerformance = async (req, res) => {
  const { employeeId, month, project, score, feedback } = req.body;

  await pool.query(
    'INSERT INTO performance_records(employeeId,month,project,score,feedback) VALUES (?,?,?,?,?)',
    [employeeId, month, project, score, feedback]
  );

  await pool.query(
    'INSERT INTO notifications(employeeId,message) VALUES (?,?)',
    [employeeId, `Performance updated for ${month}`]
  );

  res.json({ message: 'Performance added' });
};

exports.bulkInsert = async (req, res) => {
  const records = req.body;

  const values = records.map(r =>
    [r.employeeId, r.month, r.project, r.score, r.feedback]
  );

  await pool.query(
    'INSERT INTO performance_records(employeeId,month,project,score,feedback) VALUES ?',
    [values]
  );

  res.json({ message: 'Bulk inserted' });
};