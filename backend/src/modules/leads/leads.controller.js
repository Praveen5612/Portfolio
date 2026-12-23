import { successResponse } from '../../core/response.js';
import leadsService from './leads.service.js';
import { getClientIp } from '../../utils/request.js';
import { getPaginationData } from '../../utils/pagination.js';

export const createLead = async (req, res) => {
  const id = await leadsService.createLead(req.body, getClientIp(req));
  return successResponse(res, 201, "Thank you! I'll be in touch soon.", { id });
};

export const getLeads = async (req, res) => {
  const { page, limit, offset } = getPaginationData(req);
  const { status } = req.query;
  const { data, meta } = await leadsService.getLeads(status, page, limit, offset);
  return successResponse(res, 200, 'Leads retrieved', data, meta);
};

export const getLead = async (req, res) => {
  const lead = await leadsService.getLead(req.params.id);
  return successResponse(res, 200, 'Lead retrieved', lead);
};

export const updateStatus = async (req, res) => {
  const { status } = req.body;
  await leadsService.updateLeadStatus(req.params.id, status);
  return successResponse(res, 200, 'Lead status updated');
};

export const addNote = async (req, res) => {
  const { note } = req.body;
  await leadsService.addNote(req.params.id, req.user.id, note);
  return successResponse(res, 201, 'Note added');
};

export const deleteLead = async (req, res) => {
  await leadsService.deleteLead(req.params.id);
  return successResponse(res, 200, 'Lead deleted');
};
