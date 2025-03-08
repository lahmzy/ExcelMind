import React,{useState} from 'react'
import RatingIndices from './RatingIndices'
import RatingsTable from './RatingsTable';

const StudentAttributes = () => {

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
        onChange={handleAffectiveChange}
      />

      <RatingsTable
        attributeName="Psychomotor"
        subCategories={psychomotorSubcategories}
        ratings={psychomotorRatings}
        onChange={handlePsychomotorChange}
      />
   
    </div>
  )
}

export default StudentAttributes
