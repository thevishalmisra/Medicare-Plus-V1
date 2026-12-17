import assert from "node:assert/strict";
import { once } from "node:events";
import { test } from "node:test";

test("accounts, role checks, medications, caregiver requests, and sign-out", async (t) => {
  process.env.PORT = "0";
  const { server } = await import("./server.mjs");
  t.after(() => server.close());
  if (!server.listening) await once(server, "listening");

  const call = (path, method = "GET", cookie, body) =>
    fetch(`http://127.0.0.1:${server.address().port}/api${path}`, {
      method,
      headers: {
        ...(cookie && { Cookie: cookie }),
        ...(body && { "Content-Type": "application/json" }),
      },
      body: body && JSON.stringify(body),
    });
  const signup = async (role) => {
    const result = await call("/auth/signup", "POST", undefined, {
      firstName: "Sample", lastName: "User", role,
      email: `${role}@example.test`, password: "sample-pass",
    });
    assert.equal(result.status, 200);
    return result.headers.get("set-cookie").split(";")[0];
  };
  assert.equal((await call("/health")).status, 200);
  assert.equal((await call("/account")).status, 401);
  const patient = await signup("patient");
  const doctor = await signup("doctor");
  assert.equal((await call("/medications", "GET", doctor)).status, 403);
  const account = await (await call("/account", "GET", patient)).json();
  assert.deepEqual(account, { name: "Sample User", email: "patient@example.test", role: "patient" });
  const added = await call("/medications", "POST", patient, { name: "Sample", type: "tablet" });
  assert.equal(added.status, 201);
  const medication = await added.json();
  const parsed = await call("/prescriptions/parse", "POST", patient, { text: "Metformin 500mg twice daily" });
  assert.deepEqual(await parsed.json(), [{ name: "Metformin", dosage: "500mg", frequency: "twice daily", timeSlots: ["08:00", "20:00"] }]);
  const scheduledResponse = await call("/medications", "POST", patient, { name: "Metformin", type: "tablet", timeSlots: ["08:00", "20:00"] });
  const scheduled = await scheduledResponse.json();
  const dose = await call(`/medications/${scheduled.id}/doses/0`, "PATCH", patient, { taken: true });
  assert.equal((await dose.json()).taken[0], true);
  assert.equal((await (await call("/medications", "GET", patient)).json()).length, 2);
  assert.equal((await call(`/medications/${medication.id}`, "DELETE", patient)).status, 200);
  assert.equal((await call(`/medications/${scheduled.id}`, "DELETE", patient)).status, 200);
  assert.deepEqual(await (await call("/medications", "GET", patient)).json(), []);
  assert.equal((await call("/caregiver-requests", "POST", patient, { caregiver: "Sample", name: "Sample", phone: "0000000000" })).status, 201);
  assert.equal((await call("/auth/logout", "POST", patient)).status, 200);
  assert.equal((await call("/account", "GET", patient)).status, 401);
  assert.equal((await call("/auth/login", "POST", undefined, { email: account.email, password: "sample-pass" })).status, 200);
});
