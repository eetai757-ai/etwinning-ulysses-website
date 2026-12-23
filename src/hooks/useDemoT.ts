import { useTranslation } from 'react-i18next'

/** Translation helper for the demonstration content, which lives under the `demo` key of each translation.json. */
export const useDemoT = () => useTranslation(undefined, { keyPrefix: 'demo' })
