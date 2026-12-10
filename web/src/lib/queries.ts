export const SITE_SETTINGS_QUERY = `
  *[_id == "siteSettings"][0]{
    _id,
    siteTitle,
    primaryLogo{ ..., asset->{ _id, url, metadata { dimensions } } },
    darkModeLogo{ ..., asset->{ _id, url, metadata { dimensions } } },
    footerLogo{ ..., asset->{ _id, url, metadata { dimensions } } },
    favicon{ ..., asset->{ _id, url, metadata { dimensions } } },
    logoAltText,
    donationsEnabled,
    announcementText,
    email,
    phone,
    instagramUrl,
    youtubeUrl
  }
`;

export const DONATION_SETTINGS_QUERY = `
  *[_id == "donationSettings"][0]{
    _id,
    upiQrCode{ ..., asset->{ _id, url, metadata { dimensions } } },
    upiId,
    bankAccount
  }
`;

export const HOME_PAGE_QUERY = `
  *[_id == "homePage"][0]{
    _id,
    heroDescription,
    slideshowMedia[]{
      _key,
      mediaType,
      videoUrl,
      caption,
      image{ ..., asset->{ _id, url, metadata { lqip, dimensions } } }
    },
    totalCharitySpentLabel,
    totalCharitySpent,
    foodPacketsDonatedLabel,
    foodPacketsDonated,
    dialysisKitsDonatedLabel,
    dialysisKitsDonated
  }
`;

export const GALLERY_QUERY = `
  *[_type == "gallery"] | order(_updatedAt desc)[0]{
    _id,
    items[]{
      _key,
      mediaType,
      videoUrl,
      caption,
      image{ ..., asset->{ _id, url, metadata { lqip, dimensions } } }
    }
  }
`;

const TEAM_MEMBER_FIELDS = `{
      _key,
      "_id": coalesce(@->_id, _key),
      "name": coalesce(@->name, name),
      "position": coalesce(@->position, position),
      "photo": coalesce(@->photo, photo){ ..., asset->{ _id, url, metadata { lqip, dimensions } } }
    }`;

export const CORE_TEAM_PREVIEW_QUERY = `
  *[_type == "coreTeam"] | order(coalesce(isCurrent, false) desc, startYear desc)[0]{
    year,
    "members": members[0...4]${TEAM_MEMBER_FIELDS}
  }
`;

export const CORE_TEAMS_QUERY = `
  *[_type == "coreTeam"] | order(startYear desc){
    _id,
    year,
    startYear,
    isCurrent,
    members[]${TEAM_MEMBER_FIELDS}
  }
`;

export const EVENT_PREVIEW_QUERY = `
  *[_type == "eventReport" && defined(slug.current)] | order(eventDate desc, _id asc)[0...3]{
    _id, title, "slug": slug.current, eventDate, coverImage
  }
`;

export const EVENT_REPORTS_LIST_QUERY = `
  *[_type == "eventReport"] | order(eventDate desc){
    _id,
    title,
    "slug": slug.current,
    eventDate,
    coverImage{ ..., asset->{ _id, url, metadata { lqip, dimensions } } },
    eventHeads[]{
      _key,
      _type == "reference" => {
        "name": @->name,
        "role": @->position,
        "photo": @->photo{ ..., asset->{ _id, url, metadata { lqip, dimensions } } }
      },
      _type == "eventHead" => {
        name,
        photo{ ..., asset->{ _id, url, metadata { lqip, dimensions } } }
      }
    },
    amountSpent,
    revenue,
    profit
  }
`;

export const EVENT_REPORT_DETAIL_QUERY = `
  *[_type == "eventReport" && slug.current == $slug][0]{
    _id,
    title,
    "slug": slug.current,
    eventDate,
    coverImage{ ..., asset->{ _id, url, metadata { lqip, dimensions } } },
    eventHeads[]{
      _key,
      _type == "reference" => {
        "name": @->name,
        "role": @->position,
        "photo": @->photo{ ..., asset->{ _id, url, metadata { lqip, dimensions } } }
      },
      _type == "eventHead" => {
        name,
        photo{ ..., asset->{ _id, url, metadata { lqip, dimensions } } }
      }
    },
    amountSpent,
    revenue,
    profit,
    content[]{
      ...,
      _type == "image" => {
        ...,
        asset->{ _id, url, metadata { lqip, dimensions } }
      }
    }
  }
`;

export const FINANCIAL_REPORTS_QUERY = `
  *[_type == "financialReport"] | order(year desc, month desc){
    _id,
    year,
    month,
    events[]{
      _key,
      eventName,
      revenue,
      expense,
      profit
    },
    grossRevenue,
    grossExpense,
    grossProfit,
    closingBalanceInAccount,
    closingBalanceInHand
  }
`;

export const ANNUAL_REPORTS_LIST_QUERY = `
  *[_type == "annualReport"] | order(publishedAt desc){
    _id,
    title,
    "slug": slug.current,
    year,
    publishedAt,
    coverImage{ ..., asset->{ _id, url, metadata { lqip, dimensions } } },
    summary
  }
`;

export const ANNUAL_REPORT_DETAIL_QUERY = `
  *[_type == "annualReport" && slug.current == $slug][0]{
    _id,
    title,
    "slug": slug.current,
    year,
    publishedAt,
    coverImage{ ..., asset->{ _id, url, metadata { lqip, dimensions } } },
    summary,
    content[]{
      ...,
      _type == "image" => {
        ...,
        asset->{ _id, url, metadata { lqip, dimensions } }
      }
    }
  }
`;

export const OPINIONS_QUERY = `
  *[_type == "opinion"] | order(_createdAt desc){
    _id,
    name,
    designation,
    content,
    photo{ ..., asset->{ _id, url, metadata { lqip, dimensions } } }
  }
`;

export const INITIATIVES_QUERY = `
  *[_id == "initiatives"][0]{
    _id,
    "featuredEvents": featuredEvents[]->{
      _id,
      title,
      "slug": slug.current,
      eventDate,
      coverImage{ ..., asset->{ _id, url, metadata { lqip, dimensions } } },
      "excerpt": pt::text(content)
    }
  }
`;
