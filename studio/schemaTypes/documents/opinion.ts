import {CommentIcon} from '@sanity/icons/Comment'
import {defineField, defineType} from 'sanity'

export const opinion = defineType({
  name: 'opinion',
  title: "People's Opinions",
  type: 'document',
  icon: CommentIcon,
  fields: [
    defineField({
      name: 'name',
      title: 'Person’s name',
      type: 'string',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'designation',
      title: 'Designation (optional)',
      type: 'string',
      description: 'The person’s role, position or connection to Thanal.',
    }),
    defineField({
      name: 'photo',
      title: 'Person’s photo',
      type: 'image',
      options: {hotspot: true},
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'content',
      title: 'Opinion or quote',
      type: 'text',
      rows: 4,
      validation: (rule) => rule.required().max(450),
      description: 'The short quote shown on the website. Keep it within 450 characters.',
    }),
  ],
  preview: {
    select: {title: 'name', subtitle: 'designation', media: 'photo'},
  },
})
