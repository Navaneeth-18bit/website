import {HomeIcon} from '@sanity/icons/Home'
import {defineArrayMember, defineField, defineType} from 'sanity'

export const homePage = defineType({
  name: 'homePage',
  title: 'Home Page (Slideshow & Numbers)',
  type: 'document',
  icon: HomeIcon,
  fieldsets: [
    {
      name: 'slideshow',
      title: 'Homepage event slideshow',
      options: {collapsible: true, collapsed: false},
    },
    {name: 'impact', title: 'Impact Numbers', options: {collapsible: true, collapsed: false}},
  ],
  fields: [
    defineField({
      name: 'slideshowMedia',
      title: 'Event photos and videos',
      type: 'array',
      fieldset: 'slideshow',
      of: [defineArrayMember({type: 'slideshowItem'})],
      description: 'Add photos or videos, then drag them to choose their order in the slideshow.',
    }),
    defineField({
      name: 'galleryMedia',
      title: 'Gallery photos and videos',
      type: 'array',
      of: [defineArrayMember({type: 'slideshowItem'})],
      description: 'Add captions and drag items into the order they should appear in the homepage gallery.',
    }),
    defineField({
      name: 'totalCharitySpentLabel',
      title: 'Title for total amount spent',
      type: 'string',
      fieldset: 'impact',
      initialValue: 'Total amount spent for charity',
    }),
    defineField({
      name: 'totalCharitySpent',
      title: 'Total amount spent for charity (₹)',
      type: 'number',
      fieldset: 'impact',
      validation: (rule) => rule.required().min(0),
    }),
    defineField({
      name: 'foodPacketsDonatedLabel',
      title: 'Title for food packets donated',
      type: 'string',
      fieldset: 'impact',
      initialValue: 'Food packets donated',
    }),
    defineField({
      name: 'foodPacketsDonated',
      title: 'Food packets donated',
      type: 'number',
      fieldset: 'impact',
      validation: (rule) => rule.required().integer().min(0),
    }),
    defineField({
      name: 'dialysisKitsDonatedLabel',
      title: 'Title for dialysis kits donated',
      type: 'string',
      fieldset: 'impact',
      initialValue: 'Dialysis kits donated',
    }),
    defineField({
      name: 'dialysisKitsDonated',
      title: 'Dialysis kits donated',
      type: 'number',
      fieldset: 'impact',
      validation: (rule) => rule.required().integer().min(0),
    }),
  ],
  preview: {
    prepare: () => ({title: 'Home Page (Slideshow & Numbers)'}),
  },
})
