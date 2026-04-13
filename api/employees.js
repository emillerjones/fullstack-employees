import express from "express";
const router = express.Router();
export default router;

// TODO: this file!
import { createEmployee, getEmployees, getEmployee, deleteEmployee, updateEmployee  } from "#db/queries/employees";


router.get("/", (req, res) => {
  res.send("Welcome to the Fullstack Employees API.");
});



router.get("/employees", async (req, res) => {
  const employees = await getEmployees();
  res.send(employees);
});



router.post('/employees', async (request, response) => {
    if (request.body === undefined){
        response.status(400).send(`Request must have a body.`)
        return;
    }
    else if(!request.body.name || !request.body.birthday || !request.body.salary){
        response.status(400).send(`Required fields missing.`)
        return;
    }
    else{
        //const newEmployee = createEmployee({name: request.body.name, birthday: request.body.birthday, salary: request.body.salary}); 
        const newEmployee = await createEmployee(request.body);   
        response.status(201).send(newEmployee);
    }
});



router.get("/employees/:id", async (req, res) => {
  const { id } = req.params;
  // req.params are always strings, so we need to convert `id` into a number
  // before we can use it to find the employee
  const employee = await getEmployee(id);
  if (!employee) {
    return res.status(404).send("Employee not found");
  }
  res.send(employee);
});



router.delete("/employees/:id", async (req, res) => {
  const { id } = req.params;
  // req.params are always strings, so we need to convert `id` into a number
  // before we can use it to find the employee
  const employee = await deleteEmployee(id);
  if (!employee) {
    return res.status(404).send("Employee not found");
  }
  res.status(204).send();
});



router.put("/employees/:id", async (req, res) => {
  const { id } = req.params;
  

  if (req.body === undefined){
      res.status(400).send(`Request must have a body.`)
      return;
  }

  const { name, birthday, salary } = req.body;

  if(!name || !birthday || !salary){
      res.status(400).send(`Required fields missing.`)
      return;
  }

  const employee = await updateEmployee({ id, name, birthday, salary });

  if (!employee) {
    return res.status(404).send("Employee not found");
  }
  res.status(200).send(employee);
});