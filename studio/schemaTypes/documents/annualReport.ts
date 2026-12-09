import {BookIcon} from '@sanity/icons/Book'
import {defineField, defineType} from 'sanity'

export const annualReport = defineType({
  name: 'annualReport',
  title: 'Annual Report (Blog)',
  type: 'document',
  icon: BookIcon,
  fields: [
    defineField({
      name: 'title',
      title: 'Report title',
      type: 'string',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'slug',
      title: 'Blog page URL',
      type: 'slug',
      options: {source: 'title', maxLength: 96},
      description: 'Type the report title, then click Generate to create the blog URL.',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'year',
      title: 'Academic year',
      type: 'string',
      validation: (rule) => rule.required(),
      description: 'For example, 2024–25.',
    }),
    defineField({
      name: 'publishedAt',
      title: 'Publication date',
      type: 'date',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'coverImage',
      title: 'Cover photo (optional)',
      type: 'image',
      options: {hotspot: true},
    }),
    defineField({
      name: 'summary',
      title: 'Short summary (optional)',
      type: 'text',
      rows: 3,
      validation: (rule) => rule.max(260),
      description: 'A short description shown on the annual report card.',
    }),
    defineField({
      name: 'content',
      title: 'Full report content',
      type: 'richText',
      validation: (rule) => rule.required(),
      description:
        'Write the report and add photos. You can format text, headings, lists and links.',
    }),
  ],
  orderings: [
    {title: 'Newest first', name: 'newestFirst', by: [{field: 'publishedAt', direction: 'desc'}]},
  ],
  preview: {
    select: {title: 'title', year: 'year', publishedAt: 'publishedAt', media: 'coverImage'},
    prepare({title, year, publishedAt, media}) {
      const date = publishedAt
        ? new Intl.DateTimeFormat('en', {month: 'long', year: 'numeric', timeZone: 'UTC'}).format(
            new Date(publishedAt),
          )
        : undefined
      return {
        title: title || 'Annual report',
        subtitle: [year, date].filter(Boolean).join(' • '),
        media,
      }
    },
  },
})
