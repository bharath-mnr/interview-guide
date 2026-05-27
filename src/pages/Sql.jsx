import GuideLayout from '../components/GuideLayout'
import { sqlTopics } from '../data/sql'

export default function SQL() {
  return (
    <GuideLayout
      title="SQL"
      subtitle="Complete Interview Guide — Queries • Optimization • DB Design"
      tagline="SQL Interview Prep"
      accentColor="#60A5FA"
      topics={sqlTopics}
      stats={[
        { value: sqlTopics.length, label: 'Topics' },
        { value: 'DDL', label: '+ DML + DCL' },
        { value: 'Joins', label: '+ Indexes + Views' },
        { value: 'Day 1', label: 'Ready' },
      ]}
    />
  )
}