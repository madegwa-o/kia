'use client'

import ShareComponent from "@/components/share-component"
import { Heart, Eye, MessageCircle, Bookmark } from 'lucide-react'

export default function SharePage() {
    return (
        <div className="min-h-screen bg-gradient-to-br from-purple-50 via-pink-50 to-blue-50">
            <div className="container mx-auto px-4 py-12 max-w-4xl">
                {/* Header */}
                <div className="text-center mb-12">
                    <h1 className="text-5xl font-bold text-gray-900 mb-4">
                        Share This Amazing Article
                    </h1>
                    <p className="text-xl text-gray-600">
                        Help spread the word about this incredible content
                    </p>
                </div>

                {/* Main Content Card */}
                <div className="bg-white rounded-2xl shadow-xl overflow-hidden mb-8">
                    {/* Featured Image */}
                    <div className="relative h-64 bg-gradient-to-r from-purple-500 via-pink-500 to-orange-500">
                        <div className="absolute inset-0 flex items-center justify-center">
                            <div className="text-white text-center">
                                <div className="text-6xl mb-4">🚀</div>
                                <h2 className="text-3xl font-bold">Featured Article</h2>
                            </div>
                        </div>
                    </div>

                    {/* Article Content */}
                    <div className="p-8">
                        {/* Meta Info */}
                        <div className="flex items-center gap-6 text-sm text-gray-500 mb-6">
                            <div className="flex items-center gap-2">
                                <Eye size={16} />
                                <span>1.2K views</span>
                            </div>
                            <div className="flex items-center gap-2">
                                <Heart size={16} />
                                <span>342 likes</span>
                            </div>
                            <div className="flex items-center gap-2">
                                <MessageCircle size={16} />
                                <span>28 comments</span>
                            </div>
                        </div>

                        {/* Title */}
                        <h2 className="text-3xl font-bold text-gray-900 mb-4">
                            10 Incredible Tips to Boost Your Productivity
                        </h2>

                        {/* Author Info */}
                        <div className="flex items-center gap-3 mb-6 pb-6 border-b border-gray-200">
                            <div className="w-12 h-12 rounded-full bg-gradient-to-r from-blue-500 to-purple-500 flex items-center justify-center text-white font-bold">
                                JD
                            </div>
                            <div>
                                <p className="font-semibold text-gray-900">John Doe</p>
                                <p className="text-sm text-gray-500">Published on Oct 15, 2025</p>
                            </div>
                        </div>

                        {/* Article Excerpt */}
                        <div className="prose prose-lg max-w-none mb-8">
                            <p className="text-gray-700 leading-relaxed mb-4">
                                Discover the secrets to maximizing your productivity and achieving your goals faster than ever before.
                                In this comprehensive guide, we explore proven strategies that successful people use every day.
                            </p>
                            <p className="text-gray-700 leading-relaxed mb-4">
                                From time management techniques to focusing strategies, you&#39;ll learn everything you need
                                to transform your workflow and accomplish more in less time.
                            </p>
                            <div className="bg-purple-50 border-l-4 border-purple-500 p-4 my-6">
                                <p className="text-purple-900 italic">
                                    &#34;The key to productivity isn&#39;t doing more things—it&#39;s doing the right things at the right time.&#34;
                                </p>
                            </div>
                        </div>

                        {/* Tags */}
                        <div className="flex flex-wrap gap-2 mb-8">
                            <span className="px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-sm font-medium">
                                Productivity
                            </span>
                            <span className="px-3 py-1 bg-green-100 text-green-700 rounded-full text-sm font-medium">
                                Self Improvement
                            </span>
                            <span className="px-3 py-1 bg-purple-100 text-purple-700 rounded-full text-sm font-medium">
                                Tips & Tricks
                            </span>
                            <span className="px-3 py-1 bg-orange-100 text-orange-700 rounded-full text-sm font-medium">
                                Lifestyle
                            </span>
                        </div>

                        {/* Share Section */}
                        <div className="bg-gradient-to-r from-purple-50 to-pink-50 rounded-xl p-6">
                            <div className="flex items-center justify-between mb-4">
                                <div>
                                    <h3 className="text-2xl font-bold text-gray-900 mb-2">
                                        Love this article?
                                    </h3>
                                    <p className="text-gray-600">
                                        Share it with your friends and followers
                                    </p>
                                </div>
                                <button className="p-3 hover:bg-white rounded-full transition-colors">
                                    <Bookmark className="text-gray-600" size={24} />
                                </button>
                            </div>

                            <ShareComponent
                                url="https://yoursite.com/articles/productivity-tips"
                                title="10 Incredible Tips to Boost Your Productivity"
                                description="Discover the secrets to maximizing your productivity and achieving your goals faster than ever before."
                                hashtag="#productivity"
                                platforms={['facebook', 'twitter', 'linkedin', 'whatsapp', 'native']}
                                size={50}
                            />
                        </div>
                    </div>
                </div>

                {/* Additional Share CTA */}
                <div className="bg-white rounded-2xl shadow-lg p-8 text-center">
                    <h3 className="text-2xl font-bold text-gray-900 mb-3">
                        Found this helpful?
                    </h3>
                    <p className="text-gray-600 mb-6">
                        Share it with someone who needs to read this today
                    </p>
                    <div className="flex justify-center">
                        <ShareComponent
                            url="https://yoursite.com/articles/productivity-tips"
                            title="10 Incredible Tips to Boost Your Productivity"
                            description="Discover the secrets to maximizing your productivity and achieving your goals faster than ever before."
                            platforms={['facebook', 'twitter', 'linkedin', 'whatsapp']}
                            size={45}
                        />
                    </div>
                </div>

                {/* Footer Note */}
                <div className="text-center mt-8 text-gray-500 text-sm">
                    <p>Click any icon above to share this article on your favorite platform</p>
                </div>
            </div>
        </div>
    )
}