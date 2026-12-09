

'use client';


import React from 'react';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';


export default function ToastProvider({ children }: { children: React.ReactNode }) {
    return (
        <>
            {children}
            {/*
Configure ToastContainer here. This is mounted once at the root, so
toasts triggered anywhere (client components) will show up.
*/}
            <ToastContainer
                position="top-right"
                autoClose={3000}
                hideProgressBar={false}
                newestOnTop={false}
                closeOnClick
                rtl={false}
                pauseOnFocusLoss
                draggable
                pauseOnHover
            />
        </>
    );
}