http://localhost:3000/employee/addEmployee
POST : BODY-RAW-JSON
{
  "employeeId": "EMP001",
  "name": "Pranav",
  "email": "pranav@test.com",
  "department": "IT",
  "designation": "Developer",
  "joiningDate": "2024-01-01"
}

{
    "message": "Employee Added"
}

-----------------------------

http://localhost:3000/employee/getEmployee/1
GET 

{
    "id": 1,
    "employeeId": "EMP001",
    "name": "Pranav",
    "email": "pranav@test.com",
    "department": "IT",
    "designation": "Developer",
    "joiningDate": "2023-12-31T18:30:00.000Z"
}
---------------------------------------------------
http://localhost:3000/employee/updateEmployee/1
PUT
{
    "email":"xyz@gmail.com"
}
{
    "msg": "Employee data updated"
}
----------------------------------------
http://localhost:3000/employee/listEmployee?page=1&limit=5&department=IT
GET
[
    {
        "id": 1,
        "employeeId": "EMP001",
        "name": "Pranav",
        "email": "xyz@gmail.com",
        "department": "IT",
        "designation": "Developer",
        "joiningDate": "2023-12-31T18:30:00.000Z"
    },
    {
        "id": 4,
        "employeeId": "EMP004",
        "name": "Pranav4",
        "email": "pranav4@test.com",
        "department": "IT",
        "designation": "Networking Dev",
        "joiningDate": "2024-03-20T18:30:00.000Z"
    },
    {
        "id": 5,
        "employeeId": "EMP005",
        "name": "John",
        "email": "pranav@test.com",
        "department": "IT",
        "designation": "Developer",
        "joiningDate": "2024-11-11T18:30:00.000Z"
    }
]