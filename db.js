const mongoose = require('mongoose');

mongoose.connect('mongodb://127.0.0.1:27017/db.js')
  .catch((erro) => console.error('Erro ao conectar ao MongoDB:', erro));

module.exports = mongoose;