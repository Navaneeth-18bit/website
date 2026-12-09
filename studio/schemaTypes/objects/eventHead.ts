import {defineField, defineType} from 'sanity'

export const eventHead = defineType({
  name: 'eventHead',
  title: 'Outside core team',
  type: 'object',
  fields: [
    defineField({
      name: 'name',
      title: 'Person’s name',
      type: 'string',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'photo',
      title: 'Photo (optional)',
      type: 'image',
      options: {hotspot: true},
    }),
  ],
  preview: {
    select: {title: 'name', media: 'photo'},
    prepare({title, media}) {
      return {title: title || 'Outside core team', media}
    },
  },
})
