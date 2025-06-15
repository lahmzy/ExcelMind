import React,{useState} from 'react'
import NoCurriculumYet from '../NoCurriculumYet'
import CurriculumDisplay from './CurriculumDisplay';

const SchoolCurriculum = () => {

  const [curriculumArray, setCurriculumArray] = useState(Array(1).fill(1));
  return (
    <div>
      {curriculumArray.length ? <CurriculumDisplay /> : <NoCurriculumYet />}
    </div>
  )
}

export default SchoolCurriculum
