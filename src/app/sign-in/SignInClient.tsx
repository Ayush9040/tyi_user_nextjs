'use client';

import dynamic from 'next/dynamic';
import React, { useState, useRef, useEffect, useMemo } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import axios from 'axios';
const Select = dynamic(() => import('react-select'), {
  ssr: false,
});
import { signInWithPopup, signOut, GoogleAuthProvider } from 'firebase/auth';
import { LoadScript as LoadScriptOriginal, Autocomplete as AutocompleteOriginal } from '@react-google-maps/api';
const LoadScript = LoadScriptOriginal as any;
const Autocomplete = AutocompleteOriginal as any;
import { ToastContainer, toast } from 'react-toastify';import Image from 'next/image';import 'react-toastify/dist/ReactToastify.css';

import { auth, googleAuthProvider } from './firebaseConfig';
import { authBaseDomain, cmsBaseDomain, mapApiKey, authServerClientId } from '../../lib/appSettings';
import { saveAuthTokens } from '../../lib/tokenUtils';
import InputComponent from '../../components/InputComponent';
import { countriesMap } from './countriesData';
import { customStyles } from './customSelectStyles';
import { useAppDispatch } from '../../Redux/hooks';
import { loginUserSuccess } from '../../Redux/authSlice';
import './styles.scss';

// Create axios instance with X-Clientid header for all auth requests
const authAxios = axios.create({
    headers: {
        'X-Clientid': authServerClientId,
    },
});

const libraries: ('places')[] = ['places'];

