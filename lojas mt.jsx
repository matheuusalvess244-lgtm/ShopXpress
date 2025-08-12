import React, { useState } from "react";

// LojaVenda — Single-file React component
// Requisitos: Tailwind CSS configurado no projeto (use create-react-app + Tailwind ou Next.js)
// Este componente demonstra: header, hero, grid de produtos, carrinho lateral, checkout simples

export default function LojaVenda() {
  // Produtos de exemplo — substitua pelos seus dados (API ou CMS)
  const sampleProducts = [
    {
      id: "p1",
      title: "Camiseta Básica",
      price: 59.9,
      description: "Camiseta 100% algodão — confortável e durável.",
      image: "https://picsum.photos/seed/camiseta/600/400",
      category: "Roupas",
    },
    {
      id: "p2",
      title: "Curso de React",
      price: 199.0,
      description: "Curso online com Projetos Práticos e certificado.",
      image: "https://picsum.photos/seed/curso/600/400",
      category: "Cursos",
    },
    {
      id: "p3",
      title: "Template de Site",
      price: 120.0,
      description: "Template responsivo para lojas e portfólios.",
      image: "https://picsum.photos/seed/template/600/400",
      category: "Serviços",
    },
    {
      id: "p4",
      title: "Casaco Unissex",
      price: 249.9,
      description: "Casaco leve, ideal para meia-estação.",
      image: "https://picsum.photos/seed/casaco/600/400",
      category: "Roupas",
    },
    {
      id: "p5",
      title: "Consultoria de Marketing",
      price: 499.0,
      description: "Sessão de estratégia online de 2 horas.",
      image: "https://picsum.photos/seed/consultoria/600/400",
      category: "Serviços",
    },
    {
      id: "p6",
      title: "Livro Digital: UX Prático",
      price: 39.0,
      description: "E-book com exercícios e estudos de caso.",
      image: "https://picsum.photos/seed/livro/600/400",
      category: "Cursos",
    },
  ];

  const [products] = useState(sampleProducts);
  const [cart, setCart] = useState([]); // {id, qty}
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("Todos");
  const [cartOpen, setCartOpen] = useState(false);
  const [checkoutOpen, setCheckoutOpen] = useState(false);
  const [orderPlaced, setOrderPlaced] = useState(false);

  // Adiciona produto ao carrinho
  function addToCart(productId) {
    setCart((prev) => {
      const found = prev.find((p) => p.id === productId);
      if (found) return prev.map((p) => (p.id === productId ? { ...p, qty: p.qty + 1 } : p));
      return [...prev, { id: productId, qty: 1 }];
    });
    setCartOpen(true);
  }

  function removeFromCart(productId) {
    setCart((prev) => prev.filter((p) => p.id !== productId));
  }

  function changeQty(productId, qty) {
    if (qty <= 0) return removeFromCart(productId);
    setCart((prev) => prev.map((p) => (p.id === productId ? { ...p, qty } : p)));
  }

  function getProduct(id) {
    return products.find((p) => p.id === id);
  }

  function cartTotal() {
    return cart.reduce((sum, item) => sum + getProduct(item.id).price * item.qty, 0);
  }

  function handleCheckout() {
    // Simulação simples de checkout — aqui você conectaria Stripe, PagSeguro, etc.
    setOrderPlaced(true);
    setCheckoutOpen(false);
    setCart([]);
  }

  // Filtros
  const categories = ["Todos", ...Array.from(new Set(products.map((p) => p.category)))];

  const visibleProducts = products.filter((p) => {
    const matchesQuery = p.title.toLowerCase().includes(query.toLowerCase()) || p.description.toLowerCase().includes(query.toLowerCase());
    const matchesCategory = category === "Todos" || p.category === category;
    return matchesQuery && matchesCategory;
  });

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      {/* Header */}
      <header className="bg-white shadow sticky top-0 z-40">
        <div className="max-w-6xl mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="text-2xl font-extrabold text-teal-600">LojaVenda</div>
            <nav className="hidden md:flex gap-3 text-sm text-slate-600">
              <button className="hover:underline">Home</button>
              <button className="hover:underline">Produtos</button>
              <button className="hover:underline">Sobre</button>
            </nav>
          </div>

          <div className="flex items-center gap-3">
            <div className="hidden sm:block">
              <input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Buscar produtos..."
                className="px-3 py-2 rounded-md border border-slate-200 bg-white text-sm shadow-sm"
              />
            </div>

            <select value={category} onChange={(e) => setCategory(e.target.value)} className="hidden sm:block px-3 py-2 rounded-md border border-slate-200 bg-white text-sm">
              {categories.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>

            <button onClick={() => setCartOpen((s) => !s)} className="relative p-2 rounded-md hover:bg-slate-100">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2 8m5-8v8m6-8v8m1-13h2" />
              </svg>
              {cart.length > 0 && <span className="absolute -top-1 -right-1 bg-rose-500 text-white rounded-full text-xs px-2">{cart.reduce((s, i) => s + i.qty, 0)}</span>}
            </button>
          </div>
        </div>
      </header>

      {/* Hero */}
      <main className="max-w-6xl mx-auto px-4 py-8">
        <section className="grid md:grid-cols-2 gap-8 items-center mb-8">
          <div>
            <h1 className="text-4xl font-extrabold leading-tight">Venda online com estilo e velocidade</h1>
            <p className="text-slate-600 mt-4">Loja pronta para vender roupas, cursos, serviços e downloads digitais. Personalize produtos, integre meios de pagamento e comece a faturar.</p>
            <div className="mt-6 flex gap-3">
              <button className="px-5 py-3 bg-teal-600 text-white rounded-md shadow">Criar conta</button>
              <button onClick={() => window.scrollTo({ top: 800, behavior: 'smooth' })} className="px-5 py-3 border border-slate-200 rounded-md">Ver produtos</button>
            </div>
          </div>

          <div className="rounded-2xl overflow-hidden shadow-lg">
            <img src="https://picsum.photos/seed/hero/1000/700" alt="Hero" className="w-full h-64 object-cover" />
          </div>
        </section>

        {/* Produtos */}
        <section>
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-2xl font-bold">Produtos</h2>
            <div className="text-sm text-slate-500">Mostrando {visibleProducts.length} produto(s)</div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {visibleProducts.map((p) => (
              <article key={p.id} className="bg-white rounded-xl shadow-sm overflow-hidden">
                <img src={p.image} alt={p.title} className="w-full h-44 object-cover" />
                <div className="p-4">
                  <h3 className="font-semibold text-lg">{p.title}</h3>
                  <p className="text-sm text-slate-500 mt-1">{p.description}</p>
                  <div className="mt-4 flex items-center justify-between">
                    <div className="text-xl font-bold">R$ {p.price.toFixed(2).replace('.',',')}</div>
                    <div className="flex gap-2">
                      <button onClick={() => addToCart(p.id)} className="px-3 py-2 rounded-md bg-teal-600 text-white text-sm">Adicionar</button>
                      <button onClick={() => alert('Página do produto (exemplo)') } className="px-3 py-2 rounded-md border text-sm">Ver</button>
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* Footer */}
        <footer className="mt-12 py-8 text-sm text-slate-600">
          <div className="border-t pt-6 flex flex-col md:flex-row justify-between items-center">
            <div>© {new Date().getFullYear()} LojaVenda. Todos os direitos reservados.</div>
            <div className="mt-3 md:mt-0">Contato: contato@lojavenda.exemplo</div>
          </div>
        </footer>
      </main>

      {/* Carrinho lateral */}
      <aside className={`fixed right-0 top-0 h-full w-full sm:w-96 bg-white shadow-xl transform ${cartOpen ? 'translate-x-0' : 'translate-x-full'} transition-transform duration-300 z-50`}>
        <div className="p-4 flex items-center justify-between border-b">
          <h3 className="text-lg font-semibold">Seu Carrinho</h3>
          <div className="flex items-center gap-2">
            {cart.length > 0 && <div className="text-sm text-slate-500">{cart.reduce((s, i) => s + i.qty, 0)} item(s)</div>}
            <button onClick={() => setCartOpen(false)} className="p-2 rounded-md hover:bg-slate-100">
              Fechar
            </button>
          </div>
        </div>

        <div className="p-4 overflow-y-auto h-[calc(100vh-220px)]">
          {cart.length === 0 ? (
            <div className="text-slate-500">Seu carrinho está vazio. Adicione produtos para começar.</div>
          ) : (
            cart.map((item) => {
              const prod = getProduct(item.id);
              return (
                <div key={item.id} className="flex items-center gap-3 mb-4">
                  <img src={prod.image} alt={prod.title} className="w-16 h-12 object-cover rounded" />
                  <div className="flex-1">
                    <div className="font-medium">{prod.title}</div>
                    <div className="text-sm text-slate-500">R$ {prod.price.toFixed(2).replace('.',',')}</div>
                    <div className="mt-2 flex items-center gap-2">
                      <input type="number" value={item.qty} onChange={(e) => changeQty(item.id, Number(e.target.value))} min={1} className="w-20 px-2 py-1 border rounded text-sm" />
                      <button onClick={() => removeFromCart(item.id)} className="text-sm text-rose-600">Remover</button>
                    </div>
                  </div>
                </div>
              );
            })
          )}
        </div>

        <div className="p-4 border-t">
          <div className="flex items-center justify-between mb-3">
            <div className="text-sm text-slate-600">Subtotal</div>
            <div className="font-semibold">R$ {cartTotal().toFixed(2).replace('.',',')}</div>
          </div>
          <button disabled={cart.length===0} onClick={() => setCheckoutOpen(true)} className={`w-full py-3 rounded-md text-white ${cart.length===0 ? 'bg-slate-300' : 'bg-teal-600'}`}>
            Finalizar compra
          </button>
        </div>
      </aside>

      {/* Modal de checkout (simples) */}
      {checkoutOpen && (
        <div className="fixed inset-0 bg-black/40 z-50 flex items-center justify-center">
          <div className="bg-white rounded-xl w-full max-w-md p-6">
            <h3 className="text-lg font-semibold mb-2">Finalizar compra</h3>
            <p className="text-sm text-slate-600 mb-4">Este é um exemplo de fluxo. Integre Stripe / PagSeguro / MercadoPago para pagamentos reais.</p>

            <div className="space-y-3">
              <input placeholder="Nome completo" className="w-full px-3 py-2 border rounded" />
              <input placeholder="E-mail" className="w-full px-3 py-2 border rounded" />
              <input placeholder="Endereço" className="w-full px-3 py-2 border rounded" />
            </div>

            <div className="mt-6 flex gap-3 justify-end">
              <button onClick={() => setCheckoutOpen(false)} className="px-4 py-2 rounded-md border">Cancelar</button>
              <button onClick={handleCheckout} className="px-4 py-2 rounded-md bg-teal-600 text-white">Pagar (Simular)</button>
            </div>
          </div>
        </div>
      )}

      {/* Confirmação de pedido */}
      {orderPlaced && (
        <div className="fixed bottom-6 right-6 bg-emerald-600 text-white px-4 py-3 rounded-lg shadow-lg z-50">
          Pedido confirmado! Obrigado pela compra.
          <button onClick={() => setOrderPlaced(false)} className="ml-3 underline">Fechar</button>
        </div>
      )}
    </div>
  );
}
