
const express = require("express");
const router = express.Router();

const { protect } = require("../middleware/authMiddleware");
const ops = require("../controllers/opsController");

// Check whether controller functions are exported correctly
console.log("Controller functions:", Object.keys(ops));

router.use(protect);

router.get("/dashboard", ops.getDashboard);

router.get("/services", ops.getServices);
router.post("/services", ops.createService);
router.patch("/services/:id", ops.updateService);
router.delete("/services/:id", ops.deleteService);

router.get("/incidents", ops.getIncidents);
router.post("/incidents", ops.createIncident);
router.patch("/incidents/:id", ops.updateIncident);
router.delete("/incidents/:id", ops.deleteIncident);

router.get("/deployments", ops.getDeployments);
router.post("/deployments", ops.createDeployment);
router.patch("/deployments/:id", ops.updateDeployment);
router.delete("/deployments/:id", ops.deleteDeployment);

module.exports = router;
