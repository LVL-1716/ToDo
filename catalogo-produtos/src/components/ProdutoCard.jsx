import React from 'react';
import './ProdutoCard.css';

const ProdutoCard = ({ nome, preco, imagem, descricao }) => {
  return (
    <div className="produto-card">
      <div className="produto-imagem">
        {imagem ? (
          <img src={imagem} alt={nome} />
        ) : (
          <div className="sem-imagem">Sem imagem</div>
        )}
      </div>
      <div className="produto-info">
        <h3 className="produto-nome">{nome}</h3>
        <p className="produto-descricao">{descricao}</p>
        <p className="produto-preco">
          R$ {parseFloat(preco).toFixed(2)}
        </p>
      </div>
    </div>
  );
};

export default ProdutoCard;
