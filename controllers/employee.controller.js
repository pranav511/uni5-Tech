const pool = require('../config/db');


exports.addEmployee = async (req,res)=> {
    const { employeeId, name, email, department, designation, joiningDate } = req.body;
    try {
       const [result] = await pool.query('INSERT INTO employees'+
        '(employeeId, name, email, department, designation, joiningDate) VALUES (?,?,?,?,?,?)',
        [ employeeId, name, email, department, designation, joiningDate ]
    );
    res.status(201).json({
        message: 'Employee Added',
        id: result.id
    })
    } catch (error) {
        res.status(500).json({
            error:error.message
        })
    }
};

exports.updateEmployee = async (req,res) =>{
    await pool.query('UPDATE employees SET ? WHERE id = ?',
        [ req.body, req.params.id]
    )
    res.status(200).json({
        msg:"Employee data updated"
    })
}

exports.getEmployee = async (req,res) =>{
    const [ row ] = await pool.query('SELECT * FROM employees WHERE id = ?',
        [ req.params.id]
    )
    res.status(200).json( row[0])
}

exports.listEmployee = async (req,res) =>{
    const { page = 1, limit = 5, department, designation } = req.query;

    let sql = 'SELECT * FROM employees WHERE 1 = 1 ';
    const params = [];

    if(department){
        sql += 'AND department = ?';
        params.push(department)
    }
    if(designation){
        sql += 'AND designation = ?';
        params.push(designation)
    }

    sql +='LIMIT ? OFFSET ?';
    params.push(+limit, (page-1)* limit);

    const [ rows ] = await pool.query(sql,params);

    res.status(200).json(rows);
}