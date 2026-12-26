import { EducationalGoals } from '../components/home/EducationalGoals'
import { HeroSection } from '../components/home/HeroSection'
import { LatestUpdates } from '../components/home/LatestUpdates'
import { PartnersSection } from '../components/home/PartnersSection'
import { ProjectShowcase } from '../components/home/ProjectShowcase'
import { ProjectStats } from '../components/home/ProjectStats'
import { ProjectTimeline } from '../components/home/ProjectTimeline'
import { QuickLinksSection } from '../components/home/QuickLinksSection'
import { QuizBannerSection } from '../components/home/QuizBannerSection'
import { StudentGroups } from '../components/home/StudentGroups'
import { WelcomeSection } from '../components/home/WelcomeSection'

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <WelcomeSection />
      <ProjectStats />
      <QuickLinksSection />
      <QuizBannerSection />
      <div className="h-8 sm:h-12" />
      <ProjectTimeline />
      <LatestUpdates />
      <StudentGroups />
      <PartnersSection />
      <EducationalGoals />
      <ProjectShowcase />
    </>
  )
}
