import Incident from '../models/Incident.js';

// @desc   Get all incidents with filtering, search, pagination
// @route  GET /api/incidents
export const getIncidents = async (req, res, next) => {
  try {
    const { status, priority, assignee, search, page = 1, limit = 10 } = req.query;

    const query = {};

    if (status) query.status = status;
    if (priority) query.priority = priority;
    if (assignee) query.assignee = assignee;
    if (search) {
      const regex = new RegExp(search, 'i');
      query.$or = [
        { title: { $regex: regex } },
        { description: { $regex: regex } }
      ];
    }

    const limitNum = Math.min(parseInt(limit, 10) || 10, 100);
    const pageNum = Math.max(parseInt(page, 10) || 1, 1);

    const incidents = await Incident.find(query)
      .sort({ createdAt: -1 })
      .skip((pageNum - 1) * limitNum)
      .limit(limitNum);

    const total = await Incident.countDocuments(query);

    res.json({
      data: incidents,
      total,
      page: pageNum,
      limit: limitNum
    });
  } catch (error) {
    next(error);
  }
};

// @desc   Get single incident
// @route  GET /api/incidents/:id
export const getIncidentById = async (req, res, next) => {
  try {
    const incident = await Incident.findById(req.params.id);
    if (!incident) {
      return res.status(404).json({ success: false, error: 'Incident not found' });
    }
    res.json(incident);
  } catch (error) {
    next(error);
  }
};

// @desc   Create incident
// @route  POST /api/incidents
export const createIncident = async (req, res, next) => {
  try {
    const incident = new Incident(req.body);
    const savedIncident = await incident.save();
    res.status(201).json(savedIncident);
  } catch (error) {
    next(error);
  }
};

// @desc   Update incident
// @route  PATCH /api/incidents/:id
export const updateIncident = async (req, res, next) => {
  try {
    const incident = await Incident.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );

    if (!incident) {
      return res.status(404).json({ success: false, error: 'Incident not found' });
    }
    res.json(incident);
  } catch (error) {
    next(error);
  }
};

// @desc   Delete incident
// @route  DELETE /api/incidents/:id
export const deleteIncident = async (req, res, next) => {
  try {
    const incident = await Incident.findByIdAndDelete(req.params.id);
    if (!incident) {
      return res.status(404).json({ success: false, error: 'Incident not found' });
    }
    res.json({ success: true, message: 'Incident deleted successfully' });
  } catch (error) {
    next(error);
  }
};

// @desc   Dashboard statistics (MongoDB aggregation)
// @route  GET /api/stats
export const getStats = async (req, res, next) => {
  try {
    const stats = await Incident.aggregate([
      {
        $group: {
          _id: { status: '$status', priority: '$priority' },
          count: { $sum: 1 }
        }
      }
    ]);

    const result = { total: 0, byStatus: {}, byPriority: {} };

    stats.forEach(({ _id: { status, priority }, count }) => {
      result.total += count;
      result.byStatus[status] = { ...result.byStatus[status], total: (result.byStatus[status]?.total || 0) + count, [priority]: count };
      result.byPriority[priority] = (result.byPriority[priority] || 0) + count;
    });

    res.json(result);
  } catch (error) {
    next(error);
  }
};
