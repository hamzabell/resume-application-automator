import { useForm as useReactHookForm, type UseFormProps, type UseFormReturn } from 'react-hook-form';

export function useForm<T extends Record<string, any>>(props?: UseFormProps<T>): UseFormReturn<T> {
  return useReactHookForm<T>(props);
}