import pg from "pg";
const db = new pg.Client(process.env.DATABASE_URL);

// const db = new pg.Client({
//   user: "Evan",
//   password: "123Panda!@#",
//   host: "localhost",
//   port: 5432,
//   database: "fullstack_employees"
// })

export default db;
