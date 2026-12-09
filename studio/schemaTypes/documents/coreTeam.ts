import {UsersIcon} from '@sanity/icons/Users'
import {defineArrayMember, defineField, defineType} from 'sanity'

export const coreTeam = defineType({
  name: 'coreTeam',
  title: 'Core Team',
  type: 'document',
  icon: UsersIcon,
  fields: [
    defineField({
      name: 'year',
      title: 'Academic year',
      type: 'string',
      validation: (rule) => rule.required(),
      description: 'For example, 2025–26.',
    }),
    defineField({
      name: 'startYear',
      title: 'Starting year',
      type: 'number',
      validation: (rule) => rule.required().integer().min(2011).max(2100),
      description: 'The first year of this team year, used to show newer teams first.',
    }),
    defineField({
      name: 'isCurrent',
      title: 'This is the current team',
      type: 'boolean',
      initialValue: false,
      description: 'Turn this on for the team currently serving.',
    }),
    defineField({
      name: 'members',
      title: 'Team members',
      type: 'array',
      of: [defineArrayMember({type: 'reference', to: [{type: 'teamMember'}]})],
      validation: (rule) => rule.required().min(1),
      description:
        'Choose members from this year’s team. Create a new member from this list, then drag to reorder.',
    }),
  ],
  orderings: [
    {
      title: 'Newest year first',
      name: 'newestFirst',
      by: [{field: 'startYear', direction: 'desc'}],
    },
  ],
  preview: {
    select: {
      title: 'year',
      isCurrent: 'isCurrent',
      startYear: 'startYear',
      member: 'members.0.name',
      media: 'members.0.photo',
    },
    prepare({title, isCurrent, startYear, member, media}) {
      return {
        title: [title || (startYear ? String(startYear) : 'Core team'), isCurrent && 'Current']
          .filter(Boolean)
          .join(' • '),
        subtitle: member ? `${member} and team` : undefined,
        media,
      }
    },
  },
})
