import {CogIcon} from '@sanity/icons/Cog'
import {defineField, defineType} from 'sanity'

export const siteSettings = defineType({
  name: 'siteSettings',
  title: 'Site & Contact Settings',
  type: 'document',
  icon: CogIcon,
  fieldsets: [
    {name: 'website', title: 'Website settings', options: {collapsible: true, collapsed: false}},
    {name: 'contact', title: 'Contact Us', options: {collapsible: true, collapsed: false}},
  ],
  fields: [
    defineField({
      name: 'siteTitle',
      title: 'Website name',
      type: 'string',
      fieldset: 'website',
      initialValue: 'Thanal MEC',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'donationsEnabled',
      title: 'Enable donations',
      type: 'boolean',
      fieldset: 'website',
      initialValue: true,
      description: 'Turn this off to temporarily hide or pause donations on the website.',
    }),
    defineField({
      name: 'announcementText',
      title: 'Notice banner (optional)',
      type: 'string',
      fieldset: 'website',
      description: 'Leave empty to hide the banner.',
    }),
    defineField({
      name: 'email',
      title: 'Contact email',
      type: 'string',
      fieldset: 'contact',
      validation: (rule) => rule.required().email(),
      description: 'For example, thanal@mec.ac.in.',
    }),
    defineField({
      name: 'phone',
      title: 'Contact phone number',
      type: 'string',
      fieldset: 'contact',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'instagramUrl',
      title: 'Instagram link (optional)',
      type: 'url',
      fieldset: 'contact',
      validation: (rule) => rule.uri({scheme: ['https', 'http']}),
    }),
    defineField({
      name: 'youtubeUrl',
      title: 'YouTube link (optional)',
      type: 'url',
      fieldset: 'contact',
      validation: (rule) => rule.uri({scheme: ['https', 'http']}),
    }),
  ],
  preview: {
    prepare: () => ({title: 'Site & Contact Settings'}),
  },
})
