import React, { useEffect, useState } from "react"
import { listEmployees } from "../services/EmployeeService"

const ListEmployeeComponet = () => {



const [employees, setEmployees] = useState([])

useEffect(() =>{
    listEmployees().then((response) =>{
        setEmployees(response.data);
    }).catch(error =>{
        console.error(error);
    })

}, 
[])

  return (
    <div className='container'>

       <h2 className='text-center'>ListEmployeeComponet</h2> 

         <table className='table table-striped table-border'>
            <thead>
                <tr>
                    <th size={{ xs: 6, sm: 6, md: 6 }}>Empoyee ID</th>
                    <th size={{ xs: 2, sm: 4, md: 4 }}>Empoyee FirstName</th>
                    <th size={{ xs: 2, sm: 4, md: 4 }}>Empoyee LastName</th>
                    <th size={{ xs: 2, sm: 4, md: 4 }}>Empoyee email Id</th>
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


    </div>
  )
}

export default ListEmployeeComponet