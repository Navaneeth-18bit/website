import {ImageIcon} from '@sanity/icons/Image'
import {defineField, defineType} from 'sanity'

function isSupportedVideoLink(value: string | undefined) {
  if (!value) return true

  try {
    const url = new URL(value)
    if (url.protocol !== 'https:') return false

    const host = url.hostname.replace(/^www\./, '')
    const isVideoPlatform =
      host === 'youtube.com' ||
      host === 'm.youtube.com' ||
      host === 'youtu.be' ||
      host === 'vimeo.com' ||
      host === 'player.vimeo.com'
    const isVideoFile = /\.(mp4|webm|ogg)$/i.test(url.pathname)

    return isVideoPlatform || isVideoFile
  } catch {
    return false
  }
}

export const galleryItem = defineType({
  name: 'galleryItem',
  title: 'Photo or video',
  type: 'object',
  icon: ImageIcon,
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
            ? 'Choose a photo for this gallery item.'
            : true,
        ),
    }),
    defineField({
      name: 'videoUrl',
      title: 'Video link',
      type: 'url',
      hidden: ({parent}) => parent?.mediaType !== 'video',
      description:
        'Paste a public YouTube, Vimeo, or MP4/WebM/Ogg video link. Videos are streamed from that service.',
      validation: (rule) =>
        rule.uri({scheme: ['https']}).custom((value, context) => {
          if ((context.parent as {mediaType?: string} | undefined)?.mediaType !== 'video')
            return true
          if (!value) return 'Add a link to the video.'
          return isSupportedVideoLink(value) || 'Use a public YouTube, Vimeo, or video-file link.'
        }),
    }),
    defineField({
      name: 'caption',
      title: 'Caption (optional)',
      type: 'string',
      description: 'A short description shown with this photo or video.',
    }),
  ],
  preview: {
    select: {title: 'caption', mediaType: 'mediaType', media: 'image'},
    prepare({title, mediaType, media}) {
      const kind = mediaType === 'video' ? 'Video' : 'Photo'
      return {title: title || kind, subtitle: kind, media}
    },
  },
})
