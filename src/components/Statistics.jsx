import React from 'react';
import { motion } from 'framer-motion';
import { Trophy, Users, Award, Layers, CircuitBoard } from 'lucide-react';

const Statistics = () => {
    const stats = [
        {
            icon: Trophy,
            label: "Karma Points",
            value: "109,812",
            subtext: "Points earned this year"
        },
        {
            icon: Users,
            label: "Active Students",
            value: "492",
            subtext: "Currently active"
        },
        {
            icon: Award,
            label: "Overall Rank",
            value: "#48",
            subtext: "Among all campuses"
        },
        {
            icon: Layers,
            label: "Interest Groups",
            value: "5+",
            subtext: "Specialized domains"
        },
        {
            icon: CircuitBoard,
            label: "Learning Circles",
            value: "10+",
            subtext: "Peer learning groups"
        }
    ];

    return (
        <section className="py-20 relative">
            <div className="container mx-auto px-4">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-center mb-16"
                >
                    <h2 className="text-3xl md:text-5xl font-bold text-white mb-4">Our <span className="text-highlight">Impact</span></h2>
                    <p className="text-black/80 max-w-2xl mx-auto text-lg">
                        Growing together and engaging in meaningful contributions.
                    </p>
                </motion.div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6">
                    {stats.map((stat, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, scale: 0.9 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1 }}
                            className="bg-white rounded-2xl p-6 shadow-xl hover:shadow-2xl transition-shadow border border-gray-100 flex flex-col items-center text-center"
                        >
                            <div className="mb-4 text-blue-pop">
                                <stat.icon size={32} />
                            </div>
                            <h3 className="text-gray-500 font-medium text-sm uppercase tracking-wider mb-2">{stat.label}</h3>
                            <div className="text-3xl font-bold text-secondary mb-2">{stat.value}</div>
                            <p className="text-gray-400 text-xs">{stat.subtext}</p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Statistics;
