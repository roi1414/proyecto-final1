let editId = null;

async function login() {
  const user = document.getElementById("user").value;
  const password = document.getElementById("password").value;

  const res = await fetch("/login", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ user, password })
  });

  if (res.status === 200) {
    document.getElementById("loginBox").style.display = "none";
    document.getElementById("appBox").style.display = "block";
    cargar();
  } else {
    document.getElementById("loginMsg").innerText =
      "Usuario o contraseña incorrectos";
  }
}

async function cargar() {
  const search = document.getElementById("search").value.trim();
  const url = search ? "/search/" + encodeURIComponent(search) : "/products";

  const res = await fetch(url);
  const productos = await res.json();

  const lista = document.getElementById("list");
  lista.innerHTML = "";

  productos.forEach(p => {
    lista.innerHTML += `
      <tr>
        <td>${p.name}</td>
        <td>${p.price}</td>
        <td>${p.stock}</td>
        <td>
          <button class="btn btn-warning btn-sm me-1"
            onclick="editar(${p.id}, '${p.name}', ${p.price}, ${p.stock})">
            Editar
          </button>

          <button class="btn btn-danger btn-sm"
            onclick="eliminar(${p.id})">
            Eliminar
          </button>
        </td>
      </tr>
    `;
  });

  const rep = await fetch("/report");
  const r = await rep.json();

  document.getElementById("report").innerHTML = `
    <div class="alert alert-info">
      Total Productos: ${r.totalProductos} |
      Stock Total: ${r.stockTotal} |
      Productos Bajos: ${r.productosBajos}
    </div>
  `;

  document.getElementById("search").onkeyup = cargar;
}

function editar(id, name, price, stock) {
  editId = id;

  document.getElementById("name").value = name;
  document.getElementById("price").value = price;
  document.getElementById("stock").value = stock;

  document.getElementById("btnSave").innerText = "Actualizar";
  document.getElementById("btnSave").className = "btn btn-warning w-100";
}

async function add() {
  const name = document.getElementById("name").value;
  const price = Number(document.getElementById("price").value);
  const stock = Number(document.getElementById("stock").value);

  if (editId === null) {
    await fetch("/products", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name, price, stock })
    });
  } else {
    await fetch("/products/" + editId, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name, price, stock })
    });

    editId = null;
    document.getElementById("btnSave").innerText = "Agregar";
    document.getElementById("btnSave").className = "btn btn-success w-100";
  }

  limpiar();
  cargar();
}

async function eliminar(id) {
  if (!confirm("¿Eliminar producto?")) return;

  await fetch("/products/" + id, { method: "DELETE" });
  cargar();
}

function limpiar() {
  document.getElementById("name").value = "";
  document.getElementById("price").value = "";
  document.getElementById("stock").value = "";
}