// importações de bibliotecas e configurações básicas
const http = require("http");
const porta = 3000;
const express = require("express"); // Linha adicionada
const morgan = require("morgan");
const app = express(); // Linha adicionada
app.use(morgan("dev"));

// Criação do servidor
app.get("/", (req, res) => {
  res.send("rota inicial");
});
app.get("/sp", (req, res) => {
  res.send("Bem-Vindo(a)  a capital de (sp) Sao Paulo😊🌆");
});
app.get("/rj", (req, res) => {
  res.send("Bem-Vindo(a) a capital de (rj) Rio de Janeiro✝️");
});
app.get("/ba", (req, res) => {
  res.send("Bem-Vindo(a) a capital de (ba) Salvador☺️");
});
app.get("/mg", (req, res) => {
  res.send("Bem-Vindo(a) a capital de (mg) Belo Horizonte🍞🧀");
});
app.use((req, res) => {
  res.status(404).send("Página não encontrada!");
});
// Coloca o servidor no ar
app.listen(porta, () => {
  console.log("Servidor rodando");
  console.log("Endereco: http://localhost:" + porta);
});