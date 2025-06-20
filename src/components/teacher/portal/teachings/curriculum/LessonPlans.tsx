import LessonNotesList from "./LessonNotesList";
import LessonPlanCreate from "./LessonPlanCreate";

const LessonPlans = () => {
  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <div className="flex gap-10 items-center">
          <p className="text-lg font-bold text-black">Lesson Plans</p>
        </div>
        {/* CTA */}
        <div className="flex justify-end gap-5">
          <LessonPlanCreate />
        </div>
      </div>
      <LessonNotesList />
    </div>
  );
}


export default LessonPlans