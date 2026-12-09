import {defineField, defineType} from 'sanity'

export const monthlyEventFinance = defineType({
  name: 'monthlyEventFinance',
  title: 'Event finances',
  type: 'object',
  fields: [
    defineField({
      name: 'eventName',
      title: 'Event or activity name',
      type: 'string',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'revenue',
      title: 'Revenue (₹)',
      type: 'number',
      validation: (rule) => rule.min(0),
      description: 'Leave blank if this event did not generate revenue.',
    }),
    defineField({
      name: 'expense',
      title: 'Expense (₹)',
      type: 'number',
      validation: (rule) => rule.min(0),
      description: 'Leave blank if this event did not have expenses.',
    }),
    defineField({
      name: 'profit',
      title: 'Profit or surplus (₹)',
      type: 'number',
      validation: (rule) => rule.required(),
      description: 'Net amount after expenses. This can be zero or a negative amount.',
    }),
  ],
  preview: {
    select: {title: 'eventName', revenue: 'revenue', expense: 'expense'},
    prepare({title, revenue, expense}) {
      const amounts = [
        revenue !== undefined ? `Revenue ₹${revenue}` : undefined,
        expense !== undefined ? `Expense ₹${expense}` : undefined,
      ].filter(Boolean)
      return {
        title: title || 'Event finances',
        subtitle: amounts.join(' · ') || undefined,
      }
    },
  },
})
