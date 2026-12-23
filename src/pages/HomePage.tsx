import { EducationalGoals } from '../components/home/EducationalGoals'
import { HeroSection } from '../components/home/HeroSection'
import { LatestUpdates } from '../components/home/LatestUpdates'
import { QuizTeaser } from '../components/home/QuizTeaser'
import { PartnersSection } from '../components/home/PartnersSection'
import { ProjectShowcase } from '../components/home/ProjectShowcase'
import { ProjectStats } from '../components/home/ProjectStats'
import { ProjectTimeline } from '../components/home/ProjectTimeline'
import { StudentGroups } from '../components/home/StudentGroups'
import { WelcomeSection } from '../components/home/WelcomeSection'

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <WelcomeSection />
      <ProjectStats />
      <div className="h-20 sm:h-24" />
      <ProjectTimeline />
      <LatestUpdates />
      <StudentGroups />
      <QuizTeaser />
      <PartnersSection />
      <EducationalGoals />
      <ProjectShowcase />
    </>
  )
}
