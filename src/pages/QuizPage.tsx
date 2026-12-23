import { Trophy } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import { PageHero } from '../components/content/PageHero'
import { Leaderboard } from '../components/quiz/Leaderboard'
import { QuizRunner } from '../components/quiz/QuizRunner'
import { Reveal } from '../components/ui/Reveal'
import { Container } from '../components/ui/Section'
import { useDemoT } from '../hooks/useDemoT'
import { useLeaderboard } from '../hooks/useLeaderboard'
import { getNickname } from '../services/quizStore'

export default function QuizPage() {
  const { t } = useTranslation()
  const { t: td } = useDemoT()
  const board = useLeaderboard()
  return (
    <>
      <PageHero icon={Trophy} title={t('nav.quiz')} intro={td('quizUi.pageIntro')} />
      <section className="py-12 sm:py-16">
        <Container className="max-w-5xl space-y-10">
          <QuizRunner board={board} />
          <Reveal>
            <Leaderboard mode={board.mode} rows={board.rows} fellBack={board.fellBack} loading={board.loading} onRefresh={() => void board.refresh()} me={getNickname()} />
          </Reveal>
        </Container>
      </section>
    </>
  )
}
