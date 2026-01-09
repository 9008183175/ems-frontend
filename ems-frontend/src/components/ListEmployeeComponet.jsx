import React from 'react'

const ListEmployeeComponet = () => {

const dummyData = [
    {
        "id" :1,
        "firstName" :"Sam",
        "lastName":"Patel",
        "email" : "abd@gmail.com"
    },

     {
        "id" : 2,
        "firstName" : "pooja",
        "lastName":"Patel",
        "email" :"pooj@gmail.com"
    },

     {
        "id" : 3,
        "firstName" :"Sampooj",
        "lastName": "Patel",
        "email" :"sampooj@gmail.com"
    }
]

  return (
    <div className='container table-striped table-bordered'>

       <h2 className='text-center'>ListEmployeeComponet</h2> 

         <table className='table'>
            <thead>
                <tr>
                    <th>Empoyee ID</th>
                    <th>Empoyee FirstName</th>
                    <th>Empoyee LastName</th>
                    <th>Empoyee email Id</th>
                </tr>
            </thead>

            <tbody>
                {
                    dummyData.map(employee => 
                        <tr key={employee.id}>
                            <td>{employee.id}</td>
                            <td>{employee.firstName}</td>
                             <td>{employee.lastName}</td>
                              <td>{employee.email}</td>

                        </tr>
                    )
                }
                <tr>
                   
                </tr>
            </tbody>
         </table>


    </div>
  )
}

export default ListEmployeeComponet