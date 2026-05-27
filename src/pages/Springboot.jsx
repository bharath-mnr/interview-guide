import GuideLayout from '../components/GuideLayout'
import { springTopics } from '../data/springBoot'

export default function SpringBoot() {
  return (
    <GuideLayout
      title="Spring Boot"
      subtitle="Complete Interview Guide — Core to Advanced • Production-Ready"
      tagline="Spring Boot Interview Prep"
      accentColor="#34D399"
      topics={springTopics}
      stats={[
        { value: springTopics.length, label: 'Topics' },
        { value: 'IoC', label: '+ DI + AOP' },
        { value: 'REST', label: '+ JPA + Security' },
        { value: 'Day 1', label: 'Ready' },
      ]}
    />
  )
}