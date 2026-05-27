import GuideLayout from '../components/GuideLayout'
import { restTopics } from '../data/restAPI'

export default function RestAPI() {
  return (
    <GuideLayout
      title="REST API"
      subtitle="Complete Interview Guide — 19 Topics • Fundamentals to Advanced"
      tagline="REST API Interview Prep"
      accentColor="#00C2FF"
      topics={restTopics}
      stats={[
        { value: '19', label: 'Topics' },
        { value: '6', label: 'REST Principles' },
        { value: '13', label: 'Status Codes' },
        { value: '4', label: 'Rate Limit Strategies' },
      ]}
    />
  )
}
