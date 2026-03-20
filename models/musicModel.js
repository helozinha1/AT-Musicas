const pool = require('../db');

exports.findAll = async () => {
    const text = `SELECT id, nome, cantor, ano_lancamento, url 
    FROM musicas ORDER BY id`;
    const result = await pool.query(text);
    return result.rows;
}

exports.create = async (nome, cantor, ano_lancamento, url) => {
    const text = `INSERT INTO musicas (nome, cantor, ano_lancamento, url) 
    VALUES ($1, $2, $3, $4) RETURNING *`;
    const values = [nome, cantor, ano_lancamento, url];
    const result = await pool.query(text, values);
    return result.rows[0];
}

exports.update = async (id, nome, cantor, ano_lancamento, url) => {
const text = `UPDATE musicas SET nome = $1, cantor = $2, ano_lancamento = $3, url = $4
WHERE id = $5 RETURNING *`;
    const values = [nome, cantor, ano_lancamento, url, id];
    const result = await pool.query(text, values);
    return result.rows[0];
}

exports.delete = async (id) => {
    const text = `DELETE FROM musicas WHERE id = $1 RETURNING *`;
    const values = [id];
    const result = await pool.query(text, values);
    return result.rows[0];
}