import React, { useEffect, useState } from 'react'
import { useLoaderData } from 'react-router-dom'

function Githube() {
    const data=useLoaderData()

    // const [data, setData] = useState({})
    
    // useEffect(() => {
    //     fetch("https://api.github.com/users/MD-Hussain-Akhtar")
    //         .then((response) => response.json())
    //         .then((userData) => setData(userData))
    //         .catch((error) => console.error('Error fetching data:', error))
    // }, [])

    return (
        <>
             <div className="min-h-screen bg-gradient-to-br from-gray-900 to-black flex items-center justify-center p-4">
            <div className="bg-white/10 backdrop-blur-lg rounded-2xl shadow-2xl p-8 max-w-md w-full border border-white/20">
                {/* Profile Header */}
                <div className="flex flex-col md:flex-row items-center gap-6">
                    {/* Profile Image */}
                    <div className="flex-shrink-0">
                        <img 
                            src={data.avatar_url} 
                            alt={`${data.name || data.login}'s profile`}
                            className="w-24 h-24 md:w-28 md:h-28 rounded-full border-4 border-white/30 shadow-lg hover:scale-105 transition-transform duration-300"
                        />
                    </div>
                    
                    {/* Basic Info */}
                    <div className="text-center md:text-left">
                        <h1 className="text-2xl font-bold text-white">
                            {data.name || data.login}
                        </h1>
                        <p className="text-gray-300 mt-1">@{data.login}</p>
                        {data.bio && (
                            <p className="text-gray-400 mt-2 text-sm">{data.bio}</p>
                        )}
                    </div>
                </div>

                {/* Stats Grid */}
                <div className="grid grid-cols-3 gap-4 mt-8">
                    <div className="text-center p-4 bg-white/5 rounded-xl hover:bg-white/10 transition-colors">
                        <div className="text-2xl font-bold text-white">{data.followers}</div>
                        <div className="text-gray-400 text-sm mt-1">Followers</div>
                    </div>
                    <div className="text-center p-4 bg-white/5 rounded-xl hover:bg-white/10 transition-colors">
                        <div className="text-2xl font-bold text-white">{data.following}</div>
                        <div className="text-gray-400 text-sm mt-1">Following</div>
                    </div>
                    <div className="text-center p-4 bg-white/5 rounded-xl hover:bg-white/10 transition-colors">
                        <div className="text-2xl font-bold text-white">{data.public_repos}</div>
                        <div className="text-gray-400 text-sm mt-1">Repos</div>
                    </div>
                </div>

                {/* Additional Info */}
                <div className="mt-6 space-y-3">
                    {data.location && (
                        <div className="flex items-center text-gray-300">
                            <span className="mr-3">📍</span>
                            <span>{data.location}</span>
                        </div>
                    )}
                    {data.blog && (
                        <div className="flex items-center text-gray-300">
                            <span className="mr-3">🌐</span>
                            <a href={data.blog} target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">
                                {data.blog}
                            </a>
                        </div>
                    )}
                    {data.twitter_username && (
                        <div className="flex items-center text-gray-300">
                            <span className="mr-3">🐦</span>
                            <span>@{data.twitter_username}</span>
                        </div>
                    )}
                </div>

                {/* GitHub Button */}
                <a 
                    href={data.html_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full mt-6 bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 text-white font-semibold py-3 px-6 rounded-xl transition-all duration-300 transform hover:scale-105 hover:shadow-lg flex items-center justify-center gap-2"
                >
                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
                    </svg>
                    View GitHub Profile
                </a>
            </div>
        </div>
        </>
    )
}

export default Githube

export const githubeInfo=async()=>{
    const response=await fetch("https://api.github.com/users/MD-Hussain-Akhtar")
    return response.json();
}


