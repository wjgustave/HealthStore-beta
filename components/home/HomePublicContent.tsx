import type { CaseStudy } from '@/lib/conceptHomeTypes'
import type { HomeCampaignItem, HomeNewsItem } from '@/lib/homeContentTypes'
import { type HomeDashSlice } from './HomeFragments'
import { HomeCaseStudiesBand } from './CaseStudies'
import { HomeStorytelling } from './HomeStorytelling'

type HomePublicContentProps = {
  dash: HomeDashSlice
  news: HomeNewsItem[]
  campaigns: HomeCampaignItem[]
  caseStudies: CaseStudy[]
}

/**
 * Everything below the hero, as full-width bands that alternate white and the page grey.
 * Each band holds an NHS width container and main wrapper.
 */
export default function HomePublicContent({
  dash: _dash,
  news: _news,
  campaigns: _campaigns,
  caseStudies,
}: HomePublicContentProps) {
  return (
    <>
      <HomeStorytelling />
      <HomeCaseStudiesBand caseStudies={caseStudies} />
    </>
  )
}
