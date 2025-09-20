import React from "react";

export default function About() {
  return (
    <section className="py-12 flex flex-col items-center min-h-[60vh] px-4 sm:px-6 lg:px-8">
      <img src="/image.png" alt="SmartWall Logo" className="h-24 sm:h-30 mb-5" />
      <div className="bg-white rounded-2xl shadow-lg max-w-3xl w-full mx-auto p-6 sm:p-8">
        <h2 className="text-xl sm:text-2xl font-semibold mb-6 text-center">About SmartWall Educational</h2>
        <div className="space-y-6 text-gray-700 text-sm sm:text-base leading-relaxed">
          <div>
            <h3 className="font-semibold text-base sm:text-lg mb-1">1. Terms and Conditions</h3>
            <p>
              At SmartWall, we are transforming traditional classrooms into interactive, engaging learning environments. Our advanced smart wall technology is designed to enhance teaching, improve student participation, and create a more immersive educational experience.
            </p>
          </div>
          <div>
            <h3 className="font-semibold text-base sm:text-lg mb-1">2. What is SmartWall?</h3>
            <p>
              SmartWall is an innovative digital wall solution that replaces conventional boards with an interactive, touch-responsive surface. It enables teachers to present lessons dynamically using multimedia content, real-time annotations, and collaborative tools, making learning more effective and engaging.
            </p>
          </div>
          <div>
            <h3 className="font-semibold text-base sm:text-lg mb-1">3. Why SmartWall?</h3>
            <p>
              SmartWall fosters interactive learning by allowing students to engage with lessons through touch, digital writing, and real-time participation. It seamlessly integrates with educational platforms, cloud storage, and digital tools, ensuring a smooth transition to modern teaching methods. The collaborative environment allows multiple students to interact simultaneously, promoting teamwork and problem-solving. By reducing dependency on traditional paper-based materials, SmartWall also contributes to a more sustainable and cost-effective education system. Additionally, it supports hybrid and online learning by enabling real-time screen sharing and remote access.
            </p>
          </div>
          <div>
            <h3 className="font-semibold text-base sm:text-lg mb-1">4. Our Mission</h3>
            <p>
              We are committed to bridging the gap between traditional and digital education by equipping schools with cutting-edge technology. Our goal is to create smart, future-ready classrooms where students can learn in an engaging and effective way. Join us in reshaping the future of education with SmartWall.
            </p>
            <p className="mt-3">
              <span className="font-semibold">Our Website:&nbsp;</span>
              <a
                href="https://smartwall.in/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-indigo-600 hover:underline"
              >
                https://smartwall.in
              </a>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
