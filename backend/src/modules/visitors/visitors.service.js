import { ApiError } from '../../core/ApiError.js';
import visitorsModel from './visitors.model.js';
import { buildPaginationMeta } from '../../utils/pagination.js';

class VisitorsService {
  async getVisitors(filters, page, limit, offset) {
    const { visitors, total } = await visitorsModel.getVisitors(filters, limit, offset);
    return { data: visitors, meta: buildPaginationMeta(total, page, limit) };
  }

  async getVisitorDetails(visitorId) {
    const data = await visitorsModel.getVisitorData(visitorId);
    if (!data) {
      throw new ApiError(404, 'Visitor not found');
    }
    return data;
  }
}

export default new VisitorsService();
