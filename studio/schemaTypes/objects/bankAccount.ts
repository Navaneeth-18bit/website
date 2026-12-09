import {defineField, defineType} from 'sanity'

export const bankAccount = defineType({
  name: 'bankAccount',
  title: 'Bank account details',
  type: 'object',
  fields: [
    defineField({
      name: 'accountHolderName',
      title: 'Account holder name',
      type: 'string',
      validation: (rule) => rule.required(),
      description: 'For example, THANAL MEC.',
    }),
    defineField({
      name: 'accountNumber',
      title: 'Account number',
      type: 'string',
      validation: (rule) =>
        rule
          .required()
          .regex(/^[0-9]{9,18}$/)
          .error('Enter an account number with 9 to 18 digits.'),
      description: 'Enter digits only. This is saved as text to preserve any leading zeros.',
    }),
    defineField({
      name: 'ifscCode',
      title: 'IFSC code',
      type: 'string',
      validation: (rule) =>
        rule
          .required()
          .regex(/^[A-Z]{4}0[A-Z0-9]{6}$/)
          .error('Enter a valid 11-character IFSC code.'),
      description: 'Use capital letters and numbers, for example SBIN0070261.',
    }),
    defineField({
      name: 'bankName',
      title: 'Bank name',
      type: 'string',
      validation: (rule) => rule.required(),
    }),
    defineField({name: 'branchName', title: 'Branch name (optional)', type: 'string'}),
    defineField({
      name: 'accountType',
      title: 'Account type (optional)',
      type: 'string',
      options: {
        list: [
          {title: 'Savings', value: 'savings'},
          {title: 'Current', value: 'current'},
        ],
        layout: 'radio',
      },
      initialValue: 'savings',
    }),
  ],
  preview: {
    select: {title: 'bankName', subtitle: 'accountHolderName'},
  },
})
