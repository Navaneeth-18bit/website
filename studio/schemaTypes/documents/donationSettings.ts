import {CreditCardIcon} from '@sanity/icons/CreditCard'
import {defineField, defineType} from 'sanity'

export const donationSettings = defineType({
  name: 'donationSettings',
  title: 'Donation QR & Bank Details',
  type: 'document',
  icon: CreditCardIcon,
  fieldsets: [
    {name: 'upi', title: 'UPI payment', options: {collapsible: true, collapsed: false}},
    {name: 'bank', title: 'Bank transfer', options: {collapsible: true, collapsed: false}},
  ],
  fields: [
    defineField({
      name: 'upiQrCode',
      title: 'UPI QR code',
      type: 'image',
      fieldset: 'upi',
      options: {hotspot: false},
      validation: (rule) => rule.required(),
      description: 'Upload the current UPI QR code. The image will not be cropped.',
    }),
    defineField({
      name: 'upiId',
      title: 'UPI ID (optional)',
      type: 'string',
      fieldset: 'upi',
      description: 'For example, thanalmec@sbi. Donors can copy this to make a payment.',
    }),
    defineField({
      name: 'bankAccount',
      title: 'Bank account details',
      type: 'bankAccount',
      fieldset: 'bank',
      validation: (rule) => rule.required(),
    }),
  ],
  preview: {
    prepare: () => ({title: 'Donation QR & Bank Details'}),
  },
})
