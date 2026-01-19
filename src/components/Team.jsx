import React from 'react';
import { Github, Linkedin, Twitter } from 'lucide-react';

// Team Images
import binoyImg from '../assets/team/binoy.jpeg';
import rechanaImg from '../assets/team/rechana.jpeg';
import muhammadImg from '../assets/team/muhammad.jpeg';
import krishnajithImg from '../assets/team/krishnajith.jpeg';
import thawfeeqImg from '../assets/team/thawfeeq.jpeg';
import prakharImg from '../assets/team/prakhar.jpeg';
import afinImg from '../assets/team/afin.jpeg';
import rImg from '../assets/team/r.jpeg';
import vigneshImg from '../assets/team/vignesh.jpeg';
import afsanaImg from '../assets/team/afsana.jpeg';
import bharatImg from '../assets/team/bharat.jpg';
import nandhanaImg from '../assets/team/nandhana.jpeg';
import anfalImg from '../assets/team/anfal.jpeg';
import vaishanaviImg from '../assets/team/vaishanavi.jpg';
import amanImg from '../assets/team/muhammed.jpg';
import deepuImg from '../assets/team/deepu.jpg';

const Team = () => {
    const team = [
        { name: "Binoy DL", role: "Enabler", image: binoyImg },
        { name: "Rechana R S", role: "Campus Lead", image: rechanaImg },
        { name: "Muhammad Afzal N", role: "Campus Co-Lead", image: muhammadImg },
        { name: "Krishnajith b", role: "Secretary", image: krishnajithImg },
        { name: "Thawfeeq Aslam S", role: "Technical Lead", image: thawfeeqImg },
        { name: "Muhammed Aman", role: "Technical Co-Lead", image: amanImg },
        { name: "Prakhar Sharma", role: "Management Lead", image: prakharImg },
        { name: "Afin Navas", role: "Media Lead", image: afinImg },
        { name: "R S Hrishikesh", role: "Media Co-Lead", image: rImg },
        { name: "Vignesh S", role: "Media Co-Lead", image: vigneshImg },
        { name: "Afsana Shaji", role: "Content Lead", image: afsanaImg },
        { name: "Bharat Krishna P", role: "Outreach Lead", image: bharatImg },
        { name: "Nandana", role: "Creative Lead", image: nandhanaImg },
        { name: "Anfal", role: "Creative Co-Lead", image: anfalImg },
        { name: "Vaishnavi PV", role: "Design Lead", image: vaishanaviImg },
        { name: "Deepu Pradeep", role: "Design Co-Lead", image: deepuImg },
    ].map(member => ({
        ...member,
        link: "#"
    }));

    return (
        <section id="team" className="py-20">
            <div className="container mx-auto px-4">
                <h2 className="text-3xl md:text-5xl font-bold text-white mb-16 text-center">Meet the <span className="text-highlight">Team</span></h2>

                <div className="grid md:grid-cols-4 gap-8">
                    {team.map((member, index) => (
                        <div key={index} className="group relative bg-white/5 border border-white/10 rounded-2xl p-6 text-center hover:bg-white/10 transition-colors">
                            <div className="w-24 h-24 mx-auto rounded-full overflow-hidden mb-4 border-2 border-accent group-hover:border-highlight transition-colors">
                                <img src={member.image} alt={member.name} className="w-full h-full object-cover" />
                            </div>
                            <h3 className="text-xl font-bold text-white mb-1">{member.name}</h3>
                            <p className="text-accent text-sm mb-4">{member.role}</p>

                            <div className="flex justify-center space-x-3 opacity-0 group-hover:opacity-100 transition-opacity translate-y-2 group-hover:translate-y-0">
                                <a href="#" className="p-2 rounded-full bg-white/10 hover:bg-highlight hover:text-white transition-colors text-gray-400">
                                    <Github className="w-4 h-4" />
                                </a>
                                <a href="#" className="p-2 rounded-full bg-white/10 hover:bg-highlight hover:text-white transition-colors text-gray-400">
                                    <Linkedin className="w-4 h-4" />
                                </a>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Team;
