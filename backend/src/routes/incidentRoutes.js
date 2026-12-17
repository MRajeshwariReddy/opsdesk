import express from 'express';
import {
  getIncidents,
  getIncidentById,
  createIncident,
  updateIncident,
  deleteIncident,
  getStats
} from '../controllers/incidentController.js';
import { validateIncidentId, validateIncidentBody } from '../middleware/validate.js';

const router = express.Router();

// GET /api/incidents - list with filtering, search, pagination
router.get('/', getIncidents);

// GET /api/stats - dashboard statistics
router.get('/stats', getStats);

// GET /api/incidents/:id
router.get('/:id', validateIncidentId, getIncidentById);

// POST /api/incidents
router.post('/', validateIncidentBody, createIncident);

// PATCH /api/incidents/:id
router.patch('/:id', validateIncidentId, validateIncidentBody, updateIncident);

// DELETE /api/incidents/:id
router.delete('/:id', validateIncidentId, deleteIncident);

export default router;
