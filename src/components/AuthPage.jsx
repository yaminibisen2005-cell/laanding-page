import { useMemo, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowLeft, Check, Eye, EyeOff, Loader2 } from 'lucide-react'

function GoogleIcon() {
  return (
    <svg className="h-4.5 w-4.5" viewBox="0 0 24 24" aria-hidden="true">
      <path
        fill="#4285F4"
        d="M23.745 12.27c0-.79-.07-1.54-.19-2.27H12v4.51h6.6c-.29 1.52-1.14 2.82-2.4 3.68v3.05h3.88c2.27-2.09 3.665-5.17 3.665-8.97Z"
      />
      <path
        fill="#34A853"
        d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.88-3.05c-1.08.72-2.45 1.16-4.05 1.16-3.12 0-5.77-2.11-6.72-4.96H1.29v3.14C3.26 21.3 7.31 24 12 24Z"
      />
      <path
        fill="#FBBC05"
        d="M5.28 14.24c-.24-.72-.38-1.49-.38-2.24s.14-1.52.38-2.24V6.62H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.38l3.99-3.14Z"
      />
      <path
        fill="#EA4335"
        d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.99 3.14c.95-2.85 3.6-4.96 6.72-4.96Z"
      />
    </svg>
  )
}

function MicrosoftIcon() {
  return (
    <svg className="h-4.5 w-4.5" viewBox="0 0 24 24" aria-hidden="true">
      <rect x="2" y="2" width="9.5" height="9.5" fill="#F25022" />
      <rect x="12.5" y="2" width="9.5" height="9.5" fill="#7FBA00" />
      <rect x="2" y="12.5" width="9.5" height="9.5" fill="#00A4EF" />
      <rect x="12.5" y="12.5" width="9.5" height="9.5" fill="#FFB900" />
    </svg>
  )
}

function FloatingInput({
  id,
  label,
  type = 'text',
  value,
  onChange,
  required = true,
  isPassword = false,
  showPassword = false,
  onTogglePassword,
  error,
}) {
  const [focused, setFocused] = useState(false)
  const isFloated = focused || value.length > 0

  return (
    <div>
      <div
        className={`relative rounded-xl border bg-white transition-all duration-200 ${
          error
            ? 'border-[#E11D48] ring-4 ring-[#E11D48]/10'
            : focused
              ? 'border-[#0F766E] ring-4 ring-[#0F766E]/12'
              : 'border-[#E5E3DD] hover:border-[#CFCBC2]'
        }`}
      >
        <input
          id={id}
          type={isPassword ? (showPassword ? 'text' : 'password') : type}
          value={value}
          onChange={onChange}
          onFocus={() => setFocused(true)}
          onBlur={() => setFocused(false)}
          required={required}
          placeholder=" "
          className={`peer w-full rounded-xl bg-transparent px-4 pt-5 pb-2 text-[14.5px] text-[#1F2937] focus:outline-none ${
            isPassword ? 'pr-11' : ''
          }`}
        />
        <label
          htmlFor={id}
          className={`pointer-events-none absolute left-4 transition-all duration-200 ${
            isFloated
              ? 'top-1.5 text-[11px] font-medium text-[#0F766E]'
              : 'top-1/2 -translate-y-1/2 text-[14px] text-[#6B7280]'
          }`}
        >
          {label}
        </label>

        {isPassword && (
          <button
            type="button"
            onClick={onTogglePassword}
            aria-label={showPassword ? 'Hide password' : 'Show password'}
            className="absolute top-1/2 right-3 -translate-y-1/2 rounded-lg p-1.5 text-[#6B7280] transition-colors hover:bg-[#F3F4F6] hover:text-[#1F2937] cursor-pointer"
          >
            {showPassword ? (
              <EyeOff className="h-4 w-4" />
            ) : (
              <Eye className="h-4 w-4" />
            )}
          </button>
        )}
      </div>
      {error && (
        <p className="mt-1.5 px-1 text-[11.5px] font-medium text-[#E11D48]">
          {error}
        </p>
      )}
    </div>
  )
}

