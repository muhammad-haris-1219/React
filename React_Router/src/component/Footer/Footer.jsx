import React from 'react';
import { Link } from 'react-router-dom';


export default function Footer(){
    return (
        <footer className="bg-gray-800 text-white p-4 text-center">
            <section aria-label="Footer information" className="mb-4">
                <p>&copy; {new Date().getFullYear()} Your Company Name</p>
            </section>
            <nav aria-label="Footer navigation">
                <ul className="flex justify-center space-x-4">
                    <li><Link href="#" className="hover:text-gray-400">About Us</Link></li>
                    <li><Link href="#" className="hover:text-gray-400">Contact Us</Link></li>
                    <li><Link href="#" className="hover:text-gray-400">Terms of Service</Link></li>
                    <li><Link href="#" className="hover:text-gray-400">Privacy Policy</Link></li>
                </ul>
            </nav>
        </footer>
    );
};
