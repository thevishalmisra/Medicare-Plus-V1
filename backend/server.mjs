import { createServer } from "node:http";
import { randomBytes, randomUUID, scrypt, timingSafeEqual } from "node:crypto";
import { promisify } from "node:util";

const deriveKey = promisify(scrypt);
const accounts = new Map();
const sessions = new Map();
const sessionLifetime = 8 * 60 * 60 * 1000;
const cookieName = "medicare_session";
const secure = process.env.NODE_ENV === "production" ? "; Secure" : "";

class RequestError extends Error {
  constructor(status, message) {
    super(message);
    this.status = status;
  }
}

async function readJson(request) {
  if (request.headers["content-type"]?.split(";")[0] !== "application/json") {
    throw new RequestError(415, "JSON is required.");
  }
  let size = 0;
  const chunks = [];
  for await (const chunk of request) {
    size += chunk.length;
    if (size > 64 * 1024) throw new RequestError(413, "Request is too large.");
    chunks.push(chunk);
  }
  try {
    const body = JSON.parse(Buffer.concat(chunks).toString("utf8"));
    if (!body || typeof body !== "object" || Array.isArray(body)) throw new Error();
    return body;
  } catch {
    throw new RequestError(400, "Invalid JSON body.");
  }
}

function field(body, key, limit, required = true) {
  const value = typeof body[key] === "string" ? body[key].trim() : "";
  if ((required && !value) || value.length > limit) {
    throw new RequestError(400, `Check the ${key} field.`);
  }
  return value;
}

function prescriptionSchedule(text) {
  const frequencyTimes = {
    once: ["08:00"],
    "once daily": ["08:00"],
    twice: ["08:00", "20:00"],
    "twice daily": ["08:00", "20:00"],
    "three times": ["08:00", "14:00", "20:00"],
    "three times daily": ["08:00", "14:00", "20:00"],
  };
  const pattern = /([A-Za-z][A-Za-z0-9 -]{1,80}?)\s+(\d+(?:\.\d+)?\s*(?:mg|mcg|g|ml|units?))\s+(once daily|twice daily|three times daily|once|twice|three times)\b/gi;
  return [...text.matchAll(pattern)].map((match) => ({
    name: match[1].trim().replace(/\s+/g, " "),
    dosage: match[2].replace(/\s+/g, ""),
    frequency: match[3].toLowerCase(),
    timeSlots: frequencyTimes[match[3].toLowerCase()],
  }));
}

const publicAccount = ({ name, email, role }) => ({ name, email, role });
const sessionCookie = (token, seconds) =>
  `${cookieName}=${token}; Path=/api; HttpOnly; SameSite=Strict; Max-Age=${seconds}${secure}`;

