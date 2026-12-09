import {UsersIcon} from '@sanity/icons/Users'
import {defineField, defineType} from 'sanity'

export const teamMember = defineType({
  name: 'teamMember',
  title: 'Core Team Member',
  type: 'document',
  icon: UsersIcon,
  fields: [
    defineField({
      name: 'name',
      title: 'Name',
      type: 'string',
      validation: (rule) => rule.required(),
      description: 'Create a separate entry for each person for each academic year.',
    }),
    defineField({
      name: 'position',
      title: 'Position or role',
      type: 'string',
      validation: (rule) => rule.required(),
      description: 'For example, President, Secretary or Treasurer.',
    }),
    defineField({
      name: 'photo',
      title: 'Photo',
      type: 'image',
      options: {hotspot: true},
      validation: (rule) => rule.required(),
    }),
  ],
  preview: {
    select: {title: 'name', subtitle: 'position', media: 'photo'},
    prepare({title, subtitle, media}) {
      return {
        title: title || 'Core team member',
        subtitle,
        media,
      }
    },
  },
})
