const request = require("supertest");
const app = require("../server");

describe("Sistema de Inventario", () => {

  test("HU1 - Login correcto", async () => {
    const res = await request(app)
      .post("/login")
      .send({ user: "admin", password: "1234" });

    expect(res.statusCode).toBe(200);
    expect(res.body.ok).toBe(true);
  });

  test("HU1 - Login incorrecto", async () => {
    const res = await request(app)
      .post("/login")
      .send({ user: "admin", password: "xxxx" });

    expect(res.statusCode).toBe(401);
  });

  test("HU2 - Crear producto válido", async () => {
    const res = await request(app)
      .post("/products")
      .send({ name: "Mouse", price: 25, stock: 10 });

    expect(res.statusCode).toBe(200);
    expect(res.body.name).toBe("Mouse");
  });

  test("HU2 - Crear producto inválido", async () => {
    const res = await request(app)
      .post("/products")
      .send({ name: "", price: 0 });

    expect(res.statusCode).toBe(400);
  });

  test("HU5 - Ver productos", async () => {
    const res = await request(app).get("/products");

    expect(res.statusCode).toBe(200);
    expect(Array.isArray(res.body)).toBe(true);
  });

  test("HU6 - Buscar producto", async () => {
    const res = await request(app).get("/search/Mou");

    expect(res.statusCode).toBe(200);
  });

  test("HU10 - Reporte general", async () => {
    const res = await request(app).get("/report");

    expect(res.statusCode).toBe(200);
    expect(res.body.totalProductos).toBeDefined();
  });

});