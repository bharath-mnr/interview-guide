import GuideLayout from '../components/GuideLayout'
import { javaOOPTopics } from '../data/javaOOP'

export default function JavaOOP() {
  return (
    <GuideLayout
      title="Java OOP"
      subtitle="Complete Interview Guide — 26 Topics • Deep • Crisp • Interview-Ready"
      tagline="Java Interview Prep"
      accentColor="#9B6FFF"
      topics={javaOOPTopics}
      stats={[
        { value: '26', label: 'Topics' },
        { value: '4', label: 'OOP Pillars' },
        { value: '5', label: 'SOLID Principles' },
        { value: '6', label: 'Design Patterns' },
      ]}
    />
  )
}
