import 'dotenv/config';
import db from "#db/client";
import { createEmployee } from './queries/employees.js'
await db.connect();
await seedEmployees();
await db.end();
console.log("🌱 Database seeded.");



async function seedEmployees() {
  await createEmployee({ name: 'name1', birthday:'2001-01-01', salary: 101 });
  await createEmployee({ name: 'John Smith', birthday:'1985-03-12', salary: 65000 });
  await createEmployee({ name: 'Emily Johnson', birthday:'1990-07-25', salary: 72000 });
  await createEmployee({ name: 'Michael Brown', birthday:'1982-11-03', salary: 80000 });
  await createEmployee({ name: 'Sarah Davis', birthday:'1995-01-18', salary: 58000 });
  await createEmployee({ name: 'David Wilson', birthday:'1988-09-09', salary: 75000 });
  await createEmployee({ name: 'Jessica Martinez', birthday:'1992-06-30', salary: 69000 });
  await createEmployee({ name: 'Chris Anderson', birthday:'1987-04-14', salary: 71000 });
  await createEmployee({ name: 'Ashley Thomas', birthday:'1993-12-22', salary: 64000 });
  await createEmployee({ name: 'Daniel Taylor', birthday:'1980-08-05', salary: 90000 });
  await createEmployee({ name: 'Amanda Moore', birthday:'1996-02-27', salary: 56000 });
  // TODO
}




