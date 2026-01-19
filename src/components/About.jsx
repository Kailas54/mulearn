import React from 'react';
import { motion } from 'framer-motion';
import { Target, Users, Zap } from 'lucide-react';

const About = () => {
    const cards = [
        {
            icon: Target,
            title: "Our Mission",
            description: "To empower students through experiential learning, bridging the gap between academic knowledge and real-world industry requirements."
        },
        {
            icon: Users,
            title: "Community",
            description: "An inclusive and collaborative ecosystem where students engage with peers, mentors, and industry experts to exchange ideas and solve practical challenges."
        },
        {
            icon: Zap,
            title: "Innovation",
            description: "Fostering forward-thinking mindsets by providing platforms and resources that enable students to transform ideas into impactful solutions."
        }
    ];

    return (
        <section id="about" className="py-20 relative ">
            <div className="container mx-auto px-4">
                <div className="text-center mb-16">
                    <h2 className="text-3xl md:text-5xl font-bold text-white mb-4">About <span className="text-highlight">Us</span></h2>
                    <p className="text-black max-w-2xl mx-auto">
                        MuLearn RIE is the official campus chapter of the GTech µLearn initiative, dedicated to cultivating a culture of skill-driven learning, innovation, and professional growth among students.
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
