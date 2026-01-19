import React from 'react';
import { Mail, MapPin, Phone } from 'lucide-react';

const Contact = () => {
    return (
        <section id="contact" className="py-20 ">
            <div className="container mx-auto px-4">
                <h2 className="text-3xl md:text-5xl font-bold text-white mb-16 text-center">Get in <span className="text-highlight">Touch</span></h2>

                <div className="grid md:grid-cols-2 gap-12 max-w-4xl mx-auto">
                    {/* Contact Info */}
                    <div className="space-y-8">
                        <div className="flex items-start space-x-4">
                            <div className="p-3 rounded-lg bg-highlight/20 text-highlight">
                                <MapPin className="w-6 h-6" />
                            </div>
                            <div>
                                <h3 className="text-xl font-bold text-white mb-2">Location</h3>
                                <p className="text-gray-400">Rajadhani Institute of Engineering and Technology,<br />Trivandrum, Kerala</p>
                            </div>
                        </div>

                        <div className="flex items-start space-x-4">
                            <div className="p-3 rounded-lg bg-highlight/20 text-highlight">
                                <Mail className="w-6 h-6" />
                            </div>
                            <div>
                                <h3 className="text-xl font-bold text-white mb-2">Email</h3>
                                <p className="text-gray-400">mulearnriet@gmail.com</p>
                            </div>
                        </div>

                        <div className="flex items-start space-x-4">
                            <div className="p-3 rounded-lg bg-highlight/20 text-highlight">
                                <Phone className="w-6 h-6" />
                            </div>
                            <div>
                                <h3 className="text-xl font-bold text-white mb-2">Phone</h3>
                                <p className="text-gray-400">+91 8547448806</p>
                            </div>
                        </div>
                    </div>

                    {/* Form */}
                    <form className="space-y-4">
                        <input
                            type="text"
                            placeholder="Your Name"
                            className="w-full p-4 rounded-lg bg-white/5 border border-white/10 text-white placeholder-gray-500 focus:outline-none focus:border-highlight transition-colors"
                        />
                        <input
                            type="email"
                            placeholder="Your Email"
                            className="w-full p-4 rounded-lg bg-white/5 border border-white/10 text-white placeholder-gray-500 focus:outline-none focus:border-highlight transition-colors"
                        />
                        <textarea
                            rows="4"
                            placeholder="Message"
                            className="w-full p-4 rounded-lg bg-white/5 border border-white/10 text-white placeholder-gray-500 focus:outline-none focus:border-highlight transition-colors resize-none"
                        ></textarea>
                        <button
                            type="submit"
                            className="w-full py-4 rounded-lg bg-gradient-to-r from-highlight to-accent text-white font-bold hover:opacity-90 transition-opacity"
                        >
                            Send Message
                        </button>
                    </form>
                </div>
            </div>
        </section>
    );
};

export default Contact;
