import React from "react";
import resourcesData from "../data/resourcesData.js"
const Resources = () => {

    return (

        <section className="flex items-center justify-center align-center mt-4 flex-col">

            <h1 className="text-3xl text-white">Mallikharjun's Portfolio Resources</h1>


            <div className="mt-4 justify-center align-center items-center">
                <h2 className="text-white text-2xl">Certifications</h2>
                {resourcesData.certifications.map((cert) => (

                    <div className="justify-center align-center items-center">
                        <a
                            className="inline-block mt-2 px-4 py-2 bg-blue-600 text-white rounded-full hover:bg-cyan-600 transition w-96"
                            href={`/files/Certifications/${cert.certificatePdfName}.pdf`}
                            target="_blank"
                            rel="noopener noreferrer"
                        >
                            {cert.certificateName}
                        </a>
                    </div>
                    // <p className="text-white mt-4">{cert.certificateName}</p>
                ))}

            </div>

            <div className="mt-4">
                 <h2 className="text-white text-2xl">Resume</h2>
                 {resourcesData.Resume.map((re) => (

                    <div className="justify-center align-center items-center">
                        <a
                            className="inline-block mt-2 px-4 py-2 bg-blue-600 text-white rounded-full hover:bg-cyan-600 transition w-96"
                            href={`/files/Resume/${re.resumePdfName}.pdf`}
                            target="_blank"
                            rel="noopener noreferrer"
                        >
                            {re.resumeName}
                        </a>
                    </div>
                    // <p className="text-white mt-4">{cert.certificateName}</p>
                ))}

            </div>


            <div className="mt-4">
                 <h2 className="text-white text-2xl">PowerPoint Presentation</h2>
                 {resourcesData.PPts.map((ppt) => (

                    <div className="justify-center align-center items-center">
                        <a
                            className="inline-block mt-2 px-4 py-2 bg-blue-600 text-white rounded-full hover:bg-cyan-600 transition w-96"
                            href={ppt.link}
                            target="_blank"
                            rel="noopener noreferrer"
                        >
                            {ppt.pptName}
                        </a>
                    </div>
                    // <p className="text-white mt-4">{cert.certificateName}</p>
                ))}

            </div>

        </section>
    )
}

export default Resources;