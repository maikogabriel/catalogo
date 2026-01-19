import { useEffect, useState } from "react"
import ProdutoCard from "../components/ProdutoCard"
import "./Catalogo.css"

function Catalogo() {
  const [produtos, setProdutos] = useState([])
  const [carregando, setCarregando] = useState(true)

  const [form, setForm] = useState({
    nome: "",
    preco: "",
    descricao: "",
    imagem: ""
  })

  // Simula carregamento de API
  useEffect(() => {
    setTimeout(() => {
      setProdutos([
      {
        id: 1,
        nome: "Camisa Estilosa",
        preco: "79.90",
        descricao: "Camisa de algodão premium",
        imagem: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab"
      },
      {
        id: 2,
        nome: "Tênis Urbano",
        preco: "199.90",
        descricao: "Confortável e moderno",
        imagem: "https://images.unsplash.com/photo-1542291026-7eec264c27ff"
      }
    ])

      setCarregando(false)
    }, 1500)
  }, [])

  // Controle do formulário
  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  function handleSubmit(e) {
  e.preventDefault()

  if (!form.nome || !form.preco || !form.descricao) {
    alert("Preencha todos os campos obrigatórios!")
    return
  }

  // Se já existe id → edição
  if (form.id) {
    const listaAtualizada = produtos.map(prod =>
      prod.id === form.id ? form : prod
    )
    setProdutos(listaAtualizada)
  } else {
    // Novo produto
    const novoProduto = { ...form, id: Date.now() }
    setProdutos([...produtos, novoProduto])
  }

  // Limpa formulário
  setForm({
    nome: "",
    preco: "",
    descricao: "",
    imagem: ""
  })
}


  function handleDelete(id) {
  const novaLista = produtos.filter(prod => prod.id !== id)
  setProdutos(novaLista)
}

function handleEdit(produto) {
  setForm(produto)
}


  return (
    <div className="catalogo">
      <h1>Catálogo de Produtos</h1>

      {/* Formulário */}
      <form className="form-produto" onSubmit={handleSubmit}>
        <input
          name="nome"
          placeholder="Nome do produto"
          value={form.nome}
          onChange={handleChange}
        />

        <input
          name="preco"
          placeholder="Preço"
          value={form.preco}
          onChange={handleChange}
        />

        <input
          name="imagem"
          placeholder="URL da imagem (opcional)"
          value={form.imagem}
          onChange={handleChange}
        />

        <textarea
          name="descricao"
          placeholder="Descrição"
          value={form.descricao}
          onChange={handleChange}
        />

        <button type="submit">Adicionar Produto</button>
      </form>

      {/* Listagem */}
      {carregando ? (
        <p>Carregando produtos...</p>
      ) : (
        <div className="lista-produtos">
  {produtos.map((produto) => (
    <ProdutoCard
      key={produto.id}
      produto={produto}
      onDelete={handleDelete}
      onEdit={handleEdit}
    />
  ))}
</div>

      )}
    </div>
  )
}

export default Catalogo