function getPasswordStrength(pw) {
  if (!pw) return { score: 0, label: '', color: 'bg-[#E5E7EB]', text: '' }
  let score = 0
  if (pw.length >= 8) score += 1
  if (/[A-Z]/.test(pw) && /[a-z]/.test(pw)) score += 1
  if (/[0-9]/.test(pw)) score += 1
  if (/[^A-Za-z0-9]/.test(pw)) score += 1

  if (score <= 1) {
    return { score: 1, label: 'Weak', color: 'bg-[#EF4444]', text: 'text-[#EF4444]' }
  }
  if (score === 2) {
    return { score: 2, label: 'Fair', color: 'bg-[#F59E0B]', text: 'text-[#D97706]' }
  }
  if (score === 3) {
    return { score: 3, label: 'Good', color: 'bg-[#10B981]', text: 'text-[#059669]' }
  }
  return { score: 4, label: 'Strong', color: 'bg-[#0F766E]', text: 'text-[#0F766E]' }
}

export default function AuthPage({ initialMode = 'login', onSwitchMode, onBackHome }) {
  const isSignup = initialMode === 'signup'

  // Login state
  const [loginEmail, setLoginEmail] = useState('')
  const [loginPassword, setLoginPassword] = useState('')
  const [rememberMe, setRememberMe] = useState(true)
  const [showLoginPw, setShowLoginPw] = useState(false)
  const [forgotSent, setForgotSent] = useState(false)

  // Signup state
  const [fullName, setFullName] = useState('')
  const [clinicName, setClinicName] = useState('')
  const [signupEmail, setSignupEmail] = useState('')
  const [phone, setPhone] = useState('')
  const [signupPassword, setSignupPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [showSignupPw, setShowSignupPw] = useState(false)
  const [showConfirmPw, setShowConfirmPw] = useState(false)
  const [agreedTerms, setAgreedTerms] = useState(true)

  // Shared UI states
  const [loading, setLoading] = useState(false)
  const [success, setSuccess] = useState(false)
  const [confirmError, setConfirmError] = useState('')

  const strength = useMemo(
    () => getPasswordStrength(signupPassword),
    [signupPassword],
  )

  const handleModeChange = (nextMode) => {
    setSuccess(false)
    setForgotSent(false)
    setConfirmError('')
    onSwitchMode(nextMode)
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    if (isSignup && signupPassword !== confirmPassword) {
      setConfirmError('Passwords do not match')
      return
    }
    setConfirmError('')
    setLoading(true)
    setTimeout(() => {
      setLoading(false)
      setSuccess(true)
    }, 850)
  }

  const handleSocialAuth = () => {
    setLoading(true)
    setTimeout(() => {
      setLoading(false)
      setSuccess(true)
    }, 700)
  }

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.35 }}
      className="min-h-screen w-full bg-[#FAFAF8] lg:grid lg:grid-cols-2"
    >
      {/* Left Side (50% Desktop, Top Banner Mobile) */}
      <div className="relative flex h-64 w-full flex-col justify-between overflow-hidden bg-[#0D2422] p-6 sm:h-72 sm:p-10 lg:h-auto lg:min-h-screen lg:p-14">
        <img
          src="/images/hero-slide-1.jpg"
          alt="Doctor consulting with a patient inside a modern clinic"
          className="absolute inset-0 h-full w-full object-cover object-center"
        />

        {/* Dark Gradient Overlay for Readability */}
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              'linear-gradient(180deg, rgba(12, 29, 27, 0.45) 0%, rgba(12, 29, 27, 0.48) 45%, rgba(10, 23, 21, 0.85) 100%)',
          }}
          aria-hidden="true"
        />

        {/* Top Left Brand & Back Action */}
        <div className="relative z-10 flex items-center justify-between">
          <button
            type="button"
            onClick={onBackHome}
            className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-3.5 py-1.5 text-[12.5px] font-medium text-white backdrop-blur-md transition-colors hover:bg-white/20 cursor-pointer"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Back to Clinote
          </button>

          <div className="flex items-center gap-2">
            <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-[#0F766E] text-white shadow-sm">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                <path
                  d="M12 4.5V19.5M4.5 12H19.5"
                  stroke="currentColor"
                  strokeWidth="2.4"
                  strokeLinecap="round"
                />
              </svg>
            </span>
            <span className="text-[17px] font-semibold tracking-tight text-white">
              Clinote
            </span>
          </div>
        </div>

        {/* Overlay Headline & Subtitle Only */}
        <div className="relative z-10 max-w-md">
          <h1 className="text-[28px] font-semibold leading-tight tracking-[-0.03em] text-white sm:text-[36px] lg:text-[42px]">
            Welcome to Clinote
          </h1>
          <p className="mt-2.5 text-[14.5px] leading-relaxed text-white/85 sm:text-[16px]">
            Manage appointments, patients and AI medical notes—all in one place.
          </p>
        </div>
      </div>

      {/* Right Side (50% Desktop, Form Below Mobile) */}
      <div className="flex min-h-[calc(100vh-16rem)] items-center justify-center bg-[#FAFAF8] px-5 py-10 sm:px-8 lg:min-h-screen lg:py-12">
        <motion.div
          layout
          className="w-full max-w-[430px] rounded-[24px] border border-[#EAE6DE] bg-white p-7 shadow-[0_24px_64px_-22px_rgba(15,23,42,0.12)] sm:p-9"
        >
          <AnimatePresence mode="wait">
            {success ? (
              <motion.div
                key="auth-success"
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                className="py-8 text-center"
              >
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{
                    type: 'spring',
                    stiffness: 260,
                    damping: 18,
                    delay: 0.08,
                  }}
                  className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-[#0F766E] text-white shadow-[0_14px_30px_-8px_rgba(15,118,110,0.45)]"
                >
                  <Check className="h-8 w-8 stroke-[2.5]" />
                </motion.div>

                <h2 className="mt-6 text-[24px] font-semibold tracking-[-0.025em] text-[#1F2937]">
                  {isSignup ? 'Account Created' : 'Signed In Successfully'}
                </h2>
                <p className="mt-2 text-[14.5px] text-[#6B7280]">
                  {isSignup
                    ? `${clinicName || 'Your clinic'} workspace is ready.`
                    : 'Redirecting you to your Clinote workspace.'}
                </p>

                <motion.button
                  type="button"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={onBackHome}
                  className="mt-8 w-full rounded-xl bg-[#0F766E] px-5 py-3.5 text-[14.5px] font-medium text-white shadow-[0_10px_24px_-6px_rgba(15,118,110,0.4)] transition-colors hover:bg-[#0C5E58] cursor-pointer"
                >
                  Return to Clinote
                </motion.button>
              </motion.div>
            ) : !isSignup ? (
              /* LOGIN FORM */
              <motion.div
                key="login-form"
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.25 }}
              >
                <div>
                  <h2 className="text-[26px] font-semibold tracking-[-0.03em] text-[#1F2937]">
                    Welcome Back
                  </h2>
                  <p className="mt-1 text-[14.5px] text-[#6B7280]">
                    Sign in to continue.
                  </p>
                </div>

                <form onSubmit={handleSubmit} className="mt-7 space-y-4">
                  <FloatingInput
                    id="login-email"
                    label="Email"
                    type="email"
                    value={loginEmail}
                    onChange={(e) => setLoginEmail(e.target.value)}
                  />

                  <FloatingInput
                    id="login-password"
                    label="Password"
                    value={loginPassword}
                    onChange={(e) => setLoginPassword(e.target.value)}
                    isPassword
                    showPassword={showLoginPw}
                    onTogglePassword={() => setShowLoginPw((p) => !p)}
                  />

                  {/* Remember Me & Forgot Password */}
                  <div className="flex items-center justify-between pt-1 text-[13px]">
                    <label className="inline-flex items-center gap-2 text-[#4B5563] cursor-pointer select-none">
                      <input
                        type="checkbox"
                        checked={rememberMe}
                        onChange={(e) => setRememberMe(e.target.checked)}
                        className="h-4 w-4 rounded border-[#D1D5DB] text-[#0F766E] accent-[#0F766E]"
                      />
                      Remember me
                    </label>

                    <button
                      type="button"
                      onClick={() => setForgotSent(true)}
                      className="font-medium text-[#0F766E] transition-colors hover:text-[#0C5E58] cursor-pointer"
                    >
                      {forgotSent ? 'Reset link sent ✓' : 'Forgot Password'}
                    </button>
                  </div>

                  {/* Primary Sign In Button */}
                  <motion.button
                    type="submit"
                    disabled={loading}
                    whileHover={{ scale: loading ? 1 : 1.015 }}
                    whileTap={{ scale: loading ? 1 : 0.985 }}
                    className="mt-2 flex w-full items-center justify-center gap-2 rounded-xl bg-[#0F766E] px-5 py-3.5 text-[14.5px] font-medium text-white shadow-[0_10px_24px_-6px_rgba(15,118,110,0.42)] transition-colors hover:bg-[#0C5E58] disabled:opacity-75 cursor-pointer"
                  >
                    {loading && <Loader2 className="h-4 w-4 animate-spin" />}
                    {loading ? 'Signing In...' : 'Sign In'}
                  </motion.button>
                </form>

                {/* OR Divider */}
                <div className="my-6 flex items-center gap-3">
                  <div className="h-px flex-1 bg-[#EAE6DE]" />
                  <span className="text-[11px] font-medium tracking-wider text-[#9CA3AF]">
                    OR
                  </span>
                  <div className="h-px flex-1 bg-[#EAE6DE]" />
                </div>

                {/* Social Logins */}
                <div className="space-y-2.5">
                  <button
                    type="button"
                    onClick={handleSocialAuth}
                    disabled={loading}
                    className="flex w-full items-center justify-center gap-2.5 rounded-xl border border-[#E5E3DD] bg-white px-4 py-3 text-[13.5px] font-medium text-[#1F2937] transition-all hover:border-[#CFCBC2] hover:bg-[#FAFAF8] cursor-pointer"
                  >
                    <GoogleIcon />
                    Continue with Google
                  </button>
                  <button
                    type="button"
                    onClick={handleSocialAuth}
                    disabled={loading}
                    className="flex w-full items-center justify-center gap-2.5 rounded-xl border border-[#E5E3DD] bg-white px-4 py-3 text-[13.5px] font-medium text-[#1F2937] transition-all hover:border-[#CFCBC2] hover:bg-[#FAFAF8] cursor-pointer"
                  >
                    <MicrosoftIcon />
                    Continue with Microsoft
                  </button>
                </div>

                <p className="mt-7 text-center text-[13.5px] text-[#6B7280]">
                  Don&apos;t have an account?{' '}
                  <button
                    type="button"
                    onClick={() => handleModeChange('signup')}
                    className="font-semibold text-[#0F766E] transition-colors hover:text-[#0C5E58] cursor-pointer"
                  >
                    Create Account
                  </button>
                </p>
              </motion.div>
            ) : (
              /* SIGN UP FORM */
              <motion.div
                key="signup-form"
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.25 }}
              >
                <div>
                  <h2 className="text-[26px] font-semibold tracking-[-0.03em] text-[#1F2937]">
                    Create Your Account
                  </h2>
                  <p className="mt-1 text-[14.5px] text-[#6B7280]">
                    Start managing your clinic today.
                  </p>
                </div>

                <form onSubmit={handleSubmit} className="mt-6 space-y-3.5">
                  <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
                    <FloatingInput
                      id="signup-name"
                      label="Full Name"
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                    />
                    <FloatingInput
                      id="signup-clinic"
                      label="Clinic Name"
                      value={clinicName}
                      onChange={(e) => setClinicName(e.target.value)}
                    />
                  </div>

                  <FloatingInput
                    id="signup-email"
                    label="Email"
                    type="email"
                    value={signupEmail}
                    onChange={(e) => setSignupEmail(e.target.value)}
                  />

                  <FloatingInput
                    id="signup-phone"
                    label="Phone Number"
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                  />

                  <div>
                    <FloatingInput
                      id="signup-password"
                      label="Password"
                      value={signupPassword}
                      onChange={(e) => {
                        setSignupPassword(e.target.value)
                        if (confirmError) setConfirmError('')
                      }}
                      isPassword
                      showPassword={showSignupPw}
                      onTogglePassword={() => setShowSignupPw((p) => !p)}
                    />

                    {/* Password Strength Indicator */}
                    {signupPassword.length > 0 && (
                      <div className="mt-2 px-1">
                        <div className="grid grid-cols-4 gap-1.5">
                          {[1, 2, 3, 4].map((level) => (
                            <div
                              key={level}
                              className={`h-1 rounded-full transition-colors duration-300 ${
                                strength.score >= level
                                  ? strength.color
                                  : 'bg-[#E5E7EB]'
                              }`}
                            />
                          ))}
                        </div>
                        <div className="mt-1 flex justify-end">
                          <span
                            className={`text-[11px] font-medium ${strength.text}`}
                          >
                            {strength.label}
                          </span>
                        </div>
                      </div>
                    )}
                  </div>

                  <FloatingInput
                    id="signup-confirm"
                    label="Confirm Password"
                    value={confirmPassword}
                    onChange={(e) => {
                      setConfirmPassword(e.target.value)
                      if (confirmError) setConfirmError('')
                    }}
                    isPassword
                    showPassword={showConfirmPw}
                    onTogglePassword={() => setShowConfirmPw((p) => !p)}
                    error={confirmError}
                  />

                  {/* Terms & Privacy Checkbox */}
                  <label className="flex items-start gap-2.5 pt-1 text-[12.5px] leading-snug text-[#4B5563] cursor-pointer select-none">
                    <input
                      type="checkbox"
                      required
                      checked={agreedTerms}
                      onChange={(e) => setAgreedTerms(e.target.checked)}
                      className="mt-0.5 h-4 w-4 rounded border-[#D1D5DB] text-[#0F766E] accent-[#0F766E]"
                    />
                    <span>I agree to the Terms &amp; Privacy Policy.</span>
                  </label>

                  {/* Primary Create Account Button */}
                  <motion.button
                    type="submit"
                    disabled={loading}
                    whileHover={{ scale: loading ? 1 : 1.015 }}
                    whileTap={{ scale: loading ? 1 : 0.985 }}
                    className="mt-1 flex w-full items-center justify-center gap-2 rounded-xl bg-[#0F766E] px-5 py-3.5 text-[14.5px] font-medium text-white shadow-[0_10px_24px_-6px_rgba(15,118,110,0.42)] transition-colors hover:bg-[#0C5E58] disabled:opacity-75 cursor-pointer"
                  >
                    {loading && <Loader2 className="h-4 w-4 animate-spin" />}
                    {loading ? 'Creating Account...' : 'Create Account'}
                  </motion.button>
                </form>

                {/* OR Divider */}
                <div className="my-5 flex items-center gap-3">
                  <div className="h-px flex-1 bg-[#EAE6DE]" />
                  <span className="text-[11px] font-medium tracking-wider text-[#9CA3AF]">
                    OR
                  </span>
                  <div className="h-px flex-1 bg-[#EAE6DE]" />
                </div>

                {/* Social Signup */}
                <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                  <button
                    type="button"
                    onClick={handleSocialAuth}
                    disabled={loading}
                    className="flex w-full items-center justify-center gap-2 rounded-xl border border-[#E5E3DD] bg-white px-3 py-2.5 text-[12.5px] font-medium text-[#1F2937] transition-all hover:border-[#CFCBC2] hover:bg-[#FAFAF8] cursor-pointer"
                  >
                    <GoogleIcon />
                    Continue with Google
                  </button>
                  <button
                    type="button"
                    onClick={handleSocialAuth}
                    disabled={loading}
                    className="flex w-full items-center justify-center gap-2 rounded-xl border border-[#E5E3DD] bg-white px-3 py-2.5 text-[12.5px] font-medium text-[#1F2937] transition-all hover:border-[#CFCBC2] hover:bg-[#FAFAF8] cursor-pointer"
                  >
                    <MicrosoftIcon />
                    Continue with Microsoft
                  </button>
                </div>

                <p className="mt-6 text-center text-[13.5px] text-[#6B7280]">
                  Already have an account?{' '}
                  <button
                    type="button"
                    onClick={() => handleModeChange('login')}
                    className="font-semibold text-[#0F766E] transition-colors hover:text-[#0C5E58] cursor-pointer"
                  >
                    Sign In
                  </button>
                </p>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      </div>
    </motion.div>
  )
}