function SignIn() {
    const router = useRouter();
    const searchParams = useSearchParams();
    const dispatch = useAppDispatch();
    const navigate = (path: string) => router.push(path);

    // ---- State ----
    const [pageIndex, setPageIndex] = useState<any>('1');
    const [pageIndexEmail, setPageIndexEmail] = useState<any>('1');
    const [isEmailLogin, setEmailLogin] = useState(false);
    const [formData, setFormData] = useState<any>({
        firstName: '', lastName: '', email: '', phoneNumber: '',
        gender: '', address1: '', address2: '', city: '', country: '',
        pincode: '', otp: '', errorIndex: 0, isAlumni: null,
    });
    const [otp, setOtp] = useState(new Array(4).fill(''));
    const [signUpType, setSignUpType] = useState('');
    const [token, setToken] = useState('');
    const [page, setPage] = useState<string | null>(null);
    const [selectDate, setSetselectDate] = useState<string | null>(null);
    const [isBtnLoad, setIsBtnLoad] = useState(false);
    const [phoneNumber, setPhoneNumber] = useState({ dialCode: '', mobile: '' });
    const [selectedCountryList, SetSelectedCountryList] = useState({ label: 'India', value: '+91', flag: 'IN' });
    const [isCountryContainer, SetIsCountryContainer] = useState(false);
    const [isAlreadyRegistered, SetIsAlreadyRegistered] = useState(false);
    const [hideVerify, setHideVerify] = useState(false);
    const [isMapEnabled, setIsMapEnabled] = useState(false);
    const [isMobileVerified, setIsMobileVerified] = useState(false);
    const [isToast, setIsToast] = useState(false);
    const [getemail, setGetEmail] = useState('');
    const [displayError, setDisplayError] = useState('');
    const [errorMessage, setErrorMessage] = useState('');
    const [errorOTP, setErrorOTP] = useState('');
    const [isLocationCart, setIsLocationCart] = useState(false);
    const [isAnyInputFocused, setIsAnyInputFocused] = useState(false);
    const mapKey = mapApiKey;

    const inputRefs = useRef<any[]>([]);
    const OtpInpRef = useRef<any>(null);
    const listRef = useRef<any>(null);
    const autocompleteRef = useRef<any>(null);

    // Timers
    const [seconds, setSeconds] = useState(59);
    const [secondsF, setSecondsF] = useState(59);
    const intervalId = useRef<any>(null);
    const intervalIdF = useRef<any>(null);
    let timer = 59;
    let timerF = 59;

    const handleFocus = () => setIsAnyInputFocused(true);
    const handleBlur = () => setIsAnyInputFocused(false);
    const setEmpty = () => { };

    // ---- Redirect helper ----
    const handleRedirectAfterLogin = () => {
        const sp = new URLSearchParams(window.location.search);
        
        // Priority logic: Use '?redirect=' param if it exists, fallback to 'location' or 'returnUrl'
        const redirectPath = sp.get('redirect') || sp.get('returnUrl') || sp.get('location');

        if (redirectPath) {
            // Handle specific legacy "location" values
            if (redirectPath === 'shop') { 
                navigate('/shop'); 
                return; 
            }
            if (redirectPath === 'cart') {
                navigate('/shop/checkout');
                return;
            }
            if (redirectPath === 'blog_comment') {
                navigate(sp.get('returnUrl') || '/blogs');
                return;
            }

            // If redirectPath is just a slug (legacy enrollment check), prefix it
            if (page && !redirectPath.includes('/')) {
                navigate(`/enrollment/${redirectPath}`);
                return;
            }

            // Otherwise, navigate to the exact path provided
            navigate(decodeURIComponent(redirectPath));
        } else {
            // Default fallback to homepage
            navigate('/');
        }
    };

    // ---- Google Maps ----
    const onLoadAutocomplete = (auto: any) => { autocompleteRef.current = auto; };
    const onPlaceChanged = () => {
        if (autocompleteRef.current) {
            const place = autocompleteRef.current.getPlace();
            if (place?.formatted_address) {
                setFormData((prev: any) => ({ ...prev, address1: place.formatted_address }));
            }
        }
    };

    // ---- Phone ----
    const handlePhoneChange = (value: any) => {
        const val = value.target.value.replace(/\D/g, '').slice(0, 10);
        setFormData((prev: any) => ({ ...prev, phoneNumber: val, errorIndex: 0 }));
        setPhoneNumber({ dialCode: selectedCountryList.value, mobile: val });
    };
    const handleCountryChange = (mobile: string, country: any) => {
        setPhoneNumber({ dialCode: country.value, mobile });
    };
    const validatePhoneNumber = (pn: string) => {
        const errors: string[] = [];
        const cleanNumber = pn.replace(/\D/g, '');
        if (!/^[0-9]{10,15}$/.test(cleanNumber)) {
            errors.push('Invalid phone number format.');
            return errors;
        }
        if (/([0-9])\1{6,}/.test(cleanNumber)) {
            errors.push('Phone number contains invalid patterns.');
        }
        return errors;
    };

    // ---- Timers ----
    const startTimer = () => {
        setSeconds(59); clearInterval(intervalId.current); timer = 59;
        intervalId.current = setInterval(() => { timer--; setSeconds(timer); if (timer === 0) clearInterval(intervalId.current); }, 1000);
    };
    const startTimerF = () => {
        timerF = 59; setSecondsF(timerF); clearInterval(intervalIdF.current);
        intervalIdF.current = setInterval(() => { timerF--; setSecondsF(timerF); if (timerF === 0) clearInterval(intervalIdF.current); }, 1000);
    };

    // ---- Get user details ----
    const getUserDetails = async (accessToken: string, ctEventValue: string) => {
        try {
            const response = await authAxios.get(`${authBaseDomain}/user/me`, {
                headers: { Authorization: `Bearer ${accessToken}` },
            });
            if (response?.data?.data) {
                localStorage.setItem('userAppId', response.data.data._id || '');
                localStorage.setItem('userData', JSON.stringify(response.data.data));
                localStorage.setItem('userEmail', response.data.data?.email || '');
                // Update Redux store with user details
                dispatch(loginUserSuccess(response.data.data));
            }
        } catch (err) { console.error('getUserDetails error:', err); }
    };

    // ---- Send OTP (mobile login) ----
    const sendOTP = async (userDetails: any) => {
        setOtp(new Array(4).fill(''));
        if (!userDetails.phoneNumber) {
            setFormData((prev: any) => ({ ...prev, errorIndex: 1, otp: '' }));
            return;
        }
        const phoneStr = String(userDetails.phoneNumber);
        if (phoneStr.length !== 10) {
            setFormData((prev: any) => ({ ...prev, errorIndex: 15, otp: '' }));
            return;
        }
        const errors = validatePhoneNumber(`${phoneNumber.dialCode}${phoneStr}`);
        if (errors.length) {
            setFormData((prev: any) => ({ ...prev, errorIndex: 1, otp: '' }));
            return;
        }
        setFormData((prev: any) => ({ ...prev, errorIndex: 0, otp: '' }));
        try {
            await authAxios.post(`${authBaseDomain}/authdoor/mobile/generate-otp`, {
                contactNo: phoneNumber.mobile,
                dialCode: phoneNumber.dialCode.startsWith('+') ? phoneNumber.dialCode.slice(1) : phoneNumber.dialCode,
            });
            setPageIndex(2); startTimer(); focusFirstInput();
        } catch (err) {
            toast.error('Failed to send OTP. Please try again.', { position: 'top-right' });
        }
    };

    // ---- Verify OTP (mobile login) ----
    const verifyOTP = async (userDetails: any) => {
        if (userDetails.otp.length == 4) {
            setFormData({ ...formData, errorIndex: 0 });
            try {
                const response = await authAxios.post(`${authBaseDomain}/authdoor/mobile/verify-otp`, {
                    contactNo: phoneNumber.mobile, otp: userDetails.otp,
                    dialCode: phoneNumber.dialCode.startsWith('+') ? phoneNumber.dialCode.slice(1) : phoneNumber.dialCode,
                });
                setToken(response?.data?.token); setIsBtnLoad(false);
                if (response?.data?.isSignupRequired) { setPageIndex(3); setSignUpType('mobile'); setDisplayError(''); }
                else {
                    saveAuthTokens(response?.data?.accessToken, response?.data?.refreshToken);
                    await getUserDetails(response?.data?.accessToken, 'alreadySignedUp');
                    handleRedirectAfterLogin();
                }
                setOtp(new Array(4).fill(''));
            } catch (err: any) {
                setFormData({ ...formData, errorIndex: 2 });
                toast.error(err?.data?.error || 'Invalid OTP', { position: 'top-right' });
            }
        } else { setFormData({ ...formData, errorIndex: 2 }); }
    };

    // ---- Send Email OTP (email login) ----
    const sendEmailOtp = async (userDetails: any) => {
        const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
        if (!userDetails.email || !emailRegex.test(userDetails.email)) { setFormData({ ...formData, errorIndex: 13 }); return; }
        setFormData({ ...formData, errorIndex: 0 });
        try {
            await authAxios.post(`${authBaseDomain}/authdoor/email/send-otp`, { email: userDetails.email });
            setPageIndexEmail('2'); startTimer(); focusFirstInput();
        } catch (err) { toast.error('Failed to send OTP', { position: 'top-right' }); }
    };

    // ---- Verify Email OTP (email login) ----
    const verifyEmailOTP = async (userDetails: any) => {
        if (userDetails.otp.length == 4) {
            setFormData({ ...formData, errorIndex: 0 });
            try {
                const response = await authAxios.post(`${authBaseDomain}/authdoor/email/confirm-otp`, {
                    email: userDetails.email, otp: userDetails.otp,
                });
                setToken(response?.data?.token); setIsBtnLoad(false);
                if (response?.data?.isSignupRequired) { setPageIndexEmail('3'); setSignUpType('email'); setDisplayError(''); }
                else {
                    saveAuthTokens(response?.data?.accessToken, response?.data?.refreshToken);
                    await getUserDetails(response?.data?.accessToken, 'alreadySignedUp');
                    handleRedirectAfterLogin();
                }
                setOtp(new Array(4).fill(''));
            } catch (err: any) {
                setFormData({ ...formData, errorIndex: 2 });
                toast.error(err?.data?.error || 'Invalid OTP', { position: 'top-right' });
            }
        } else { setFormData({ ...formData, errorIndex: 2 }); }
    };

    // ---- Signup OTP verify (mobile signup) ----
    const verifySignupOTP = async (det: any, type: string, tkn: string) => {
        setIsBtnLoad(true);
        const nameRegex = /^[A-Za-z]+( [A-Za-z]+)*$/;
        const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;

        if (!det.firstName || !nameRegex.test(det.firstName)) {
            setFormData({ ...formData, errorIndex: 3 }); setIsBtnLoad(false); return;
        } else if (!det.lastName || !nameRegex.test(det.lastName)) {
            setFormData({ ...formData, errorIndex: 4 }); setIsBtnLoad(false); return;
        } else if (type === 'mobile' && (!det.email || !emailRegex.test(det.email))) {
            setFormData({ ...formData, errorIndex: 12 }); setIsBtnLoad(false); return;
        } else if (type !== 'mobile' && (!det.phoneNumber || validatePhoneNumber(`${phoneNumber.dialCode}${det.phoneNumber}`).length > 0 || det.phoneNumber.length !== 10)) {
            setFormData({ ...formData, errorIndex: 11 }); setIsBtnLoad(false); return;
        } else if (!det.gender?.value) {
            setFormData({ ...formData, errorIndex: 10 }); setIsBtnLoad(false); return;
        } else if (!det.pincode) {
            setFormData({ ...formData, errorIndex: 14 }); setIsBtnLoad(false); return;
        } else if (!det.address1) {
            setFormData({ ...formData, errorIndex: 5 }); setIsBtnLoad(false); return;
        }

        const trimmedFirst = getTrimmedName(det.firstName);
        const trimmedLast = getTrimmedName(det.lastName);
        const dialCode = phoneNumber.dialCode.startsWith('+') ? phoneNumber.dialCode.slice(1) : phoneNumber.dialCode;
        try {
            const payload: any = {
                firstName: trimmedFirst, lastName: trimmedLast,
                gender: det.gender?.value || '', addressLine1: det.address1?.replace(/\s{2,}/g, ' ').trim(),
                addressLine2: det.address2?.replace(/\s{2,}/g, ' ').trim(),
            };
            if (det.pincode) payload.pincode = det.pincode;
            if (det.isAlumni !== null && det.isAlumni !== undefined) payload.isAlumni = det.isAlumni;
            if (type === 'mobile') {
                payload.email = det.email; payload.phoneNumber = phoneNumber.mobile; payload.dialCode = dialCode;
            } else {
                payload.phoneNumber = phoneNumber.mobile; payload.dialCode = dialCode; payload.otp = ""; payload.email = det.email || "";
            }
            const response = await authAxios.post(`${authBaseDomain}/authdoor/${type === 'mobile' ? 'email/verify-otp' : 'google/signup'}`, payload, {
                headers: { Authorization: `Bearer ${tkn}` },
            });
            saveAuthTokens(response?.data?.accessToken, response?.data?.refreshToken);
            await getUserDetails(response?.data?.accessToken, 'newSignup');
            handleRedirectAfterLogin();
        } catch (err: any) {
            setIsBtnLoad(false);
            const msg = err?.response?.data?.error || err?.data?.error || 'Signup failed';
            setDisplayError(msg);
            toast.error(msg, { position: 'top-right' });
        }
    };

    // ---- Signup Email OTP verify ----
    const signupEmailOTP = async (det: any, type: string, tkn: string) => {
        setIsBtnLoad(true);
        const nameRegex = /^[A-Za-z]+( [A-Za-z]+)*$/;
        const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;

        if (!det.firstName || !nameRegex.test(det.firstName)) {
            setFormData({ ...formData, errorIndex: 3 }); setIsBtnLoad(false); return;
        } else if (!det.lastName || !nameRegex.test(det.lastName)) {
            setFormData({ ...formData, errorIndex: 4 }); setIsBtnLoad(false); return;
        }

        if (type === 'mobile') {
            if (!det.email || !emailRegex.test(det.email)) {
                setFormData({ ...formData, errorIndex: 12 }); setIsBtnLoad(false); return;
            }
        } else {
            // New Validation for Email flow (Google Signup) - Ensure email is present
            if (!det.email || !emailRegex.test(det.email)) {
                setFormData({ ...formData, errorIndex: 12 }); setIsBtnLoad(false); return;
            }
            if (!det.phoneNumber || validatePhoneNumber(`${phoneNumber.dialCode}${det.phoneNumber}`).length > 0 || det.phoneNumber.length !== 10) {
                setFormData({ ...formData, errorIndex: 11 }); setIsBtnLoad(false); return;
            }
        }

        if (!det.gender?.value) {
            setFormData({ ...formData, errorIndex: 10 }); setIsBtnLoad(false); return;
        } else if (!det.pincode) {
            setFormData({ ...formData, errorIndex: 14 }); setIsBtnLoad(false); return;
        } else if (!det.address1) {
            setFormData({ ...formData, errorIndex: 5 }); setIsBtnLoad(false); return;
        }

        const trimmedFirst = getTrimmedName(det.firstName);
        const trimmedLast = getTrimmedName(det.lastName);
        const dialCode = phoneNumber.dialCode.startsWith('+') ? phoneNumber.dialCode.slice(1) : phoneNumber.dialCode;
        try {
            const payload: any = {
                firstName: trimmedFirst, lastName: trimmedLast,
                gender: det.gender?.value || '', addressLine1: det.address1?.replace(/\s{2,}/g, ' ').trim(),
                addressLine2: det.address2?.replace(/\s{2,}/g, ' ').trim(),
                phoneNumber: phoneNumber.mobile, dialCode,
                otp: det.otp, email: det.email,
            };
            if (det.pincode) payload.pincode = det.pincode;
            if (det.isAlumni !== null && det.isAlumni !== undefined) payload.isAlumni = det.isAlumni;
            const response = await authAxios.post(`${authBaseDomain}/authdoor/google/signup`, payload, {
                headers: { Authorization: `Bearer ${tkn}` },
            });
            saveAuthTokens(response?.data?.accessToken, response?.data?.refreshToken);
            await getUserDetails(response?.data?.accessToken, 'newSignup');
            handleRedirectAfterLogin();
        } catch (err: any) {
            setIsBtnLoad(false);
            const msg = err?.response?.data?.error || err?.data?.error || 'Signup failed';
            setErrorOTP(msg);
            toast.error(msg, { position: 'top-right' });
        }
    };

    // ---- Google sign-in ----
    // ---- Google sign-in ----
    const googleSignup = async () => {
        const result = await signInWithPopup(auth, googleAuthProvider);
        const user = result.user;
        const email = user.email || '';
        setGetEmail(email);

        // Use functional update to ensure we don't lose state
        setFormData((prev: any) => ({ ...prev, email: email, phoneNumber: '' }));

        const credential = GoogleAuthProvider.credentialFromResult(result);
        if (credential) {
            const idToken = credential.idToken;
            const response = await authAxios.post(`${authBaseDomain}/authdoor/google/login`, { tokenId: idToken, emailId: email });

            // Re-confirm email in state after API call
            setFormData((prev: any) => ({ ...prev, email: email, phoneNumber: '' }));

            if (response?.data?.isSignupRequired) {
                setDisplayError(''); setPageIndex('3'); setIsBtnLoad(false); setSignUpType('email');
                setToken(response?.data?.token);
                if (user?.displayName) {
                    const parts = user.displayName.split(' ');
                    const lastWord = parts.length > 1 ? parts.pop() : '';
                    const remainingString = parts.join(' ') || user.displayName;
                    setFormData((prev: any) => ({ ...prev, firstName: remainingString, lastName: lastWord, email: email, phoneNumber: '' }));
                }
            } else {
                saveAuthTokens(response?.data?.accessToken, response?.data?.refreshToken);
                await getUserDetails(response?.data?.accessToken, 'alreadySignedUp');
                handleRedirectAfterLogin();
            }
        } else { console.error('No credential found'); }
    };

    // ---- Signup step helpers ----
    const getTrimmedName = (name: string) => (name || '').trim().replace(/\s+/g, ' ');

    const sendSignupOTP = async (details: any, type: string) => {
        setOtp(new Array(4).fill(''));
        if (type == 'mobile') {
            await authAxios.post(`${authBaseDomain}/authdoor/email/generate-otp`, { email: details?.email });
        } else {
            await authAxios.post(`${authBaseDomain}/authdoor/mobile/generate-otp`, {
                contactNo: phoneNumber.mobile, dialCode: phoneNumber.dialCode.startsWith('+') ? phoneNumber.dialCode.slice(1) : phoneNumber.dialCode,
            });
        }
        startTimerF(); setPageIndex('4');
    };

    const signUpOTP = async (det: any, type: string) => {
        let details = { ...formData };
        details.address1 = details?.address1?.replace(/\s{2,}/g, ' ').trim();
        details.address2 = details?.address2?.replace(/\s{2,}/g, ' ').trim();
        details.firstName = getTrimmedName(details.firstName);
        details.lastName = getTrimmedName(details.lastName);
        setFormData({ ...details });

        if ((validatePhoneNumber(`${selectedCountryList.value}${details.phoneNumber}`).length > 0 || details.phoneNumber.length !== 10) && signUpType != 'mobile') {
            setFormData({ ...details, errorIndex: 11 }); setIsToast(true); return;
        }
        setFormData({ ...formData, errorIndex: 0 }); setHideVerify(true);
        try {
            if (type == 'mobile') {
                await authAxios.post(`${authBaseDomain}/authdoor/email/generate-otp`, { email: details?.email }, { headers: { Authorization: `Bearer ${token}` } });
            } else {
                await authAxios.post(`${authBaseDomain}/authdoor/mobile/otp/generate`, {
                    contactNo: phoneNumber.mobile, dialCode: phoneNumber.dialCode.startsWith('+') ? phoneNumber.dialCode.slice(1) : phoneNumber.dialCode,
                }, { headers: { Authorization: `Bearer ${token}` } });
            }
            SetIsAlreadyRegistered(false); startTimerF(); setPageIndex('4'); focusFirstInput();
        } catch (err) { SetIsAlreadyRegistered(true); setHideVerify(false); }
        setTimeout(() => { if (OtpInpRef.current) OtpInpRef.current.scrollIntoView({ behavior: 'smooth' }); }, 200);
    };

    const validateSignupOTP = async (payload: any, sType: string, tkn: string) => {
        try {
            await authAxios.post(`${authBaseDomain}/authdoor/google/mobile-verify`, {
                phoneNumber: phoneNumber.mobile, otp: payload.otp,
                dialCode: phoneNumber.dialCode.startsWith('+') ? phoneNumber.dialCode.slice(1) : phoneNumber.dialCode,
                email: payload.email,
            }, { headers: { Authorization: `Bearer ${tkn}` } });
            setIsMobileVerified(true); setOtp(new Array(4).fill(''));
        } catch (err: any) {
            setFormData({ ...formData, errorIndex: 2 }); setErrorMessage(err?.data?.error || 'Invalid OTP'); setIsMobileVerified(false);
        }
    };

    // ---- OTP handlers ----
    const focusFirstInput = () => { setTimeout(() => { if (inputRefs.current[0]) inputRefs.current[0].focus(); }, 200); };

    const handleOTPChange = (element: any, index: number) => {
        setIsMobileVerified(false);
        if (isNaN(element.value)) return;
        const otpArr = [...otp]; otpArr[index] = element.value; setOtp(otpArr);
        if (element.value !== '' && index < 3) inputRefs.current[index + 1].focus();
        setFormData({ ...formData, otp: otpArr.join('') });
        const payload = { ...formData, otp: otpArr.join('') };
        if (otpArr.join('').length == 4) {
            if (pageIndex == '2') verifyOTP(payload);
            else { if (!isEmailLogin) validateSignupOTP(payload, signUpType, token); else verifyEmailOTP(payload); }
        }
    };

    const handleOTPChangeEmail = (element: any, index: number) => {
        setIsMobileVerified(false);
        if (isNaN(element.value)) return;
        const otpArr = [...otp]; otpArr[index] = element.value; setOtp(otpArr);
        if (element.value !== '' && index < 3) inputRefs.current[index + 1].focus();
        setFormData({ ...formData, otp: otpArr.join('') });
        if (otpArr.join('').length == 4) signupEmailOTP(formData, signUpType, token);
    };

    const handleBackspace = (element: any, index: number) => {
        if (element.value === '' && index > 0) inputRefs.current[index - 1].focus();
    };

    const handlePaste = (e: any, index: number) => {
        const pastedData = e.clipboardData.getData('text');
        if (pastedData.length == 4 && !isNaN(Number(pastedData))) {
            setOtp(pastedData.split('')); setFormData({ ...formData, otp: pastedData });
            const payload = { ...formData, otp: pastedData };
            if (pageIndex == '2') verifyOTP(payload);
            else { if (!isEmailLogin) validateSignupOTP(payload, signUpType, token); else verifyEmailOTP(payload); }
            setTimeout(() => { inputRefs.current[3].focus(); }, 200);
        }
        e.preventDefault();
    };

    // ---- Navigation ----
    const navigateBack = () => {
        const isLoggedIn = !!localStorage.getItem('authorizationToken');
        if (pageIndex > 1) {
            if (pageIndex == '3' || pageIndex == '4') setPageIndex('1');
            else setPageIndex(pageIndex - 1);
        } else {
            if (isEmailLogin) {
                if (pageIndexEmail > 1) {
                    if (pageIndexEmail == '3' || pageIndexEmail == '4') setPageIndexEmail('1');
                    else setPageIndexEmail(pageIndexEmail - 1);
                } else { setEmailLogin(false); }
            } else if (!isLoggedIn) {
                const lastPageUrl = sessionStorage.getItem('last_page_url') || 'Direct Visit';
                if (lastPageUrl.includes('/user/sign-in/?location=cart')) navigate('/shop');
                else if (lastPageUrl.includes('user/sign-in?location=blog_comment')) navigate('/blogs');
                else navigate('/courses');
            } else {
                page ? (page !== 'cart' ? navigate(`/enrollment/${page}`) : navigate('/shop/checkout')) : navigate('/');
            }
        }
    };

    const handleSignOut = async () => { try { await signOut(auth); } catch (e) { console.error(e); } };
    const openLink = (url: string) => window.open(url, '_blank');

    const getUpdatedCountries = useMemo(() => countriesMap.map((c) => ({ value: c.value, label: c.label })), []);

    // ---- Effects ----
    useEffect(() => {
        localStorage.removeItem('userAppId');
        setSetselectDate(searchParams.get('date'));
        const locationParam = searchParams.get('location');
        const redirectParam = searchParams.get('redirect');
        
        // Set page state from location or redirect if it looks like a slug
        setPage(redirectParam || locationParam);
        
        if (locationParam === 'cart' || redirectParam?.includes('/cart')) {
            setIsLocationCart(true);
        }
    }, []);

    useEffect(() => { window.scrollTo(0, 0); }, []);

    useEffect(() => {
        if (pageIndex === '3' || pageIndex === '4') {
            setIsMapEnabled(true);
        }
    }, [pageIndex]);

    // ---- Render helpers ----
    const renderOtpInputs = (handler: (el: any, idx: number) => void) => (
        <div className="otp-inputs">
            {otp.map((data, index) => (
                <input key={index} value={data} type="text" maxLength={1}
                    className={formData?.errorIndex == 2 ? 'otp-input otp-err' : 'otp-input'}
                    onChange={(e) => handler(e.target, index)}
                    onKeyDown={(e) => e.key === 'Backspace' ? handleBackspace(e.target as any, index) : null}
                    onPaste={(e) => handlePaste(e, index)}
                    ref={(el) => { inputRefs.current[index] = el; }}
                    inputMode="numeric" pattern="[0-9]*"
                    onFocus={handleFocus} onBlur={handleBlur} />
            ))}
        </div>
    );

    const renderCountryDropdown = (topAligned?: boolean) => (
        isCountryContainer ? (
            <div className={topAligned ? 'ctry-dpdwn top-aligned' : 'ctry-dpdwn'} ref={listRef}>
                {countriesMap.map(country => (
                    <div key={country.label} className="ctr-option" onClick={() => { SetSelectedCountryList(country); SetIsCountryContainer(false); handleCountryChange(formData.phoneNumber, country); }}>
                        <span><img width="20px" style={{ borderRadius: '2px' }} src={`https://purecatamphetamine.github.io/country-flag-icons/3x2/${country.flag.toUpperCase()}.svg`} alt="" /></span>
                        <span style={{ padding: '0 6px' }}>{country.label}</span>
                        <span style={{ color: 'rgba(0, 0, 0, 0.5)' }}>{country.value}</span>
                    </div>
                ))}
            </div>
        ) : null
    );

    const renderPhonePrefix = (disabled?: boolean) => (
        <div className={disabled ? 'prefix-dropdown disb-btn' : 'prefix-dropdown'} onClick={(e) => { e.stopPropagation(); SetIsCountryContainer(true); }}>
            <span><img width="20px" style={{ borderRadius: '2px', marginRight: '6px' }} src={`https://purecatamphetamine.github.io/country-flag-icons/3x2/${selectedCountryList.flag.toUpperCase()}.svg`} alt="" /></span>
            {selectedCountryList.value}
            <span style={{ marginLeft: '4px' }}>
                <svg width="8" height="6" viewBox="0 0 8 6" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M7.06 0.726562L4 3.7799L0.94 0.726562L0 1.66656L4 5.66656L8 1.66656L7.06 0.726562Z" fill="black" /></svg>
            </span>
        </div>
    );

    const renderEditSvg = () => (
        <svg width="12" height="12" viewBox="0 0 8 8" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M0.249512 6.18805V7.75055H1.81201L6.42035 3.14222L4.85785 1.57972L0.249512 6.18805ZM7.62868 1.93389C7.79118 1.77139 7.79118 1.50889 7.62868 1.34639L6.65368 0.371387C6.49118 0.208887 6.22868 0.208887 6.06618 0.371387L5.30368 1.13389L6.86618 2.69639L7.62868 1.93389Z" fill="#CA4625" /></svg>
    );

    const renderSignupFields = () => (
        <>
            <div className="header header-3" style={{ fontSize: '18px', textAlign: 'left' }}><span className="mob-namsthe">Personal Info</span></div>
            <div className="sub-header sub-header-3 wish-text" style={{ textAlign: 'left' }}>Please fill in your details below.</div>
            <div className="sub-header sub-header-3 wish-text-mob" style={{ textAlign: 'left' }}>Please fill in your details below.</div>
            <div className="inp-group mob-row mob-first">
                <div className="width-100">
                    <div className="inp-label">First Name <span>*</span></div>
                    <div className={formData?.errorIndex == 3 ? 'form-inp err-inp' : 'form-inp'}>
                        <input value={formData.firstName} onChange={(e) => setFormData({ ...formData, firstName: e.target.value })} type="text" placeholder="Enter first name" className="custom-input" />
                    </div>
                    {formData?.errorIndex == 3 && <div style={{ color: '#FF3B30' }}>Enter a valid First name</div>}
                </div>
                <div className="width-100">
                    <div className="inp-label">Last Name <span>*</span></div>
                    <div className={formData?.errorIndex == 4 ? 'form-inp err-inp' : 'form-inp'}>
                        <input type="text" placeholder="Enter last name" value={formData.lastName} onChange={(e) => setFormData({ ...formData, lastName: e.target.value })} className="custom-input" />
                    </div>
                    {formData?.errorIndex == 4 && <div style={{ color: '#FF3B30' }}>Enter a valid Last name</div>}
                </div>
            </div>
            <div className="inp-group mob-row">
                <div className="width-100">
                    <div className="inp-label">Email Address <span>*</span></div>
                    <div className={formData?.errorIndex == 12 ? 'form-inp err-inp' : 'form-inp'}>
                        <input type="email" placeholder="Enter the email Id" className="custom-input" value={formData.email}
                            disabled={signUpType === 'mobile' && pageIndex == '4'}
                            onChange={(e) => { setGetEmail(e.target.value); setFormData({ ...formData, email: e.target.value }); }} />
                    </div>
                    {formData?.errorIndex == 12 && <div style={{ color: '#FF3B30' }}>Enter a valid Email</div>}
                </div>
                <div className="width-100">
                    <div className="inp-label">Mobile Number <span>*</span></div>
                    <div className="form-inp" style={{ display: 'flex', alignItems: 'center' }}>
                        <span onClick={(e) => { e.stopPropagation(); SetIsCountryContainer(true); }} style={{ display: 'flex', alignItems: 'center', cursor: 'pointer', whiteSpace: 'nowrap', marginRight: '8px', color: '#000' }}>
                            <img width="20px" style={{ borderRadius: '2px', marginRight: '4px' }} src={`https://purecatamphetamine.github.io/country-flag-icons/3x2/${selectedCountryList.flag.toUpperCase()}.svg`} alt="" />
                            {selectedCountryList.value}
                            <svg width="8" height="6" viewBox="0 0 8 6" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ marginLeft: '4px' }}><path d="M7.06 0.726562L4 3.7799L0.94 0.726562L0 1.66656L4 5.66656L8 1.66656L7.06 0.726562Z" fill="black" /></svg>
                        </span>
                        <input type="number" className="custom-input" placeholder="Enter the mobile number" value={formData.phoneNumber}
                            disabled={signUpType === 'mobile' || pageIndex == '4'}
                            onChange={handlePhoneChange} style={{ flex: 1 }} />
                    </div>
                    {renderCountryDropdown(pageIndex == '3')}
                    {formData?.errorIndex == 11 && <div style={{ color: '#FF3B30', marginTop: '4px' }}>Enter a valid Mobile number</div>}
                </div>
            </div>
            <div className="inp-group mob-row">
                <div className="form_error width-100">
                    <div className="inp-label">Gender <span>*</span></div>
                    <Select menuPlacement="top" styles={customStyles(formData?.errorIndex == 10)} id="country" name="Gender" placeholder="Select the Gender"
                        options={[{ value: 'Male', label: 'Male' }, { value: 'Female', label: 'Female' }, { value: 'Others', label: 'Others' }]}
                        value={formData.gender} onChange={(value) => setFormData({ ...formData, gender: value })} />
                    {formData?.errorIndex == 10 && <div style={{ color: '#FF3B30' }}>Select gender</div>}
                </div>
                <div className="width-100">
                    <div className="inp-label">Pin Code <span>*</span></div>
                    <div className={formData?.errorIndex == 14 ? 'form-inp err-inp' : 'form-inp'}>
                        <input type="text" placeholder="Enter the pincode" className="custom-input" value={formData.pincode}
                            onChange={(e) => setFormData({ ...formData, pincode: e.target.value })} />
                    </div>
                    {formData?.errorIndex == 14 && <div style={{ color: '#FF3B30' }}>Enter a valid Pin Code</div>}
                </div>
            </div>
            {isMapEnabled ? (
                <LoadScript googleMapsApiKey={mapKey} libraries={libraries}>
                    {/* @ts-ignore */}
                    <Autocomplete onLoad={onLoadAutocomplete} onPlaceChanged={onPlaceChanged}>
                        <div className="form_error1">
                            <div className="inp-label mg-t-20">Address <span>*</span></div>
                            <div className={formData?.errorIndex == 5 ? 'form-inp err-inp custom_style_input_add' : 'form-inp custom_style_input_add'}>
                                <InputComponent type="text" placeholder="Enter the complete address" form={formData} setField={setFormData} keyName="address1" errorCheck={setEmpty} />
                            </div>
                            {formData?.errorIndex == 5 && <div style={{ color: '#FF3B30' }}>Select a valid address</div>}
                        </div>
                    </Autocomplete>
                </LoadScript>
            ) : (
                <div className="form_error1" onFocus={() => setIsMapEnabled(true)}>
                    <div className="inp-label mg-t-20">Address <span>*</span></div>
                    <div className={formData?.errorIndex == 5 ? 'form-inp err-inp custom_style_input_add' : 'form-inp custom_style_input_add'}>
                        <InputComponent type="text" placeholder="Enter the complete address" form={formData} setField={setFormData} keyName="address1" errorCheck={setEmpty} />
                    </div>
                    {formData?.errorIndex == 5 && <div style={{ color: '#FF3B30' }}>Select a valid address</div>}
                </div>
            )}
            <div className='alumni'>
                <div className="inp-label" style={{ marginBottom: '8px', color: '#000' }}>Are you an alumni?</div>
                <div style={{ display: 'flex', gap: '24px', alignItems: 'center' }}>
                    <label style={{ display: 'flex', alignItems: 'center', gap: '8px', cursor: 'pointer', fontSize: '14px', fontFamily: 'var(--font-inter), sans-serif', color: '#000' }}>
                        <input type="checkbox" checked={formData.isAlumni === true}
                            onChange={() => setFormData({ ...formData, isAlumni: formData.isAlumni === true ? null : true })}
                            style={{ width: '16px', height: '16px', accentColor: '#CA4625' }} />
                        Yes
                    </label>
                    <label style={{ display: 'flex', alignItems: 'center', gap: '8px', cursor: 'pointer', fontSize: '14px', fontFamily: 'var(--font-inter), sans-serif', color: '#000' }}>
                        <input type="checkbox" checked={formData.isAlumni === false}
                            onChange={() => setFormData({ ...formData, isAlumni: formData.isAlumni === false ? null : false })}
                            style={{ width: '16px', height: '16px', accentColor: '#CA4625' }} />
                        No
                    </label>
                </div>
            </div>
        </>
    );

    const renderSignupMobileOrEmail = (isEmailFlow: boolean) => (
        <>
            {(pageIndex == '4' && signUpType != 'mobile' && !isMobileVerified) && <>
                <div className="sub-header" style={{ fontSize: '12px', marginTop: '12px' }}>
                    Enter OTP sent to <span style={{ fontWeight: '600' }}>{signUpType == 'mobile' ? formData.email : `${phoneNumber.dialCode}${formData.phoneNumber}`}</span>
                    &nbsp;<span style={{ color: '#CA4625', fontWeight: 600, cursor: 'pointer', borderBottom: '2px solid #CA4625' }} onClick={() => { setPageIndex('3'); setIsBtnLoad(false); setHideVerify(false); }}>
                        <span style={{ whiteSpace: 'nowrap' }}>{renderEditSvg()}&nbsp;Change mobile number</span>
                    </span>
                </div>
                {isEmailFlow ? renderOtpInputs(handleOTPChangeEmail) : renderOtpInputs(handleOTPChange)}
                {formData?.errorIndex == 2 && <div style={{ color: '#FF3B30', margin: '1rem 0' }}>{errorMessage}</div>}
            </>}
            {(pageIndex == '4' && signUpType != 'mobile' && !isMobileVerified) &&
                <div><div className="tc-text" style={{ display: 'flex', whiteSpace: 'nowrap' }}>We regret if you haven&#39;t received the OTP,&nbsp;
                    {secondsF != 0 && <> resend OTP in <span style={{ fontWeight: 'bold', marginLeft: '4px' }}> 00:{secondsF}</span></>}
                    {secondsF == 0 && <span onClick={() => sendSignupOTP(formData, signUpType)} className="resend-btn">Resend</span>}
                </div></div>}
            <button type="button" className={isBtnLoad ? 'primary-btn' : 'primary-btn'} ref={OtpInpRef}
                onClick={() => isEmailFlow ? signupEmailOTP(formData, signUpType, token) : verifySignupOTP(formData, signUpType, token)}>
                Save &amp; Continue
            </button>
        </>
    );

    // ---- Main JSX ----
    return (
        <div className="signin-form" onClick={() => SetIsCountryContainer(false)}>
            <ToastContainer />
            <div className="logo_img">
                <Image src="/assets/sign/logo_login.svg" alt="primary-logo" width={200} height={100} priority />
            </div>
            <div className="signin-container">
                <div className="signin-logo">
                    <Image src="/assets/sign/logo_login.svg" alt="TYI Logo" width={200} height={100} priority />
                </div>
                {(pageIndex == '3' && isToast) &&
                    <div className="error-alert">
                        <div>
                            <svg width="44" height="44" viewBox="0 0 44 44" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <circle cx="22" cy="22" r="22" fill="#DC3545" fillOpacity="0.1" /><g clipPath="url(#clip0)"><path d="M22 10C15.3676 10 10 15.367 10 22C10 28.6325 15.367 34 22 34C28.6324 34 34 28.633 34 22C34 15.3675 28.633 10 22 10ZM22 32.125C16.4039 32.125 11.875 27.5965 11.875 22C11.875 16.4038 16.4035 11.875 22 11.875C27.5961 11.875 32.125 16.4035 32.125 22C32.125 27.5962 27.5965 32.125 22 32.125Z" fill="#DC3545" /><path d="M26.1057 24.7801L23.3259 22.0003L26.1057 19.2205C26.4718 18.8544 26.4718 18.2609 26.1057 17.8947C25.7395 17.5286 25.146 17.5286 24.7799 17.8947L22.0001 20.6745L19.2203 17.8947C18.8542 17.5286 18.2605 17.5286 17.8945 17.8947C17.5284 18.2609 17.5284 18.8544 17.8945 19.2205L20.6743 22.0003L17.8945 24.7801C17.5284 25.1462 17.5283 25.7398 17.8945 26.1059C18.2607 26.4721 18.8543 26.472 19.2203 26.1059L22.0001 23.3261L24.7799 26.1059C25.1459 26.472 25.7396 26.4721 26.1057 26.1059C26.4719 25.7398 26.4718 25.1462 26.1057 24.7801Z" fill="#DC3545" /></g>
                                <defs><clipPath id="clip0"><rect width="24" height="24" fill="white" transform="translate(10 10)" /></clipPath></defs>
                            </svg>
                        </div>
                        <div><span style={{ fontSize: '18px', color: '#DC3545', fontWeight: '800' }}>Verify the Mobile number</span><br /><span style={{ color: '#7A7A7C', fontSize: '12px', fontWeight: '400' }}>verify the number to proceed further</span></div>
                        <div onClick={() => setIsToast(false)} style={{ cursor: 'pointer', marginTop: '8px' }}>
                            <svg width="12" height="13" viewBox="0 0 12 13" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M11.8334 1.84199L10.6584 0.666992L6.00008 5.32533L1.34175 0.666992L0.166748 1.84199L4.82508 6.50033L0.166748 11.1587L1.34175 12.3337L6.00008 7.67533L10.6584 12.3337L11.8334 11.1587L7.17508 6.50033L11.8334 1.84199Z" fill="#C0C1C2" /></svg>
                        </div>
                    </div>}
                <div className={pageIndex <= 2 ? 'signin-details' : 'signin-details f-height'}>
                    <div className="container">

                        {!isEmailLogin ? <>
                            {pageIndex == '1' && <>
                                <div className="header">Log In Or Sign up to TYI Account</div>
                                <div className="sub-header">Welcome to The Yoga Institute</div>
                                <div className="badge-row">
                                    <div className="google-badge" onClick={() => { googleSignup(); setIsMobileVerified(false); setFormData({ ...formData, otp: '' }); }}>
                                        <svg width="16px" height="16px" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M18.8 10.2083C18.8 9.55834 18.7417 8.93334 18.6333 8.33334H10V11.8792H14.9333C14.7208 13.025 14.075 13.9958 13.1042 14.6458V16.9458H16.0667C17.8 15.35 18.8 13 18.8 10.2083Z" fill="#4285F4" /><path d="M10 19.1667C12.475 19.1667 14.55 18.3458 16.0667 16.9458L13.1042 14.6458C12.2833 15.1958 11.2333 15.5208 10 15.5208C7.61252 15.5208 5.59168 13.9083 4.87085 11.7417H1.80835V14.1167C3.31668 17.1125 6.41668 19.1667 10 19.1667Z" fill="#34A853" /><path d="M4.87075 11.7417C4.68742 11.1917 4.58325 10.6042 4.58325 10C4.58325 9.39583 4.68742 8.80833 4.87075 8.25833V5.88333H1.80825C1.16659 7.16071 0.832686 8.57051 0.833253 10C0.833253 11.4792 1.18742 12.8792 1.80825 14.1167L4.87075 11.7417Z" fill="#FBBC05" /><path d="M10 4.47918C11.3458 4.47918 12.5542 4.94168 13.5042 5.85001L16.1334 3.22084C14.5459 1.74168 12.4708 0.833344 10 0.833344C6.41668 0.833344 3.31668 2.88751 1.80835 5.88334L4.87085 8.25834C5.59168 6.09168 7.61252 4.47918 10 4.47918Z" fill="#EA4335" /></svg>
                                        &nbsp;Continue with Google
                                    </div>
                                    <div className="google-badge" onClick={() => { setEmailLogin(true); setFormData({ ...formData, otp: '' }); }}>
                                        <Image src='/assets/sign/email_login.svg' alt="Email login icon" width={24} height={24} />
                                        &nbsp;Continue with Mail
                                    </div>
                                </div>
                                <div className="divider-container"><span>Or</span></div>
                                <div className="inp-label">Mobile Number <span>*</span></div>
                                <div className="phone-row">
                                    <div className="phone-prefix-box" onClick={(e) => { e.stopPropagation(); SetIsCountryContainer(true); }}>
                                        <span><img width="20px" style={{ borderRadius: '2px', marginRight: '6px' }} src={`https://purecatamphetamine.github.io/country-flag-icons/3x2/${selectedCountryList.flag.toUpperCase()}.svg`} alt="" /></span>
                                        {selectedCountryList.value}
                                        <span style={{ marginLeft: '4px', display: 'flex', alignItems: 'center' }}>
                                            <svg width="8" height="6" viewBox="0 0 8 6" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M7.06 0.726562L4 3.7799L0.94 0.726562L0 1.66656L4 5.66656L8 1.66656L7.06 0.726562Z" fill="black" /></svg>
                                        </span>
                                    </div>
                                    <div className="phone-input-box">
                                        <input type="tel" className="input-box" placeholder="Enter Mobile Number" value={formData.phoneNumber} onChange={handlePhoneChange} maxLength={10} inputMode="numeric" pattern="[0-9]*" />
                                    </div>
                                </div>
                                {renderCountryDropdown()}
                                {formData?.errorIndex == 1 && <div style={{ color: '#FF3B30', marginTop: '4px' }}>Enter a valid Mobile number</div>}
                                {formData?.errorIndex == 15 && <div style={{ color: '#FF3B30' }}>Mobile number must be exactly 10 digits</div>}
                                <div className="ftr-btn">
                                    <button type="button" className="primary-btn" onClick={() => sendOTP(formData)}>Continue</button>
                                    <div style={{ width: '100%', display: 'flex', justifyContent: 'center' }}>
                                        <div className="tc-text">By Clicking &quot;Continue with google /mobile&quot; you agree to our <span>Terms &amp; Conditions</span> and <span>Privacy Policy</span></div>
                                    </div>
                                </div>
                            </>}
                            {pageIndex == '2' && <>
                                <div className="back-link" onClick={() => setPageIndex('1')}>
                                    <Image src='/assets/sign/left_Arr_login.svg' alt="Back arrow" width={16} height={16} /> Back
                                </div>
                                <div className="sub-header wish" style={{ fontWeight: '700', padding: '12px 0 4px 0' }}>Namaste 🙏 OTP Sent to your Mobile Number</div>
                                <div className="sub-header otp-sent" style={{ fontWeight: '400', fontSize: '14px', marginTop: '9px' }}>
                                    Enter OTP sent to {phoneNumber.dialCode} {formData.phoneNumber?.toString().slice(0, 3)}{'x'.repeat(Math.max(0, (formData.phoneNumber?.toString().length || 0) - 7))}
                                    {formData.phoneNumber?.toString().slice(-4)}
                                    <span className="change-mobile" style={{ color: '#CA4625', fontSize: '12px', fontWeight: 600, cursor: 'pointer', borderBottom: '2px solid #CA4625' }} onClick={() => setPageIndex('1')}>
                                        <span style={{ whiteSpace: 'nowrap' }}>{renderEditSvg()} Change mobile number</span>
                                    </span>
                                </div>
                                {renderOtpInputs(handleOTPChange)}
                                {formData?.errorIndex == 2 && <div style={{ color: '#FF3B30', margin: '1rem 0' }}>OTP is Invalid!</div>}
                                <div className="ftr-btn verify_mob">
                                    <button type="button" className="primary-btn" onClick={() => verifyOTP(formData)}>Verify &amp; Continue</button>
                                    <div style={{ width: '100%', display: 'flex', justifyContent: 'center' }}>
                                        <div className="tc-text">
                                            {seconds != 0 && <>We regret if you haven&apos;t received the OTP, <br />reset OTP in<span style={{
                                                fontWeight: 'bold', textDecoration: 'none', cursor: 'default', color: '#CA4625'
                                            }}> 00:{seconds} </span></>}
                                            {seconds == 0 && <div onClick={() => sendOTP(formData)} className="resend-btn">Resend</div>}
                                        </div>
                                    </div>
                                </div>
                            </>}
                            {(pageIndex == '3' || pageIndex == '4') && <>{renderSignupFields()}{renderSignupMobileOrEmail(false)}</>}
                        </> :
                            <>
                                {pageIndexEmail == '1' && <>
                                    <div className="back-link" onClick={() => { setEmailLogin(false); setPageIndex('1'); }}>
                                        <Image src='/assets/sign/left_Arr_login.svg' alt="Back arrow" width={16} height={16} /> Back
                                    </div>

                                    <div className="header email_header_mob">Log In Or Sign up to TYI Account</div>
                                    <div className="sub-header email-screen-mob">Welcome to The Yoga Institute</div>
                                    <br /><br />
                                    <div className="inp-label">Email Address <span>*</span></div>
                                    <div className={formData?.errorIndex == 13 ? 'form-inp err-inp' : 'form-inp'}>
                                        <input type="email" placeholder="Enter your email" className="custom-input" value={formData.email}
                                            onChange={(e) => { setGetEmail(e.target.value); setFormData({ ...formData, email: e.target.value }); }} />
                                    </div>
                                    {formData?.errorIndex == 13 && <div style={{ color: '#FF3B30' }}>Enter a valid Email</div>}
                                    <div className="ftr-btn">
                                        <button type="button" className="primary-btn" onClick={() => { sendEmailOtp(formData); setOtp(new Array(4).fill('')); }}>Get OTP</button>
                                    </div>
                                </>}
                                {pageIndexEmail == '2' && <>
                                    <div className="back-link" onClick={() => setPageIndexEmail('1')}>
                                        <Image src='/assets/sign/left_Arr_login.svg' alt="Back arrow" width={16} height={16} /> Back
                                    </div>
                                    <div className="sub-header wish" style={{ fontWeight: '700', padding: '12px 0 4px 0' }}>Namaste 🙏 Please verify your email address</div>
                                    <div className="sub-header otp-sent" style={{ fontWeight: '400', fontSize: '14px', marginTop: '9px' }}>
                                        Enter OTP sent to {formData.email}
                                        <span className="change-mobile" style={{ color: '#CA4625', fontSize: '12px', fontWeight: 600, cursor: 'pointer', borderBottom: '2px solid #CA4625' }} onClick={() => setPageIndexEmail('1')}>
                                            <span style={{ whiteSpace: 'nowrap' }}>{renderEditSvg()} Change email address</span>
                                        </span>
                                    </div>
                                    {renderOtpInputs(handleOTPChange)}
                                    {formData?.errorIndex == 2 && <div style={{ color: '#FF3B30', margin: '1rem 0' }}>OTP is Invalid!</div>}
                                    <div className="ftr-btn verify_mob">
                                        <button type="button" className="primary-btn" onClick={() => verifyEmailOTP(formData)}>Verify &amp; Continue</button>
                                        <div style={{ width: '100%', display: 'flex', justifyContent: 'center' }}>
                                            <div className="tc-text">
                                                {seconds != 0 && <>We regret if you haven&apos;t received the OTP, <br />reset OTP in<span style={{
                                                    fontWeight: 'bold', textDecoration: 'none', cursor: 'default', color: '#CA4625'
                                                }}> 00:{seconds} </span></>}
                                                {seconds == 0 && <div onClick={() => sendEmailOtp(formData)} className="resend-btn">Resend</div>}
                                            </div>
                                        </div>
                                    </div>
                                </>}
                                {pageIndexEmail == '3' && <>{renderSignupFields()}{renderSignupMobileOrEmail(true)}</>}
                            </>}
                    </div>
                </div>
            </div>
            <div className={(pageIndex <= 2 && pageIndexEmail <= 2) ? (!isAnyInputFocused ? 'signin-banner img-1' : 'hide-banner') : 'signin-banner img-2'}></div>
        </div>
    );
}

export default SignIn;
