import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Loader2, CheckCircle2, AlertCircle, User, Mail, Baby, MapPin, Users } from 'lucide-react';
import { useEnquiry } from '../hooks/useEnquiry';

/* ─── Extended schema for full enrollment ─────────────────────── */
const enrollSchema = z.object({
  parentName: z
    .string()
    .min(2, 'Name must be at least 2 characters')
    .max(60, 'Name is too long')
    .regex(/^[a-zA-Z\s'\-]+$/, 'Only letters, spaces, hyphens allowed'),
  childName: z
    .string()
    .min(2, "Child's name must be at least 2 characters")
    .max(60, 'Name is too long'),
  email: z
    .string()
    .email('Please enter a valid email address')
    .max(100, 'Email is too long'),
  phone: z
    .string()
    .regex(/^[6-9]\d{9}$/, 'Enter valid 10-digit Indian mobile number'),
  childAge: z
    .string()
    .min(1, "Child's age is required")
    .refine((v) => Number(v) >= 8 && Number(v) <= 14, 'Age must be between 8 and 14'),
  city: z
    .string()
    .min(2, 'City is required')
    .max(50, 'City name is too long'),
  heardFrom: z.string().optional(),
  agreeTerms: z.boolean().refine((v) => v === true, {
    message: 'You must agree to the terms',
  }),
});

type EnrollFormData = z.infer<typeof enrollSchema>;

function Field({ id, label, error, required = false, children }: {
  id: string; label: string; error?: string; required?: boolean; children: React.ReactNode;
}) {
  return (
    <div>
      <label htmlFor={id} className="block text-sm font-semibold mb-1.5" style={{ color: '#374151' }}>
        {label}{required && <span style={{ color: '#EF4444' }}> *</span>}
      </label>
      {children}
      {error && (
        <p className="mt-1 flex items-center gap-1 text-xs font-medium" style={{ color: '#EF4444' }}>
          <AlertCircle size={12} />{error}
        </p>
      )}
    </div>
  );
}

const iconStyle = {
  color: '#9CA3AF',
  position: 'absolute' as const,
  left: '14px',
  top: '50%',
  transform: 'translateY(-50%)',
  pointerEvents: 'none' as const,
  flexShrink: 0,
  zIndex: 10,
};

export default function RegistrationForm() {
  const { loading, success, error, submit, reset } = useEnquiry();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<EnrollFormData>({ resolver: zodResolver(enrollSchema) });

  const onSubmit = async (data: EnrollFormData) => {
    await submit({
      name: data.parentName,
      email: data.email,
      phone: data.phone,
      childAge: data.childAge,
      // pass extra fields via the hook
      ...({ childName: data.childName, city: data.city, heardFrom: data.heardFrom } as object),
    } as Parameters<typeof submit>[0]);
  };

  /* ── Success state ── */
  if (success) {
    const ref = `KDR-${Date.now().toString().slice(-6)}`;
    return (
      <section id="register" className="py-14 bg-white">
        <div className="max-w-lg mx-auto px-4 sm:px-6">
          <div className="kr-card p-10 text-center">
            <div className="w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-5"
                 style={{ background: '#D1FAE5' }}>
              <CheckCircle2 size={44} style={{ color: '#10B981' }} />
            </div>
            <div className="inline-block bg-purple-50 text-purple-700 font-mono font-bold text-sm px-4 py-1.5 rounded-full mb-4">
              Ref: {ref}
            </div>
            <h3 className="text-2xl font-extrabold mb-3" style={{ color: '#111827' }}>
              Enrollment Confirmed! 🎉
            </h3>
            <p className="mb-2 leading-relaxed text-sm" style={{ color: '#374151' }}>
              Thank you for enrolling in the <strong>AI &amp; Robotics Summer Workshop</strong>.
              Save your reference number above.
            </p>
            <p className="text-sm mb-6" style={{ color: '#6B7280' }}>
              Our team will call/WhatsApp you within <strong>24 hours</strong> with
              the payment link and joining instructions.
            </p>
            {/* Next steps */}
            <div className="text-left bg-purple-50 rounded-xl p-4 mb-6 space-y-2 text-sm" style={{ color: '#374151' }}>
              <p className="font-bold text-purple-700 mb-2">📋 Next Steps</p>
              {['Check your email for a confirmation message',
                'Our team will WhatsApp you the payment link',
                'Complete payment to lock your seat',
                'Receive Zoom link + welcome kit before 13 July'].map((s, i) => (
                <div key={i} className="flex items-center gap-2">
                  <span className="w-5 h-5 rounded-full bg-purple-600 text-white text-xs flex items-center justify-center flex-shrink-0 font-bold">{i + 1}</span>
                  <span>{s}</span>
                </div>
              ))}
            </div>
            <button id="form-register-another" onClick={reset} className="kr-btn-primary">
              Enroll Another Child
            </button>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section id="register" className="py-14 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">

          {/* ── Left: info panel ── */}
          <div>
            <div className="inline-block bg-amber-100 text-amber-700 font-bold text-xs px-3 py-1.5 rounded-full mb-3">
              🔥 Only 24 Seats Left
            </div>
            <h2 className="kr-section-title mb-3">Enroll in the Workshop</h2>
            <p className="text-base mb-8" style={{ color: '#6B7280' }}>
              Secure your child's spot in the AI &amp; Robotics Summer Workshop.
              Fill in the details and our team will contact you within 24 hours with the payment link.
            </p>

            {/* Workshop summary card */}
            <div className="kr-card p-6 mb-6" style={{ borderLeft: '4px solid #7C3AED' }}>
              <h3 className="font-bold text-base mb-4" style={{ color: '#111827' }}>
                🤖 AI &amp; Robotics Summer Workshop
              </h3>
              {[
                ['👶 Age Group',  '8 – 14 Years'],
                ['📅 Start Date', '15 July 2026'],
                ['⏱ Duration',   '4 Weeks (Mon–Fri)'],
                ['💻 Mode',      'Online — Live on Zoom'],
                ['💰 Fee',       '₹2,999  |  Early Bird ₹2,499'],
                ['🪑 Seats',     'Only 24 remaining!'],
              ].map(([k, v]) => (
                <div key={k} className="flex justify-between text-sm py-2 border-b border-gray-100 last:border-0">
                  <span style={{ color: '#6B7280' }}>{k}</span>
                  <span className="font-semibold text-right" style={{ color: '#111827' }}>{v}</span>
                </div>
              ))}
            </div>

            <div className="space-y-3">
              {[
                { icon: '✅', text: 'No payment needed now — reserve your seat first' },
                { icon: '🔒', text: 'Your data is 100% secure and never shared' },
                { icon: '🎁', text: 'Free trial class before you pay' },
                { icon: '💬', text: 'WhatsApp support Mon–Sat, 9 AM–7 PM IST' },
                { icon: '🔄', text: 'Full refund within 3 days of start date' },
              ].map((item) => (
                <div key={item.text} className="flex items-center gap-3 text-sm" style={{ color: '#374151' }}>
                  <span>{item.icon}</span>
                  <span>{item.text}</span>
                </div>
              ))}
            </div>
          </div>

          {/* ── Right: enrollment form card ── */}
          <div className="kr-card p-8">
            <h3 className="text-xl font-extrabold mb-1" style={{ color: '#111827' }}>
              Register Your Child
            </h3>
            <p className="text-sm mb-6" style={{ color: '#6B7280' }}>
              All fields marked <span style={{ color: '#EF4444' }}>*</span> are required.
            </p>

            {error && (
              <div className="mb-5 flex items-start gap-3 p-4 rounded-xl"
                   style={{ background: '#FEF2F2', border: '1px solid #FECACA' }}>
                <AlertCircle size={17} style={{ color: '#EF4444' }} className="flex-shrink-0 mt-0.5" />
                <p className="text-sm font-medium" style={{ color: '#DC2626' }}>{error}</p>
              </div>
            )}

            <form id="enquiry-form" onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-4">

              {/* Parent / Guardian Name */}
              <Field id="parentName" label="Parent / Guardian Name" required error={errors.parentName?.message}>
                <div className="relative">
                  <User size={15} style={iconStyle} />
                  <input id="parentName" type="text" autoComplete="name"
                    placeholder="E.g. Rahul Sharma"
                    className={`kr-input ${errors.parentName ? 'error' : ''}`}
                    style={{ paddingLeft: '44px' }}
                    {...register('parentName')} />
                </div>
              </Field>

              {/* Child Name */}
              <Field id="childName" label="Child's Full Name" required error={errors.childName?.message}>
                <div className="relative">
                  <Users size={15} style={iconStyle} />
                  <input id="childName" type="text"
                    placeholder="E.g. Aarav Sharma"
                    className={`kr-input ${errors.childName ? 'error' : ''}`}
                    style={{ paddingLeft: '44px' }}
                    {...register('childName')} />
                </div>
              </Field>

              {/* Email */}
              <Field id="email" label="Email Address" required error={errors.email?.message}>
                <div className="relative">
                  <Mail size={15} style={iconStyle} />
                  <input id="email" type="email" autoComplete="email"
                    placeholder="parent@example.com"
                    className={`kr-input ${errors.email ? 'error' : ''}`}
                    style={{ paddingLeft: '44px' }}
                    {...register('email')} />
                </div>
              </Field>

              {/* Phone */}
              <Field id="phone" label="WhatsApp / Phone Number" required error={errors.phone?.message}>
                <div className="flex">
                  <span className="inline-flex items-center px-4 text-sm font-bold rounded-l-xl border-y border-l flex-shrink-0"
                        style={{ background: '#F3F4F6', borderColor: '#E5E7EB', color: '#374151' }}>
                    +91
                  </span>
                  <input id="phone" type="tel" autoComplete="tel"
                    placeholder="9876543210" maxLength={10}
                    className={`kr-input rounded-l-none ${errors.phone ? 'error' : ''}`}
                    style={{ paddingLeft: '16px', borderLeft: 'none' }}
                    {...register('phone')} />
                </div>
              </Field>

              {/* Child Age + City — 2 col */}
              <div className="grid grid-cols-2 gap-4">
                <Field id="childAge" label="Child's Age" required error={errors.childAge?.message}>
                  <div className="relative">
                    <Baby size={15} style={iconStyle} />
                    <input id="childAge" type="number" min={8} max={14}
                      placeholder="8 – 14"
                      className={`kr-input ${errors.childAge ? 'error' : ''}`}
                      style={{ paddingLeft: '44px' }}
                      {...register('childAge')} />
                  </div>
                </Field>
                <Field id="city" label="City / State" required error={errors.city?.message}>
                  <div className="relative">
                    <MapPin size={15} style={iconStyle} />
                    <input id="city" type="text"
                      placeholder="E.g. Mumbai"
                      className={`kr-input ${errors.city ? 'error' : ''}`}
                      style={{ paddingLeft: '44px' }}
                      {...register('city')} />
                  </div>
                </Field>
              </div>

              {/* Heard from */}
              <Field id="heardFrom" label="How did you hear about us?" error={undefined}>
                <select id="heardFrom"
                  className="kr-input"
                  style={{ paddingLeft: '16px', appearance: 'none', cursor: 'pointer' }}
                  {...register('heardFrom')}>
                  <option value="">Select an option</option>
                  <option value="instagram">Instagram</option>
                  <option value="facebook">Facebook</option>
                  <option value="google">Google Search</option>
                  <option value="friend">Friend / Family</option>
                  <option value="school">School / Teacher</option>
                  <option value="youtube">YouTube</option>
                  <option value="other">Other</option>
                </select>
              </Field>

              {/* Terms checkbox */}
              <div className="flex items-start gap-3 pt-1">
                <input id="agreeTerms" type="checkbox"
                  className="mt-0.5 w-4 h-4 rounded flex-shrink-0"
                  style={{ accentColor: '#7C3AED', cursor: 'pointer' }}
                  {...register('agreeTerms')} />
                <label htmlFor="agreeTerms" className="text-xs leading-relaxed cursor-pointer"
                       style={{ color: '#6B7280' }}>
                  I agree to the{' '}
                  <a href="#" className="font-semibold hover:underline" style={{ color: '#7C3AED' }}>
                    Terms &amp; Conditions
                  </a>{' '}
                  and{' '}
                  <a href="#" className="font-semibold hover:underline" style={{ color: '#7C3AED' }}>
                    Privacy Policy
                  </a>
                  . I confirm the child is between 8–14 years old.
                </label>
              </div>
              {errors.agreeTerms && (
                <p className="flex items-center gap-1 text-xs font-medium" style={{ color: '#EF4444' }}>
                  <AlertCircle size={12} />{errors.agreeTerms.message}
                </p>
              )}

              {/* Submit */}
              <button id="form-submit-btn" type="submit" disabled={loading}
                className="kr-btn-pink w-full flex items-center justify-center gap-2.5 py-4 rounded-xl text-base mt-3 disabled:opacity-70 disabled:cursor-not-allowed">
                {loading
                  ? <><Loader2 size={18} className="animate-spin" /> Submitting…</>
                  : '🚀 Reserve My Seat →'
                }
              </button>

              <p className="text-center text-xs" style={{ color: '#9CA3AF' }}>
                🔒 Secure form · No payment now · Our team will call you within 24 hrs
              </p>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
