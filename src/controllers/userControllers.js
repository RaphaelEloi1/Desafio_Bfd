const db = require("../conexao_db/db");

exports.createUser = (req, res) => {
  const { nome, email, idade } = req.body;

  const sql = "INSERT INTO users (nome, email, idade) VALUES (?, ?, ?)";

  db.query(sql, [nome, email, idade], (err, result) => {
    if (err) return res.status(500).json(err);

    res.status(201).json({
      message: "Usuário criado com sucesso!",
      userId: result.insertId,
    });
  });
};

exports.getUsers = (req, res) => {
  const { id } = req.params;

  db.query("SELECT * FROM users WHERE id = ?", [id], (err, results) => {
    if (err) return res.status(500).json(err);

    if (results.length === 0) {
      return res.status(404).json({ message: "Usuário não encontrado" });
    }
    res.json(results[0]);
  });
};

exports.updateUser = (req, res) => {
  const { id } = req.params;
  const { nome, email, idade } = req.body;

  
  const sql = "UPDATE users SET nome = ?, email = ?, idade = ? WHERE id = ?";

  db.query(sql, [nome, email, idade, id], (err, result) => {
    if (err) return res.status(500).json(err);
    res.json({ message: "Usuário atualizado com sucesso!" });
  });
};
exports.deleteUser = (req, res) => {
  const { id } = req.params;

  const sql = "DELETE FROM users WHERE id = ?";

  db.query(sql, [id], (err, result) => {
    if (err) return res.status(500).json(err);

    if (result.affectedRows === 0) {
      return res.status(404).json({ message: "Usuário não encontrado" });
    }

    res.json({ message: "Usuário deletado com sucesso!" });
  });
};
