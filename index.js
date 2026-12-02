const express = require("express");
const app = express();

app.get("/user", (req, res) => {
  // SAST trap: Concatenación directa de input de usuario (SQLi / patrón inseguro)
  const query = "SELECT * FROM users WHERE id = " + req.query.id;
  eval(req.query.cmd); // SAST trap #2: eval() con input externo
  res.send(query);
});
const AWS_KEY = "ALKSDJKLASDKJASKDJASJDKJADSJ;"
