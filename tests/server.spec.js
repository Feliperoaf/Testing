
const request = require("supertest");
const app = require("../index.js");

describe("Operaciones CRUD de cafes", () => {
    
    it("GET /cafes debe devolver un status 200 y un arreglo con objetos", async () => {
        const response = await request(app).get("/cafes").send();

        expect(response.status).toBe(200);
        expect(response.body).toBeInstanceOf(Array);
        expect(response.body.length).toBeGreaterThanOrEqual(1);
    });

    it("DELETE /cafes/:id debe devolver status 404 si id no existe", async () => {
        const jwt = "token_de_prueba";
        const idInexistente = 9999;

        const response = await request(app)
            .delete(`/cafes/${idInexistente}`)
            .set("Authorization", jwt)
            .send();

        expect(response.status).toBe(404);
    });

    it("POST /cafes debe agregar un nuevo café, status 201", async () => {
        const nuevoCafe = {
            id: Math.floor(Math.random() * 1000),
            nombre: "Cafe de Prueba"
        };

        const response = await request(app).post("/cafes").send(nuevoCafe);

        expect(response.status).toBe(201);
        expect(response.body).toContainEqual(nuevoCafe);
    });

    it("PUT /cafes/:id debe devolver status 400 si ids no coinciden", async () => {
        const idParametro = 5;
        const cafePayload = {
            id: 10,
            nombre: "Cafe Modificado"
        };

        const response = await request(app)
            .put(`/cafes/${idParametro}`)
            .send(cafePayload);

        expect(response.status).toBe(400);
    });

});
