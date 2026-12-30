import mysql from 'mysql2/promise';

export async function queryProjectDB({ query, values = [] }: { query: string; values?: any[] }) {
  const connection = await mysql.createConnection({
    host: '127.0.0.1',
    user: 'root',
    password: '',
    database: 'projectdb',
  });

  try {
    const [results] = await connection.execute(query, values);
    return results;
  } finally {
    await connection.end();
  }
}