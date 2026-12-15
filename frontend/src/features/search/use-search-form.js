import { SEARCH_PARAMS_KEYS } from '@/config/app.config';
import { searchFormSchema } from '@/lib/validators/search-form-validator';
import { zodResolver } from '@hookform/resolvers/zod';
import dayjs from 'dayjs';
import { useEffect, useMemo } from 'react';
import { useForm } from 'react-hook-form';
import { useNavigate, useSearchParams } from 'react-router';

export default function useSearchForm() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();

  const today = dayjs().startOf('day');
  const readDate = (key, fallback) => {
    const value = searchParams.get(key);
    const parsed = value ? dayjs(value) : fallback;
    return parsed.isValid() && !parsed.isBefore(today) ? parsed : fallback;
  };
  const from = readDate(SEARCH_PARAMS_KEYS.CHECKIN, today);
  const end = readDate(SEARCH_PARAMS_KEYS.CHECKOUT, from.add(1, 'day'));
  const defaultValues = {
    city: searchParams.get(SEARCH_PARAMS_KEYS.LOCATION) || '',
    roomsCount: parseInt(searchParams.get(SEARCH_PARAMS_KEYS.ROOMS)) || 1,
    bookingDates: {
      from: from.toDate(),
      to: (end.isAfter(from) ? end : from.add(1, 'day')).toDate(),
    },
  };

  const form = useForm({
    resolver: zodResolver(searchFormSchema),
    defaultValues,
  });

  useEffect(() => {
    form.reset(defaultValues);
  }, [searchParams]);

  function searchSubmitHandler(data) {
    const sendData = {
      city: data.city.trim(),
      roomsCount: data.roomsCount,
      startDate: dayjs(data.bookingDates.from).format('YYYY-MM-DD'),
      endDate: dayjs(data.bookingDates.to).format('YYYY-MM-DD'),
    };
    console.log('Search data', sendData);
    const params = new URLSearchParams(sendData);
    navigate(`/search?${params.toString()}`);
  }

  return { form, searchSubmitHandler };
}
