const pool = require('../config/db');

exports.employeeReport = async (req, res) => {
  const [rows] = await pool.query(
    `SELECT AVG(score) avg, MIN(score) min, MAX(score) max
     FROM performance_records WHERE employeeId=?`,
    [req.params.id]
  );

  res.json(rows[0]);
};

exports.departmentReport = async (req, res) => {
  const [rows] = await pool.query(
    `SELECT AVG(p.score) avg
     FROM performance_records p
     JOIN employees e ON e.employeeId=p.employeeId
     WHERE e.department=?`,
    [req.params.department]
  );

  res.json(rows[0]);
};

exports.topPerformers = async (req, res) => {
  const limit = req.query.limit || 5;

  const [rows] = await pool.query(
    `SELECT employeeId, AVG(score) avgScore
     FROM performance_records
     GROUP BY employeeId
     ORDER BY avgScore DESC
     LIMIT ?`,
    [Number(limit)]
  );

  res.json(rows);
};