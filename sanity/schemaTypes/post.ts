import { defineField, defineType } from 'sanity';

export const postType = defineType({
  name: 'post',
  title: 'Post',
  type: 'document',
  fields: [
    defineField({
      name: 'title',
      title: 'Title',
      type: 'string',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'slug',
      title: 'Slug',
      type: 'slug',
      options: { source: 'title', maxLength: 96 },
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'publishedDate',
      title: 'Published Date',
      type: 'date',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'category',
      title: 'Category',
      type: 'string',
      options: {
        list: [
          { title: 'Acquisitions',  value: 'Acquisitions'  },
          { title: 'Recognition',   value: 'Recognition'   },
          { title: 'Operations',    value: 'Operations'    },
          { title: 'Capital',       value: 'Capital'       },
        ],
        layout: 'dropdown',
      },
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'excerpt',
      title: 'Excerpt',
      type: 'text',
      rows: 3,
      validation: (rule) => rule.required().max(300),
    }),
    defineField({
      name: 'readTime',
      title: 'Read Time (minutes)',
      type: 'number',
    }),
    defineField({
      name: 'isFeatured',
      title: 'Featured Post',
      type: 'boolean',
      initialValue: false,
    }),
    defineField({
      name: 'body',
      title: 'Body',
      type: 'array',
      of: [{ type: 'block' }],
    }),
    defineField({
      name: 'order',
      title: 'Display Order',
      type: 'number',
      description: 'Lower numbers appear first (e.g. 1 for top story).',
      initialValue: 99,
      validation: (rule) => rule.integer().positive(),
    }),
    defineField({
      name: 'page',
      title: 'Page',
      description: 'Select which site(s) this post should appear on.',
      type: 'array',
      of: [{ type: 'string' }],
      options: {
        list: [
          { title: 'Investment', value: 'investment' },
          { title: 'Hotel',      value: 'hotel'      },
        ],
        layout: 'grid',
      },
      validation: (rule) => rule.min(1).error('Select at least one page.'),
    }),
    defineField({
      name: 'image',
      title: 'Featured Image',
      type: 'image',
      options: { hotspot: true },
      fields: [
        defineField({
          name: 'alt',
          title: 'Alt Text',
          type: 'string',
          description: 'Describe the image for screen readers and SEO.',
        }),
      ],
    }),
  ],
  preview: {
    select: {
      title:    'title',
      subtitle: 'publishedDate',
      media:    'image',
    },
  },
});
