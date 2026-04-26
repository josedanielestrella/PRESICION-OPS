import Link from "next/link";
import React from "react";

const BtnSingUp = () => {
    return (
        <div className="flex items-center gap-3">
            <Link
                href="/auth/login"
                className="rounded-md border border-[#FECA39] px-5 py-2 text-sm font-semibold text-white hover:bg-white/10"
            >
                LOGIN
            </Link>
            <Link
                href="/auth/signup"
                className="rounded-md bg-[#3B82F6] px-5 py-2 text-sm font-semibold text-white hover:brightness-105"
            >
                SIGN UP
            </Link>
        </div>
        
    )
}

export default BtnSingUp;