/** Values stored in admins.role. */
export const ROLES = Object.freeze({
  SUPERADMIN: 'superadmin',
  ADMIN: 'admin',
});

export const PAGINATION = Object.freeze({
  DEFAULT_PAGE: 1,
  DEFAULT_LIMIT: 10,
  MAX_LIMIT: 100,
});

/** Sub-folders of the upload directory, also used in public /uploads/<folder>/ URLs. */
export const UPLOAD_FOLDERS = Object.freeze({
  PROJECTS: 'projects',
  BLOGS: 'blogs',
  RESUMES: 'resumes',
  PROFILE: 'profile',
  MISC: 'misc',
});
