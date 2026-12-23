import joi from 'joi';

export const trackVisitorSchema = joi.object({
  referrer: joi.string().max(2000).allow('', null),
  utm_source: joi.string().max(255).allow('', null),
  utm_medium: joi.string().max(255).allow('', null),
  utm_campaign: joi.string().max(255).allow('', null),
  visitor_id: joi.string().max(255).allow('', null),
  session_id: joi.string().max(255).allow('', null),
  page: joi.string().max(255).allow('', null),
});

export const pageViewSchema = joi.object({
  visitor_id: joi.string().max(64).required(),
  session_id: joi.string().max(64).required(),
  page_path: joi.string().max(255).required(),
  page_title: joi.string().max(255).allow('', null),
  time_on_page: joi.number().integer().min(0).max(86400).default(0),
});

export const eventSchema = joi.object({
  visitor_id: joi.string().max(64).required(),
  session_id: joi.string().max(64).required(),
  event_type: joi.string().max(100).required(),
  // Small objects only, so public tracking calls can't fill the database.
  event_data: joi
    .object()
    .max(20)
    .custom((value, helpers) => (JSON.stringify(value).length > 2000 ? helpers.error('any.invalid') : value))
    .default({}),
  page_path: joi.string().max(255).allow('', null),
});

export const projectClickSchema = joi.object({
  visitor_id: joi.string().max(64).required(),
  project_id: joi.number().integer().positive().required(),
  click_type: joi.string().max(50).default('view'),
});

export const sessionEndSchema = joi.object({
  session_id: joi.string().max(64).required(),
  time_spent: joi.number().integer().min(0).max(86400).default(0),
});
