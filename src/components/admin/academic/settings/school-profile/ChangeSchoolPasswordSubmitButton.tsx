import React,{FC} from 'react'

interface SubmitButtonProps {
    isSubmitting?: boolean;
    submitText?: string;
    formId?: string
    isLoading?: boolean;
   
}

const ChangeSchoolPasswordSubmitButton:FC<SubmitButtonProps> = ({isSubmitting,submitText,formId}) => {
  return (
    <div className="flex gap-2 items-center font-medium self-end">
        <button type="button" className="bg-white md:text-base text-sm text-custom-blue px-5 py-2 rounded-md border md:h-11 h-9 border-gray-200">
          Cancel
        </button>

        {/* Submit Button */}
        <button
          type="submit"
          form={formId}
          className="bg-custom-blue text-white  md:text-base text-sm px-3 lg:px-5 py-2 md:h-11 h-9 rounded-md"
          disabled={isSubmitting}
        >
          {isSubmitting ? "Submitting..." : submitText ? submitText : "Save and go to next step"}
        </button>
      </div>
  )
}

export default ChangeSchoolPasswordSubmitButton