import React, { useState } from 'react';
import { FaUser, FaLock, FaCalendarAlt } from "react-icons/fa";

const Registration = () => {

    const [username, setUsername] = useState("");
    const [status, setStatus] = useState("not valid");
    const [password, setPassword] = useState("");
    const [retypePassword, setRetypePassword] = useState("");

    const validateUsername = (value) => {
        if (value.length >= 8) {
            setStatus("valid");
        } else {
            setStatus("not valid");
        }
    };

    const btnSubmitclick = () => {
        alert("✅ Submitted successfully");
    };

    const btnResetclick = () => {
        setUsername("");
        setPassword("");
        setRetypePassword("");
        setStatus("not valid");
        alert("Form Reset");
    };

    const isPasswordMatch =
        password !== "" &&
        retypePassword !== "" &&
        password === retypePassword;

    return (
        <div>
            <table>
                <tbody>
                    <tr>
                        <td><b>Registration</b></td>
                    </tr>

                    <tr>
                        <td>
                            <div className="input-box">
                                <FaUser className="icon" />
                                <input
                                    type="text"
                                    placeholder="Enter Username"
                                    value={username}
                                    onChange={(e) => {
                                        setUsername(e.target.value);
                                        validateUsername(e.target.value);
                                    }}
                                />
                            </div>
                        </td>
                    </tr>

                    <tr>
                        <td>
                            <div className="input-box">
                                <FaLock className="icon" />
                                <input
                                    type="password"
                                    placeholder="Enter the Password"
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                />
                            </div>
                        </td>
                    </tr>

                    <tr>
                        <td>
                            <div className="input-box">
                                <FaLock className="icon" />
                                <input
                                    type="password"
                                    placeholder="Retype the password"
                                    value={retypePassword}
                                    onChange={(e) => setRetypePassword(e.target.value)}
                                />
                            </div>
                        </td>
                    </tr>

                    <tr>
                        <td>
                            <div className="input-box">
                                <FaCalendarAlt className="icon" />
                                <input type="date" />
                            </div>
                        </td>
                    </tr>

                    <tr>
                        <td>
                            <button
                                onClick={btnSubmitclick}
                                disabled={!isPasswordMatch}
                            >
                                Submit
                            </button>

                            <button onClick={btnResetclick}>Reset</button>
                        </td>
                    </tr>

                    <tr>
                        <td>
                            <h5>{username} ::: {status}</h5>
                            {!isPasswordMatch && password !== "" && (
                                <p className="error">Passwords do not match</p>
                            )}
                        </td>
                    </tr>

                </tbody>
            </table>
        </div>
    );
};

export default Registration;
