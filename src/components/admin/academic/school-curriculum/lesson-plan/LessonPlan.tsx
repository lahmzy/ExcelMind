import React,{useState} from 'react'
import LessonPlanDisplay from './LessonPlanDisplay';
import NoLessonPlanConfiguration from './NoLessonPlanConfiguration';

const LessonPlan = () => {

  const [lessonPlan, setLessonPlan] = useState(Array(1).fill(1));

  return (
    <div>

        {lessonPlan.length ? <LessonPlanDisplay /> : <NoLessonPlanConfiguration /> }
    </div>
  )
}

export default LessonPlan
