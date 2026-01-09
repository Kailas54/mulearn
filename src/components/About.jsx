import React from 'react';
import { motion } from 'framer-motion';
import { Target, Users, Zap } from 'lucide-react';

const About = () => {
    const cards = [
        {
            icon: Target,
            title: "Our Mission",
            description: "To foster a culture of learning and innovation among students, bridging the gap between academia and industry."
        },
        {
            icon: Users,
            title: "Community",
            description: "A vibrant ecosystem of peers, mentors, and industry experts working together to solve real-world problems."
        },
        {
            icon: Zap,
            title: "Innovation",
            description: "Encouraging out-of-the-box thinking and providing the resources to turn ideas into reality."
        }
    ];

    return (
        <section id="about" className="py-20 relative ">
            <div className="container mx-auto px-4">
                <div className="text-center mb-16">
                    <h2 className="text-3xl md:text-5xl font-bold text-white mb-4">About <span className="text-highlight">Us</span></h2>
                    <p className="text-black max-w-2xl mx-auto">
                        Mulearn RIET is the campus chapter of the GTech μLearn initiative, dedicated to upskilling students and building a strong tech community.
                    </p>
                </div>

                <div className="grid md:grid-cols-3 gap-8">
                    {cards.map((card, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.2 }}
                            className="p-8 rounded-2xl bg-white/5 border border-white/10 hover:border-highlight/50 transition-all hover:-translate-y-2"
                        >
                            <div className="w-14 h-14 rounded-full bg-highlight/20 flex items-center justify-center mb-6 text-highlight">
                                <card.icon className="w-7 h-7" />
                            </div>
                            <h3 className="text-xl font-bold text-white mb-3">{card.title}</h3>
                            <p className="text-black leading-relaxed">
                                {card.description}
                            </p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default About;
