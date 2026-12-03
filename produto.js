const database = require('./db');

const produtoSchema = new database.Schema({
    nome: {
        type: String,
        required: true
    },
    preco: {
        type: Number
    },
    descricao: String
}, {
    collection: 'produtos',
    toJSON: { virtuals: true }
});

const Produto = database.model('Produto', produtoSchema);


async function createProduto(nome, preco, descricao) {
    try {
        const produto = await Produto.create({
            nome: nome,
            preco: preco,
            descricao: descricao
        });
        console.log('Novo produto criado:', produto.toJSON());
    } catch (error) {
        console.error('Erro ao criar produto:', error);
    }
}   

async function consultarProduto() {
    try {
        const produtos = await Produto.find();
        console.log('Produtos encontrados:', produtos.map(produto => produto.toJSON()));
    } catch (error) {
        console.error('Erro ao consultar produtos:', error);
    }
}
async function consultarCodProdutos(id) {
    try {
        const produto = await Produto.findById(id);
        if (produto) {
            console.log('Produto encontrado:', produto.toJSON());
        } else {
            console.log('Produto não encontrado.');
        }
    } catch (error) {
        console.error('Erro ao consultar produtos:', error);
    }
}
async function atualizarProduto(id, Nome, Preco, Descricao) {   
    try {
        const produto = await Produto.findById(id);
        if (produto) {
            produto.nome = Nome;
            produto.preco = Preco;
            produto.descricao = Descricao;
            await produto.save();
            console.log('Produto atualizado:', produto.toJSON());
        } else {
            console.log('Produto não encontrado.');
        }
    } catch (error) {
        console.error('Erro ao atualizar produto:', error);
    }
}

async function deletarProduto(id) {
    try {
        const produto = await Produto.findById(id);
        if (produto) {
            await produto.deleteOne();
            console.log('Produto deletado com sucesso.');
        } else {
            console.log('Produto não encontrado.');
        }
    } catch (error) {
        console.error('Erro ao deletar produto:', error);
    }
}

module.exports = {
    Produto,
    createProduto,
    consultarProduto,
    consultarProdutos: consultarProduto,
    consultarCodProdutos,
    atualizarProduto,
    deletarProduto
};