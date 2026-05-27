import GuideLayout from '../components/GuideLayout'
import { sdeTopics } from '../data/sdeEssentials'

export default function SDEEssentials() {
  return (
    <GuideLayout
      title="SDE Essentials"
      subtitle="Real-World Developer Guide — 30 Topics • Production-Level • Day-1-Ready"
      tagline="Real-World SDE Guide"
      accentColor="#FF6B6B"
      topics={sdeTopics}
      stats={[
        { value: '30', label: 'Topics' },
        { value: 'React', label: '+ Vite + Spring Boot' },
        { value: 'Docker', label: '+ Git + Deploy' },
        { value: 'Day 1', label: 'Ready' },
      ]}
    />
  )
}
