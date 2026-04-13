import db from "#db/client";

/** @returns the employee created according to the provided details */
export async function createEmployee({ name, birthday, salary }) {
  // TODO
  console.log("inserting:", name);
  const text = 'INSERT INTO employees(name, birthday, salary) VALUES($1, $2, $3) RETURNING *'
  const values = [name, birthday, salary]
  
  const res = await db.query(text, values)
  return res.rows[0]
}

// === Part 2 ===

/** @returns all employees */
export async function getEmployees() {
  // TODO
  console.log("get all employees");
  const text = 'SELECT * FROM EMPLOYEES';
  const res = await db.query(text)
  return res.rows;
}

/**
 * @returns the employee with the given id
 * @returns undefined if employee with the given id does not exist
 */
export async function getEmployee(id) {
  // TODO
  console.log("get single employee by id");  
  const text = 'SELECT * FROM EMPLOYEES WHERE EMPLOYEES.ID = $1';
  const values = [id];
  const res = await db.query(text, values);
  return res.rows[0];
}

/**
 * @returns the updated employee with the given id
 * @returns undefined if employee with the given id does not exist
 */
export async function updateEmployee({ id, name, birthday, salary }) {
  // TODO
  console.log("update single employee by id");  
  const text = 'UPDATE EMPLOYEES SET name = $1, birthday=$2, salary=$3 WHERE EMPLOYEES.ID = $4 RETURNING *';
  const values = [name, birthday, salary, id];
  const res = await db.query(text, values);
  return res.rows[0];
}

/**
 * @returns the deleted employee with the given id
 * @returns undefined if employee with the given id does not exist
 */
export async function deleteEmployee(id) {
  // TODO
  console.log("delete single employee by id");  
  const text = 'DELETE FROM EMPLOYEES WHERE EMPLOYEES.ID = $1 RETURNING *';
  const values = [id];
  const res = await db.query(text, values);
  return res.rows[0];
}
