import useTermSession from '@/store/attendance-store';
import { useTerms } from '../../useTerms';
import { format, addDays, isAfter, addMonths, isSameDay, parseISO } from 'date-fns';
import { formatToISOStartOfDay } from '@/lib/utils';

type Props = {
  dateFormat?: number;
  isoVal?: boolean;
};

const useAvailableFilterDates = ({ dateFormat = 2, isoVal }: Props) => {
  const { terms } = useTerms();
  const { term: schoolTerm } = useTermSession();

  const currentSchoolTerm = terms.find(item => item.id === schoolTerm.termId);

  const getDateRangeLabels = (startIso: string, endIso: string) => {
    const startDate = new Date(startIso);
    const endDate = new Date(endIso);
    const dates = [];

    if (dateFormat === 2) {
      let current = new Date(startDate.getFullYear(), startDate.getMonth(), 1);
      const endMonth = new Date(endDate.getFullYear(), endDate.getMonth(), 1);
      while (!isAfter(current, endMonth)) {
        dates.push({
          value: isoVal ? formatToISOStartOfDay(current) : format(current, 'MM-yyyy'),
          label: format(current, 'MMM yyyy'),
          rawDate: new Date(current), // for comparison
        });
        current = addMonths(current, 1);
      }
    } else {
      let current = startDate;
      while (!isAfter(current, endDate)) {
        const formattedDate = new Date(current);
        let formatted;
        switch (dateFormat) {
          case 3:
            formatted = {
              value: format(formattedDate, 'yyyy-MM-dd'),
              label: format(formattedDate, 'MMM dd, yyyy'),
              rawDate: formattedDate,
            };
            break;
          default:
            formatted = {
              value: format(formattedDate, 'dd-MM-yyyy'),
              label: format(formattedDate, 'dd-MM-yyyy'),
              rawDate: formattedDate,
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
      ? getDateRangeLabels(currentSchoolTerm.startDate, currentSchoolTerm.endDate)
      : [];

  const today = new Date();
  const matchToday = attendanceAvailableFilterDates.find(item =>
    isSameDay(item.rawDate, today)
  );

  const defaultValue = matchToday
    ? matchToday.value
    : attendanceAvailableFilterDates[0]?.value || '';

  return {
    attendanceAvailableFilterDates: attendanceAvailableFilterDates.map(({ rawDate, ...rest }) => rest),
    defaultValue,
  };
};

export default useAvailableFilterDates;
