import React from 'react'

const Info = () => {
    return (
        <section>
            <div className="mx-auto max-w-screen-2xl px-4 py-16 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 lg:h-screen lg:grid-cols-2">
                    <div className="relative z-10 lg:py-16 sm:p-[20px]">
                        <div className="  relative md:w-[750px] sm:w-[600px] h-64 sm:h-96 lg:h-full">
                            <img
                                alt=""
                                src="./CarInfo.jpg"
                                className="absolute inset-0 h-full w-full object-scale-down "
                            />
                        </div>
                    </div>

                    <div className="relative flex items-center bg-gray-100">
                        <span
                            className="hidden lg:absolute lg:inset-y-0 lg:-start-16 lg:block lg:w-16 lg:bg-gray-100"
                        ></span>

                        <div className="p-8 sm:p-16 lg:p-24">
                            <h2 className="text-2xl font-bold sm:text-3xl">
                                Drive Your Dreams Home.
                            </h2>

                            <p className="mt-4 text-gray-600">
                                At Car Market, we offer a wide range of vehicles to suit every need, from sleek ferraris to rugged SUVs and reliable CityCars. Our inventory includes both new and pre-owned vehicles, all thoroughly inspected for quality and reliability. <br />

                                Our knowledgeable sales team is ready to assist you in finding the perfect vehicle and securing financing that fits your budget. We also provide maintenance and repair services to keep your vehicle running smoothly. <br />

                                Explore our selection today and find the vehicle that fits your lifestyle. <br /> At Car Market, we’re here to help you drive your dreams home.
                            </p>

                            <a
                                href="#"
                                className="mt-8 inline-block rounded border border-black bg-black px-12 py-3 text-sm font-medium text-white hover:bg-transparent hover:text-black focus:outline-none focus:ring active:text-indigo-500"
                            >
                                Get in Touch
                            </a>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}

export default Info