import React, { useState, useEffect } from 'react';
import ProdutoCard from '../components/ProdutoCard';
import FormularioProduto from '../components/FormularioProduto';
import './CatalogoProdutos.css';

const CatalogoProdutos = () => {
  const [produtos, setProdutos] = useState([]);
  const [carregando, setCarregando] = useState(true);

  // Dados mockados para simular uma API
  const produtosIniciais = [
    {
      id: 1,
      nome: 'Notebook Dell Inspiron',
      preco: 3499.99,
      descricao: 'Notebook com processador Intel Core i5, 8GB RAM, SSD 256GB',
      imagem: 'https://images.unsplash.com/photo-1588872657578-7efd1f1555ed?w=400&h=300&fit=crop'
    },
    {
      id: 2,
      nome: 'Mouse Logitech MX Master',
      preco: 399.90,
      descricao: 'Mouse ergonômico sem fio com precisão avançada',
      imagem: 'https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=400&h=300&fit=crop'
    },
    {
      id: 3,
      nome: 'Teclado Mecânico RGB',
      preco: 459.90,
      descricao: 'Teclado mecânico com iluminação RGB personalizável',
      imagem: 'https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=400&h=300&fit=crop'
    },
    {
      id: 4,
      nome: 'Monitor LG UltraWide 29"',
      preco: 1299.00,
      descricao: 'Monitor ultrawide Full HD com tecnologia IPS',
      imagem: 'https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?w=400&h=300&fit=crop'
    },
    {
      id: 5,
      nome: 'Headset Gamer HyperX',
      preco: 349.90,
      descricao: 'Headset com som surround 7.1 e microfone removível',
      imagem: 'https://images.unsplash.com/photo-1599669454699-248893623440?w=400&h=300&fit=crop'
    },
    {
      id: 6,
      nome: 'Webcam Logitech C920',
      preco: 459.00,
      descricao: 'Webcam Full HD 1080p com microfone estéreo',
      imagem: 'https://images.unsplash.com/photo-1593359677879-a4bb92f829d1?w=400&h=300&fit=crop'
    }
  ];

  // Simular carregamento de dados com useEffect
  useEffect(() => {
    const carregarProdutos = () => {
      setTimeout(() => {
        setProdutos(produtosIniciais);
        setCarregando(false);
      }, 2000); // Simula 2 segundos de carregamento
    };

    carregarProdutos();
  }, []); // Array vazio para executar apenas na montagem do componente

  const adicionarProduto = (novoProduto) => {
    setProdutos([novoProduto, ...produtos]);
  };

  return (
    <div className="catalogo-container">
      <header className="catalogo-header">
        <h1>Catálogo de Produtos</h1>
        <p>Explore nossa seleção de produtos tecnológicos</p>
      </header>

      <FormularioProduto onAdicionarProduto={adicionarProduto} />

      {carregando ? (
        <div className="loading-container">
          <div className="spinner"></div>
          <p className="loading-text">Carregando produtos...</p>
        </div>
      ) : (
        <>
          <div className="produtos-info">
            <h2>Produtos Disponíveis ({produtos.length})</h2>
          </div>
          <div className="produtos-grid">
            {produtos.map((produto) => (
              <ProdutoCard
                key={produto.id}
                nome={produto.nome}
                preco={produto.preco}
                imagem={produto.imagem}
                descricao={produto.descricao}
              />
            ))}
          </div>
        </>
      )}
    </div>
  );
};

export default CatalogoProdutos;
