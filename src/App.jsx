import { useMemo, useState } from "react";

const initialOrders = [
  {
    id: "PED-1001",
    date: "2026-05-02",
    time: "12:10",
    status: "Entregado",
    amount: 58,
    product: "Pizza Familiar",
    courier: "Luis Rojas",
    address: "Av. Primavera 245",
    eta: "12:45",
    payment: "Tarjeta",
    customer: "Ana Torres",
    notes: "Sin aceitunas",
  },
  {
    id: "PED-1002",
    date: "2026-05-03",
    time: "13:20",
    status: "Cancelado",
    amount: 32,
    product: "Hamburguesa Doble",
    courier: "María Peña",
    address: "Jr. Los Olivos 551",
    eta: "—",
    payment: "Efectivo",
    customer: "Carlos Vega",
    notes: "Cliente canceló antes del despacho",
  },
  {
    id: "PED-1003",
    date: "2026-05-04",
    time: "19:05",
    status: "En proceso",
    amount: 41,
    product: "Ensalada César",
    courier: "Luis Rojas",
    address: "Calle Norte 102",
    eta: "19:40",
    payment: "Yape",
    customer: "Lucía Ramos",
    notes: "Agregar cubiertos",
  },
  {
    id: "PED-1004",
    date: "2026-05-06",
    time: "20:15",
    status: "Entregado",
    amount: 76,
    product: "Combo Sushi",
    courier: "Jorge Díaz",
    address: "Av. Central 900",
    eta: "20:50",
    payment: "Tarjeta",
    customer: "Diego León",
    notes: "Portería principal",
  },
  {
    id: "PED-1005",
    date: "2026-05-08",
    time: "11:50",
    status: "Entregado",
    amount: 27,
    product: "Tacos x3",
    courier: "María Peña",
    address: "Psj. Lima 77",
    eta: "12:20",
    payment: "Efectivo",
    customer: "Sofía Vidal",
    notes: "Sin picante",
  },
  {
    id: "PED-1006",
    date: "2026-05-09",
    time: "14:10",
    status: "Cancelado",
    amount: 64,
    product: "Pasta Alfredo",
    courier: "Jorge Díaz",
    address: "Av. Sur 321",
    eta: "—",
    payment: "Tarjeta",
    customer: "Pedro Salas",
    notes: "Stock insuficiente",
  },
  {
    id: "PED-1007",
    date: "2026-05-10",
    time: "18:35",
    status: "Entregado",
    amount: 95,
    product: "Parrilla Mixta",
    courier: "Luis Rojas",
    address: "Calle 8 Mz B",
    eta: "19:20",
    payment: "Tarjeta",
    customer: "Fernanda Cruz",
    notes: "Llamar al llegar",
  },
  {
    id: "PED-1008",
    date: "2026-05-12",
    time: "09:25",
    status: "En proceso",
    amount: 22,
    product: "Café + Sandwich",
    courier: "María Peña",
    address: "Av. San Martín 456",
    eta: "09:50",
    payment: "Yape",
    customer: "Iván Paredes",
    notes: "Entrega rápida",
  },
  {
    id: "PED-1009",
    date: "2026-05-15",
    time: "16:40",
    status: "Entregado",
    amount: 49,
    product: "Pollo Broaster",
    courier: "Jorge Díaz",
    address: "Jr. Sol 123",
    eta: "17:10",
    payment: "Efectivo",
    customer: "Mónica Ruiz",
    notes: "Piso 3",
  },
  {
    id: "PED-1010",
    date: "2026-05-18",
    time: "21:00",
    status: "Entregado",
    amount: 88,
    product: "Pizza Familiar",
    courier: "Luis Rojas",
    address: "Av. Palmeras 808",
    eta: "21:35",
    payment: "Tarjeta",
    customer: "Ricardo Núñez",
    notes: "Tocar timbre 2 veces",
  },
  {
    id: "PED-1011",
    date: "2026-05-19",
    time: "10:15",
    status: "En proceso",
    amount: 35,
    product: "Wrap de Pollo",
    courier: "María Peña",
    address: "Av. Grau 118",
    eta: "10:45",
    payment: "Yape",
    customer: "Valeria Soto",
    notes: "Agregar salsa aparte",
  },
  {
    id: "PED-1012",
    date: "2026-05-19",
    time: "13:05",
    status: "Entregado",
    amount: 54,
    product: "Lasagna Clásica",
    courier: "Jorge Díaz",
    address: "Calle Comercio 410",
    eta: "13:40",
    payment: "Tarjeta",
    customer: "Javier Molina",
    notes: "Recepción en oficina",
  },
  {
    id: "PED-1013",
    date: "2026-05-20",
    time: "15:30",
    status: "Cancelado",
    amount: 29,
    product: "Crema de Tomate",
    courier: "Luis Rojas",
    address: "Psj. Miraflores 24",
    eta: "—",
    payment: "Efectivo",
    customer: "Nadia Campos",
    notes: "Error en dirección",
  },
  {
    id: "PED-1014",
    date: "2026-05-21",
    time: "12:45",
    status: "Entregado",
    amount: 61,
    product: "Ramen Especial",
    courier: "Jorge Díaz",
    address: "Av. Arequipa 620",
    eta: "13:20",
    payment: "Tarjeta",
    customer: "Hugo Medina",
    notes: "No incluir cebolla",
  },
  {
    id: "PED-1015",
    date: "2026-05-22",
    time: "18:10",
    status: "En proceso",
    amount: 47,
    product: "Alitas BBQ",
    courier: "María Peña",
    address: "Jr. Los Pinos 332",
    eta: "18:45",
    payment: "Yape",
    customer: "Camila Reyes",
    notes: "Llamar antes de subir",
  },
  {
    id: "PED-1016",
    date: "2026-05-23",
    time: "20:05",
    status: "Entregado",
    amount: 72,
    product: "Paella Mixta",
    courier: "Luis Rojas",
    address: "Av. Marina 905",
    eta: "20:50",
    payment: "Tarjeta",
    customer: "Gabriela Peña",
    notes: "Entregar en lobby",
  },
  {
    id: "PED-1017",
    date: "2026-05-24",
    time: "09:40",
    status: "Entregado",
    amount: 18,
    product: "Jugo + Croissant",
    courier: "María Peña",
    address: "Calle Roma 51",
    eta: "10:00",
    payment: "Efectivo",
    customer: "Daniel Vera",
    notes: "Sin azúcar",
  },
  {
    id: "PED-1018",
    date: "2026-05-25",
    time: "14:55",
    status: "Cancelado",
    amount: 83,
    product: "Tabla Marina",
    courier: "Jorge Díaz",
    address: "Av. Pacífico 760",
    eta: "—",
    payment: "Tarjeta",
    customer: "Paola Benites",
    notes: "Demora en confirmación de pago",
  },
  {
    id: "PED-1019",
    date: "2026-05-26",
    time: "17:25",
    status: "Entregado",
    amount: 66,
    product: "Risotto de Hongos",
    courier: "Luis Rojas",
    address: "Av. Libertad 147",
    eta: "18:00",
    payment: "Yape",
    customer: "Elena Ponce",
    notes: "Usar portón lateral",
  },
  {
    id: "PED-1020",
    date: "2026-05-27",
    time: "19:50",
    status: "En proceso",
    amount: 91,
    product: "Combo Familiar Burger",
    courier: "Jorge Díaz",
    address: "Jr. Las Flores 608",
    eta: "20:30",
    payment: "Tarjeta",
    customer: "Mauricio Cárdenas",
    notes: "Enviar servilletas extra",
  },
];

