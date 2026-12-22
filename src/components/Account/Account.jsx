import React, { useEffect } from 'react'
import "./Account.css";
import logo from "../Images/redbul.svg"
import { NavLink } from "react-router-dom";
import { FcGoogle } from "react-icons/fc";
import { FaApple } from "react-icons/fa";



function Account() {

    useEffect(() => {
        document.title = "Red Bull Account";
        return () => {
            document.title = "Red Bull Energy Drink – Qanadlandırııır";
        };
    }, []);
    return (
        <div className='card'>
            <form className='form-box' onSubmit={(e) => e.preventDefault()}>
                <div className="account-box">
                    <img src={logo} alt="logo" />
                    <h1>Xoş gəldiniz</h1>
                    <p>Red Bull dünyası ilə bağlı hər şey üçün qeydiyyatdan keç</p>

                    <input type="email" name="email" id="email" placeholder="E-poçt ünvanı*" />

                    <button className="account-btn">Davam</button>

                    <p className="account-text">
                        Hesabınız yoxdur? <NavLink to="/qeydiyyat">Qeydiyyat</NavLink>
                    </p>
                    <div className="divider">
                        <span>VƏ YA</span>
                    </div>

                    <button className="social-btn">
                        <FcGoogle className="social-icon" />
                        Google ilə davam et
                    </button>

                    <button className="social-btn">
                        <FaApple className="social-icon" />
                        Apple ilə davam et
                    </button>
                </div>
            </form>

        </div>
    )
}

export default Account