import {defineConfig} from 'sanity'
import {structureTool} from 'sanity/structure'
import {visionTool} from '@sanity/vision'
import {schemaTypes} from './schemaTypes'

export default defineConfig({
  name: 'default',
  title: 'Thanal Studio',

  projectId: 'jnfoaz0g',
  dataset: 'thanal',

  plugins: [structureTool(), visionTool()],

  schema: {
    types: schemaTypes,
  },
})
