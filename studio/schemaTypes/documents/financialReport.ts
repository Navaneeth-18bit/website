import {BarChartIcon} from '@sanity/icons/BarChart'
import {defineArrayMember, defineField, defineType} from 'sanity'
import {
  createCalculatedFinancialInput,
  createManualOverrideInput,
} from '../components/CalculatedFinancialInput'

const grossRevenueInput = createCalculatedFinancialInput('grossRevenue')
const grossExpenseInput = createCalculatedFinancialInput('grossExpense')
const grossProfitInput = createCalculatedFinancialInput('grossProfit')
const grossRevenueManualInput = createManualOverrideInput('grossRevenue')
const grossExpenseManualInput = createManualOverrideInput('grossExpense')
const grossProfitManualInput = createManualOverrideInput('grossProfit')

const monthOptions = [
  {title: 'January (1)', value: 1},
  {title: 'February (2)', value: 2},
  {title: 'March (3)', value: 3},
  {title: 'April (4)', value: 4},
  {title: 'May (5)', value: 5},
  {title: 'June (6)', value: 6},
  {title: 'July (7)', value: 7},
  {title: 'August (8)', value: 8},
  {title: 'September (9)', value: 9},
  {title: 'October (10)', value: 10},
  {title: 'November (11)', value: 11},
  {title: 'December (12)', value: 12},
]

export const financialReport = defineType({
  name: 'financialReport',
  title: 'Monthly Financial Report',
  type: 'document',
  icon: BarChartIcon,
  fieldsets: [
    {name: 'period', title: 'Report month', options: {collapsible: true, collapsed: false}},
    {
      name: 'events',
      title: 'Event-by-event finances',
      options: {collapsible: true, collapsed: false},
    },
    {name: 'totals', title: 'Gross Totals (₹)', options: {collapsible: true, collapsed: false}},
    {
      name: 'balances',
      title: 'Closing Balances (₹)',
      options: {collapsible: true, collapsed: false},
    },
  ],
  fields: [
    defineField({
      name: 'year',
      title: 'Year',
      type: 'number',
      fieldset: 'period',
      validation: (rule) => rule.required().integer().min(2011).max(2100),
      description: 'For example, 2026.',
    }),
    defineField({
      name: 'month',
      title: 'Month',
      type: 'number',
      fieldset: 'period',
      options: {list: monthOptions, layout: 'dropdown'},
      validation: (rule) =>
        rule
          .required()
          .integer()
          .min(1)
          .max(12)
          .custom(async (month, context) => {
            const year = context.document?.year
            if (typeof month !== 'number' || typeof year !== 'number') return true

            const documentId = context.document?._id?.replace(/^drafts\./, '')
            const excludeIds = documentId ? [documentId, `drafts.${documentId}`] : []
            const client = context.getClient({apiVersion: '2026-01-01'})
            const duplicateCount = await client.fetch<number>(
              'count(*[_type == "financialReport" && year == $year && month == $month && !(_id in $excludeIds)])',
              {year, month, excludeIds},
            )

            return (
              duplicateCount === 0 || 'A monthly report already exists for this year and month.'
            )
          }),
      description: 'Choose the month. Only one report can be saved for each month and year.',
    }),
    defineField({
      name: 'events',
      title: 'Event finances',
      type: 'array',
      fieldset: 'events',
      of: [defineArrayMember({type: 'monthlyEventFinance'})],
      description: 'Add each event or activity and its revenue, expense and profit.',
    }),
    defineField({
      name: 'grossRevenue',
      title: 'Gross revenue (₹)',
      type: 'number',
      fieldset: 'totals',
      validation: (rule) => rule.min(0),
      components: {input: grossRevenueInput},
      description:
        'Calculated from the event entries below. Use the manual option to enter a different amount.',
    }),
    defineField({
      name: 'grossExpense',
      title: 'Gross expense (₹)',
      type: 'number',
      fieldset: 'totals',
      validation: (rule) => rule.min(0),
      components: {input: grossExpenseInput},
      description:
        'Calculated from the event entries below. Use the manual option to enter a different amount.',
    }),
    defineField({
      name: 'grossProfit',
      title: 'Gross profit (₹)',
      type: 'number',
      fieldset: 'totals',
      components: {input: grossProfitInput},
      description:
        'Calculated as gross revenue minus gross expense unless you use the manual option.',
    }),
    defineField({
      name: 'closingBalanceInAccount',
      title: 'Closing bank balance (₹)',
      type: 'number',
      fieldset: 'balances',
    }),
    defineField({
      name: 'closingBalanceInHand',
      title: 'Closing cash-in-hand balance (₹)',
      type: 'number',
      fieldset: 'balances',
    }),
    defineField({
      name: 'grossRevenueManual',
      title: 'Enter revenue total manually',
      type: 'boolean',
      initialValue: false,
      components: {input: grossRevenueManualInput},
      description:
        'Turn on to enter and keep a manual revenue total. Turn off to calculate it from events.',
    }),
    defineField({
      name: 'grossExpenseManual',
      title: 'Enter expense total manually',
      type: 'boolean',
      initialValue: false,
      components: {input: grossExpenseManualInput},
      description:
        'Turn on to enter and keep a manual expense total. Turn off to calculate it from events.',
    }),
    defineField({
      name: 'grossProfitManual',
      title: 'Enter profit total manually',
      type: 'boolean',
      initialValue: false,
      components: {input: grossProfitManualInput},
      description:
        'Turn on to enter and keep a manual profit total. Turn off to calculate it from events.',
    }),
  ],
  orderings: [
    {
      title: 'Newest month first',
      name: 'newestFirst',
      by: [
        {field: 'year', direction: 'desc'},
        {field: 'month', direction: 'desc'},
      ],
    },
  ],
  preview: {
    select: {year: 'year', month: 'month'},
    prepare({year, month}) {
      const monthName =
        typeof month === 'number' ? monthOptions[month - 1]?.title.split(' (')[0] : undefined
      return {title: monthName && year ? `${monthName} ${year}` : 'Monthly financial report'}
    },
  },
})
