import { http, HttpResponse } from "msw";
import { trails } from "./trails";
import { sessions, users, createSession } from "./users";

function error(status, message) {
  return HttpResponse.json({ message }, { status });
}

function validToken(request) {
  // TODO 4.2: Lee Authorization, comprueba el prefijo "Bearer " y busca el token en sessions.
  // Devuelve el token si existe y null si falta o es inválido.
  return null;
}
export const handlers = [
  http.post("/api/login", async ({ request }) => {
    const {email, password} = await request.json()
    if (!email || !password) {
      return error(400, "Faltan campos obligatorios")
    }

    const user = users.find((user) => {
      return user.email === email && user.password === password
    })

    if (!user) {
      return error(401, "Usuario no encontrado")
    }

    const accessToken = createSession()

    return HttpResponse.json({accessToken}, {status: 200})

    ;
  }),

  http.post("/api/register", async ({ request }) => {
    const {name, email, password} = await request.json()

    if (!name || !email || !password) {
      return error(400, "Faltan campos")
    }

    if (users.some((user) => user.email === email)) {
      return error(409, "Email repetido")
    }
    
    users.push({name: name, email: email, password: password})

    const accessToken = createSession()

    return HttpResponse.json({accessToken}, {status: 201});
  }),

  http.get("/api/trails", ({ request }) => {
    // TODO 4.3: Si validToken(request) falla, devuelve un 401 antes de enviar datos.

    return HttpResponse.json(trails);
  }),
  http.get("/api/trails/:id", ({ request, params }) => {
    // TODO 4.3: Protege también la ficha antes de buscar la ruta.

    const trail = trails.find((trail) => trail.id === params.id);
    return trail ? HttpResponse.json(trail) : error(404, "Ruta no encontrada");
  }),
  http.post("/api/logout", ({ request }) => {
    // TODO 5.1: Comprueba el token (401), elimínalo de sessions y responde 204 sin cuerpo.
    return error(501, "Completa el logout en MSW");
  }),
  // Herramienta de clase. React conserva su token hasta la siguiente petición.
  http.post("/api/demo/expire", () => {
    sessions.clear();
    return new HttpResponse(null, { status: 204 });
  }),
];
