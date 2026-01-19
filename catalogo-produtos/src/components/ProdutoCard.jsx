import "./ProdutoCard.css"

function ProdutoCard({ produto, onDelete, onEdit }) {
  return (
    <div className="produto-card">
      {produto.imagem && <img src={produto.imagem} alt={produto.nome} />}
      
      <h3>{produto.nome}</h3>
      <p className="descricao">{produto.descricao}</p>
      <p className="preco">R$ {produto.preco}</p>

      <div className="acoes">
        <button onClick={() => onEdit(produto)}>Editar</button>
        <button className="excluir" onClick={() => onDelete(produto.id)}>
          Excluir
        </button>
      </div>
    </div>
  )
}

export default ProdutoCard
