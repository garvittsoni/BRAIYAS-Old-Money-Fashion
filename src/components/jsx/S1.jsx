import React from 'react'
// import 'src\index.css'; // Assuming you have a CSS file for styles
const S1 = () => {
    return (

        <section className="relative w-full h-[90vh] flex items-end justify-center text-white">
            <video
                autoPlay
                loop
                muted
                playsInline
                className="absolute inset-0 w-full h-full object-cover"
            >
                <source src="public/old-money.mp4" type="video/mp4" />
                Your browser does not support the video tag.
            </video>

            {/* Dark overlay */}
            <div className="absolute inset-0 bg-black/50"></div>

            {/* Bottom content */}
            <div className="relative z-10 text-center px-4 pb-14">
                <h1
                    className="mb-4 tracking-wider"
                    style={{
                        fontFamily: '"Friz Quadrata", serif',
                        fontSize: "52px",
                        color: "#FFFFFF",
                    }}
                >
                    Tradition. Luxury. Baraiyas.
                </h1>
                <p className="text-lg md:text-xl max-w-2xl mx-auto ">
                   India’s finest old money marketplace.
                </p>
            </div>
        </section>
    )
}

export default S1
