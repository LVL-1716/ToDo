import React, { useState } from 'react';
import './FormularioProduto.css';

const FormularioProduto = ({ onAdicionarProduto }) => {
  const [nome, setNome] = useState('');
  const [preco, setPreco] = useState('');
  const [descricao, setDescricao] = useState('');
  const [imagem, setImagem] = useState('');
  const [erros, setErros] = useState({});

  const validarFormulario = () => {
    const novosErros = {};

    if (!nome.trim()) {
      novosErros.nome = 'Nome do produto é obrigatório';
    }

    if (!preco || parseFloat(preco) <= 0) {
      novosErros.preco = 'Preço deve ser maior que zero';
    }

    if (!descricao.trim()) {
      novosErros.descricao = 'Descrição é obrigatória';
    }

    setErros(novosErros);
    return Object.keys(novosErros).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (validarFormulario()) {
      const novoProduto = {
        id: Date.now(),
        nome: nome.trim(),
        preco: parseFloat(preco),
        descricao: descricao.trim(),
        imagem: imagem.trim() || null
      };

      onAdicionarProduto(novoProduto);

      // Limpar formulário
      setNome('');
      setPreco('');
      setDescricao('');
      setImagem('');
      setErros({});
    }
  };

  return (
    <div className="formulario-container">
      <h2>Adicionar Novo Produto</h2>
      <form onSubmit={handleSubmit} className="formulario-produto">
        <div className="form-group">
          <label htmlFor="nome">Nome do Produto *</label>
          <input
            type="text"
            id="nome"
            value={nome}
            onChange={(e) => setNome(e.target.value)}
            className={erros.nome ? 'input-erro' : ''}
            placeholder="Digite o nome do produto"
          />
          {erros.nome && <span className="mensagem-erro">{erros.nome}</span>}
        </div>

        <div className="form-group">
          <label htmlFor="preco">Preço *</label>
          <input
            type="number"
            id="preco"
            value={preco}
            onChange={(e) => setPreco(e.target.value)}
            className={erros.preco ? 'input-erro' : ''}
            placeholder="0.00"
            step="0.01"
            min="0"
          />
          {erros.preco && <span className="mensagem-erro">{erros.preco}</span>}
        </div>

        <div className="form-group">
          <label htmlFor="descricao">Descrição *</label>
          <textarea
            id="descricao"
            value={descricao}
            onChange={(e) => setDescricao(e.target.value)}
            className={erros.descricao ? 'input-erro' : ''}
            placeholder="Descreva o produto"
            rows="4"
          />
          {erros.descricao && <span className="mensagem-erro">{erros.descricao}</span>}
        </div>

        <div className="form-group">
          <label htmlFor="imagem">URL da Imagem (opcional)</label>
          <input
            type="url"
            id="imagem"
            value={imagem}
            onChange={(e) => setImagem(e.target.value)}
            placeholder="https://exemplo.com/imagem.jpg"
          />
        </div>

        <button type="submit" className="btn-adicionar">
          Adicionar Produto
        </button>
      </form>
    </div>
  );
};

export default FormularioProduto;
