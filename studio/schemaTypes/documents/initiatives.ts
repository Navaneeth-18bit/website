import {StarIcon} from '@sanity/icons/Star'
import {defineArrayMember, defineField, defineType} from 'sanity'

export const initiatives = defineType({
  name: 'initiatives',
  title: 'Initiatives',
  type: 'document',
  icon: StarIcon,
  fields: [
    defineField({
      name: 'featuredEvents',
      title: 'Select notable events',
      type: 'array',
      of: [
        defineArrayMember({
          type: 'reference',
          title: 'Event report',
          to: [{type: 'eventReport'}],
          options: {disableNew: true},
        }),
      ],
      validation: (rule) => rule.unique(),
      description:
        'Choose existing reports from Event Reports. Drag to set their order in the Initiatives section.',
    }),
  ],
  preview: {
    prepare: () => ({title: 'Initiatives'}),
  },
})
