const API = "https://script.google.com/macros/s/AKfycbwGmxsghFQd0zQNuG_WIIboqMRa97Rwft3lm7gVPiyixQrSYvaiB4Dqho7rw5mP1NLb/exec"; // <-- TU URL

// =============================
// CARGAR PEDIDOS
// =============================
function cargarPedidos() {
  fetch(API)
    .then(res => res.json())
    .then(data => {
      const lista = document.getElementById("lista");
      lista.innerHTML = "";

      data
        .filter(p => p.eliminado !== "SI")
        .reverse()
        .forEach(p => {
          const div = document.createElement("div");

          div.className = "card " + (p.estado === "Entregado" ? "entregado" : "pendiente");

          div.innerHTML = `
            <h3>${p.cliente}</h3>
            <p>${p.producto} x ${p.cantidad}</p>
            <p>Total: ${p.total}</p>
            <p>Domicilio: ${p.valor_domicilio}</p>
            <p>${p.direccion} - ${p.complemento}</p>
            <p>${p.telefono}</p>
            <p>${p.observaciones}</p>

            <p>Estado: ${p.estado}</p>
            <p class="${p.pagado === "SI" ? "pagado" : "no-pagado"}">
              Pagado: ${p.pagado}
            </p>

            <button onclick="accion('${p.id}', 'entregado')">Entregado</button>
            <button onclick="accion('${p.id}', 'pagado')">Pagado</button>
            <button onclick="accion('${p.id}', 'eliminar')">Eliminar</button>
          `;

          lista.appendChild(div);
        });
    });
}

// =============================
// CREAR PEDIDO
// =============================
function crearPedido() {
  const data = {
    cliente: document.getElementById("cliente").value,
    producto: document.getElementById("producto").value,
    cantidad: document.getElementById("cantidad").value,
    total: document.getElementById("total").value,
    direccion: document.getElementById("direccion").value,
    complemento: document.getElementById("complemento").value,
    telefono: document.getElementById("telefono").value,
    valor_domicilio: document.getElementById("valor_domicilio").value,
    fecha_entrega: document.getElementById("fecha_entrega").value,
    observaciones: document.getElementById("observaciones").value
  };

  fetch(API, {
    method: "POST",
    body: JSON.stringify(data)
  })
    .then(res => res.json())
    .then(() => {
      alert("Pedido creado");
      cargarPedidos();
    });
}

// =============================
// ACCIONES
// =============================
function accion(id, accion) {
  fetch(API, {
    method: "POST",
    body: JSON.stringify({ id, accion })
  })
    .then(res => res.json())
    .then(() => {
      cargarPedidos();
    });
}

// =============================
// INIT
// =============================
cargarPedidos();