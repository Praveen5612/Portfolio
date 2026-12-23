import joi from 'joi';

const booleanish = () => joi.boolean().truthy('1', 1, 'true').falsy('0', 0, 'false');

export const blogSchema = joi.object({
  title: joi.string().required(),
  excerpt: joi.string().allow('', null),
  content: joi.string().required(),
  // JSON array string, comma-separated string, or array (multipart forms send strings)
  tags: joi.alternatives().try(joi.array().items(joi.string()), joi.string().allow('', null)),
  is_published: booleanish().default(true),
  meta_title: joi.string().allow('', null),
  meta_description: joi.string().allow('', null),
});

export const publishBlogSchema = joi.object({
  is_published: booleanish().required(),
});
