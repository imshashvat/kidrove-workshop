import { useState } from 'react';
import type { EnquiryFormData } from '../lib/validators';

type EnquiryState = {
  loading: boolean;
  success: boolean;
  error: string | null;
};

export function useEnquiry() {
  const [state, setState] = useState<EnquiryState>({
    loading: false,
    success: false,
    error: null,
  });

  const submit = async (data: EnquiryFormData): Promise<boolean> => {
    setState({ loading: true, success: false, error: null });

    try {
      const apiBase = import.meta.env.VITE_API_URL || '';
      const res = await fetch(`${apiBase}/api/enquiry`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });

      const json = await res.json();

      if (!res.ok) {
        const msg =
          json?.errors?.[0]?.msg ||
          json?.message ||
          'Something went wrong. Please try again.';
        setState({ loading: false, success: false, error: msg });
        return false;
      }

      setState({ loading: false, success: true, error: null });
      return true;
    } catch {
      setState({
        loading: false,
        success: false,
        error: 'Network error. Please check your connection and try again.',
      });
      return false;
    }
  };

  const reset = () => setState({ loading: false, success: false, error: null });

  return { ...state, submit, reset };
}
