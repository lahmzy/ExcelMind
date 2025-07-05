import useTermSession from '@/store/attendance-store';
import { useTerms } from '@/hooks/graphql/queries/admin/useTerms';
import { format, addDays, isAfter, addMonths, isSameDay } from 'date-fns';
import { formatToISOStartOfDay } from '@/lib/utils';

type FilterOption = { value: string; label: string; rawDate: Date };
type Props = {
  dateFormat?: number;
  isoVal?: boolean;
};

const useAvailableFilterDates = ({ dateFormat = 2, isoVal }: Props) => {
  const { terms } = useTerms();
  const { term: schoolTerm } = useTermSession();

  // Find the current school term's start/end
  const currentTerm = terms.find(item => item.id === schoolTerm.termId);

  // Build date buckets based on format
  const getDateRangeLabels = (startIso: string, endIso: string): FilterOption[] => {
    const startDate = new Date(startIso);
    const endDate = new Date(endIso);
    const dates: FilterOption[] = [];

    if (dateFormat === 2) {
      // monthly buckets
      let cursor = new Date(startDate.getFullYear(), startDate.getMonth(), 1);
      const endMonth = new Date(endDate.getFullYear(), endDate.getMonth(), 1);
      while (!isAfter(cursor, endMonth)) {
        dates.push({
          value: isoVal
            ? formatToISOStartOfDay(cursor)
            : format(cursor, 'MM-yyyy'),
          label: format(cursor, 'MMM yyyy'),
          rawDate: new Date(cursor),
        });
        cursor = addMonths(cursor, 1);
      }
    } else {
      // daily buckets or other formats
      let cursor = new Date(startDate);
      const endDay = new Date(endDate);
      while (!isAfter(cursor, endDay)) {
        let val: string;
        let lbl: string;
        if (dateFormat === 3) {
          val = format(cursor, 'yyyy-MM-dd');
          lbl = format(cursor, 'MMM dd, yyyy');
        } else {
          // default to dd-MM-yyyy
          val = format(cursor, 'dd-MM-yyyy');
          lbl = val;
        }
        dates.push({ value: val, label: lbl, rawDate: new Date(cursor) });
        cursor = addDays(cursor, 1);
      }
    }
    return dates;
  };

  const attendanceAvailableFilterDates: FilterOption[] =
    currentTerm?.startDate && currentTerm?.endDate
      ? getDateRangeLabels(currentTerm.startDate, currentTerm.endDate)
      : [];

  const today = new Date();
  let defaultValue: string;

  if (dateFormat === 2) {
    // match current month + year
    const match = attendanceAvailableFilterDates.find(
      item =>
        item.rawDate.getMonth() === today.getMonth() &&
        item.rawDate.getFullYear() === today.getFullYear()
    );
    defaultValue = match
      ? (isoVal
          ? formatToISOStartOfDay(match.rawDate)
          : format(match.rawDate, 'MM-yyyy'))
      : attendanceAvailableFilterDates[0]?.value || '';
  } else {
    // exact-day fallback
    const match = attendanceAvailableFilterDates.find(item =>
      isSameDay(item.rawDate, today)
    );
    defaultValue = match
      ? match.value
      : attendanceAvailableFilterDates[0]?.value || '';
  }

  // Strip rawDate when returning to UI
  const options = attendanceAvailableFilterDates.map(({ rawDate, ...rest }) => rest);

  return { attendanceAvailableFilterDates: options, defaultValue };
};

export default useAvailableFilterDates;
