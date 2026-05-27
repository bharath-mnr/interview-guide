import GuideLayout from '../components/GuideLayout'
import { lldTopics } from '../data/lld'

export default function LLD() {
  return (
    <GuideLayout
      title="Low Level Design"
      subtitle="Complete Interview Guide — Design Systems • Patterns • Real-World Architecture"
      tagline="LLD Interview Prep"
      accentColor="#F59E0B"
      topics={lldTopics}
      stats={[
        { value: lldTopics.length, label: 'Topics' },
        { value: 'SOLID', label: 'Principles' },
        { value: 'UML', label: '+ Class Diagrams' },
        { value: 'Day 1', label: 'Ready' },
      ]}
    />
  )
}