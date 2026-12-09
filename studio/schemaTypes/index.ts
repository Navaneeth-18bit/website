import {annualReport} from './documents/annualReport'
import {coreTeam} from './documents/coreTeam'
import {donationSettings} from './documents/donationSettings'
import {eventReport} from './documents/eventReport'
import {financialReport} from './documents/financialReport'
import {homePage} from './documents/homePage'
import {opinion} from './documents/opinion'
import {siteSettings} from './documents/siteSettings'
import {teamMember} from './documents/teamMember'
import {bankAccount} from './objects/bankAccount'
import {eventHead} from './objects/eventHead'
import {monthlyEventFinance} from './objects/monthlyEventFinance'
import {richText} from './objects/richText'
import {slideshowItem} from './objects/slideshowItem'

export const schemaTypes = [
  // Singleton documents
  siteSettings,
  donationSettings,
  homePage,
  // Collections
  coreTeam,
  eventReport,
  financialReport,
  annualReport,
  opinion,
  teamMember,
  // Reusable objects
  bankAccount,
  slideshowItem,
  eventHead,
  monthlyEventFinance,
  richText,
]
