import React from 'react';
import { motion } from 'framer-motion';
import { Send, MessageCircle } from 'lucide-react';
import communityImg from '../assets/community_illustration.png'; // Make sure to move the image here

const Community = () => {
    return (
        <section className="py-20 relative">
            <div className="container mx-auto px-4 flex justify-center">
                <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    className="bg-white rounded-3xl p-8 md:p-12 max-w-sm md:max-w-md w-full border-2 border-purple-500 shadow-2xl relative overflow-hidden"
                >
                    <div className="text-center relative z-10">
                        <h2 className="text-2xl md:text-3xl font-bold text-black mb-4 leading-tight">
                            Join <span className="text-purple-600">muLearn RIE</span> Community!
                        </h2>
                        <p className="text-gray-600 mb-8 text-sm md:text-base">
                            Do join our campus community Telegram and WhatsApp groups, so you don't miss out any of the updates.
                        </p>

                        <div className="space-y-4 mb-8">
                            <a
                                href="#"
                                className="flex items-center justify-center w-full py-3 px-6 bg-[#0088cc] text-white rounded-xl font-bold hover:bg-[#0077b5] transition-colors shadow-lg shadow-blue-200"
                            >
                                <Send className="w-5 h-5 mr-2" />
                                Join Telegram
                            </a>
                            <a
                                href="#"
                                className="flex items-center justify-center w-full py-3 px-6 bg-white border-2 border-[#25D366] text-[#25D366] rounded-xl font-bold hover:bg-[#25D366] hover:text-white transition-all shadow-lg shadow-green-100"
                            >
                                <MessageCircle className="w-5 h-5 mr-2" />
                                Join WhatsApp
                            </a>
                        </div>
                    </div>

                    <div className="relative w-full h-48 md:h-56 mt-4">
                        <img
                            src={communityImg}
                            alt="Community"
                            className="w-full h-full object-contain"
                        />
                    </div>
                </motion.div>
            </div>
        </section>
    );
};

export default Community;
