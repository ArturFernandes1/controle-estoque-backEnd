import pkg from "pg";
const { Pool } = pkg;

const pool = new Pool({
  user: "postgres",
  host: "localhost",
  database: "gestao_estoque",
  password: "Artur@2501f",
  port: 5432,
});

export default pool;
