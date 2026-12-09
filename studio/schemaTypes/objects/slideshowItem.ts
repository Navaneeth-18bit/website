import {defineField, defineType} from 'sanity'

export const slideshowItem = defineType({
  name: 'slideshowItem',
  title: 'Slideshow item',
  type: 'object',
  fields: [
    defineField({
      name: 'mediaType',
      title: 'What would you like to add?',
      type: 'string',
      options: {
        list: [
          {title: 'Photo', value: 'photo'},
          {title: 'Video', value: 'video'},
        ],
        layout: 'radio',
      },
      initialValue: 'photo',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'image',
      title: 'Photo',
      type: 'image',
      hidden: ({parent}) => parent?.mediaType !== 'photo',
      options: {hotspot: true},
      validation: (rule) =>
        rule.custom((image, context) =>
          (context.parent as {mediaType?: string} | undefined)?.mediaType === 'photo' && !image
            ? 'Choose a photo for this slide.'
            : true,
        ),
    }),
    defineField({
      name: 'videoUrl',
      title: 'Video link',
      type: 'url',
      hidden: ({parent}) => parent?.mediaType !== 'video',
      description: 'Paste a public YouTube, Vimeo, or MP4 video link. Do not upload a video file.',
      validation: (rule) =>
        rule.custom((url, context) =>
          (context.parent as {mediaType?: string} | undefined)?.mediaType === 'video' && !url
            ? 'Add a link to the video.'
            : true,
        ),
    }),
    defineField({name: 'caption', title: 'Caption (optional)', type: 'string'}),
  ],
  preview: {
    select: {title: 'caption', mediaType: 'mediaType', media: 'image'},
    prepare({title, mediaType, media}) {
      const kind = mediaType === 'video' ? 'Video' : 'Photo'
      return {title: title || `Slideshow ${kind.toLowerCase()}`, subtitle: kind, media}
    },
  },
})