const defaultFilters = {
  from: "",
  to: "",
  minAmount: "",
  maxAmount: "",
  status: "",
  orderId: "",
  product: "",
};

function App() {
  const [filters, setFilters] = useState(defaultFilters);
  const [draftFilters, setDraftFilters] = useState(defaultFilters);
  const [selectedOrder, setSelectedOrder] = useState(null);
  const [showFilters, setShowFilters] = useState(true);
  const [showSaveModal, setShowSaveModal] = useState(false);
  const [favoriteName, setFavoriteName] = useState("");
  const [favorites, setFavorites] = useState([
    {
      name: "Entregados mayo",
      filters: {
        from: "2026-05-01",
        to: "2026-05-31",
        minAmount: "",
        maxAmount: "",
        status: "Entregado",
        orderId: "",
        product: "",
      },
    },
  ]);
  const [saveError, setSaveError] = useState("");
  const [toast, setToast] = useState("");
  const [sortBy, setSortBy] = useState("date-desc");

  const dateError =
    draftFilters.from &&
    draftFilters.to &&
    new Date(draftFilters.to) < new Date(draftFilters.from)
      ? "La fecha final debe ser posterior a la fecha inicial."
      : "";

  const filteredOrders = useMemo(() => {
    let result = [...initialOrders];

    if (filters.from) {
      result = result.filter((o) => o.date >= filters.from);
    }
    if (filters.to) {
      result = result.filter((o) => o.date <= filters.to);
    }
    if (filters.minAmount !== "") {
      result = result.filter((o) => o.amount >= Number(filters.minAmount));
    }
    if (filters.maxAmount !== "") {
      result = result.filter((o) => o.amount <= Number(filters.maxAmount));
    }
    if (filters.status) {
      result = result.filter((o) => o.status === filters.status);
    }
    if (filters.orderId) {
      result = result.filter((o) =>
        o.id.toLowerCase().includes(filters.orderId.toLowerCase())
      );
    }
    if (filters.product) {
      result = result.filter((o) =>
        o.product.toLowerCase().includes(filters.product.toLowerCase())
      );
    }

    result.sort((a, b) => {
      switch (sortBy) {
        case "date-asc":
          return a.date.localeCompare(b.date);
        case "amount-asc":
          return a.amount - b.amount;
        case "amount-desc":
          return b.amount - a.amount;
        case "status":
          return a.status.localeCompare(b.status);
        case "date-desc":
        default:
          return b.date.localeCompare(a.date);
      }
    });

    return result;
  }, [filters, sortBy]);

  const totalSales = filteredOrders
    .filter((o) => o.status === "Entregado")
    .reduce((acc, curr) => acc + curr.amount, 0);

  const activeChips = [
    filters.from && `Desde: ${filters.from}`,
    filters.to && `Hasta: ${filters.to}`,
    filters.minAmount && `Mín: $${filters.minAmount}`,
    filters.maxAmount && `Máx: $${filters.maxAmount}`,
    filters.status && `Estado: ${filters.status}`,
    filters.orderId && `Pedido: ${filters.orderId}`,
    filters.product && `Producto: ${filters.product}`,
  ].filter(Boolean);

  const applyFilters = () => {
    if (dateError) return;
    setFilters(draftFilters);
    setSelectedOrder(null);
  };

  const clearFilters = () => {
    setDraftFilters(defaultFilters);
    setFilters(defaultFilters);
    setSelectedOrder(null);
  };

  const openSaveModal = () => {
    setFavoriteName("");
    setSaveError("");
    setShowSaveModal(true);
  };

  const saveFavorite = () => {
    if (!favoriteName.trim()) {
      setSaveError("Asigna un nombre a tu filtro favorito.");
      return;
    }

    setFavorites((prev) => [
      ...prev,
      { name: favoriteName.trim(), filters: { ...filters } },
    ]);
    setShowSaveModal(false);
    setToast("Filtro guardado correctamente.");
    setTimeout(() => setToast(""), 2500);
  };

  const loadFavorite = (fav) => {
    setDraftFilters(fav.filters);
    setFilters(fav.filters);
    setSelectedOrder(null);
    setToast(`Filtro "${fav.name}" aplicado.`);
    setTimeout(() => setToast(""), 2500);
  };

  const removeFavorite = (favoriteNameToRemove) => {
    setFavorites((prev) => prev.filter((fav) => fav.name !== favoriteNameToRemove));
    setToast(`Filtro "${favoriteNameToRemove}" eliminado.`);
    setTimeout(() => setToast(""), 2500);
  };

  return (
    <div className="app-shell">
      <aside className="sidebar">
        <div>
          <p className="eyebrow">Proyecto UI/UX</p>
          <h1>Dashboard de pedidos</h1>
          <p className="muted">
            Flujo de búsqueda avanzada para supervisor de restaurante.
          </p>
        </div>

        <div className="side-card">
          <h3>Filtros guardados</h3>
          {favorites.length > 0 ? (
            favorites.map((fav, index) => (
              <div key={`${fav.name}-${index}`} className="favorite-item">
                <button className="favorite-btn" onClick={() => loadFavorite(fav)}>
                  {fav.name}
                </button>
                <button
                  className="favorite-remove-btn"
                  onClick={() => removeFavorite(fav.name)}
                  aria-label={`Eliminar filtro ${fav.name}`}
                  title="Eliminar filtro guardado"
                >
                  <span aria-hidden="true">×</span>
                </button>
              </div>
            ))
          ) : (
            <p className="muted">No hay filtros guardados.</p>
          )}
        </div>

        <div className="side-card">
          <h3>Resumen</h3>
          <div className="metric">
            <span>Pedidos encontrados</span>
            <strong>{filteredOrders.length}</strong>
          </div>
          <div className="metric">
            <span>Ingresos ventas</span>
            <strong>${totalSales}</strong>
          </div>
        </div>
      </aside>

      <main className="main-content">
        <header className="topbar">
          <div>
            <h2>Historial de pedidos</h2>
            <p className="muted">
              Consulta pedidos históricos por fecha, monto, estado, ID y producto.
            </p>
          </div>

          <div className="topbar-actions">
            <button
              className="btn btn-secondary"
              onClick={() => setShowFilters((prev) => !prev)}
            >
              {showFilters ? "Ocultar filtros" : "Mostrar filtros"}
            </button>
            <button className="btn btn-primary" onClick={openSaveModal}>
              Guardar filtro
            </button>
          </div>
        </header>

        <section className="content-grid">
          {showFilters && (
            <section className="panel">
              <div className="panel-header">
                <h3>Filtros avanzados</h3>
                <button className="text-btn" onClick={clearFilters}>
                  Limpiar
                </button>
              </div>

              <div className="form-grid">
                <div className="field">
                  <label>Desde</label>
                  <input
                    type="date"
                    value={draftFilters.from}
                    onChange={(e) =>
                      setDraftFilters((prev) => ({ ...prev, from: e.target.value }))
                    }
                  />
                </div>

                <div className="field">
                  <label>Hasta</label>
                  <input
                    type="date"
                    value={draftFilters.to}
                    onChange={(e) =>
                      setDraftFilters((prev) => ({ ...prev, to: e.target.value }))
                    }
                  />
                  {dateError && <span className="error-text">{dateError}</span>}
                </div>

                <div className="field">
                  <label>Monto mínimo</label>
                  <input
                    type="number"
                    placeholder="0"
                    value={draftFilters.minAmount}
                    onChange={(e) =>
                      setDraftFilters((prev) => ({
                        ...prev,
                        minAmount: e.target.value,
                      }))
                    }
                  />
                </div>

                <div className="field">
                  <label>Monto máximo</label>
                  <input
                    type="number"
                    placeholder="100"
                    value={draftFilters.maxAmount}
                    onChange={(e) =>
                      setDraftFilters((prev) => ({
                        ...prev,
                        maxAmount: e.target.value,
                      }))
                    }
                  />
                </div>

                <div className="field">
                  <label>Estado</label>
                  <select
                    value={draftFilters.status}
                    onChange={(e) =>
                      setDraftFilters((prev) => ({ ...prev, status: e.target.value }))
                    }
                  >
                    <option value="">Todos</option>
                    <option value="Entregado">Entregado</option>
                    <option value="En proceso">En proceso</option>
                    <option value="Cancelado">Cancelado</option>
                  </select>
                </div>

                <div className="field">
                  <label>Producto</label>
                  <input
                    type="text"
                    placeholder="Ej. Pizza"
                    value={draftFilters.product}
                    onChange={(e) =>
                      setDraftFilters((prev) => ({ ...prev, product: e.target.value }))
                    }
                  />
                </div>

                <div className="field field-span-2">
                  <label>ID de pedido</label>
                  <input
                    type="text"
                    placeholder="Ej. PED-1012"
                    value={draftFilters.orderId}
                    onChange={(e) =>
                      setDraftFilters((prev) => ({ ...prev, orderId: e.target.value }))
                    }
                  />
                </div>
              </div>

              <button
                className="btn btn-primary btn-block"
                disabled={Boolean(dateError)}
                onClick={applyFilters}
              >
                Aplicar filtros
              </button>
            </section>
          )}

          <section className="panel stretch">
            <div className="results-header">
              <div>
                <h3>Resultados</h3>
                <p className="muted">{filteredOrders.length} resultados encontrados</p>
              </div>

              <div className="field small-field">
                <label>Ordenar por</label>
                <select value={sortBy} onChange={(e) => setSortBy(e.target.value)}>
                  <option value="date-desc">Fecha más reciente</option>
                  <option value="date-asc">Fecha más antigua</option>
                  <option value="amount-desc">Monto mayor</option>
                  <option value="amount-asc">Monto menor</option>
                  <option value="status">Estado</option>
                </select>
              </div>
            </div>

            <div className="chips">
              {activeChips.length > 0 ? (
                activeChips.map((chip) => (
                  <span className="chip" key={chip}>
                    {chip}
                  </span>
                ))
              ) : (
                <span className="muted">Sin filtros activos</span>
              )}
            </div>

            {filteredOrders.length === 0 ? (
              <div className="empty-state">
                <h3>No se encontraron pedidos</h3>
                <p className="muted">
                  Prueba ajustando o eliminando algunos filtros para continuar.
                </p>
                <div className="empty-actions">
                  <button className="btn btn-secondary" onClick={clearFilters}>
                    Limpiar filtros
                  </button>
                  <button className="btn btn-primary" onClick={() => setShowFilters(true)}>
                    Editar filtros
                  </button>
                </div>
              </div>
            ) : (
              <div className="table-wrap">
                <table>
                  <thead>
                    <tr>
                      <th>ID</th>
                      <th>Fecha</th>
                      <th>Estado</th>
                      <th>Monto</th>
                      <th>Producto</th>
                      <th>Repartidor</th>
                      <th></th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredOrders.map((order) => (
                      <tr key={order.id}>
                        <td>{order.id}</td>
                        <td>
                          {order.date} <span className="muted-inline">{order.time}</span>
                        </td>
                        <td>
                          <span className={`badge ${getBadgeClass(order.status)}`}>
                            {order.status}
                          </span>
                        </td>
                        <td>${order.amount}</td>
                        <td>{order.product}</td>
                        <td>{order.courier}</td>
                        <td>
                          <button
                            className="text-btn"
                            onClick={() => setSelectedOrder(order)}
                          >
                            Ver detalle
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </section>
        </section>

        {selectedOrder && (
          <section className="panel detail-panel">
            <div className="panel-header">
              <h3>Detalle del pedido</h3>
              <button className="text-btn" onClick={() => setSelectedOrder(null)}>
                Cerrar
              </button>
            </div>

            <div className="detail-grid">
              <DetailItem label="ID" value={selectedOrder.id} />
              <DetailItem label="Fecha" value={`${selectedOrder.date} ${selectedOrder.time}`} />
              <DetailItem label="Estado" value={selectedOrder.status} />
              <DetailItem label="Monto total" value={`$${selectedOrder.amount}`} />
              <DetailItem label="Producto" value={selectedOrder.product} />
              <DetailItem label="Repartidor" value={selectedOrder.courier} />
              <DetailItem label="Dirección" value={selectedOrder.address} />
              <DetailItem label="Tiempo estimado" value={selectedOrder.eta} />
              <DetailItem label="Cliente" value={selectedOrder.customer} />
              <DetailItem label="Método de pago" value={selectedOrder.payment} />
            </div>

            <div className="notes-box">
              <span className="detail-label">Notas / observaciones</span>
              <p>{selectedOrder.notes}</p>
            </div>
          </section>
        )}
      </main>

      {showSaveModal && (
        <div className="modal-backdrop" onClick={() => setShowSaveModal(false)}>
          <div className="modal" onClick={(e) => e.stopPropagation()}>
            <h3>Guardar filtro</h3>
            <p className="muted">
              Guarda la combinación actual para reutilizarla después.
            </p>

            <div className="field">
              <label>Nombre del filtro</label>
              <input
                type="text"
                placeholder="Ej. Entregados primera quincena"
                value={favoriteName}
                onChange={(e) => {
                  setFavoriteName(e.target.value);
                  setSaveError("");
                }}
              />
              {saveError && <span className="error-text">{saveError}</span>}
            </div>

            <div className="chips modal-chips">
              {activeChips.length > 0 ? (
                activeChips.map((chip) => (
                  <span className="chip" key={chip}>
                    {chip}
                  </span>
                ))
              ) : (
                <span className="muted">No hay filtros activos para guardar.</span>
              )}
            </div>

            <div className="modal-actions">
              <button className="btn btn-secondary" onClick={() => setShowSaveModal(false)}>
                Cancelar
              </button>
              <button className="btn btn-primary" onClick={saveFavorite}>
                Guardar
              </button>
            </div>
          </div>
        </div>
      )}

      {toast && <div className="toast">{toast}</div>}
    </div>
  );
}

function DetailItem({ label, value }) {
  return (
    <div className="detail-item">
      <span className="detail-label">{label}</span>
      <strong>{value}</strong>
    </div>
  );
}

function getBadgeClass(status) {
  if (status === "Entregado") return "badge-success";
  if (status === "Cancelado") return "badge-danger";
  return "badge-warning";
}

export default App;