import { useTranslation } from 'react-i18next'
import { ApiError } from '../../services/api'

/** Turns an API error into a readable, translated message. */
export function useApiErrorMessage() {
  const { t } = useTranslation()
  return (err: unknown) => (err instanceof ApiError ? t(`admin.errors.${err.code}`) : t('admin.errors.generic'))
}
