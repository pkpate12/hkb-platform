import { defineConfig } from 'sanity';
import { structureTool } from 'sanity/structure';
import { sanityDataset, sanityProjectId } from '@/lib/sanity.env';
import { schemaTypes } from './schemaTypes';

export default defineConfig({
  name: 'hkb-hotel-group',
  title: 'HKB Hotel Group',

  projectId: sanityProjectId,
  dataset: sanityDataset,

  basePath: '/admin',

  plugins: [
    structureTool(),
  ],

  schema: {
    types: schemaTypes,
  },
});
