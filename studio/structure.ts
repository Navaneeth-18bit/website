import {BarChartIcon} from '@sanity/icons/BarChart'
import {BookIcon} from '@sanity/icons/Book'
import {CalendarIcon} from '@sanity/icons/Calendar'
import {CommentIcon} from '@sanity/icons/Comment'
import {CogIcon} from '@sanity/icons/Cog'
import {CreditCardIcon} from '@sanity/icons/CreditCard'
import {HomeIcon} from '@sanity/icons/Home'
import {ImageIcon} from '@sanity/icons/Image'
import {StarIcon} from '@sanity/icons/Star'
import {UsersIcon} from '@sanity/icons/Users'
import type {StructureBuilder, StructureResolver} from 'sanity/structure'

export const SINGLETON_IDS = [
  'siteSettings',
  'donationSettings',
  'homePage',
  'gallery',
  'initiatives',
]

const singleton = (S: StructureBuilder, typeName: string, title: string, icon: typeof CogIcon) =>
  S.listItem()
    .title(title)
    .id(typeName)
    .icon(icon)
    .child(S.document().schemaType(typeName).documentId(typeName).title(title))

export const structure: StructureResolver = (S) =>
  S.list()
    .title('Thanal MEC')
    .items([
      singleton(S, 'siteSettings', 'Site, Branding & Contact Settings', CogIcon),
      singleton(S, 'donationSettings', 'Donation QR & Bank Details', CreditCardIcon),
      singleton(S, 'homePage', 'Home Page (Slideshow & Numbers)', HomeIcon),
      singleton(S, 'gallery', 'Gallery', ImageIcon),
      singleton(S, 'initiatives', 'Initiatives', StarIcon),
      S.divider(),
      S.listItem()
        .title('Core Team')
        .icon(UsersIcon)
        .child(
          S.documentTypeList('coreTeam')
            .title('Core Team')
            .defaultOrdering([{field: 'startYear', direction: 'desc'}]),
        ),
      S.listItem()
        .title('Event Reports')
        .icon(CalendarIcon)
        .child(
          S.documentTypeList('eventReport')
            .title('Event Reports')
            .defaultOrdering([{field: 'eventDate', direction: 'desc'}]),
        ),
      S.listItem()
        .title('Monthly Financial Reports')
        .icon(BarChartIcon)
        .child(
          S.documentTypeList('financialReport')
            .title('Monthly Financial Reports')
            .defaultOrdering([
              {field: 'year', direction: 'desc'},
              {field: 'month', direction: 'desc'},
            ]),
        ),
      S.listItem()
        .title('Annual Reports (Blog)')
        .icon(BookIcon)
        .child(
          S.documentTypeList('annualReport')
            .title('Annual Reports (Blog)')
            .defaultOrdering([{field: 'publishedAt', direction: 'desc'}]),
        ),
      S.listItem()
        .title("People's Opinions")
        .icon(CommentIcon)
        .child(
          S.documentTypeList('opinion')
            .title("People's Opinions")
            .defaultOrdering([{field: '_createdAt', direction: 'desc'}]),
        ),
    ])
