import React from 'react';

interface ICurriculumSection {
  title: string;
  content: string;
}

interface ICurriculumPreviewProps {
  sections: ICurriculumSection[];
  fileLink:string
}



const CurriculumPreview: React.FC<ICurriculumPreviewProps> = ({ sections,fileLink }) => {
  return (
    <div className='bg-background grow px-[29px] py-8 rounded-[10px] gap-3 flex flex-col'>
      <h2 className="text-xl font-semibold mb-4">Curriculum Preview</h2>
      <main className="space-y-4 p-4 h-[550px] overflow-y-scroll default-scroll border border-grey-200 rounded-[5px] w-full">
         <article className="min-h-[200px] w-full">
          {fileLink ? (
            <embed
              src={`https://docs.google.com/gview?url=${encodeURIComponent(fileLink)}&embedded=true`}
              width="100%"
              height="400px"
              className="w-full min-h-[520px] border-none"
              style={{ border: "none" }}
            />
          ) : (
            <p className="text-center text-grey-500 mt-4">No preview available.</p>
          )}
        </article>
      </main>
    </div>
  );
};

export default CurriculumPreview;
