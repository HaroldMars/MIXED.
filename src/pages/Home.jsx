import React from "react";
import Header from '../pages/components/Header';

export default function Home() {
    return (
        <div className="home-page">
            <Header/>
            <div className="container-1">
                <h1 className="text-center">Sample Pic</h1>
                <div className="lux">LUXURY STYLE</div>
            </div>
            <div className="container-1">
                <h1 className="text-center">Sample Pic</h1>
                <div className="lux">AFFORDABLE</div>
            </div>
            <div className="container-1">
                <h1 className="text-center">Sample Pic</h1>
                <div className="lux">STYLE MIXED.</div>
            </div>
            <div className="footer text-center">
                <p>© 2025 Mixed. All rights reserved.</p>
            </div>
        </div>
    );
}