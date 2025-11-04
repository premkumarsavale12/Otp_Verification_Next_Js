"use client"
import React, { useState, useEffect } from "react"
import { getAuth, RecaptchaVerifier, signInWithPhoneNumber } from "firebase/auth"
import { app } from "./config"
import { useRouter } from "next/navigation";


// const auth = getAuth(app);
export default function Login() {
    const [phoneNumber, setPhoneNumber] = useState('');
    const [otp, setOtp] = useState('');
    const [confirmationResult, setConfirmtionResult] = useState(null);
    const [otpSend, setOtpSend] = useState(false);

    const auth = getAuth(app);
    const router = useRouter();


    useEffect(() => {
        window.recaptchaVerifier = new RecaptchaVerifier(auth, "recaptcha-container", {
            "size": "normal",
            "callback": (response) => {

            },
            "expired-callback": () => {

            }
        });

    }, [auth]);

    const handlePhoneNumber = (e) => {

        setPhoneNumber(e.target.value)
    }

    const handleOtpChange = (e) => {
        setOtp(e.target.value)
    }


    const handleSendOtp = async () => {
        try {

            const formattedPhoneNumber = `+${phoneNumber.replace(/\D/g, "")}`;

            const appVerifier = window.recaptchaVerifier; // ✅ use reCAPTCHA verifier

            const confirmation = await signInWithPhoneNumber(
                auth,
                formattedPhoneNumber,
                appVerifier
            );

            setConfirmtionResult(confirmation);
            setOtpSend(true);
            setPhoneNumber("");
            alert("OTP has been sent successfully!");
        } catch (error) {
            console.error("Error sending OTP:", error);
            alert(error.message);
        }
    };

    const handleOTPSubmit = async () => {


        try {

            await confirmationResult.confirm(otp);
            setOtp('');
            router.push('/dashboard');


        }
        catch (error) {
            console.log(error);


        }

    };
    return (
        <>
            {!otpSend ? (
                <div id="recaptcha-container"></div>
            ) : null}

            <input
                type="tel"
                value={phoneNumber}
                onChange={handlePhoneNumber}
                placeholder="Enter Number with country code "

            />

            <input

                type="text"
                value={otp}
                onChange={handleOtpChange}
                placeholder="Enter otp"


            />

            <button onClick={otpSend ? handleOTPSubmit : handleSendOtp} >
                {otpSend ? "submit OTP " : "Send OTP"}
            </button>

        </>
    )


} 
