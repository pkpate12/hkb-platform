import { defineField, defineType } from 'sanity';

export const personType = defineType({
  name: 'person',
  title: 'Person',
  type: 'document',
  fields: [
    defineField({
      name: 'name',
      title: 'Name',
      type: 'string',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'position',
      title: 'Position / Role',
      type: 'string',
    }),
    defineField({
      name: 'image',
      title: 'Image',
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
    defineField({
      name: 'bio',
      title: 'Bio',
      type: 'array',
      of: [
        {
          type: 'block',
          styles: [{ title: 'Normal', value: 'normal' }],
          lists: [],
          marks: {
            decorators: [
              { title: 'Italic',    value: 'em'     },
              { title: 'Strong',    value: 'strong' },
            ],
            annotations: [
              {
                name: 'link',
                type: 'object',
                title: 'Link',
                fields: [
                  defineField({
                    name: 'href',
                    title: 'URL',
                    type: 'url',
                  }),
                ],
              },
            ],
          },
        },
      ],
    }),
    defineField({
      name: 'categories',
      title: 'Brand',
      description: 'Select which site(s) this person should appear on.',
      type: 'array',
      of: [{ type: 'string' }],
      options: {
        list: [
          { title: 'HKB Investment', value: 'investment' },
          { title: 'HKB Hotel',      value: 'hotel'      },
        ],
        layout: 'grid',
      },
      validation: (rule) => rule.min(1).error('Select at least one brand.'),
    }),
    defineField({
      name: 'isAttorney',
      title: 'Attorney',
      type: 'boolean',
      description: 'Mark if this person is an attorney (displays "Attorney" designation).',
      initialValue: false,
    }),
    defineField({
      name: 'order',
      title: 'Display Order',
      type: 'number',
      description: 'Lower numbers appear first (e.g. 1 for CEO).',
      initialValue: 99,
      validation: (rule) => rule.integer().positive(),
    }),
  ],
  preview: {
    select: {
      title:    'name',
      subtitle: 'position',
      media:    'image',
    },
  },
  orderings: [
    {
      title: 'Display Order',
      name:  'orderAsc',
      by: [{ field: 'order', direction: 'asc' }],
    },
    {
      title: 'Name A–Z',
      name:  'nameAsc',
      by: [{ field: 'name', direction: 'asc' }],
    },
  ],
});
