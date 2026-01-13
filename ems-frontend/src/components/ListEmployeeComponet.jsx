import React, { useEffect, useState } from "react"
import { listEmployees } from "../services/EmployeeService"
import {useNavigate } from 'react-router-dom'


const ListEmployeeComponet = () => {



const [employees, setEmployees] = useState([])
const navigatator = useNavigate();

useEffect(() =>{
    listEmployees().then((response) =>{
        setEmployees(response.data);
    }).catch(error =>{
        console.error(error);
    })

}, 
[])

function addNewEmployee(){
    navigatator('/add-employee')
}

  return (
    <div align ='center'>
        <page align = 'center'>

       <h2 className='text-center'>ListEmployeeComponet</h2> 
       <button className='btn btn-primary mb-2' onClick={addNewEmployee}> Add Employee </button>

         <table className='table table-striped table-border'>
            <thead>
                <tr>
                    <th>Employee ID</th>
                    <th>Employee FirstName</th>
                    <th>Employee LastName</th>
                    <th>Employee email Id</th>
                </tr>
            </thead>

            <tbody>
                {
                    employees.map(employee => 
                        <tr key={employee.id}>
                            <td>{employee.id}</td>
                            <td>{employee.firstName}</td>
                             <td>{employee.lastName}</td>
                              <td>{employee.email}</td>

                        </tr>
                    )
                }
                
            </tbody>
         </table>
</page>

    </div>
  )
}

export default ListEmployeeComponet