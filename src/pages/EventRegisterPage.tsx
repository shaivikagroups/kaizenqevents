import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import {
  ChevronLeft, Calendar, Clock, MapPin, CheckCircle2,
  User, Mail, Phone, GraduationCap, Building, BookOpen, KeyRound, AlertCircle
} from 'lucide-react';
import { eventService, paymentService } from '../services';
import { registrationService, type RegistrationPayload } from '../services/registration';
import type { Event } from '../types';
import { Button, Badge, Skeleton, EmptyState } from '../components/ui';
import { formatDateRange } from '../utils';
import { useAuth } from '../context/AuthContext';

const CLOSED_REGISTRATION_FORM_EVENT_IDS = ['GITHUB', 'JAVA', 'PYTHON', 'GENERATIVE AI'];

const YEAR_OPTIONS = [
  '1st Year',
  '2nd Year',
  '3rd Year',
  '4th Year',
  'Postgraduate / Masters',
  'Working Professional',
  'Other',
];

const EventRegisterPage: React.FC = () => {
  const { eventId } = useParams<{ eventId: string }>();
  const navigate = useNavigate();
  const { user, registerWithEmail } = useAuth();

  const [event, setEvent] = useState<Event | null>(null);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [ticketId, setTicketId] = useState('');

  // Form State
  const [fullName, setFullName] = useState(user?.displayName || '');
  const [email, setEmail] = useState(user?.email || '');
  const [phone, setPhone] = useState(user?.phone || '');
  const [year, setYear] = useState(user?.year || '3rd Year');
  const [college, setCollege] = useState(user?.college || '');
  const [branch, setBranch] = useState(user?.branch || '');
  const [couponCode, setCouponCode] = useState('');
  const [couponVerified, setCouponVerified] = useState(false);
  const [couponError, setCouponError] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [authError, setAuthError] = useState('');
  const [existingRegistration, setExistingRegistration] = useState<RegistrationPayload | null>(null);
  const [isUpdating, setIsUpdating] = useState(false);  // Auto populate user info if user state updates
  useEffect(() => {
    if (user) {
      if (user.displayName && !fullName) setFullName(user.displayName);
      if (user.email && !email) setEmail(user.email);
      if (user.phone && !phone) setPhone(user.phone);
      if (user.college && !college) setCollege(user.college);
      if (user.branch && !branch) setBranch(user.branch);
      if (user.year && !year) setYear(user.year);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [user]);

  // Check on load if the logged-in user is already enrolled in this event
  useEffect(() => {
    const emailToCheck = user?.email?.trim().toLowerCase();
    if (!event?.id || !emailToCheck) return;

    let cancelled = false;
    registrationService.getUserRegistrations(emailToCheck)
      .then((regs) => {
        if (cancelled) return;
        const duplicate = regs.find((reg) => reg.eventId === event.id);
        if (duplicate) {
          setExistingRegistration(duplicate);
        }
      })
      .catch(() => {
        // Ignore background lookup failure
      });

    return () => {
      cancelled = true;
    };
  }, [event?.id, user?.email]);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/exhaustive-deps
    setLoading(true);
    if (eventId) {
      eventService.getById(eventId).then((evt) => {
        if (evt) {
          setEvent(evt);
        }
        setLoading(false);
      });
    } else {
      setLoading(false);
    }
    window.scrollTo({ top: 0 });
  }, [eventId]);



  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!event) return;

    setAuthError('');

    if (!user) {
      if (!password || !confirmPassword) {
        setAuthError('Password is required for registration.');
        return;
      }
      if (password !== confirmPassword) {
        setAuthError('Passwords do not match.');
        return;
      }
      if (password.length < 6) {
        setAuthError('Password must be at least 6 characters.');
        return;
      }
    }

    setSubmitting(true);

    if (!isUpdating) {
      try {
        const emailToCheck = email.trim().toLowerCase();
        // Fast synchronous localStorage check first
        const cachedRaw = localStorage.getItem(`kqe_user_regs_${emailToCheck}`);
        if (cachedRaw) {
          const cachedRegs: RegistrationPayload[] = JSON.parse(cachedRaw);
          const localDuplicate = cachedRegs.find(reg => reg.eventId === event.id);
          if (localDuplicate) {
            setExistingRegistration(localDuplicate);
            setSubmitting(false);
            return;
          }
        }

        // Only query Google Sheets on submit if user is not logged in with this email (logged-in users are already checked on page load)
        if (user?.email?.trim().toLowerCase() !== emailToCheck) {
          const existingRegs = await Promise.race([
            registrationService.getUserRegistrations(emailToCheck),
            new Promise<RegistrationPayload[]>((resolve) => setTimeout(() => resolve([]), 3000)),
          ]);
          const duplicate = existingRegs.find(reg => reg.eventId === event.id);
          if (duplicate) {
            setExistingRegistration(duplicate);
            setSubmitting(false);
            return;
          }
        }
      } catch (err) {
        console.error("Duplicate check failed:", err);
      }
    }

    if (!user) {
      try {
        await registerWithEmail({
          email: email.trim(),
          password,
          confirmPassword,
          displayName: fullName.trim(),
          phone: phone.trim(),
          college: college.trim(),
          branch: branch.trim(),
          year: year
        });
      } catch (err: any) {
        setAuthError(err.message || 'Failed to create account.');
        setSubmitting(false);
        return;
      }
    }

    const payload = {
      eventId: event.id,
      eventTitle: event.title,
      fullName: fullName.trim(),
      email: email.trim(),
      phone: phone.trim(),
      year,
      college: college.trim(),
      branch: branch.trim(),
      couponCode: couponCode.trim(),
    };

    try {
      if (event.isPaid) {
        // Check if a 100% OFF coupon is verified
        if (couponVerified && couponCode.trim().toUpperCase() === 'KQEAG2K27') {
          await registrationService.submitRegistration(payload);
          const randomTicket = 'KQE-' + Math.floor(100000 + Math.random() * 900000);
          setTicketId(randomTicket);
          setSubmitting(false);
          setSubmitted(true);
          return;
        }

        const returnUrl = window.location.protocol === 'https:'
          ? window.location.href
          : `https://kaizenqevents.click/events/${event.id}/register`;

        // Handle Cashfree Payment Flow
        const orderInfo = await paymentService.createOrder({
          ...payload,
          returnUrl,
        });

        const cashfreeFactory = (window as unknown as {
          Cashfree?: (config: { mode: 'production' | 'sandbox' }) => {
            checkout: (options: {
              paymentSessionId: string;
              redirectTarget?: string;
            }) => Promise<{
              error?: { message?: string };
              redirect?: boolean;
              paymentDetails?: { paymentMessage?: string };
            }>;
          };
        }).Cashfree;

        if (!cashfreeFactory) {
          throw new Error('Cashfree payment SDK failed to load. Please refresh and try again.');
        }

        const cashfree = cashfreeFactory({ mode: 'production' });
        const checkoutResult = await cashfree.checkout({
          paymentSessionId: orderInfo.paymentSessionId,
          redirectTarget: '_modal',
        });

        if (checkoutResult.error) {
          setAuthError(checkoutResult.error.message || 'Payment failed or was cancelled. Please try again.');
          setSubmitting(false);
          return;
        }

        const verifyPayload = {
          ...payload,
          orderId: orderInfo.orderId,
          amount: orderInfo.amount,
        };

        await paymentService.verifyPayment(verifyPayload);

        // Save to Firebase and Local Storage so it appears in the Dashboard immediately
        try {
          await registrationService.saveLocalRegistration(payload);
        } catch {
          // Ignore errors since payment verified
        }

        const randomTicket = 'KQE-' + Math.floor(100000 + Math.random() * 900000);
        setExistingRegistration({
          ...payload,
          email: payload.email.toLowerCase(),
          ticketId: randomTicket,
          timestamp: new Date().toISOString(),
        });
        setTicketId(randomTicket);
        setSubmitting(false);
        setSubmitted(true);

      } else {
        // Free Registration Flow
        await registrationService.submitRegistration(payload);

        const randomTicket = 'KQE-' + Math.floor(100000 + Math.random() * 900000);
        setExistingRegistration({
          ...payload,
          email: payload.email.toLowerCase(),
          ticketId: randomTicket,
          timestamp: new Date().toISOString(),
        });
        setTicketId(randomTicket);
        setSubmitting(false);
        setSubmitted(true);
      }
    } catch (err: any) {
      setAuthError(err.message || 'Enrollment Failed. We couldn\'t submit your enrollment right now. Please try again.');
      setSubmitting(false);
    }
  };

  const handleVerifyCoupon = () => {
    setCouponError('');
    if (!couponCode.trim()) {
      setCouponError('Please enter a coupon code.');
      return;
    }
    if (couponCode.trim().toUpperCase() === 'KQEAG2K27') {
      setCouponVerified(true);
    } else {
      setCouponVerified(false);
      setCouponError('Invalid coupon code.');
    }
  };

  if (loading) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-12 space-y-6">
        <Skeleton className="h-8 w-48" />
        <Skeleton className="h-32 w-full rounded-2xl" />
        <Skeleton className="h-96 w-full rounded-2xl" />
      </div>
    );
  }

  if (!event) {
    return (
      <div className="min-h-[70vh] flex items-center justify-center">
        <EmptyState
          title="Event Not Found"
          description="The event you are looking to register for could not be found."
          action={<Button variant="primary" onClick={() => navigate('/events')}>Browse Events</Button>}
        />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#F8F9FA] py-8 sm:py-12">
      <div className="max-w-3xl mx-auto px-4 sm:px-6">
        {/* Back Button */}
        <button
          onClick={() => navigate(`/events/${event.id}`)}
          className="inline-flex items-center gap-1.5 text-sm font-medium text-[#5F6368] hover:text-[#1A1A2E] mb-6 transition-colors"
        >
          <ChevronLeft size={18} />
          Back to Event Details
        </button>

        {/* Header Event Card Summary */}
        <div className="bg-white rounded-2xl border border-[#E8EAED] p-6 shadow-sm mb-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="space-y-1">
            <div className="flex items-center gap-2 flex-wrap">
              <Badge label={event.category} variant="blue" />
              {event.id === 'evt-001' ? (
                <span className="text-xs font-bold bg-[#FFF8E1] text-[#B78103] px-2.5 py-0.5 rounded-full border border-[#FFE082]">
                  3 Days Bootcamp
                </span>
              ) : event.category === 'Tech Talk' ? (
                <span className="text-xs font-bold bg-[#FFF8E1] text-[#B78103] px-2.5 py-0.5 rounded-full border border-[#FFE082]">
                  1 Day Webinar
                </span>
              ) : (
                <span className="text-xs font-bold bg-[#E8F5E9] text-[#2E7D32] px-2.5 py-0.5 rounded-full border border-[#C8E6C9]">
                  5 Days Bootcamp
                </span>
              )}
              <span className="text-xs font-semibold text-[#34A853] bg-[#E6F4EA] px-2.5 py-0.5 rounded-full">
                Online Mode
              </span>
            </div>
            <h1 className="text-xl sm:text-2xl font-bold text-[#1A1A2E]">{event.title}</h1>
            {event.speakers && event.speakers.length > 0 && (
              <p className="text-xs text-[#5F6368] font-medium">
                Instructor: <strong className="text-[#1A1A2E]">{event.speakers[0].name}</strong> ({event.speakers[0].designation})
              </p>
            )}
            <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-[#5F6368] pt-1">
              <span className="flex items-center gap-1 font-medium text-[#1A1A2E]">
                <Calendar size={13} className="text-[#4285F4]" />
                {formatDateRange(event.date, event.endDate)}
              </span>
              <span className="flex items-center gap-1">
                <Clock size={13} className="text-[#FBBC04]" />
                Evening {event.time} – {event.endTime}
              </span>
              <span className="flex items-center gap-1 font-medium text-[#34A853]">
                <MapPin size={13} className="text-[#34A853]" />
                Online Live (Google Meet / Zoom)
              </span>
            </div>
          </div>
          <img
            src={event.imageUrl}
            alt={event.title}
            width="80"
            height="80"
            loading="lazy"
            decoding="async"
            className="w-20 h-20 rounded-xl object-cover shrink-0 hidden sm:block border border-[#E8EAED]"
          />
        </div>

        {/* Submitted Confirmation State */}
        {submitted ? (
          <div className="bg-white rounded-2xl border border-[#E8EAED] p-8 text-center shadow-lg fade-in space-y-6">
            <div className="w-16 h-16 bg-[#E6F4EA] text-[#34A853] rounded-full flex items-center justify-center mx-auto shadow-inner">
              <CheckCircle2 size={36} />
            </div>

            <div>
              <h2 className="text-2xl font-bold text-[#1A1A2E]">Registration Confirmed!</h2>
              <p className="text-sm text-[#5F6368] mt-1">
                You are successfully registered for <span className="font-semibold text-[#1A1A2E]">{event.title}</span>.
              </p>
            </div>

            {/* Ticket Card */}
            <div className="bg-[#F8F9FA] border border-dashed border-[#4285F4]/40 rounded-xl p-5 text-left max-w-md mx-auto space-y-3">
              <div className="flex justify-between items-center border-b border-[#E8EAED] pb-2">
                <span className="text-xs font-semibold uppercase text-[#5F6368]">Registration ID</span>
                <span className="text-sm font-mono font-bold text-[#4285F4]">{ticketId}</span>
              </div>
              <div className="grid grid-cols-2 gap-2 text-xs">
                <div>
                  <span className="text-[#9AA0A6]">Attendee:</span>
                  <p className="font-semibold text-[#1A1A2E]">{fullName}</p>
                </div>
                <div>
                  <span className="text-[#9AA0A6]">Year / Status:</span>
                  <p className="font-semibold text-[#1A1A2E]">{year}</p>
                </div>
                <div>
                  <span className="text-[#9AA0A6]">Email:</span>
                  <p className="font-semibold text-[#1A1A2E] truncate">{email}</p>
                </div>
                <div>
                  <span className="text-[#9AA0A6]">Phone:</span>
                  <p className="font-semibold text-[#1A1A2E]">{phone}</p>
                </div>
                <div>
                  <span className="text-[#9AA0A6]">College / Inst:</span>
                  <p className="font-semibold text-[#1A1A2E]">{college}</p>
                </div>
                <div>
                  <span className="text-[#9AA0A6]">Branch:</span>
                  <p className="font-semibold text-[#1A1A2E]">{branch || 'N/A'}</p>
                </div>
              </div>
              <div className="pt-2 border-t border-[#E8EAED] flex items-center justify-between text-xs text-[#5F6368]">
                <span>⏰ {event.time} – {event.endTime}</span>
                <span>📍 {event.city}</span>
              </div>
            </div>

            {/* WhatsApp Group & QR Code Banner */}
            <div className="bg-[#111B21] text-white border border-[#25D366]/40 rounded-2xl p-6 text-center max-w-md mx-auto space-y-4 shadow-xl">
              <div className="flex items-center justify-center gap-2 text-[#25D366] font-bold text-base">
                <span>💬 Join {event.title} WhatsApp Group</span>
              </div>
              <p className="text-xs text-[#8696A0] leading-relaxed">
                Scan the QR code below or click the button to join the official WhatsApp group for live announcements and materials.
              </p>

              {/* QR Code Container */}
              <div className="bg-white p-3 rounded-2xl w-48 h-48 mx-auto shadow-md flex items-center justify-center border-4 border-[#25D366]">
                <img
                  src={event.id === 'AGENTIC_AI' ? 'https://res.cloudinary.com/dwv8kc9vb/image/upload/v1790786082/GAKQEPC_QR_ywjoiq.jpg' : `https://api.qrserver.com/v1/create-qr-code/?size=220x220&data=${encodeURIComponent(
                    event.whatsappGroupUrl || 'https://chat.whatsapp.com/ExRCwpN5nB0ExDkvctSzYB?s=cl&p=a&mlu=4&ilr=4'
                  )}`}
                  alt={`${event.title} WhatsApp Group QR Code`}
                  className="w-full h-full object-contain"
                />
              </div>
              <p className="text-[11px] text-[#8696A0]">Scan with your phone camera or WhatsApp</p>

              <a
                href={event.id === 'AGENTIC_AI' ? 'https://chat.whatsapp.com/ExRCwpN5nB0ExDkvctSzYB?s=cl&p=a&mlu=4&ilr=4' : (event.whatsappGroupUrl || 'https://chat.whatsapp.com/ExRCwpN5nB0ExDkvctSzYB?s=cl&p=a&mlu=4&ilr=4')}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-[#25D366] hover:bg-[#20bd5a] text-white font-bold text-sm rounded-xl shadow-lg transition-all transform hover:scale-105 w-full"
              >
                Join WhatsApp Group
              </a>
            </div>

            <div className="flex flex-wrap justify-center gap-3 pt-2">
              <Button variant="primary" onClick={() => navigate(`/events/${event.id}`)}>
                Back to Event Details
              </Button>
              {event.id !== 'AGENTIC_AI_WEBINAR' && (
                <Button variant="secondary" onClick={() => setSubmitted(false)}>
                  Register Another Attendee
                </Button>
              )}
            </div>
          </div>
        ) : event.status === 'Closed' && !CLOSED_REGISTRATION_FORM_EVENT_IDS.includes(event.id) ? (
          <div className="bg-white rounded-2xl border border-[#E8EAED] shadow-sm p-6 sm:p-8 space-y-6 text-center">
            <h2 className="text-2xl font-bold text-red-600 mb-4">Bootcamp Closed</h2>
            <p className="text-[#5F6368] mb-6">Registrations for <span className="font-semibold">{event.title}</span> are currently closed. Thank you for your interest!</p>
            <div className="flex justify-center mt-6">
              <Button variant="primary" onClick={() => navigate(`/events/${event.id}`)}>
                Back to Event Details
              </Button>
            </div>
          </div>
        ) : (
          /* Registration Form */
          <div className="bg-white rounded-2xl border border-[#E8EAED] shadow-sm p-6 sm:p-8 space-y-6">
            <div className="border-b border-[#E8EAED] pb-4 flex justify-between items-center flex-wrap gap-2">
              <div>
                <h2 className="text-xl font-bold text-[#1A1A2E]">
                  {isUpdating ? 'Update Attendee Registration' : 'Attendee Registration Form'}
                </h2>
                <p className="text-xs text-[#5F6368]">Please fill in your basic details to complete registration.</p>
              </div>
            </div>

            {existingRegistration && !isUpdating ? (
              <div className="bg-[#FFF8E1] border border-[#FFE082] rounded-xl p-6 shadow-sm space-y-4">
                <div className="flex items-start gap-3 text-[#B78103]">
                  <AlertCircle size={24} className="shrink-0 mt-0.5" />
                  <div>
                    <h3 className="font-bold text-base">⚠️ Already Enrolled</h3>
                    <p className="text-sm mt-1">
                      You have already registered for <span className="font-semibold">{event.title}</span> using this email address ({existingRegistration.email}).
                    </p>
                  </div>
                </div>
                <div className="flex flex-wrap gap-3 pt-2 pl-9">
                  <Button variant="primary" onClick={() => navigate('/dashboard')}>
                    View Enrollment
                  </Button>
                  {event.id !== 'AGENTIC_AI_WEBINAR' && (
                    <Button variant="secondary" onClick={() => setIsUpdating(true)}>
                      Update Enrollment
                    </Button>
                  )}
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <fieldset disabled={CLOSED_REGISTRATION_FORM_EVENT_IDS.includes(event.id)} className="space-y-5">
                  {authError && (
                    <div className="p-3.5 rounded-xl text-xs flex items-start gap-2.5 bg-[#FFEBEE] text-[#C62828] border border-[#FFCDD2] transition-all">
                      <AlertCircle size={16} className="shrink-0 mt-0.5" />
                      <span className="font-medium leading-relaxed">{authError}</span>
                    </div>
                  )}
                  {/* Full Name */}
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-[#5F6368] mb-1.5">
                      Full Name <span className="text-[#EA4335]">*</span>
                    </label>
                    <div className="relative">
                      <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-[#9AA0A6]">
                        <User size={16} />
                      </div>
                      <input
                        type="text"
                        required
                        value={fullName}
                        onChange={(e) => setFullName(e.target.value)}
                        placeholder="Enter your full name"
                        className="w-full pl-9 pr-4 py-2.5 bg-white border border-[#E8EAED] rounded-xl text-sm font-medium text-[#1A1A2E] placeholder-[#9AA0A6] focus:outline-none focus:border-[#4285F4] focus:ring-2 focus:ring-[#4285F4]/15 transition-all"
                      />
                    </div>
                  </div>

                  {/* Grid: Email & Phone */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {/* Email Address */}
                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-[#5F6368] mb-1.5">
                        Email Address <span className="text-[#EA4335]">*</span>
                      </label>
                      <div className="relative">
                        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-[#9AA0A6]">
                          <Mail size={16} />
                        </div>
                        <input
                          type="email"
                          required
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          placeholder="your.email@example.com"
                          className="w-full pl-9 pr-4 py-2.5 bg-white border border-[#E8EAED] rounded-xl text-sm font-medium text-[#1A1A2E] placeholder-[#9AA0A6] focus:outline-none focus:border-[#4285F4] focus:ring-2 focus:ring-[#4285F4]/15 transition-all"
                        />
                      </div>
                    </div>

                    {/* Phone Number */}
                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-[#5F6368] mb-1.5">
                        WhatsApp Number <span className="text-[#EA4335]">*</span>
                      </label>
                      <div className="relative">
                        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-[#9AA0A6]">
                          <Phone size={16} />
                        </div>
                        <input
                          type="tel"
                          required
                          value={phone}
                          onChange={(e) => setPhone(e.target.value)}
                          placeholder="+91 98765 43210"
                          className="w-full pl-9 pr-4 py-2.5 bg-white border border-[#E8EAED] rounded-xl text-sm font-medium text-[#1A1A2E] placeholder-[#9AA0A6] focus:outline-none focus:border-[#4285F4] focus:ring-2 focus:ring-[#4285F4]/15 transition-all"
                        />
                      </div>
                    </div>
                  </div>

                  {/* Grid: Year of Study & Branch */}

                  {!user && (
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      {/* Password */}
                      <div>
                        <label className="block text-xs font-bold uppercase tracking-wider text-[#5F6368] mb-1.5">
                          Password <span className="text-[#EA4335]">*</span>
                        </label>
                        <div className="relative">
                          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-[#9AA0A6]">
                            <KeyRound size={16} />
                          </div>
                          <input
                            type="password"
                            required
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            placeholder="••••••••"
                            className="w-full pl-9 pr-4 py-2.5 bg-white border border-[#E8EAED] rounded-xl text-sm font-medium text-[#1A1A2E] placeholder-[#9AA0A6] focus:outline-none focus:border-[#4285F4] focus:ring-2 focus:ring-[#4285F4]/15 transition-all"
                          />
                        </div>
                      </div>

                      {/* Confirm Password */}
                      <div>
                        <label className="block text-xs font-bold uppercase tracking-wider text-[#5F6368] mb-1.5">
                          Confirm Password <span className="text-[#EA4335]">*</span>
                        </label>
                        <div className="relative">
                          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-[#9AA0A6]">
                            <KeyRound size={16} />
                          </div>
                          <input
                            type="password"
                            required
                            value={confirmPassword}
                            onChange={(e) => setConfirmPassword(e.target.value)}
                            placeholder="••••••••"
                            className="w-full pl-9 pr-4 py-2.5 bg-white border border-[#E8EAED] rounded-xl text-sm font-medium text-[#1A1A2E] placeholder-[#9AA0A6] focus:outline-none focus:border-[#4285F4] focus:ring-2 focus:ring-[#4285F4]/15 transition-all"
                          />
                        </div>
                      </div>
                    </div>
                  )}

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {/* Year of Study */}
                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-[#5F6368] mb-1.5">
                        Year of Study / Status <span className="text-[#EA4335]">*</span>
                      </label>
                      <div className="relative">
                        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-[#9AA0A6]">
                          <GraduationCap size={16} />
                        </div>
                        <select
                          required
                          value={year}
                          onChange={(e) => setYear(e.target.value)}
                          className="w-full pl-9 pr-4 py-2.5 bg-white border border-[#E8EAED] rounded-xl text-sm font-medium text-[#1A1A2E] focus:outline-none focus:border-[#4285F4] focus:ring-2 focus:ring-[#4285F4]/15 transition-all"
                        >
                          {YEAR_OPTIONS.map((y) => (
                            <option key={y} value={y}>
                              {y}
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>

                    {/* Branch / Department */}
                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-[#5F6368] mb-1.5">
                        Department / Branch <span className="text-[#EA4335]">*</span>
                      </label>
                      <div className="relative">
                        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-[#9AA0A6]">
                          <BookOpen size={16} />
                        </div>
                        <input
                          type="text"
                          required
                          value={branch}
                          onChange={(e) => setBranch(e.target.value)}
                          placeholder="e.g. CSE / ECE / AI & DS"
                          className="w-full pl-9 pr-4 py-2.5 bg-white border border-[#E8EAED] rounded-xl text-sm font-medium text-[#1A1A2E] placeholder-[#9AA0A6] focus:outline-none focus:border-[#4285F4] focus:ring-2 focus:ring-[#4285F4]/15 transition-all"
                        />
                      </div>
                    </div>
                  </div>

                  {/* College / Organization */}
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-[#5F6368] mb-1.5">
                      College / University / Organization <span className="text-[#EA4335]">*</span>
                    </label>
                    <div className="relative">
                      <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-[#9AA0A6]">
                        <Building size={16} />
                      </div>
                      <input
                        type="text"
                        required
                        value={college}
                        onChange={(e) => setCollege(e.target.value)}
                        placeholder="Enter your college or company name"
                        className="w-full pl-9 pr-4 py-2.5 bg-white border border-[#E8EAED] rounded-xl text-sm font-medium text-[#1A1A2E] placeholder-[#9AA0A6] focus:outline-none focus:border-[#4285F4] focus:ring-2 focus:ring-[#4285F4]/15 transition-all"
                      />
                    </div>
                  </div>

                  {/* Coupon Code (Only for Paid Events) */}
                  {event.isPaid && (
                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-[#5F6368] mb-1.5">
                        Coupon Code (Optional)
                      </label>
                      <div className="flex gap-2">
                        <div className="relative flex-1">
                          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-[#9AA0A6]">
                            <span className="font-bold text-lg leading-none mt-1">🏷️</span>
                          </div>
                          <input
                            type="text"
                            value={couponCode}
                            onChange={(e) => {
                              setCouponCode(e.target.value.toUpperCase());
                              setCouponVerified(false);
                              setCouponError('');
                            }}
                            placeholder="Enter coupon code if you have one"
                            className="w-full pl-10 pr-4 py-2.5 bg-[#F8F9FA] border border-[#E8EAED] rounded-xl text-sm font-bold text-[#1A1A2E] placeholder-[#9AA0A6] focus:outline-none focus:border-[#34A853] focus:ring-2 focus:ring-[#34A853]/15 transition-all uppercase"
                          />
                        </div>
                        <Button type="button" variant="secondary" onClick={handleVerifyCoupon}>
                          Verify
                        </Button>
                      </div>
                      {couponError && (
                        <p className="text-xs text-[#EA4335] font-bold mt-1.5 flex items-center gap-1">
                          <AlertCircle size={14} /> {couponError}
                        </p>
                      )}
                      {couponVerified && (
                        <p className="text-xs text-[#34A853] font-bold mt-1.5 flex items-center gap-1">
                          <CheckCircle2 size={14} /> Verified Successfully! Registration is free. Click "Submit Registration" to join.
                        </p>
                      )}
                    </div>
                  )}

                  {/* Submit Button */}
                  <div className="pt-4">
                    <Button
                      type={CLOSED_REGISTRATION_FORM_EVENT_IDS.includes(event.id) ? "button" : "submit"}
                      variant={CLOSED_REGISTRATION_FORM_EVENT_IDS.includes(event.id) ? "secondary" : "primary"}
                      size="lg"
                      fullWidth
                      loading={submitting}
                      disabled={CLOSED_REGISTRATION_FORM_EVENT_IDS.includes(event.id) || submitting}
                      id="submit-registration-btn"
                    >
                      {CLOSED_REGISTRATION_FORM_EVENT_IDS.includes(event.id) ? 'Registrations Closed' : 'Submit Registration'}
                    </Button>
                    <p className="text-center text-xs text-[#9AA0A6] mt-3">
                      {CLOSED_REGISTRATION_FORM_EVENT_IDS.includes(event.id)
                        ? 'Registration for this bootcamp is now closed.'
                        : 'By registering, you agree to receive event updates & confirmation details.'}
                    </p>
                  </div>
                </fieldset>
              </form>
            )}

          </div>
        )}
      </div>
    </div>
  );
};

export default EventRegisterPage;
