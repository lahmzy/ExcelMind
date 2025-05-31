import React,{useState,FC,useEffect} from 'react'
import RatingIndices from './RatingIndices'
import RatingsTable from './RatingsTable';
import { useParams } from 'next/navigation';
import useAdminGetStudentResultDetail from '@/hooks/graphql/queries/admin/result-management/useAdminGetStudentResultDetail';

interface StudentAttributesProps{
  classLevelId:string
  studentId:string
}

const AdminStudentAttributes:FC<StudentAttributesProps> = ({classLevelId,studentId}) => {


  const params = useParams<{ resultId: string }>();
  
  
  
    const {data,loading} = useAdminGetStudentResultDetail({resultId:params?.resultId})
  

    const affectiveSubcategories = [
        "Honesty",
        "Attentiveness",
        "Neatness",
        "Politeness",
        "Obedience",
      ];
      
      const psychomotorSubcategories = [
        "Handling of Tools",
        "Drawing/Painting",
        "Handwriting",
        "Public Speaking",
        "Sport/Games",
      ];

    const [affectiveRatings, setAffectiveRatings] = useState<Record<string, number | null>>({
        Honesty: null,
        Attentiveness: null,
        Neatness: null,
        Politeness: null,
        Obedience: null,
      });
    
      const [psychomotorRatings, setPsychomotorRatings] = useState<Record<string, number | null>>({
        "Handling of Tools": null,
        "Drawing/Painting": null,
        "Handwriting":null,
        "Public Speaking":null,
        "Sport/Games": null,
      });


      useEffect(() => {
    const rating = data?.rating

    if (rating?.affective?.length) {
      const updatedAffective: Record<string, number | null> = {}
      rating.affective.forEach((item: any) => {
        updatedAffective[item.trait] = item.rating
      })
      setAffectiveRatings(prev => ({ ...prev, ...updatedAffective }))
    }

    if (rating?.psychomotor?.length) {
      const updatedPsychomotor: Record<string, number | null> = {}
      rating.psychomotor.forEach((item: any) => {
        // Match 'Drawing and Painting' to 'Drawing/Painting'
        const mappedTrait =
          item.trait === 'Drawing and Painting' ? 'Drawing/Painting' :
          item.trait === 'Sport and Games' ? 'Sport/Games' :
          item.trait
        updatedPsychomotor[mappedTrait] = item.rating
      })
      setPsychomotorRatings(prev => ({ ...prev, ...updatedPsychomotor }))
    }
  }, [data])
    
      const handleAffectiveChange = (subcategory:string, rating:number) => {
        setAffectiveRatings((prev) => ({
          ...prev,
          [subcategory]: rating,
        }));
      };
    
      const handlePsychomotorChange = (subcategory:string, rating:number) => {
        setPsychomotorRatings((prev) => ({
          ...prev,
          [subcategory]: rating,
        }));
      };
  return (
    <div className='flex items-center gap-4 mt-4'>
      <RatingIndices />
      
      <RatingsTable
        attributeName="Affective"
        subCategories={affectiveSubcategories}
        ratings={affectiveRatings}
        onChange={() => {}}
      />

      <RatingsTable
        attributeName="Psychomotor"
        subCategories={psychomotorSubcategories}
        ratings={psychomotorRatings}
         onChange={() => {}}
      />
   
    </div>
  )
}

export default AdminStudentAttributes
