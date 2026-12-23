import { ApiError } from '../../core/ApiError.js';
import { UPLOAD_FOLDERS } from '../../core/constants.js';
import { publicUploadPath } from '../../middleware/upload.middleware.js';
import { buildPaginationMeta } from '../../utils/pagination.js';
import { toArray, parseArrayFields } from '../../utils/json.js';
import { slugify } from '../../utils/slug.js';
import { deleteUploadedFile } from '../../utils/file.js';
import blogsModel from './blogs.model.js';

const format = (blog) => parseArrayFields(blog, ['tags']);

class BlogsService {
  async getPublicBlogs(page, limit, offset) {
    const { blogs, total } = await blogsModel.getPublicBlogs(limit, offset);
    return { data: blogs.map(format), meta: buildPaginationMeta(total, page, limit) };
  }

  async getAdminBlogs(page, limit, offset) {
    const { blogs, total } = await blogsModel.getAllAdminBlogs(limit, offset);
    return { data: blogs.map(format), meta: buildPaginationMeta(total, page, limit) };
  }

  async getBlogBySlug(slug) {
    const blog = await blogsModel.getBlogByIdOrSlug(slug);
    if (!blog) throw ApiError.notFound('Blog not found');
    await blogsModel.incrementViews(blog.id);
    return format(blog);
  }

  async createBlog(data, file) {
    return blogsModel.createBlog({
      ...data,
      // Timestamp suffix keeps slugs unique when titles repeat.
      slug: `${slugify(data.title)}-${Date.now()}`,
      tags: JSON.stringify(toArray(data.tags)),
      thumbnail: file ? publicUploadPath(UPLOAD_FOLDERS.BLOGS, file) : null,
      is_published: data.is_published ? 1 : 0,
      excerpt: data.excerpt ?? null,
      meta_title: data.meta_title ?? null,
      meta_description: data.meta_description ?? null,
    });
  }

  async updateBlog(id, data, file) {
    const existing = await blogsModel.getAdminBlogById(id);
    if (!existing) throw ApiError.notFound('Blog not found');

    const thumbnail = file ? publicUploadPath(UPLOAD_FOLDERS.BLOGS, file) : undefined;
    await blogsModel.updateBlog(id, {
      ...data,
      tags: JSON.stringify(toArray(data.tags)),
      is_published: data.is_published ? 1 : 0,
      thumbnail,
    });

    if (thumbnail && existing.thumbnail) await deleteUploadedFile(existing.thumbnail);
  }

  async deleteBlog(id) {
    const existing = await blogsModel.getAdminBlogById(id);
    if (!existing) throw ApiError.notFound('Blog not found');
    await blogsModel.deleteBlog(id);
    await deleteUploadedFile(existing.thumbnail);
  }

  async toggleStatus(id, isPublished) {
    await blogsModel.updatePublishStatus(id, isPublished ? 1 : 0);
  }
}

export default new BlogsService();
