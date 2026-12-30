import { useIntl } from '@umijs/max';
import { useEffect } from 'react';

// Keep the document and its portals in sync with the language actually rendered,
// including in-place switches after lazy locale messages finish loading.
export default function DocumentLanguage() {
  const { locale } = useIntl();
  useEffect(() => {
    document.documentElement.lang = locale;
  }, [locale]);
  return null;
}
