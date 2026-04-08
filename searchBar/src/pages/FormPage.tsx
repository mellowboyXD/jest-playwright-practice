import React from "react"
import LoginForm from "../components/login-form";
import { Link } from "react-router-dom";

export default function FormPage() {
    return (
        <React.Fragment>
            <h1>Login</h1>
            <nav>
                <Link to='/'>Home</Link>
            </nav>
            <br />
            <LoginForm onLogin={(creds) => console.log(creds.email, creds.password)} />
        </React.Fragment>
    );
}
