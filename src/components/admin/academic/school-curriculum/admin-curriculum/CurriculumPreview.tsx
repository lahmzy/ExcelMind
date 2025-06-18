import React from 'react';

interface ICurriculumSection {
  title: string;
  content: string;
}

interface ICurriculumPreviewProps {
  sections: ICurriculumSection[];
}

const CurriculumPreview: React.FC<ICurriculumPreviewProps> = ({ sections }) => {
  return (
    <div className='bg-background grow px-[29px] py-8 rounded-[10px] gap-3 flex flex-col'>
      <h2 className="text-xl font-semibold mb-4">Curriculum Preview</h2>
      <main className="space-y-4 p-4 h-[550px] overflow-y-scroll default-scroll border border-grey-200 rounded-[5px] w-full">
        {sections.map((section, index) => (
          <article key={index}>
            <h3 className="text-lg font-medium">{section.title}</h3>
            <p className="text-gray-700">{section.content}</p>
          </article>
        ))}
      </main>
    </div>
  );
};

export default CurriculumPreview;
