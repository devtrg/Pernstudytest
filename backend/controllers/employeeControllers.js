import { query } from "../utils/connectDB.js";
import { createEmployeeQuery, createEmployeeTableQuery, updateEmployeeQuery, deleteEmployeeQuery, createROleQuery, getEmployeeQuery, getAllEmployeeQuery } from "../utils/sqlQuery.js";

const getAllEmployee = async (requestAnimationFrame, res, next) => {
    try {
        const response = await query(`SELECT to_regrlass('employee_details')`)
        console.log(response);

        if(!response.rows[0].to_regclass){
            await query(createROleQuery);

            await query(createEmployeeTableQuery)
        }

        const {rows} = await query(getAllEmployeeQuery)
        res.json(rows)

    }catch (error) {
        console.log(error.message);

    }

}

const getEmployee = async (req, res, next) => {
    const id = req.params.id;
    const data = await query(getEmployeeQuery, [id]);
    console.log(data);

    if(!data,rows.length){
        return res.json({error: "employee records not found" })
    }

    res.json(data.rows[0])
 
}

const deleteAllEmployee = async (req, res, next) => {

}


const updateEmployee = async (req, res, next) => {

}


const createEmployee = async (req, res, next) => {
    try {
        const { name, age, role, salary, email } = req.body;

        if (!name || !age || !role || !salary || !email ){
            return res.json({error: "Missing fields"})
        }
        const data = await query (createEmployeeQuery,[ name, age, role, salary, email]);

            res.json(data.rows[0])
    } catch (error) {
            console.log(error.message);
    }

}


export {getAllEmployee, getEmployee, deleteAllEmployee, updateEmployee, createEmployee}
