import type { HomeCampaignItem, HomeNewsItem } from '@/lib/homeContentTypes'
import { type HomeDashSlice } from './HomeFragments'
import { HomeStorytelling } from './HomeStorytelling'

type HomePublicContentProps = {
  dash: HomeDashSlice
  news: HomeNewsItem[]
  campaigns: HomeCampaignItem[]
}

export default function HomePublicContent({
  dash: _dash,
  news: _news,
  campaigns: _campaigns,
}: HomePublicContentProps) {
  return <HomeStorytelling />
}
