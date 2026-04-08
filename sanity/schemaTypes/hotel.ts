import { defineField, defineType } from 'sanity';

export const hotelType = defineType({
  name: 'hotel',
  title: 'Hotel',
  type: 'document',
  fields: [
    defineField({
      name: 'name',
      title: 'Name',
      type: 'string',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'image',
      title: 'Hotel Image',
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
      name: 'url',
      title: 'Hotel URL',
      type: 'url',
    }),
    defineField({
      name: 'status',
      title: 'Status',
      type: 'string',
      options: {
        list: [
          { title: 'Active', value: 'active' },
          { title: 'Sold',   value: 'sold'   },
        ],
        layout: 'dropdown',
      },
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'location',
      title: 'Location',
      type: 'object',
      fields: [
        defineField({
          name: 'city',
          title: 'City',
          type: 'string',
          validation: (rule) => rule.required(),
        }),
        defineField({
          name: 'state',
          title: 'State',
          type: 'string',
          validation: (rule) => rule.required(),
        }),
      ],
    }),
    defineField({
      name: 'filter',
      title: 'Filter / Category',
      type: 'string',
      options: {
        list: [
          { title: 'All',            value: 'all'            },
          { title: 'Full Service',   value: 'full-service'   },
          { title: 'Upscale',        value: 'upscale'        },
          { title: 'Upper Midscale', value: 'upper-midscale' },
          { title: 'Midscale',       value: 'midscale'       },
          { title: 'Extended Stay',  value: 'extended-stay'  },
          { title: 'Economy',        value: 'economy'        },
          { title: 'Independent',    value: 'independent'    },
        ],
        layout: 'dropdown',
      },
      validation: (rule) => rule.required(),
    }),
  ],
  preview: {
    select: {
      title:  'name',
      city:   'location.city',
      state:  'location.state',
      media:  'image',
    },
    prepare({ title, city, state, media }) {
      const location = [city, state].filter(Boolean).join(', ');
      return {
        title:    title ?? 'Untitled Hotel',
        subtitle: location,
        media,
      };
    },
  },
});
