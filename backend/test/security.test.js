const assert = require("node:assert/strict");
const http = require("node:http");
const test = require("node:test");

const Service = require("../models/Service");
const Incident = require("../models/Incident");
const Deployment = require("../models/Deployment");
const ops = require("../controllers/opsController");
const createLoginRateLimiter = require("../middleware/loginRateLimiter");
const { app, errorHandler } = require("../server");

const makeResponse = () => ({
  statusCode: 200,
  headers: {},
  status(code) {
    this.statusCode = code;
    return this;
  },
  json(body) {
    this.body = body;
    return this;
  },
  set(name, value) {
    this.headers[name] = value;
    return this;
  }
});

test("PATCH handlers ignore ownership and non-editable fields", async () => {
  const cases = [
    {
      model: Service,
      method: "updateService",
      allowed: ["name"],
      payload: { name: "Updated", user: "attacker", createdAt: "changed" }
    },
    {
      model: Incident,
      method: "updateIncident",
      allowed: ["title", "status", "resolvedAt"],
      payload: { title: "Updated", status: "Resolved", user: "attacker", resolvedAt: "changed" }
    },
    {
      model: Deployment,
      method: "updateDeployment",
      allowed: ["application"],
      payload: { application: "Updated", user: "attacker", __v: 99 }
    }
  ];

  for (const { model, method, allowed, payload } of cases) {
    const original = model.findOneAndUpdate;
    let captured;
    model.findOneAndUpdate = async (...args) => {
      captured = args;
      return { _id: "record-id" };
    };

    try {
      await ops[method](
        { params: { id: "record-id" }, userId: "owner-id", body: payload },
        makeResponse()
      );
    } finally {
      model.findOneAndUpdate = original;
    }

    assert.deepEqual(captured[0], { _id: "record-id", user: "owner-id" });
    assert.deepEqual(Object.keys(captured[1]).sort(), allowed.sort());
    assert.equal(captured[1].user, undefined);
    if (method === "updateIncident") {
      assert.ok(captured[1].resolvedAt instanceof Date);
    }
  }
});

test("invalid resource updates return a safe validation response", async () => {
  const original = Service.findOneAndUpdate;
  const originalConsoleError = console.error;
  Service.findOneAndUpdate = async () => {
    const error = new Error("mongodb://private-host/collection");
    error.name = "ValidationError";
    throw error;
  };
  console.error = () => {};

  try {
    const response = makeResponse();
    await ops.updateService(
      { params: { id: "record-id" }, userId: "owner-id", body: { name: "x" } },
      response
    );
    assert.equal(response.statusCode, 400);
    assert.deepEqual(response.body, { message: "Invalid request data" });
    assert.equal(JSON.stringify(response.body).includes("private-host"), false);
  } finally {
    Service.findOneAndUpdate = original;
    console.error = originalConsoleError;
  }
});

test("login limiter rejects repeated attempts and sets Retry-After", () => {
  const limiter = createLoginRateLimiter({ maxAttempts: 1, windowMs: 60_000 });
  const request = { ip: "192.0.2.1" };
  let nextCalls = 0;
  const next = () => { nextCalls += 1; };

  limiter(request, makeResponse(), next);
  const response = makeResponse();
  limiter(request, response, next);

  assert.equal(nextCalls, 1);
  assert.equal(response.statusCode, 429);
  assert.equal(response.headers["Retry-After"], "60");
});

test("error handler preserves parser 400 and 413 statuses and sanitizes unexpected errors", () => {
  const originalConsoleError = console.error;
  console.error = () => {};

  try {
    const malformedJson = makeResponse();
    errorHandler({ type: "entity.parse.failed", status: 400 }, {}, malformedJson, () => {});
    assert.equal(malformedJson.statusCode, 400);

    const oversizedBody = makeResponse();
    errorHandler({ type: "entity.too.large", status: 413 }, {}, oversizedBody, () => {});
    assert.equal(oversizedBody.statusCode, 413);

    const unexpected = makeResponse();
    errorHandler(new Error("database credentials"), {}, unexpected, () => {});
    assert.equal(unexpected.statusCode, 500);
    assert.deepEqual(unexpected.body, {
      success: false,
      message: "Internal server error"
    });
  } finally {
    console.error = originalConsoleError;
  }
});

test("Express reports malformed JSON and oversized bodies as client errors", async (t) => {
  const server = app.listen(0);
  t.after(() => new Promise((resolve) => server.close(resolve)));
  await new Promise((resolve) => server.once("listening", resolve));
  const { port } = server.address();

  const send = (body) => new Promise((resolve, reject) => {
    const request = http.request({
      host: "127.0.0.1",
      port,
      path: "/api/auth/login",
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Content-Length": Buffer.byteLength(body)
      }
    }, (response) => {
      response.resume();
      response.on("end", () => resolve(response.statusCode));
    });
    request.on("error", reject);
    request.end(body);
  });

  const originalConsoleError = console.error;
  console.error = () => {};
  try {
    assert.equal(await send("{"), 400);
    assert.equal(await send(JSON.stringify({ value: "x".repeat(110_000) })), 413);
  } finally {
    console.error = originalConsoleError;
  }
});
