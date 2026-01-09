import React from 'react';

const Events = () => {
    const events = [
        {
            title: "Bootcamp 2024",
            date: "Oct 15, 2024",
            image: "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?q=80&w=600&auto=format&fit=crop",
            category: "Workshop"
        },
        {
            title: "Hackathon v1.0",
            date: "Nov 20, 2024",
            image: "https://images.unsplash.com/photo-1504384308090-c54be3852f92?q=80&w=600&auto=format&fit=crop",
            category: "Competition"
        },
        {
            title: "Tech Talk: AI",
            date: "Dec 05, 2024",
            image: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?q=80&w=600&auto=format&fit=crop",
            category: "Seminar"
        }
    ];

    return (
        <section id="activities" className="py-20">
            <div className="container mx-auto px-4">
                <h2 className="text-3xl md:text-5xl font-bold text-white mb-12 text-center">Recent <span className="text-highlight">Activities</span></h2>

                <div className="grid md:grid-cols-3 gap-8">
                    {events.map((event, index) => (
                        <div key={index} className="group rounded-xl overflow-hidden bg-white/5 border border-white/10 hover:shadow-2xl hover:shadow-primary/50 transition-all">
                            <div className="h-48 overflow-hidden">
                                <img
                                    src={event.image}
                                    alt={event.title}
                                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                                />
                            </div>
                            <div className="p-6">
                                <div className="flex justify-between items-center mb-3">
                                    <span className="text-highlight text-sm font-semibold">{event.category}</span>
                                    <span className="text-gray-500 text-sm">{event.date}</span>
                                </div>
                                <h3 className="text-xl font-bold text-white mb-2">{event.title}</h3>
                                <a href="#" className="text-gray-400 hover:text-white text-sm inline-flex items-center gap-1 transition-colors">
                                    Read More &rarr;
                                </a>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Events;