export const server = createServer(async (request, response) => {
  const send = (status, value) => {
    response.writeHead(status, {
      "Content-Type": "application/json; charset=utf-8",
      "Cache-Control": "no-store",
      "X-Content-Type-Options": "nosniff",
    });
    response.end(JSON.stringify(value));
  };
  try {
    const path = new URL(request.url, "http://localhost").pathname;
    const method = request.method;
    const token = request.headers.cookie?.match(/(?:^|;\s*)medicare_session=([a-f0-9]+)/)?.[1];
    const session = sessions.get(token);
    const account = session?.expires > Date.now() ? accounts.get(session.email) : undefined;
    if (session && !account) sessions.delete(token);

    if (method === "GET" && path === "/api/health") return send(200, { ok: true });
    if (method === "POST" && ["/api/auth/signup", "/api/auth/login"].includes(path)) {
      const body = await readJson(request);
      const email = field(body, "email", 254).toLowerCase();
      const password = body.password;
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ||
          typeof password !== "string" || password.length < 6 || password.length > 128) {
        throw new RequestError(400, "Enter a valid email and password.");
      }
      let user = accounts.get(email);
      if (path.endsWith("/signup")) {
        const name = [field(body, "firstName", 80), field(body, "lastName", 80)].join(" ");
        if (!["patient", "doctor"].includes(body.role)) throw new RequestError(400, "Choose a valid role.");
        const salt = randomBytes(16).toString("hex");
        const hash = await deriveKey(password, salt, 64);
        if (accounts.has(email)) throw new RequestError(409, "An account already exists for this email.");
        user = { name, email, role: body.role, salt, hash, medications: [], requests: [] };
        accounts.set(email, user);
      } else {
        const hash = await deriveKey(password, user?.salt ?? "invalid-account", 64);
        if (!user || !timingSafeEqual(hash, user.hash)) {
          throw new RequestError(401, "Email or password is incorrect.");
        }
      }
      sessions.delete(token);
      const newToken = randomBytes(32).toString("hex");
      sessions.set(newToken, { email, expires: Date.now() + sessionLifetime });
      response.setHeader("Set-Cookie", sessionCookie(newToken, sessionLifetime / 1000));
      return send(200, publicAccount(user));
    }
    if (method === "POST" && path === "/api/auth/logout") {
      sessions.delete(token);
      response.setHeader("Set-Cookie", sessionCookie("", 0));
      return send(200, { ok: true });
    }
    if (!account) throw new RequestError(401, "Sign in to continue.");
    if (method === "GET" && path === "/api/account") return send(200, publicAccount(account));
    if (account.role !== "patient") throw new RequestError(403, "A patient account is required.");
    if (path === "/api/prescriptions/parse" && method === "POST") {
      const body = await readJson(request);
      const text = field(body, "text", 10_000);
      return send(200, prescriptionSchedule(text));
    }
    if (path === "/api/medications" && method === "GET") return send(200, account.medications);
    if (path === "/api/medications" && method === "POST") {
      const body = await readJson(request);
      const medication = {
        id: randomUUID(),
        name: field(body, "name", 120),
        dosage: field(body, "dosage", 120, false),
        frequency: field(body, "frequency", 120, false),
        purpose: field(body, "purpose", 300, false),
        type: field(body, "type", 20),
        startDate: new Date().toISOString().slice(0, 10),
        timeSlots: Array.isArray(body.timeSlots)
          ? body.timeSlots.filter((time) => /^([01]\d|2[0-3]):[0-5]\d$/.test(time)).slice(0, 6)
          : [],
        taken: [], sideEffects: [], interactions: [],
        prescribedBy: "Not provided", instructions: "", color: "white",
      };
      if (!["tablet", "capsule", "liquid", "injection", "cream"].includes(medication.type)) {
        throw new RequestError(400, "Choose a valid medication type.");
      }
      account.medications.push(medication);
      return send(201, medication);
    }
    if (method === "PATCH" && path.match(/^\/api\/medications\/[^/]+\/doses\/\d+$/)) {
      const [, , , medicationId, , doseIndexText] = path.split("/");
      const medication = account.medications.find(({ id }) => id === medicationId);
      const doseIndex = Number(doseIndexText);
      if (!medication || !Number.isInteger(doseIndex) || doseIndex < 0 || doseIndex >= medication.timeSlots.length) {
        throw new RequestError(404, "Dose not found.");
      }
      const body = await readJson(request);
      if (typeof body.taken !== "boolean") throw new RequestError(400, "Check the taken field.");
      medication.taken[doseIndex] = body.taken;
      return send(200, medication);
    }
    if (method === "DELETE" && path.startsWith("/api/medications/")) {
      account.medications = account.medications.filter(({ id }) => id !== path.split("/").at(-1));
      return send(200, { ok: true });
    }
    if (method === "POST" && path === "/api/caregiver-requests") {
      const body = await readJson(request);
      const record = { id: randomUUID(), caregiver: field(body, "caregiver", 120) };
      for (const key of ["name", "phone", "email", "address", "requirements", "duration", "urgency"]) {
        record[key] = field(body, key, 1000, ["name", "phone"].includes(key));
      }
      account.requests.push(record);
      return send(201, { id: record.id });
    }
    throw new RequestError(404, "Endpoint not found.");
  } catch (error) {
    if (!(error instanceof RequestError)) console.error("API request failed", error.name);
    send(error.status ?? 500, error.status ? error.message : "The server could not complete the request.");
  }
});

const port = Number(process.env.PORT ?? 3001);
server.listen(port, "127.0.0.1", () => console.log(`MediCare+ API on http://127.0.0.1:${server.address().port}`));
