import React, { Suspense } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Code, Cpu, Globe, Rocket } from 'lucide-react';
import { Canvas } from '@react-three/fiber';
import { OrbitControls, Environment, ContactShadows } from '@react-three/drei';
import Model from './Model';

const Hero = () => {
    return (
        <section className="relative min-h-screen flex flex-col md:block overflow-hidden pt-20">
            {/* 1. Text Content */}
            <div className="z-10 container mx-auto px-4 text-left pointer-events-none md:h-screen md:flex md:items-start md:pt-4 order-1 md:order-none">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                    className="pointer-events-auto bg-primary/30 backdrop-blur-sm p-8 rounded-3xl border border-white/10 inline-block shadow-2xl mt-10 md:mt-0"
                >
                    <span className="inline-block py-1 px-3 rounded-full bg-white/10 border border-white/20 text-highlight text-sm font-display tracking-wider mb-6 backdrop-blur-sm">
                        Welcome to the Future
                    </span>
                    <h1 className="text-5xl md:text-7xl font-display font-black text-white mb-6 leading-tight tracking-tight">
                        Innovate with <br />
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-highlight to-blue-400">
                            μLearn RIET
                        </span>
                    </h1>
                    <p className="text-black text-lg md:text-xl max-w-2xl mx-auto mb-10">
                        Join a community of passionate developers, designers, and innovators at Rajadhani Institute of Engineering and Technology. Let's build the future together.
                    </p>

                    <div className="flex flex-col sm:flex-row gap-4 justify-start">
                        <a
                            href="#join"
                            className="px-8 py-3 rounded-full bg-gradient-to-r from-highlight to-accent text-white font-semibold hover:shadow-lg hover:shadow-highlight/30 transition-all flex items-center justify-center gap-2"
                        >
                            Join the Club <ArrowRight className="w-5 h-5" />
                        </a>
                        <a
                            href="#about"
                            className="px-8 py-3 rounded-full bg-white/10 border border-white/20 text-white font-semibold hover:bg-white/20 transition-all backdrop-blur-sm"
                        >
                            Learn More
                        </a>
                    </div>
                </motion.div>
            </div>

            {/* 2. 3D Background */}
            <div className="w-full h-[50vh] order-2 md:order-none md:absolute md:top-0 md:right-0 md:w-1/2 md:h-full z-0 opacity-100">
                <Canvas camera={{ position: [2, 0, 8], fov: 45 }}>
                    <ambientLight intensity={0.7} />
                    <spotLight position={[10, 10, 10]} angle={0.15} penumbra={1} intensity={1} color="#F806CC" />
                    <pointLight position={[-10, -10, -10]} intensity={1} color="#A91079" />
                    <Suspense fallback={null}>
                        <Environment preset="city" />
                        <Model scale={4.5} />
                        <ContactShadows position={[0, -2, 0]} opacity={0.5} scale={10} blur={2.5} far={4} color="#A91079" />
                    </Suspense>
                    <OrbitControls enableZoom={false} enablePan={false} autoRotate autoRotateSpeed={0.5} />
                </Canvas>
            </div>

            {/* 3. Floating Icons Grid */}
            <div className="z-10 container mx-auto px-4 pointer-events-none order-3 md:order-none md:absolute md:bottom-10 md:left-0 md:right-0">
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.5, duration: 1 }}
                    className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-4xl mx-auto pointer-events-auto mb-10 md:mb-0"
                >
                    {[
                        { icon: Code, label: "Web Dev" },
                        { icon: Cpu, label: "IoT" },
                        { icon: Globe, label: "Networking" },
                        { icon: Rocket, label: "Startups" },
                    ].map((item, index) => (
                        <div key={index} className="p-4 rounded-xl bg-primary/40 border border-white/10 backdrop-blur-md flex flex-col items-center gap-3 hover:bg-white/10 transition-colors">
                            <item.icon className="w-8 h-8 text-highlight" />
                            <span className="text-black font-medium">{item.label}</span>
                        </div>
                    ))}
                </motion.div>
            </div>
        </section>
    );
};

export default Hero;
