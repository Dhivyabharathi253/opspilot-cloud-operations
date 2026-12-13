
const Service = require("../models/Service");
const Incident = require("../models/Incident");
const Deployment = require("../models/Deployment");

// DASHBOARD
const getDashboard = async (req, res) => {
  try {
    const userId = req.userId;

    const [services, incidents, deployments] = await Promise.all([
      Service.find({ user: userId }),
      Incident.find({ user: userId }),
      Deployment.find({ user: userId })
    ]);

    res.status(200).json({
      summary: {
        totalServices: services.length,
        runningServices: services.filter(s => s.status === "Running").length,
        openIncidents: incidents.filter(i => i.status !== "Resolved").length,
        totalDeployments: deployments.length
      },
      services,
      recentIncidents: incidents.slice(0, 5),
      recentDeployments: deployments.slice(0, 5),
      metricsType: "Application records; infrastructure telemetry is not connected."
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// SERVICES
const getServices = async (req, res) => {
  try {
    const services = await Service.find({ user: req.userId });
    res.json(services);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const createService = async (req, res) => {
  try {
    const service = await Service.create({
      ...req.body,
      user: req.userId
    });
    res.status(201).json(service);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

const updateService = async (req, res) => {
  try {
    const service = await Service.findOneAndUpdate(
      { _id: req.params.id, user: req.userId },
      req.body,
      { new: true, runValidators: true }
    );

    if (!service) {
      return res.status(404).json({ message: "Service not found" });
    }

    res.json(service);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

const deleteService = async (req, res) => {
  try {
    const service = await Service.findOneAndDelete({
      _id: req.params.id,
      user: req.userId
    });

    if (!service) {
      return res.status(404).json({ message: "Service not found" });
    }

    res.json({ message: "Service deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// INCIDENTS
const getIncidents = async (req, res) => {
  try {
    const incidents = await Incident.find({ user: req.userId }).sort({
      createdAt: -1
    });
    res.json(incidents);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const createIncident = async (req, res) => {
  try {
    const incident = await Incident.create({
      ...req.body,
      user: req.userId
    });
    res.status(201).json(incident);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

const updateIncident = async (req, res) => {
  try {
    const updates = { ...req.body };

    if (updates.status === "Resolved") {
      updates.resolvedAt = new Date();
    }

    const incident = await Incident.findOneAndUpdate(
      { _id: req.params.id, user: req.userId },
      updates,
      { new: true, runValidators: true }
    );

    if (!incident) {
      return res.status(404).json({ message: "Incident not found" });
    }

    res.json(incident);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

const deleteIncident = async (req, res) => {
  try {
    const incident = await Incident.findOneAndDelete({
      _id: req.params.id,
      user: req.userId
    });

    if (!incident) {
      return res.status(404).json({ message: "Incident not found" });
    }

    res.json({ message: "Incident deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// DEPLOYMENTS
const getDeployments = async (req, res) => {
  try {
    const deployments = await Deployment.find({ user: req.userId }).sort({
      createdAt: -1
    });
    res.json(deployments);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const createDeployment = async (req, res) => {
  try {
    const deployment = await Deployment.create({
      ...req.body,
      user: req.userId
    });
    res.status(201).json(deployment);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

const updateDeployment = async (req, res) => {
  try {
    const deployment = await Deployment.findOneAndUpdate(
      { _id: req.params.id, user: req.userId },
      req.body,
      { new: true, runValidators: true }
    );

    if (!deployment) {
      return res.status(404).json({ message: "Deployment not found" });
    }

    res.json(deployment);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

const deleteDeployment = async (req, res) => {
  try {
    const deployment = await Deployment.findOneAndDelete({
      _id: req.params.id,
      user: req.userId
    });

    if (!deployment) {
      return res.status(404).json({ message: "Deployment not found" });
    }

    res.json({ message: "Deployment deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// EXPORT ALL CONTROLLERS
module.exports = {
  getDashboard,
  getServices,
  createService,
  updateService,
  deleteService,
  getIncidents,
  createIncident,
  updateIncident,
  deleteIncident,
  getDeployments,
  createDeployment,
  updateDeployment,
  deleteDeployment
};
