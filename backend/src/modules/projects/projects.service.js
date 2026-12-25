import { ApiError } from '../../core/ApiError.js';
import { UPLOAD_FOLDERS } from '../../core/constants.js';
import { publicUploadPath } from '../../middleware/upload.middleware.js';
import { buildPaginationMeta } from '../../utils/pagination.js';
import { toArray } from '../../utils/json.js';
import { slugify } from '../../utils/slug.js';
import { deleteUploadedFile } from '../../utils/file.js';
import projectsModel from './projects.model.js';

/** Accepts either `status` ('published' | 'draft' | 'archived') or a boolean-ish `is_published`. */
const toPublishedFlag = (statusOrPublished) =>
  typeof statusOrPublished === 'string' ? (statusOrPublished === 'published' ? 1 : 0) : statusOrPublished ? 1 : 0;

const uploadedPaths = (files) => (files ?? []).map((file) => publicUploadPath(UPLOAD_FOLDERS.PROJECTS, file));

/** Replace undefined with null so the database driver stores NULL. */
const nullify = (obj) => Object.fromEntries(Object.entries(obj).map(([k, v]) => [k, v === undefined ? null : v]));

class ProjectsService {
  async getPublicProjects(page, limit, offset) {
    const { projects, total } = await projectsModel.getPublicProjects(limit, offset);
    return { data: projects, meta: buildPaginationMeta(total, page, limit) };
  }

  async getAllAdminProjects(page, limit, offset) {
    const { projects, total } = await projectsModel.getAllAdminProjects(limit, offset);
    return { data: projects, meta: buildPaginationMeta(total, page, limit) };
  }

  /** Public lookup by id or slug: drafts (is_published = 0) are reported as not found. */
  async getPublicProject(idOrSlug) {
    const project = await projectsModel.getProjectByIdOrSlug(idOrSlug);
    if (!project || !project.is_published) throw ApiError.notFound('Project not found');
    return project;
  }

  async getProject(idOrSlug) {
    const project = await projectsModel.getProjectByIdOrSlug(idOrSlug);
    if (!project) throw ApiError.notFound('Project not found');
    return project;
  }

  async createProject(data, files) {
    const images = uploadedPaths(files);

    return projectsModel.createProject(
      nullify({
        ...data,
        slug: slugify(data.title),
        tech_stack: toArray(data.tech_stack),
        images,
        thumbnail: images[0] ?? null,
        url: data.live_url ?? data.url,
        featured: data.is_featured ?? data.featured ?? false,
        is_published: data.status !== undefined ? toPublishedFlag(data.status) : toPublishedFlag(data.is_published),
      }),
    );
  }

  async updateProject(id, data, files) {
    const existing = await this.getProject(id);
    const newImages = uploadedPaths(files);

    const merged = {
      ...existing,
      ...data,
      slug: data.title ? slugify(data.title) : existing.slug,
      tech_stack: data.tech_stack !== undefined ? toArray(data.tech_stack) : existing.tech_stack,
      url: data.live_url ?? data.url ?? existing.url,
      featured: data.is_featured ?? data.featured ?? existing.featured,
      is_published:
        data.status !== undefined
          ? toPublishedFlag(data.status)
          : data.is_published !== undefined
            ? toPublishedFlag(data.is_published)
            : existing.is_published,
      images: newImages.length ? newImages : existing.images,
      thumbnail: newImages.length ? newImages[0] : existing.thumbnail,
    };

    await projectsModel.updateProject(existing.id, nullify(merged));

    // New uploads replace the old gallery; remove the files that are no longer referenced.
    if (newImages.length) {
      await Promise.all((existing.images ?? []).filter((p) => !newImages.includes(p)).map(deleteUploadedFile));
    }
  }

  async togglePublish(id, statusOrPublished) {
    await projectsModel.updatePublishStatus(id, toPublishedFlag(statusOrPublished));
  }

  async deleteProject(id) {
    const existing = await this.getProject(id);
    await projectsModel.deleteProject(existing.id);
    await Promise.all((existing.images ?? []).map(deleteUploadedFile));
  }
}

export default new ProjectsService();
