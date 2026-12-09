import {defineConfig} from 'sanity'
import {structureTool} from 'sanity/structure'
import {schemaTypes} from './schemaTypes'
import {SINGLETON_IDS, structure} from './structure'

const singletonActionsToHide = ['delete', 'duplicate']
const documentTypesHiddenFromGlobalCreate = [...SINGLETON_IDS, 'teamMember']

export default defineConfig({
  name: 'default',
  title: 'Thanal MEC website editor',

  projectId: 'jnfoaz0g',
  dataset: 'thanal',

  plugins: [structureTool({structure})],

  schema: {
    types: schemaTypes,
  },

  document: {
    actions: (prev, {schemaType}) =>
      SINGLETON_IDS.includes(schemaType)
        ? prev.filter(({action}) => !singletonActionsToHide.includes(action ?? ''))
        : prev,
    newDocumentOptions: (prev, {creationContext}) =>
      creationContext.type === 'global'
        ? prev.filter(
            (template) => !documentTypesHiddenFromGlobalCreate.includes(template.templateId),
          )
        : prev,
  },
})
