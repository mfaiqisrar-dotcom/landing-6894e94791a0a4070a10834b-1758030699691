import React from 'react';

function LandingPage() {
  return (
    <div dangerouslySetInnerHTML={{ __html: `
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Startup Leadership Talent Network - Handpicked Executive Talent for High-Growth Startups</title>
    <script src="https://cdn.tailwindcss.com"></script>
    <link href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.0.0/css/all.min.css" rel="stylesheet">
    <style>
        .gradient-text {
            background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
            -webkit-background-clip: text;
            -webkit-text-fill-color: transparent;
            background-clip: text;
        }
    </style>
</head>
<body class="bg-gray-900 text-white">
    <!-- Navigation -->
    <nav class="bg-gray-900/95 backdrop-blur-sm fixed w-full z-50">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div class="flex justify-between h-16">
                <div class="flex items-center">
                    <div class="flex-shrink-0">
                        <h1 class="text-xl font-bold gradient-text">Startup Leadership Talent Network</h1>
                    </div>
                </div>
                <div class="flex items-center space-x-6">
                    <a href="#about" class="text-gray-300 hover:text-white transition">About</a>
                    <a href="#features" class="text-gray-300 hover:text-white transition">Features</a>
                    <a href="#contact" class="text-gray-300 hover:text-white transition">Contact</a>
                    <button class="bg-gradient-to-r from-purple-500 to-indigo-600 text-white px-6 py-2 rounded-full hover:from-purple-600 hover:to-indigo-700 transition">
                        Subscribe Now and Start Building Your Dream Team
                    </button>
                </div>
            </div>
        </div>
    </nav>

    <!-- Hero Section -->
    <section class="min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-900 via-purple-900 to-indigo-900">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16">
            <div class="text-center">
                <h1 class="text-5xl md:text-7xl font-bold mb-6">
                    <span class="gradient-text">Unlock Exceptional Leadership for Your Startup with Our Invite-Only Network</span>
                </h1>
                <p class="text-xl md:text-2xl mb-12 text-gray-300 max-w-3xl mx-auto">
                    Gain exclusive access to a curated pool of pre-vetted, high-caliber executive talent, and use our personalized matching and placement service to enhance your leadership team.
                </p>
                <div class="flex flex-col sm:flex-row gap-4 justify-center">
                    <button class="bg-gradient-to-r from-purple-500 to-indigo-600 text-white px-8 py-4 rounded-full text-lg font-semibold hover:from-purple-600 hover:to-indigo-700 transform hover:scale-105 transition duration-300">
                        Subscribe Now and Start Building Your Dream Team
                    </button>
                    <button class="border-2 border-purple-500 text-purple-300 px-8 py-4 rounded-full text-lg font-semibold hover:bg-purple-500 hover:text-white transition duration-300">
                        Watch Demo
                    </button>
                </div>
            </div>
        </div>
    </section>

    <!-- Features Section -->
    <section id="features" class="py-20 bg-gray-800">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div class="text-center mb-16">
                <h2 class="text-4xl font-bold mb-4">
                    <span class="gradient-text">Innovative Features</span>
                </h2>
                <p class="text-xl text-gray-400">Built for the future</p>
            </div>
            <div class="grid md:grid-cols-3 gap-8">
                
                <div class="bg-gray-700/50 p-8 rounded-2xl backdrop-blur-sm border border-gray-600 hover:border-purple-500 transition duration-300">
                    <div class="w-16 h-16 bg-gradient-to-r from-purple-500 to-indigo-600 rounded-2xl flex items-center justify-center mb-6">
                        <i class="fas fa-lightbulb text-2xl text-white"></i>
                    </div>
                    <h3 class="text-xl font-semibold mb-4 text-white">Curated pool of pre-screened executive candidates</h3>
                    <p class="text-gray-400">Gain access to a highly selective, pre-screened pool of executive candidates, saving you time and ensuring you only meet the best of the best.</p>
                </div>
                
                <div class="bg-gray-700/50 p-8 rounded-2xl backdrop-blur-sm border border-gray-600 hover:border-purple-500 transition duration-300">
                    <div class="w-16 h-16 bg-gradient-to-r from-purple-500 to-indigo-600 rounded-2xl flex items-center justify-center mb-6">
                        <i class="fas fa-lightbulb text-2xl text-white"></i>
                    </div>
                    <h3 class="text-xl font-semibold mb-4 text-white">Personalized matching and recommendation service</h3>
                    <p class="text-gray-400">Our personalized matching and recommendation service simplifies hiring by connecting you with leaders whose skills, experience and vision align with your startup’s needs.</p>
                </div>
                
                <div class="bg-gray-700/50 p-8 rounded-2xl backdrop-blur-sm border border-gray-600 hover:border-purple-500 transition duration-300">
                    <div class="w-16 h-16 bg-gradient-to-r from-purple-500 to-indigo-600 rounded-2xl flex items-center justify-center mb-6">
                        <i class="fas fa-lightbulb text-2xl text-white"></i>
                    </div>
                    <h3 class="text-xl font-semibold mb-4 text-white">Onboarding and integration support</h3>
                    <p class="text-gray-400">Our onboarding and integration support helps ensure a smooth transition, allowing your new leaders to hit the ground running and start driving growth immediately.</p>
                </div>
                
            </div>
        </div>
    </section>

    <!-- Problem/Solution Section -->
    <section class="py-20 bg-gray-900">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div class="text-center mb-16">
                <h2 class="text-4xl font-bold gradient-text mb-4">The Innovation</h2>
            </div>
            <div class="grid md:grid-cols-2 gap-12">
                <div>
                    <h3 class="text-2xl font-bold text-red-400 mb-8">Old Way</h3>
                    <div class="space-y-6">
                        
                        <div class="flex items-start">
                            <div class="w-8 h-8 bg-red-500/20 rounded-full flex items-center justify-center mr-4 mt-1">
                                <i class="fas fa-times text-red-400 text-sm"></i>
                            </div>
                            <p class="text-gray-300">I need to find the right senior leaders to join my startup, but the talent pool is limited and the hiring process is time-consuming.</p>
                        </div>
                        
                    </div>
                </div>
                <div>
                    <h3 class="text-2xl font-bold text-green-400 mb-8">Our Way</h3>
                    <div class="space-y-6">
                        
                        <div class="flex items-start">
                            <div class="w-8 h-8 bg-green-500/20 rounded-full flex items-center justify-center mr-4 mt-1">
                                <i class="fas fa-check text-green-400 text-sm"></i>
                            </div>
                            <p class="text-gray-300">A founder of a $10M ARR B2B software startup joins the Startup Leadership Talent Network to find a new VP of Sales. The network matches them with a pre-vetted candidate who has experience scaling similar B2B companies, and the onboarding process helps the new leader integrate quickly and effectively.</p>
                        </div>
                        
                    </div>
                </div>
            </div>
        </div>
    </section>

    <!-- Founder Section -->
    <section class="py-20 bg-gray-800">
        <div class="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <div class="bg-gradient-to-r from-purple-500/10 to-indigo-600/10 p-8 rounded-3xl border border-purple-500/20">
                <div class="w-24 h-24 bg-gradient-to-r from-purple-500 to-indigo-600 rounded-full mx-auto mb-6 flex items-center justify-center">
                    <i class="fas fa-user text-2xl text-white"></i>
                </div>
                <blockquote class="text-xl text-gray-300 mb-6 italic">
                    "As a founder myself, I understand the struggle of finding the perfect leadership for a growing startup. The limited talent pool and lengthy hiring process can be frustrating. That's why we created the Startup Leadership Talent Network. Our goal is to connect you with the best talent, quickly and efficiently, so you can focus on what you do best: growing your business."
                </blockquote>
                <p class="text-purple-400 font-semibold">Founder & Visionary</p>
            </div>
        </div>
    </section>

    <!-- Final CTA -->
    <section class="py-20 bg-gradient-to-r from-purple-900 to-indigo-900">
        <div class="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 class="text-4xl font-bold mb-6">Ready to Disrupt?</h2>
            <p class="text-xl mb-10 text-purple-200">Join the revolution and be part of the future</p>
            <button class="bg-white text-purple-900 px-12 py-4 rounded-full text-lg font-bold hover:bg-gray-100 transform hover:scale-105 transition duration-300 shadow-2xl">
                Subscribe Now and Start Building Your Dream Team
            </button>
        </div>
    </section>

    <!-- Footer -->
    <footer class="bg-gray-900 py-12 border-t border-gray-800">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <p class="text-gray-400">&copy; 2024 Startup Leadership Talent Network. All rights reserved.</p>
        </div>
    </footer>
</body>
</html>` }} />
  );
}

export default LandingPage;