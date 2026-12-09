import {CalendarIcon} from '@sanity/icons/Calendar'
import {defineArrayMember, defineField, defineType} from 'sanity'

export const eventReport = defineType({
  name: 'eventReport',
  title: 'Event Report',
  type: 'document',
  icon: CalendarIcon,
  fieldsets: [
    {name: 'details', title: 'Event details', options: {collapsible: true, collapsed: false}},
    {
      name: 'people',
      title: 'Event heads and coordinators',
      options: {collapsible: true, collapsed: false},
    },
    {
      name: 'financials',
      title: 'Event Financials (₹)',
      options: {collapsible: true, collapsed: false},
    },
    {name: 'writeup', title: 'Event write-up', options: {collapsible: true, collapsed: false}},
  ],
  fields: [
    defineField({
      name: 'title',
      title: 'Event name',
      type: 'string',
      fieldset: 'details',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'slug',
      title: 'Page URL',
      type: 'slug',
      fieldset: 'details',
      options: {source: 'title', maxLength: 96},
      description: 'Type the event name, then click Generate to create the page URL.',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'eventDate',
      title: 'Event date',
      type: 'date',
      fieldset: 'details',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'coverImage',
      title: 'Main event photo',
      type: 'image',
      fieldset: 'details',
      options: {hotspot: true},
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'eventHeads',
      title: 'Event heads or coordinators',
      type: 'array',
      fieldset: 'people',
      of: [
        defineArrayMember({
          type: 'reference',
          title: 'Core team member',
          to: [{type: 'teamMember'}],
        }),
        defineArrayMember({type: 'eventHead', title: 'Outside core team'}),
      ],
      description: 'Choose a core team member, or add someone from outside the core team.',
    }),
    defineField({
      name: 'amountSpent',
      title: 'Amount spent (₹)',
      type: 'number',
      fieldset: 'financials',
      validation: (rule) => rule.min(0),
      description: 'Leave blank if this event did not have expenses.',
    }),
    defineField({
      name: 'revenue',
      title: 'Revenue or funds raised (₹)',
      type: 'number',
      fieldset: 'financials',
      validation: (rule) => rule.min(0),
      description: 'Leave blank if this event did not generate revenue.',
    }),
    defineField({
      name: 'profit',
      title: 'Profit or surplus (₹)',
      type: 'number',
      fieldset: 'financials',
      validation: (rule) => rule.required(),
      description: 'Net amount after expenses. This can be zero or a negative amount.',
    }),
    defineField({
      name: 'content',
      title: 'Event report and photos',
      type: 'richText',
      fieldset: 'writeup',
      validation: (rule) => rule.required(),
      description:
        'Write the report and add photos. You can format text, headings, lists and links.',
    }),
  ],
  orderings: [
    {
      title: 'Newest event first',
      name: 'newestFirst',
      by: [{field: 'eventDate', direction: 'desc'}],
    },
  ],
  preview: {
    select: {title: 'title', eventDate: 'eventDate', media: 'coverImage'},
    prepare({title, eventDate, media}) {
      const date = eventDate
        ? new Intl.DateTimeFormat('en', {month: 'long', year: 'numeric', timeZone: 'UTC'}).format(
            new Date(eventDate),
          )
        : undefined
      return {title: title || 'Event report', subtitle: date, media}
    },
  },
})
