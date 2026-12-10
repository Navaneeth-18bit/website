import {ImageIcon} from '@sanity/icons/Image'
import {defineArrayMember, defineField, defineType} from 'sanity'

export const gallery = defineType({
  name: 'gallery',
  title: 'Gallery',
  type: 'document',
  icon: ImageIcon,
  fields: [
    defineField({
      name: 'items',
      title: 'Photos and videos',
      type: 'array',
      of: [defineArrayMember({type: 'galleryItem'})],
      description:
        'Add photos or video links. Drag items to choose the order shown on the website.',
    }),
  ],
  preview: {
    prepare: () => ({title: 'Gallery'}),
  },
})
