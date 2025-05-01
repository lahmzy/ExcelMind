import useTermSession from '@/store/attendance-store';
import { useTerms } from '../../useTerms';
import { format,addDays,isAfter,addMonths } from "date-fns";
import { formatToISOStartOfDay } from '@/lib/utils';

type Props = {
  dateFormat?: number;
  isoVal?:boolean
  // ... other props
};

const useAvailableFilterDates = ({ dateFormat=2, isoVal}: Props) => {
  const { terms } = useTerms();
  const { term: schoolTerm } = useTermSession();

  const currentSchoolTerm = terms.find((item) => item.id === schoolTerm.termId);

  console.log(currentSchoolTerm)

  const getDateRangeLabels = (startIso: string, endIso: string) => {
    const startDate = new Date(startIso);
    const endDate = new Date(endIso);
    const dates = [];

    // For dateFormat 2, iterate month by month.
    if (dateFormat === 2) {
      // Set starting at the first day of the month.
      let current = new Date(startDate.getFullYear(), startDate.getMonth(), 1);
      const endMonth = new Date(endDate.getFullYear(), endDate.getMonth(), 1);
      while (!isAfter(current, endMonth)) {
        dates.push({
          value: !isoVal ? format(current, "MM-yyyy") : formatToISOStartOfDay(current), // e.g., 2025-04-01T00:00:00.000Z
          label: format(current, "MMM yyyy")   // e.g., Apr 2025
        });
        current = addMonths(current, 1);
      }
    } else {
      // Iterate day by day.
      let current = startDate;
      while (!isAfter(current, endDate)) {
        let formatted;
        switch (dateFormat) {
          case 3:
            formatted = {
              value: format(current, "yyyy-MM-dd"),
              label: format(current, "MMM dd, yyyy") // e.g., Apr 09, 2025
            };
            break;
          default:
            formatted = {
              value: format(current, "dd-MM-yyyy"),
              label: format(current, "dd-MM-yyyy")
            };
            break;
        }
        dates.push(formatted);
        current = addDays(current, 1);
      }
    }
    return dates;
  };

  const attendanceAvailableFilterDates =
  currentSchoolTerm?.startDate && currentSchoolTerm?.endDate
    ? getDateRangeLabels(currentSchoolTerm?.startDate, currentSchoolTerm?.endDate)
    : [];

  console.log(attendanceAvailableFilterDates)

  return { attendanceAvailableFilterDates };
};

export default useAvailableFilterDates;
